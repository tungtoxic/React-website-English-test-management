import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Navbar";

const Layout = ({ theme = "light", toggleTheme }) => {
  return (
    <div className="bg-light min-vh-100">
      <Header theme={theme} toggleTheme={toggleTheme} sidebarMode />
      <div style={{ paddingLeft: '16rem' }}>
        <main className="flex-grow-1 px-3 py-3 px-md-4 py-md-4">
          <Outlet />
        </main>
        <footer className="bg-dark text-white py-2 text-center">
          <p>© 2025 Thi Trắc Nghiệm Tiếng Anh</p>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
