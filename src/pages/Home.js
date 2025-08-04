import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./Auth/AuthContext";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Container,
  Box,
} from "@mui/material";
import {
  School as SchoolIcon,
  Quiz as QuizIcon,
  Assessment as AssessmentIcon,
  Security as SecurityIcon,
  Speed as SpeedIcon,
  EmojiEvents as TrophyIcon,
} from "@mui/icons-material";

const Home = () => {
  const { isAuthenticated, isAdmin } = useAuth();

  const features = [
    {
      icon: <QuizIcon sx={{ fontSize: 40 }} />,
      title: "Đề thi đa dạng",
      description:
        "Nhiều đề thi với các cấp độ khác nhau từ cơ bản đến nâng cao",
    },
    {
      icon: <SpeedIcon sx={{ fontSize: 40 }} />,
      title: "Thi trực tuyến",
      description: "Làm bài thi mọi lúc, mọi nơi với giao diện thân thiện",
    },
    {
      icon: <AssessmentIcon sx={{ fontSize: 40 }} />,
      title: "Kết quả tức thì",
      description: "Xem kết quả ngay sau khi hoàn thành bài thi",
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 40 }} />,
      title: "Bảo mật cao",
      description: "Hệ thống bảo mật đảm bảo tính công bằng trong thi cử",
    },
  ];

  return (
    <Container maxWidth="lg" style={{ marginTop: '4rem' }}>
      {/* Hero Section */}
      <Box className="text-center py-5 bg-primary bg-gradient text-white rounded mb-5">
        <Typography variant="h2" className="fw-bold mb-3">
          Thi Trắc Nghiệm Tiếng Anh
        </Typography>
        <Typography variant="h5" className="mb-4 opacity-75">
          Hệ thống thi trắc nghiệm trực tuyến giúp bạn cải thiện kỹ năng tiếng Anh
        </Typography>

        {!isAuthenticated ? (
          <div className="d-flex justify-content-center gap-3">
            <Link to="/login">
              <Button
                variant="contained"
                size="large"
                className="bg-white text-primary border-0"
              >
                Đăng nhập
              </Button>
            </Link>
          </div>
        ) : (
          <div className="d-flex justify-content-center gap-3">
            <Link to="/exams">
              <Button
                variant="contained"
                size="large"
                className="bg-white text-primary border-0"
              >
                Bắt đầu thi
              </Button>
            </Link>
            {isAdmin && (
              <Link to="/admin/exams">
                <Button
                  variant="outlined"
                  size="large"
                  className="border-white text-white bg-transparent"
                >
                  Quản lý đề thi
                </Button>
              </Link>
            )}
          </div>
        )}
      </Box>

      {/* Features Section */}
      <Box className="mb-5">
        <Typography variant="h4" className="text-center fw-bold mb-4">
          Tính năng nổi bật
        </Typography>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-box" key={index}>
              <div className="text-primary mb-3">{feature.icon}</div>
              <Typography variant="h6" className="fw-bold mb-2">
                {feature.title}
              </Typography>
              <Typography variant="body1" color="textSecondary">
                {feature.description}
              </Typography>
            </div>
          ))}
        </div>
      </Box>

      {/* Stats Section */}
      <Box className="bg-gray-50 rounded-lg p-8 mb-12">
        <Typography variant="h4" className="text-center font-bold mb-8">
          Thống kê hệ thống
        </Typography>
        <div className="stats-row">
          <div className="stat-item">
            <SchoolIcon className="stat-icon" style={{ color: '#2563eb' }} />
            <span className="stat-number">50+</span>
            <span className="stat-label">Đề thi</span>
          </div>
          <div className="stat-item">
            <QuizIcon className="stat-icon" style={{ color: '#16a34a' }} />
            <span className="stat-number">500+</span>
            <span className="stat-label">Câu hỏi</span>
          </div>
          <div className="stat-item">
            <TrophyIcon className="stat-icon" style={{ color: '#ea580c' }} />
            <span className="stat-number">1000+</span>
            <span className="stat-label">Lượt thi</span>
          </div>
        </div>
      </Box>

      {/* CTA Section */}
      {!isAuthenticated && (
        <Box className="text-center bg-blue-50 rounded-lg p-8 cta-section">
          <Typography variant="h4" className="font-bold mb-4">
            Sẵn sàng bắt đầu?
          </Typography>
          <Typography variant="h6" className="mb-6 text-gray-600">
            Đăng ký ngay để trải nghiệm hệ thống thi trắc nghiệm tiếng Anh tốt
            nhất
          </Typography>
          <Link to="/register">
            <Button
              variant="contained"
              size="large"
              className="bg-blue-600 hover:bg-blue-700"
            >
              Đăng ký miễn phí
            </Button>
          </Link>
        </Box>
      )}
    </Container>
  );
};

export default Home;
