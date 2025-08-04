import React, { useState, useEffect } from "react";
import { useAuth } from "../Auth/AuthContext";
import { userAPI } from "../../api/examService";
import { TextField, Button, Alert, Card, CardContent, Typography } from "@mui/material";

const Profile = () => {
  const { currentUser, login } = useAuth();
  const [form, setForm] = useState({ fullName: "", email: "", username: "", oldPassword: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (currentUser) {
      setForm({
        fullName: currentUser.fullName || "",
        email: currentUser.email || "",
        username: currentUser.username || "",
        oldPassword: "",
        password: "",
        confirmPassword: "",
      });
    }
  }, [currentUser]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      // Kiểm tra hợp lệ
      if (!form.fullName.trim() || !form.email.trim() || !form.username.trim()) {
        setError("Vui lòng nhập đầy đủ thông tin!");
        setLoading(false);
        return;
      }
      // Nếu đổi mật khẩu thì phải nhập đúng mật khẩu cũ và xác nhận trùng khớp
      if (form.password || form.confirmPassword || form.oldPassword) {
        if (!form.oldPassword) {
          setError("Vui lòng nhập mật khẩu cũ để xác nhận!");
          setLoading(false);
          return;
        }
        if (form.oldPassword !== currentUser.password) {
          setError("Mật khẩu cũ không đúng!");
          setLoading(false);
          return;
        }
        if (!form.password) {
          setError("Vui lòng nhập mật khẩu mới!");
          setLoading(false);
          return;
        }
        if (form.password !== form.confirmPassword) {
          setError("Mật khẩu mới và xác nhận không khớp!");
          setLoading(false);
          return;
        }
      }
      // Kiểm tra tên đăng nhập đã tồn tại chưa (nếu đổi)
      if (form.username !== currentUser.username) {
        const allUsers = await userAPI.getAllUsers();
        if (allUsers.some(u => u.username === form.username && u.id !== currentUser.id)) {
          setError("Tên đăng nhập đã tồn tại!");
          setLoading(false);
          return;
        }
      }
      const updatedUser = {
        ...currentUser,
        fullName: form.fullName,
        email: form.email,
        username: form.username,
        password: form.password ? form.password : currentUser.password,
      };
      await userAPI.updateUser(currentUser.id, updatedUser);
      login(updatedUser); // cập nhật lại context
      setSuccess("Cập nhật thông tin thành công!");
      setForm(f => ({ ...f, oldPassword: "", password: "", confirmPassword: "" }));
    } catch (err) {
      setError("Không thể cập nhật thông tin người dùng");
    }
    setLoading(false);
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <Card className="w-100" style={{ maxWidth: 420 }}>
        <CardContent>
          <Typography variant="h5" className="mb-4 fw-bold text-center">
            Tài khoản của tôi
          </Typography>
          {error && <Alert severity="error" className="mb-3">{error}</Alert>}
          {success && <Alert severity="success" className="mb-3">{success}</Alert>}
          <form onSubmit={handleSave} className="d-flex flex-column gap-3">
            <TextField
              label="Họ và tên"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              fullWidth
              required
              type="email"
            />
            <TextField
              label="Tên đăng nhập"
              name="username"
              value={form.username}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Mật khẩu cũ"
              name="oldPassword"
              value={form.oldPassword}
              onChange={handleChange}
              fullWidth
              type="password"
              autoComplete="current-password"
            />
            <TextField
              label="Mật khẩu mới (bỏ trống nếu không đổi)"
              name="password"
              value={form.password}
              onChange={handleChange}
              fullWidth
              type="password"
              autoComplete="new-password"
            />
            <TextField
              label="Nhập lại mật khẩu mới"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              fullWidth
              type="password"
              autoComplete="new-password"
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={loading}
            >
              {loading ? "Đang lưu..." : "Lưu thay đổi"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile; 