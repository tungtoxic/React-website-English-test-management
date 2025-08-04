import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { examAPI } from '../../api/examService';
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress, Alert } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const ExamManager = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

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

  const handleCreate = () => {
    navigate('/admin/exams/create');
  };

  const handleEdit = (id) => {
    navigate(`/admin/exams/edit/${id}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa đề thi này?')) {
      try {
        await examAPI.deleteExam(id);
        setExams(exams.filter(exam => exam.id !== id));
      } catch (err) {
        setError('Có lỗi xảy ra khi xóa đề thi');
      }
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
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fs-3 fw-bold">Quản Lý Đề Thi</h1>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={handleCreate}
        >
          Tạo Đề Thi Mới
        </Button>
      </div>

      {error && <Alert severity="error" className="mb-3">{error}</Alert>}

      {exams.length === 0 ? (
        <div className="bg-white rounded shadow p-5 text-center">
          <p className="text-secondary mb-3">Chưa có đề thi nào</p>
          <Button variant="contained" onClick={handleCreate}>
            Tạo đề thi đầu tiên
          </Button>
        </div>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead className="bg-gray-100">
              <TableRow>
                <TableCell>Tên đề thi</TableCell>
                <TableCell>Số câu hỏi</TableCell>
                <TableCell>Thời gian (phút)</TableCell>
                <TableCell>Ngày cập nhật</TableCell>
                <TableCell>Hành động</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {exams.map((exam) => (
                <TableRow key={exam.id}>
                  <TableCell>
                    <div className="font-medium">{exam.title}</div>
                    <div className="text-sm text-gray-600">{exam.description}</div>
                  </TableCell>
                  <TableCell>{exam.questions?.length || 0}</TableCell>
                  <TableCell>{exam.duration}</TableCell>
                  <TableCell>
                    {new Date(exam.updatedAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button 
                        variant="outlined" 
                        size="small"
                        onClick={() => handleEdit(exam.id)}
                      >
                        Sửa
                      </Button>
                      <Button 
                        variant="outlined" 
                        color="error" 
                        size="small"
                        onClick={() => handleDelete(exam.id)}
                      >
                        Xóa
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </div>
  );
};

export default ExamManager;