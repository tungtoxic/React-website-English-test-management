import React, { useEffect, useState } from 'react';
import { userAPI } from '../../api/examService';

const UserManager = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({ fullName: '', email: '', username: '', role: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await userAPI.getAllUsers();
      setUsers(data);
    } catch (err) {
      setError('Không thể tải danh sách người dùng');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleEdit = (user) => {
    setEditingUser(user.id);
    setForm({
      fullName: user.fullName,
      email: user.email,
      username: user.username,
      role: user.role,
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc muốn xóa người dùng này?')) {
      try {
        await userAPI.deleteUser(id);
        setSuccess('Xóa người dùng thành công!');
        fetchUsers();
        setTimeout(() => setSuccess(''), 2000);
      } catch (err) {
        setError('Không thể xóa người dùng');
      }
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      // Lấy user gốc để giữ lại các trường không chỉnh sửa (ví dụ password, createdAt)
      const oldUser = users.find(u => u.id === editingUser);
      await userAPI.updateUser(editingUser, {
        ...oldUser,
        ...form,
        id: editingUser, // đảm bảo có id
      });
      setEditingUser(null);
      setSuccess('Cập nhật người dùng thành công!');
      fetchUsers();
      setTimeout(() => setSuccess(''), 2000); // Ẩn thông báo sau 2s
    } catch (err) {
      setError('Không thể cập nhật người dùng');
    }
  };

  return (
    <div className="container mt-4">
      <h2>Quản lý tài khoản</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      {loading ? (
        <div>Đang tải...</div>
      ) : (
        <table className="table table-bordered mt-3">
          <thead>
            <tr>
              <th>ID</th>
              <th>Họ tên</th>
              <th>Email</th>
              <th>Tên đăng nhập</th>
              <th>Quyền</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr key={user.id}>
                <td>{idx + 1}</td>
                <td>
                  {editingUser === user.id ? (
                    <input
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      className="form-control"
                    />
                  ) : (
                    user.fullName
                  )}
                </td>
                <td>
                  {editingUser === user.id ? (
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="form-control"
                    />
                  ) : (
                    user.email
                  )}
                </td>
                <td>
                  {editingUser === user.id ? (
                    <input
                      name="username"
                      value={form.username}
                      onChange={handleChange}
                      className="form-control"
                    />
                  ) : (
                    user.username
                  )}
                </td>
                <td>
                  {editingUser === user.id ? (
                    <select
                      name="role"
                      value={form.role}
                      onChange={handleChange}
                      className="form-control"
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  ) : (
                    user.role
                  )}
                </td>
                <td>
                  {editingUser === user.id ? (
                    <>
                      <button className="btn btn-success btn-sm me-2" onClick={handleSave}>Lưu</button>
                      <button className="btn btn-secondary btn-sm" onClick={() => setEditingUser(null)}>Hủy</button>
                    </>
                  ) : (
                    <>
                      <button className="btn btn-primary btn-sm me-2" onClick={() => handleEdit(user)}>Sửa</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(user.id)}>Xóa</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UserManager; 