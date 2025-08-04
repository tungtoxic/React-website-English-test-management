import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Box, TextField, Button, CircularProgress, Alert } from "@mui/material";
import { AuthContext } from "../Auth/AuthContext";

// Sử dụng ảnh từ public/images để dễ import (nên copy ảnh vào public/images nếu chưa có)
const illustration =
  process.env.PUBLIC_URL + "/images/Screenshot 2025-07-07 160720.png";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("http://localhost:3001/users");
      const users = await response.json();
      const user = users.find(
        (u) => u.username === username && u.password === password
      );
      if (user) {
        login(user);
        if (user.role === "admin") {
          navigate("/admin/exams");
        } else {
          navigate("/exams");
        }
      } else {
        setError("Tên đăng nhập hoặc mật khẩu không đúng");
      }
    } catch (err) {
      setError("Đã xảy ra lỗi, vui lòng thử lại");
    }
    setLoading(false);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "stretch",
        background: "#f5f6fa",
      }}
    >
      {/* Cột trái: Ảnh minh họa */}
      <Box
        sx={{
          flex: 1,
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          justifyContent: "center",
          background: "#f5f6fa",
        }}
      >
        <img
          src={illustration}
          alt="Login Illustration"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </Box>
      {/* Cột phải: Form login */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fff",
        }}
      >
        <div className="w-full max-w-md p-8 rounded-2xl shadow-xl border border-gray-100 bg-white">
          <h2 className="fs-2 fw-bold text-center text-dark mb-4">
            Đăng nhập
          </h2>
          {error && (
            <Alert severity="error" className="mb-3">
              {error}
            </Alert>
          )}
          <form onSubmit={handleSubmit}>
            <TextField
              label="Tài khoản đăng nhập"
              variant="outlined"
              fullWidth
              margin="normal"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="mb-3"
              autoFocus
            />
            <TextField
              label="Mật khẩu"
              type="password"
              variant="outlined"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mb-3"
            />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                background:
                  "linear-gradient(90deg, #7F7FD5 0%, #86A8E7 50%, #91EAE4 100%)",
                color: "white",
                fontWeight: "bold",
                py: 1.5,
                fontSize: "1.1rem",
                boxShadow: 3,
                borderRadius: 2,
                "&:hover": {
                  background:
                    "linear-gradient(90deg, #86A8E7 0%, #91EAE4 100%)",
                },
              }}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Đăng nhập"
              )}
            </Button>
            <p className="text-center text-sm text-gray-600 mt-6">
              Chưa có tài khoản?{" "}
              <Link to="/register" className="text-blue-500 hover:underline">
                Đăng ký
              </Link>
            </p>
          </form>
        </div>
      </Box>
    </Box>
  );
};

export default Login;
