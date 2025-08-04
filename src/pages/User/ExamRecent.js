import React, { useEffect, useState } from "react";
import { useAuth } from "../Auth/AuthContext";
import { resultAPI, examAPI } from "../../api/examService";
import { Card, CardContent, Typography, CircularProgress, Alert, Grid, Button } from "@mui/material";
import { Link } from "react-router-dom";

const ExamRecent = () => {
  const { currentUser } = useAuth();
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [recentResults, setRecentResults] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const results = await resultAPI.getResultsByUser(currentUser.id);
        const examIds = [...new Set(results.map(r => r.examId))];
        const examPromises = examIds.map(id => examAPI.getExamById(id));
        const examsData = await Promise.all(examPromises);
        setExams(examsData);

        // Lấy kết quả gần nhất cho từng đề thi
        const resultMap = {};
        examIds.forEach(id => {
          const examResults = results.filter(r => r.examId === id);
          if (examResults.length > 0) {
            examResults.sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));
            resultMap[id] = examResults[0];
          }
        });
        setRecentResults(resultMap);
      } catch (err) {
        setError("Không thể tải danh sách đề thi đã làm");
      }
      setLoading(false);
    };
    if (currentUser) fetchData();
  }, [currentUser]);

  if (loading) {
    return <div className="flex justify-center items-center h-64"><CircularProgress /></div>;
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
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
          backgroundImage: 'url(/images/background2.png)',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          opacity: 0.18,
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Typography variant="h4" className="fw-bold mb-4">Đề thi đã làm gần đây</Typography>
        {exams.length === 0 ? (
          <Card className="text-center p-8 bg-white">
            <Typography variant="h6" className="mb-2">Bạn chưa làm bài thi nào</Typography>
            <Typography variant="body1" color="textSecondary">
              Hãy làm bài thi để xem lại tại đây!
            </Typography>
          </Card>
        ) : (
          <Grid container spacing={3}>
            {exams.map((exam) => (
              <Grid item xs={12} md={6} lg={4} key={exam.id}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" className="fw-bold">{exam.title}</Typography>
                    <Typography variant="body2" color="textSecondary">{exam.description}</Typography>
                    <div className="mt-3">
                      <Link to={`/exam/${exam.id}`}>
                        <Button variant="contained" size="small">Làm lại</Button>
                      </Link>
                      {recentResults[exam.id] && (
                        <span className="ms-3 fw-bold text-success">
                          Kết quả gần nhất: {recentResults[exam.id].score}/10
                        </span>
                      )}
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

export default ExamRecent; 