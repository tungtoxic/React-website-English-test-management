import React, { useState, useEffect } from "react";
import { useAuth } from "../Auth/AuthContext";
import { resultAPI, examAPI } from "../../api/examService";
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Alert,
  Box,
  Chip,
  LinearProgress,
} from "@mui/material";
import {
  Assessment as AssessmentIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Timer as TimerIcon,
} from "@mui/icons-material";

const ResultsPage = () => {
  const { currentUser } = useAuth();
  const [results, setResults] = useState([]);
  const [exams, setExams] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);

        // Fetch user's results
        const resultsData = await resultAPI.getResultsByUser(currentUser.id);
        setResults(resultsData);

        // Fetch exam details for each result
        const examIds = [...new Set(resultsData.map((r) => r.examId))];
        const examPromises = examIds.map((id) => examAPI.getExamById(id));
        const examData = await Promise.all(examPromises);

        const examMap = {};
        examData.forEach((exam) => {
          examMap[exam.id] = exam;
        });
        setExams(examMap);

        setLoading(false);
      } catch (err) {
        setError("Không thể tải kết quả thi");
        setLoading(false);
      }
    };

    if (currentUser) {
      fetchResults();
    }
  }, [currentUser]);

  const getScoreColor = (score) => {
    if (score >= 8) return "success";
    if (score >= 6) return "warning";
    return "error";
  };

  const getScoreLabel = (score) => {
    if (score >= 9) return "Xuất sắc";
    if (score >= 8) return "Tốt";
    if (score >= 7) return "Khá";
    if (score >= 6) return "Trung bình";
    if (score >= 5) return "Yếu";
    return "Kém";
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString("vi-VN");
  };

  if (loading) {
    return (
      <Box className="d-flex justify-content-center align-items-center" style={{height: '16rem'}}>
        <CircularProgress />
      </Box>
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
          backgroundImage: 'url(/images/background3.png)',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          opacity: 0.18,
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Box className="d-flex align-items-center mb-4">
          <AssessmentIcon sx={{ fontSize: 32 }} className="text-primary me-3" />
          <Typography variant="h4" className="fw-bold">
            Kết quả thi của tôi
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" className="mb-3">
            {error}
          </Alert>
        )}

        {results.length === 0 ? (
          <Card className="text-center p-8 bg-white dark:bg-gray-800">
            <AssessmentIcon
              sx={{ fontSize: 64 }}
              className="text-gray-400 mb-4"
            />
            <Typography variant="h6" className="mb-2">
              Chưa có kết quả thi nào
            </Typography>
            <Typography variant="body1" color="textSecondary">
              Hãy làm bài thi để xem kết quả của bạn
            </Typography>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Summary Stats */}
            <Card className="bg-white dark:bg-gray-800">
              <CardContent>
                <Typography variant="h6" className="mb-4">
                  Thống kê tổng quan
                </Typography>
                <Box className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', maxWidth: 600, margin: '0 auto' }}>
                    <Box className="text-center p-4 bg-blue-50 rounded-lg">
                      <Typography variant="h4" className="font-bold text-blue-600">
                        {results.length}
                      </Typography>
                      <Typography variant="body2">Tổng số bài thi</Typography>
                    </Box>
                    <Box className="text-center p-4 bg-green-50 rounded-lg">
                      <Typography variant="h4" className="font-bold text-green-600">
                        {results.filter((r) => r.score >= 6).length}
                      </Typography>
                      <Typography variant="body2">Bài đạt</Typography>
                    </Box>
                    <Box className="text-center p-4 bg-orange-50 rounded-lg">
                      <Typography
                        variant="h4"
                        className="font-bold text-orange-600"
                      >
                        {(
                          results.reduce((sum, r) => sum + r.score, 0) /
                          results.length
                        ).toFixed(1)}
                      </Typography>
                      <Typography variant="body2">Điểm trung bình</Typography>
                    </Box>
                    <Box className="text-center p-4 bg-purple-50 rounded-lg">
                      <Typography
                        variant="h4"
                        className="font-bold text-purple-600"
                      >
                        {Math.max(...results.map((r) => r.score))}
                      </Typography>
                      <Typography variant="body2">Điểm cao nhất</Typography>
                    </Box>
                  </div>
                </Box>
              </CardContent>
            </Card>

            {/* Results Table */}
            <Card className="bg-white dark:bg-gray-800">
              <CardContent>
                <Typography variant="h6" className="mb-4">
                  Chi tiết kết quả
                </Typography>
                <TableContainer component={Paper}>
                  <Table>
                    <TableHead className="bg-gray-100">
                      <TableRow>
                        <TableCell>Tên đề thi</TableCell>
                        <TableCell>Điểm</TableCell>
                        <TableCell>Đánh giá</TableCell>
                        <TableCell>Thời gian hoàn thành</TableCell>
                        <TableCell>Ngày thi</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {results.map((result) => {
                        const exam = exams[result.examId];
                        return (
                          <TableRow key={result.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                            <TableCell>
                              <Typography
                                variant="subtitle1"
                                className="font-medium"
                              >
                                {exam?.title || "Đề thi không tồn tại"}
                              </Typography>
                              {exam?.description && (
                                <Typography variant="body2" color="textSecondary">
                                  {exam.description}
                                </Typography>
                              )}
                            </TableCell>
                            <TableCell>
                              <Box className="flex items-center">
                                <Typography
                                  variant="h6"
                                  className={`font-bold mr-2 ${
                                    result.score >= 8
                                      ? "text-green-600"
                                      : result.score >= 6
                                      ? "text-orange-600"
                                      : "text-red-600"
                                  }`}
                                >
                                  {result.score}/10
                                </Typography>
                                <Chip
                                  label={getScoreLabel(result.score)}
                                  color={getScoreColor(result.score)}
                                  size="small"
                                />
                              </Box>
                            </TableCell>
                            <TableCell>
                              <Box className="flex items-center">
                                {result.score >= 6 ? (
                                  <CheckCircleIcon className="text-green-600 mr-1" />
                                ) : (
                                  <CancelIcon className="text-red-600 mr-1" />
                                )}
                                <Typography variant="body2">
                                  {result.score >= 6 ? "Đạt" : "Không đạt"}
                                </Typography>
                              </Box>
                            </TableCell>
                            <TableCell>
                              <Box className="flex items-center">
                                <TimerIcon className="text-gray-500 mr-1" />
                                <Typography variant="body2">
                                  {exam?.duration || 0} phút
                                </Typography>
                              </Box>
                            </TableCell>
                            <TableCell>
                              <Typography variant="body2">
                                {formatDate(result.completedAt)}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>

            {/* Progress Chart */}
            <Card className="bg-white dark:bg-gray-800">
              <CardContent>
                <Typography variant="h6" className="mb-4">
                  Tiến độ học tập
                </Typography>
                <Box className="space-y-4">
                  {results
                    .slice(-5)
                    .reverse()
                    .map((result, index) => {
                      const exam = exams[result.examId];
                      return (
                        <Box key={result.id}>
                          <Box className="flex justify-between items-center mb-2">
                            <Typography variant="body2" className="font-medium">
                              {exam?.title || "Đề thi không tồn tại"}
                            </Typography>
                            <Typography variant="body2" className="font-bold">
                              {result.score}/10
                            </Typography>
                          </Box>
                          <LinearProgress
                            variant="determinate"
                            value={result.score * 10}
                            className="h-2 rounded"
                            color={getScoreColor(result.score)}
                          />
                        </Box>
                      );
                    })}
                </Box>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsPage;
