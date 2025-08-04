import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { examAPI, questionAPI } from '../../api/examService';
import { TextField, Button, Select, MenuItem, FormControl, InputLabel, Checkbox, List, ListItem, ListItemText, CircularProgress, Alert, Typography } from '@mui/material';

const ExamForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState(30);
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [allQuestions, setAllQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // Thêm state cho tạo câu hỏi mới
  const [showNewQuestion, setShowNewQuestion] = useState(false);
  const [newQuestion, setNewQuestion] = useState({
    content: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    explanation: ''
  });
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');
  const [createSuccess, setCreateSuccess] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Load all questions
        const questionsData = await questionAPI.getAllQuestions();
        setAllQuestions(questionsData);
        
        // If editing, load exam data
        if (isEditing) {
          const examData = await examAPI.getExamById(id);
          setTitle(examData.title);
          setDescription(examData.description || '');
          setDuration(examData.duration);
          setSelectedQuestions(examData.questions || []);
        }
        
        setLoading(false);
      } catch (err) {
        setError('Không thể tải dữ liệu');
        setLoading(false);
      }
    };
    
    fetchData();
  }, [id, isEditing]);

  const handleQuestionToggle = (questionId) => {
    setSelectedQuestions(prev => 
      prev.includes(questionId)
        ? prev.filter(id => id !== questionId)
        : [...prev, questionId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    
    try {
      const examData = {
        title,
        description,
        duration: Number(duration),
        questions: selectedQuestions,
        updatedAt: new Date().toISOString()
      };
      
      if (isEditing) {
        await examAPI.updateExam(id, examData);
      } else {
        examData.createdAt = new Date().toISOString();
        await examAPI.createExam(examData);
      }
      
      navigate('/admin/exams');
    } catch (err) {
      setError('Có lỗi xảy ra khi lưu đề thi');
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <CircularProgress />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow">
      <Typography variant="h5" className="mb-6">
        {isEditing ? 'Chỉnh Sửa Đề Thi' : 'Tạo Đề Thi Mới'}
      </Typography>
      
      {error && <Alert severity="error" className="mb-4">{error}</Alert>}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <TextField
          label="Tên đề thi *"
          variant="outlined"
          fullWidth
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        
        <TextField
          label="Mô tả"
          variant="outlined"
          fullWidth
          multiline
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        
        <TextField
          label="Thời gian (phút) *"
          variant="outlined"
          type="number"
          fullWidth
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          required
          inputProps={{ min: 1, max: 180 }}
        />
        
        {/* Nút và form tạo câu hỏi mới */}
        {createSuccess && <Alert severity="success" className="mb-2">{createSuccess}</Alert>}
        <div className="mb-3">
          <Button variant="outlined" onClick={() => setShowNewQuestion(v => !v)}>
            {showNewQuestion ? 'Đóng' : 'Tạo câu hỏi mới'}
          </Button>
        </div>
        {showNewQuestion && (
          <div className="border rounded p-3 mb-3 bg-light">
            <TextField
              label="Nội dung câu hỏi"
              fullWidth
              value={newQuestion.content}
              onChange={e => setNewQuestion(q => ({ ...q, content: e.target.value }))}
              className="mb-2"
            />
            {newQuestion.options.map((opt, idx) => (
              <TextField
                key={idx}
                label={`Đáp án ${idx + 1}`}
                fullWidth
                value={opt}
                onChange={e => {
                  const options = [...newQuestion.options];
                  options[idx] = e.target.value;
                  setNewQuestion(q => ({ ...q, options }));
                }}
                className="mb-2"
              />
            ))}
            <TextField
              label="Giải thích (tuỳ chọn)"
              fullWidth
              value={newQuestion.explanation}
              onChange={e => setNewQuestion(q => ({ ...q, explanation: e.target.value }))}
              className="mb-2"
            />
            <FormControl fullWidth className="mb-2">
              <InputLabel>Đáp án đúng</InputLabel>
              <Select
                value={newQuestion.correctAnswer}
                label="Đáp án đúng"
                onChange={e => setNewQuestion(q => ({ ...q, correctAnswer: e.target.value }))}
              >
                {newQuestion.options.map((opt, idx) => (
                  <MenuItem key={idx} value={idx}>{`Đáp án ${idx + 1}`}</MenuItem>
                ))}
              </Select>
            </FormControl>
            {createError && <Alert severity="error">{createError}</Alert>}
            <div className="d-flex gap-2">
              <Button
                variant="contained"
                disabled={creating}
                onClick={async () => {
                  setCreating(true);
                  setCreateError('');
                  try {
                    // Validate
                    if (!newQuestion.content.trim() || newQuestion.options.some(opt => !opt.trim())) {
                      setCreateError('Vui lòng nhập đầy đủ nội dung và đáp án!');
                      setCreating(false);
                      return;
                    }
                    const created = await questionAPI.createQuestion(newQuestion);
                    setAllQuestions(qs => [...qs, created]);
                    setShowNewQuestion(false);
                    setNewQuestion({ content: '', options: ['', '', '', ''], correctAnswer: 0, explanation: '' });
                    setCreateSuccess('Tạo câu hỏi thành công!');
                    setTimeout(() => setCreateSuccess(''), 2000);
                  } catch (err) {
                    setCreateError('Không thể tạo câu hỏi mới');
                  }
                  setCreating(false);
                }}
              >
                Lưu câu hỏi
              </Button>
              <Button variant="outlined" onClick={() => setShowNewQuestion(false)}>Hủy</Button>
            </div>
          </div>
        )}

        <div>
          <Typography variant="subtitle1" className="mb-2">
            Chọn câu hỏi ({selectedQuestions.length} đã chọn)
          </Typography>
          
          <div className="border rounded-lg overflow-hidden max-h-96 overflow-y-auto">
            <List>
              {allQuestions.map(question => (
                <ListItem 
                  key={question.id}
                  button
                  onClick={() => handleQuestionToggle(question.id)}
                  className={selectedQuestions.includes(question.id) ? 'bg-blue-50' : ''}
                >
                  <Checkbox
                    checked={selectedQuestions.includes(question.id)}
                    onChange={() => handleQuestionToggle(question.id)}
                  />
                  <ListItemText 
                    primary={question.content}
                    secondary={`Mức độ: ${question.level ? (question.level === 'easy' ? 'Dễ' : question.level === 'medium' ? 'Trung bình' : 'Khó') : 'Chưa phân loại'}`}
                  />
                </ListItem>
              ))}
            </List>
          </div>
        </div>
        
        <div className="flex justify-end space-x-3">
          <Button 
            variant="outlined" 
            onClick={() => navigate('/admin/exams')}
            disabled={saving}
          >
            Hủy
          </Button>
          <Button 
            type="submit" 
            variant="contained" 
            disabled={saving || selectedQuestions.length === 0}
          >
            {saving ? <CircularProgress size={24} /> : (isEditing ? 'Cập Nhật' : 'Tạo Đề Thi')}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ExamForm;