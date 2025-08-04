import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./pages/Auth/AuthContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ExamManager from "./pages/Admin/ExamManager";
import ExamForm from "./pages/Admin/ExamForm";
import ExamList from "./pages/User/ExamList";
import ExamPage from "./pages/User/ExamPage";
import ResultsPage from "./pages/User/ResultsPage";
import UserManager from "./pages/Admin/UserManager";
import ExamRecent from "./pages/User/ExamRecent";
import Profile from "./pages/User/Profile";

// Protected Route cho Admin
const AdminRoute = ({ children }) => {
  const { isAdmin } = useAuth();
  return isAdmin ? children : <Navigate to="/" />;
};

// Protected Route cho User đã đăng nhập
const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));
  useEffect(() => {
    const html = document.documentElement;
    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [theme]);
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Route login và register KHÔNG dùng Layout để ẩn header/footer */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* Các route còn lại dùng Layout */}
          <Route path="/" element={<Layout theme={theme} toggleTheme={toggleTheme} />}>
            {/* Public Routes */}
            <Route index element={<Home />} />
            {/* User Routes */}
            <Route
              path="exams"
              element={
                <PrivateRoute>
                  <ExamList />
                </PrivateRoute>
              }
            />
            <Route
              path="exam/:id"
              element={
                <PrivateRoute>
                  <ExamPage />
                </PrivateRoute>
              }
            />
            <Route
              path="results"
              element={
                <PrivateRoute>
                  <ResultsPage />
                </PrivateRoute>
              }
            />
            <Route
              path="recent"
              element={
                <PrivateRoute>
                  <ExamRecent />
                </PrivateRoute>
              }
            />
            <Route
              path="profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
            {/* Admin Routes */}
            <Route
              path="admin/exams"
              element={
                <AdminRoute>
                  <ExamManager />
                </AdminRoute>
              }
            />
            <Route
              path="admin/exams/create"
              element={
                <AdminRoute>
                  <ExamForm />
                </AdminRoute>
              }
            />
            <Route
              path="admin/exams/edit/:id"
              element={
                <AdminRoute>
                  <ExamForm />
                </AdminRoute>
              }
            />
            <Route
              path="admin/users"
              element={
                <AdminRoute>
                  <UserManager />
                </AdminRoute>
              }
            />
            {/* 404 */}
            <Route path="*" element={<div>404 Not Found</div>} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
