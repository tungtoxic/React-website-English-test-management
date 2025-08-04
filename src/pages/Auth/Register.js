import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import {
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  Alert,
  CircularProgress,
  Box,
  Container,
} from "@mui/material";
import { PersonAdd as PersonAddIcon } from "@mui/icons-material";

const illustration = process.env.PUBLIC_URL + "/images/Screenshot 2025-07-07 160720.png";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    email: "",
    fullName: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Tên đăng nhập là bắt buộc";
    } else if (formData.username.length < 3) {
      newErrors.username = "Tên đăng nhập phải có ít nhất 3 ký tự";
    }

    if (!formData.password) {
      newErrors.password = "Mật khẩu là bắt buộc";
    } else if (formData.password.length < 6) {
      newErrors.password = "Mật khẩu phải có ít nhất 6 ký tự";
    } else if (!/^[A-Za-z0-9]+$/.test(formData.password)) {
      newErrors.password = "Mật khẩu chỉ được chứa số hoặc chữ, không được có khoảng trắng hoặc ký tự đặc biệt";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Xác nhận mật khẩu là bắt buộc";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Mật khẩu không khớp";
    }

    if (!formData.email) {
      newErrors.email = "Email là bắt buộc";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email không hợp lệ";
    }

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Họ tên là bắt buộc";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Check if username already exists
      const response = await fetch("http://localhost:3001/users");
      const users = await response.json();

      const existingUser = users.find((u) => u.username === formData.username);
      if (existingUser) {
        setError("Tên đăng nhập đã tồn tại");
        setLoading(false);
        return;
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        username: formData.username,
        password: formData.password,
        email: formData.email,
        fullName: formData.fullName,
        role: "user",
        createdAt: new Date().toISOString(),
      };

      const createResponse = await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      });

      if (createResponse.ok) {
        // Auto login after successful registration
        login(newUser);
        navigate("/");
      } else {
        setError("Có lỗi xảy ra khi đăng ký. Vui lòng thử lại.");
      }
    } catch (err) {
      setError("Có lỗi xảy ra khi đăng ký. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "stretch", background: "#f5f6fa" }}>
      {/* Cột trái: Ảnh minh họa */}
      <Box sx={{ flex: 1, display: { xs: "none", md: "flex" }, alignItems: "center", justifyContent: "center", background: "#f5f6fa" }}>
        <img src={illustration} alt="Register Illustration" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </Box>
      {/* Cột phải: Form đăng ký */}
      <Box sx={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "#fff" }}>
        <div className="w-100 mx-auto p-4 rounded shadow bg-white" style={{maxWidth: '28rem'}}>
          <Box className="text-center mb-4">
            <PersonAddIcon sx={{ fontSize: 48 }} className="text-primary mb-3" />
            <Typography variant="h4" className="fw-bold mb-2">Đăng ký</Typography>
            <Typography variant="body1" color="textSecondary">Tạo tài khoản mới để bắt đầu thi trắc nghiệm</Typography>
          </Box>
          {error && (
            <Alert severity="error" className="mb-3">{error}</Alert>
          )}
          <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
            <TextField
              label="Họ và tên"
              name="fullName"
              variant="outlined"
              fullWidth
              value={formData.fullName}
              onChange={handleChange}
              error={!!errors.fullName}
              helperText={errors.fullName}
              disabled={loading}
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              variant="outlined"
              fullWidth
              value={formData.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
              disabled={loading}
            />
            <TextField
              label="Tên đăng nhập"
              name="username"
              variant="outlined"
              fullWidth
              value={formData.username}
              onChange={handleChange}
              error={!!errors.username}
              helperText={errors.username}
              disabled={loading}
            />
            <TextField
              label="Mật khẩu"
              name="password"
              type="password"
              variant="outlined"
              fullWidth
              value={formData.password}
              onChange={handleChange}
              error={!!errors.password}
              helperText={errors.password}
              disabled={loading}
            />
            <TextField
              label="Xác nhận mật khẩu"
              name="confirmPassword"
              type="password"
              variant="outlined"
              fullWidth
              value={formData.confirmPassword}
              onChange={handleChange}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
              disabled={loading}
            />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                background: "linear-gradient(90deg, #7F7FD5 0%, #86A8E7 50%, #91EAE4 100%)",
                color: "white",
                fontWeight: "bold",
                py: 1.5,
                fontSize: "1.1rem",
                boxShadow: 3,
                borderRadius: 2,
                '&:hover': { background: "linear-gradient(90deg, #86A8E7 0%, #91EAE4 100%)" }
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "Đăng ký"}
            </Button>
            <p className="text-center text-sm text-gray-600 mt-6">
              Đã có tài khoản?{' '}
              <Link to="/login" className="text-blue-500 hover:underline">Đăng nhập</Link>
            </p>
          </form>
        </div>
      </Box>
    </Box>
  );
};

export default Register;
