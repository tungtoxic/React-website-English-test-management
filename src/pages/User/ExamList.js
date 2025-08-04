import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { examAPI } from '../../api/examService';
import { Card, CardContent, Typography, Button, CircularProgress, Grid, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import QuizIcon from '@mui/icons-material/Quiz';

const ExamList = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');

  const filteredExams = levelFilter === 'all' ? exams : exams.filter(exam => exam.level === levelFilter);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const data = await examAPI.getAllExams();
        setExams(data);
        setLoading(false);
      } catch (err) {
        setError('Không thể tải danh sách đề thi');
        setLoading(false);
      }
    };
    
    fetchExams();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <CircularProgress />
      </div>
    );
  }

  return (
    <div className="min-vh-100 text-dark position-relative" style={{ minHeight: '100vh', width: '100%' }}>
      {/* Background mờ ngoài cùng */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          backgroundImage: 'url(/images/background1.png)',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          opacity: 0.18,
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div className="d-flex justify-content-between align-items-center mb-4" style={{ padding: 0 }}>
          <h1 className="fs-3 fw-bold">Danh Sách Đề Thi</h1>
          <FormControl size="small" style={{ minWidth: 160 }}>
            <InputLabel>Lọc theo mức độ</InputLabel>
            <Select
              value={levelFilter}
              label="Lọc theo mức độ"
              onChange={e => setLevelFilter(e.target.value)}
            >
              <MenuItem value="all">Tất cả</MenuItem>
              <MenuItem value="easy">Dễ</MenuItem>
              <MenuItem value="medium">Trung bình</MenuItem>
              <MenuItem value="hard">Khó</MenuItem>
            </Select>
          </FormControl>
        </div>

        {error && <div className="text-danger mb-3" style={{ background: 'white', borderRadius: 8, padding: '1rem' }}>{error}</div>}

        {filteredExams.length === 0 ? (
          <div className="bg-white rounded shadow p-5 text-center">
            <QuizIcon style={{ fontSize: 64 }} className="text-secondary mb-3" />
            <Typography variant="h6" className="mb-3">Chưa có đề thi nào</Typography>
            <Typography variant="body1" className="text-secondary mb-4">
              Hãy quay lại sau khi có đề thi mới
            </Typography>
          </div>
        ) : (
          <Grid container spacing={3}>
            {filteredExams.map((exam) => (
              <Grid item xs={12} md={6} key={exam.id}>
                <Card className="h-100 shadow-sm exam-card" style={{ background: 'rgba(255,255,255,0.8)', borderRadius: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                  <CardContent className="h-100 d-flex flex-column">
                    <Typography variant="h6" className="fw-bold mb-2">
                      {exam.title}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" className="mb-3">
                      {exam.description}
                    </Typography>
                    <div className="d-flex justify-content-between mb-3">
                      <Typography variant="body2">
                        <span className="fw-medium">Thời gian:</span> {exam.duration} phút
                      </Typography>
                      <Typography variant="body2">
                        <span className="fw-medium">Số câu:</span> {exam.questions?.length || 0}
                      </Typography>
                      <Typography variant="body2">
                        <span className="fw-medium">Mức độ:</span> {exam.level === 'easy' ? 'Dễ' : exam.level === 'medium' ? 'Trung bình' : exam.level === 'hard' ? 'Khó' : 'Chưa phân loại'}
                      </Typography>
                    </div>
                    <div className="mt-auto d-flex gap-2">
                      <Link to={`/exam/${exam.id}`} className="w-100 me-2">
                        <Button 
                          variant="contained" 
                          fullWidth
                          startIcon={<QuizIcon sx={{ fontSize: 22, mr: 1 }} />}
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold',
                            fontSize: '1rem',
                            py: 1.2
                          }}
                        >
                          Làm bài
                        </Button>
                      </Link>
                      <Link to={`/results?exam=${exam.id}`} className="w-100 ms-2">
                        <Button 
                          variant="outlined" 
                          fullWidth
                        >
                          Kết quả
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </div>
    </div>
  );
};

export default ExamList;