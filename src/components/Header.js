import React from "react";
import { FaSearch } from "react-icons/fa";

const Header = () => {
  return (
    <header
      className="w-100 bg-white shadow d-flex align-items-center px-4 position-fixed top-0 start-0 z-3"
      style={{ height: "4rem", marginLeft: "16rem" }}
    >
      {/* Logo nhỏ bên trái */}
      <div className="d-flex align-items-center min-vw-max">
        <img
          src="/images/logoquiz.png"
          alt="Logo"
          className="rounded-circle object-fit-contain me-2"
          style={{ width: "2rem", height: "2rem" }}
        />
        <span className="fs-5 fw-bold text-primary d-none d-md-block">
          EduQuiz Studio
        </span>
      </div>
      
    </header>
  );
};

export default Header;
