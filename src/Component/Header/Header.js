import React, { useEffect, useState } from "react";
import "./Header.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import MoreDropdown from "./MoreDropdown";
import { FaThLarge } from "react-icons/fa";
import { UserOutlined } from "@ant-design/icons"; // ✅ Ant Design user icon

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("hominestUser");
    setIsLoggedIn(!!user);
  }, [location]);

  const handleDashboardRedirect = () => {
    navigate("/dashboard");
  };

  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
  <img src="/HeaderLogo.png"  alt="Hominest Logo" className="logo-img" />
  <span className="logo-text">Hominest</span>
</div>

      {/* Navbar Links */}
      <div className="nav-item">
        <Link to="/">
          <i className="fas fa-home"></i> Home
        </Link>
      </div>

      <div className="nav-item">
        <Link to="/about">
          <i className="fas fa-info-circle"></i> About
        </Link>
      </div>

      <div className="nav-item">
        <Link to="/layout">
          <i className="fas fa-ruler-combined"></i> Layouts
        </Link>
      </div>

      <div className="nav-item">
        <Link to="/pricing">
          <i className="fas fa-dollar-sign"></i> Pricing
        </Link>
      </div>

      <div className="nav-item">
        <Link to="/contact">
          <i className="fas fa-phone"></i> Contact
        </Link>
      </div>

      {/* More Dropdown */}
      <MoreDropdown />

      {/* Login or Dashboard Icon */}
      <div className="login-btn">
        {isLoggedIn ? (
          <button
            onClick={handleDashboardRedirect}
            className="dashboard-icon-btn"
            title="Go to Dashboard"
          >
            <UserOutlined className="user-icon" />
          </button>
        ) : (
          <Link to="/login" style={{ textDecoration: "none" }}>
            Login
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
