import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaBookOpen,
  FaHistory,
  FaHeart,
  FaChartBar,
  FaFire,
  FaGraduationCap,
  FaListAlt,
  FaCrown,
  FaCog,
  FaBook as FaBookIcon,
  FaShieldAlt,
  FaHeadset,
  FaAngleLeft,
  FaAngleRight,
} from "react-icons/fa";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Alert } from "@mui/material";
import { useAuth } from "../pages/Auth/AuthContext";

const navItems = [
  {
    section: "Cá nhân",
    items: [
      { label: "Khám phá đề thi", icon: <FaBookOpen />, to: "/exams" },
      { label: "Truy cập gần đây", icon: <FaHistory />, to: "/recent" },
      { label: "Kết quả thi của tôi", icon: <FaChartBar />, to: "/results" },
      { label: "Tư vấn & hỗ trợ khách hàng", icon: <FaHeadset />, to: "/support" },
      { label: "Tài khoản của tôi ", icon: <FaUser />, to: "/profile" },
    ],
  },
  {
    section: "Quản lý",
    items: [
      { label: "Đề thi", icon: <FaListAlt />, to: "/admin/exams" },
      {
        label: "Quản lý tài khoản",
        icon: <FaGraduationCap />,
        to: "/admin/users",
      },
    ],
  },
];

const Navbar = () => {
  const location = useLocation();
  const { isAuthenticated, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [openSupport, setOpenSupport] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Lọc navItems theo quyền
  let filteredNavItems = navItems;
  if (isAdmin) {
    filteredNavItems = navItems.filter(section => section.section === 'Quản lý');
  } else {
    filteredNavItems = navItems.filter(section => section.section === 'Cá nhân');
  }

  // Tùy chỉnh click cho mục Tư vấn & hỗ trợ khách hàng
  const handleNavClick = (item) => {
    if (item.label === "Tư vấn & hỗ trợ khách hàng") {
      setOpenSupport(true);
    } else {
      navigate(item.to);
    }
  };

  return (
    <aside
      className="vh-100 bg-white shadow d-flex flex-column justify-content-between position-fixed start-0 top-0 z-3"
      style={{ width: collapsed ? "4rem" : "16rem", transition: "width 0.2s" }}
    >
      <div>
        {/* Logo */}
        <div className="d-flex align-items-center px-3 py-3">
          <img
            src="/images/logoquiz.png"
            alt="Logo"
            className="rounded-circle object-fit-contain me-2"
            style={{ width: "2rem", height: "2rem" }}
          />
          {!collapsed && <span className="fs-4 fw-bold text-primary ms-2">EduQuiz Studio</span>}
        </div>
        {/* Nút thu gọn/mở rộng */}
        <div style={{ position: "absolute", top: '50%', transform: 'translateY(-50%)', right: collapsed ? -9 : -9, zIndex: 10 }}>
          <Button
            variant="outlined"
            style={{ minWidth: '1cm', minHeight: '1cm', width: '1cm', height: '1cm', padding: 0, borderRadius: "50%", boxShadow: "0 1px 4px rgba(0,0,0,0.08)", display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}
            onClick={() => setCollapsed(c => !c)}
          >
            {collapsed ? <FaAngleRight /> : <FaAngleLeft />}
          </Button>
        </div>
        {/* Nav sections */}
        {isAuthenticated && (
          <nav
            className="flex-grow-1 px-2 py-2 overflow-auto"
            style={{ maxHeight: "calc(100vh - 120px)" }}
          >
            {filteredNavItems.map((section, idx) => (
              <div key={idx}>
                {!collapsed && section.section && (
                  <div className="text-secondary fw-semibold px-2 mb-2 mt-4 small">
                    {section.section}
                  </div>
                )}
                {section.items.map((item, i) => (
                  <div
                    key={i}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleNavClick(item)}
                    onKeyDown={e => { if (e.key === 'Enter') handleNavClick(item); }}
                    className={`d-flex align-items-center px-3 py-2 rounded mb-1 text-dark text-decoration-none ${
                      location.pathname === item.to && item.label !== "Tư vấn & hỗ trợ khách hàng"
                        ? "bg-primary bg-opacity-10 fw-bold text-primary"
                        : "hover-bg-primary-subtle"
                    }`}
                    style={{ cursor: 'pointer' }}
                  >
                    <span className="me-2">{item.icon}</span>
                    {!collapsed && item.label}
                  </div>
                ))}
              </div>
            ))}
          </nav>
        )}
      </div>
      {/* Modal hỗ trợ khách hàng */}
      <Dialog open={openSupport} onClose={() => setOpenSupport(false)}>
        <DialogTitle>Liên hệ với chúng tôi</DialogTitle>
        <DialogContent>
          <div className="mb-3">Cảm ơn bạn đã quan tâm và sử dụng ứng dụng.</div>
          <div className="mb-3">
            <span style={{ fontWeight: 500 }}>Gmail: quangtung2409@gmail.com</span>
          </div>
          <Alert severity="success" className="mt-3">
            Hãy liên hệ với chúng tôi qua Gmail để được admin hỗ trợ nhanh nhất
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenSupport(false)} color="primary" variant="contained">Đóng</Button>
        </DialogActions>
      </Dialog>
      {/* Footer và nút đăng xuất/đăng nhập chỉ hiện khi không thu gọn */}
      {!collapsed && (
        <div>
          <div className="px-3 pb-2">
            {!isAuthenticated ? (
              <Link to="/login">
                <button className="btn btn-primary w-100">Đăng nhập</button>
              </Link>
            ) : (
              <button className="btn btn-outline-danger w-100" onClick={handleLogout}>Đăng xuất</button>
            )}
          </div>
          <div className="px-3 py-2 small text-secondary border-top">
            © EduQuiz 2022 - 2025
          </div>
        </div>
      )}
    </aside>
  );
};

export default Navbar;
