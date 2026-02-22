import React, { useEffect, useState } from "react";
import "./Header.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import MoreDropdown from "./MoreDropdown";
import { UserOutlined } from "@ant-design/icons";


const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("hominexLoggedIn");
    const savedRole = localStorage.getItem("userRole");
    setIsLoggedIn(!!user);
    setRole(savedRole);
  }, [location]);

  const handleDashboardRedirect = () => {
    if (role) {
      navigate("/dashboard-router");
    } else {
      navigate("/choose-role");
    }
  };

  const closeAllMenus = () => {
    setMenuOpen(false);
  };

  return (
    <header className="hominex-header">
      {/* Logo */}
      <div className="hominex-logo" onClick={handleDashboardRedirect}>
        <img src="/HeaderLogo.png" alt="Hominex Logo" className="hominex-logo-img" />
        <span className="hominex-logo-text" style={{ marginLeft: -10 }}>Hominex</span>
      </div>

      {/* Hamburger for mobile */}
      <div className="hominex-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <i className={menuOpen ? "fas fa-times" : "fas fa-bars"}></i>
      </div>

      {/* Navbar Links */}
      <div className={`hominex-nav-links ${menuOpen ? "active" : ""}`}>
        <div className="hominex-nav-item">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <i className="fas fa-home"></i> Home
          </Link>
        </div>
        <div className="hominex-nav-item">
          <Link to="/about" onClick={() => setMenuOpen(false)}>
            <i className="fas fa-info-circle"></i> About
          </Link>
        </div>
        {/* <div className="hominex-nav-item">
          <Link to="/layout" onClick={() => setMenuOpen(false)}>
            <i className="fas fa-ruler-combined"></i> LayoutGenerator
          </Link>
        </div> */}
        {/* <div className="hominex-nav-item">
          <Link to="/homespace" onClick={() => setMenuOpen(false)}>
            <i className="fas fa-users"></i> Homespace
          </Link>
        </div>
        <div className="hominex-nav-item">
          <Link to="/founder" onClick={() => setMenuOpen(false)}>
            <i className="fas fa-user-tie"></i> Founder
          </Link>
        </div> */}
        <div className="hominex-nav-item">
          <Link to="/howitworks" style={{ color: "white" }}>
                    <i className="fas fa-cogs"></i> How It Works
          </Link>
        </div>

        <div className="hominex-nav-item">
        <Link to="/features" style={{ color: "white" }}>
          <i className="fas fa-star"></i> Features
        </Link>
        </div>

        <div className="hominex-nav-item">
        <Link to="/feedBack" style={{ color: "white" }}>
          <i className="fas fa-paper-plane"></i>
          FeedBack
        </Link>
        </div>

        {/* More Dropdown */}
        <MoreDropdown onItemClick={closeAllMenus} />

        {/* Mobile Login / Dashboard */}
        <div className="hominex-mobile-login">
          <button
            onClick={() => {
              if (isLoggedIn) handleDashboardRedirect();
              else navigate("/login");
              setMenuOpen(false);
            }}
            className="hominex-login-btn"
          >
            {isLoggedIn ? <UserOutlined className="hominex-user-icon" /> : "Login"}
          </button>
        </div>
      </div>

      {/* Desktop Login / Dashboard */}
      <div className="hominex-desktop-login">
        <button
          onClick={isLoggedIn ? handleDashboardRedirect : () => navigate("/login")}
          className="hominex-login-btn"
        >
          {isLoggedIn ? <UserOutlined className="hominex-user-icon" /> : "Login"}
        </button>
      </div>
    </header>
  );
};

export default Header;
