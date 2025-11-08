import React, { useEffect, useContext, useState } from "react";
import "./HomeOwnerDashboard.css";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUserCircle,
  FaHistory,
  FaPhone,
  FaExchangeAlt,
  FaHome,
  FaCalculator,
  FaCube,
  FaFolderOpen,
  FaTools,
  FaLightbulb,
  FaFilePdf,
  FaHeadset,
} from "react-icons/fa";
import { RoleContext } from "../../context/RoleContext";
import { toast } from "react-toastify";
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

const HomeOwnerDashboard = () => {
  const navigate = useNavigate();
  const { role, setRole } = useContext(RoleContext);
  const [userPhoto, setUserPhoto] = useState(null);

  const token = localStorage.getItem("hominexAccessToken");
  const user = JSON.parse(localStorage.getItem("hominexUser"));

  useEffect(() => {
    if (!user) navigate("/login");
    else if (user?.name) localStorage.setItem("username", user.name);
    fetchUserPhoto();
  }, [navigate]);

  // ✅ Fetch Profile Image
  const fetchUserPhoto = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/user/photo/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data?.profile_image) {
        setUserPhoto(`${BASE_URL}${res.data.profile_image}`);
      }
    } catch (err) {
      console.error("Error fetching profile photo:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("hominexAccessToken");
    localStorage.removeItem("hominexRefreshToken");
    localStorage.removeItem("hominexUser");
    localStorage.removeItem("hominexLoggedIn");
    localStorage.removeItem("userRole");
    localStorage.removeItem("username");
    localStorage.removeItem("hominexRoleChosen");

    toast.info("You have logged out successfully 👋", {
      position: "top-center",
      autoClose: 2500,
      theme: "colored",
    });

    setTimeout(() => {
      navigate("/login");
    }, 1200);
  };

  const handleSwitchRole = () => {
    alert("⚡ Upgrade to Premium to switch roles!");
    localStorage.removeItem("userRole");
    localStorage.removeItem("hominexRoleChosen");
    navigate("/choose-role");
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        {/* ===== Profile ===== */}
        <div className="dashboard-profile">
          {userPhoto ? (
            <img src={userPhoto} alt="Profile" className="profile-image" />
          ) : (
            <FaUserCircle className="profile-icon" />
          )}
          <div>
            <h2>{user?.name}</h2>
            <p>{user?.email || "user@hominest.in"}</p>
            <span className="dashboard-role">Role: {role || "Homeowner"}</span>
          </div>
        </div>

        {/* ===== Welcome Message ===== */}
        <motion.h1
          className="dashboard-welcome"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ marginTop: -5 }}
        >
          Welcome back, {user?.name} 👨
        </motion.h1>

        <p className="dashboard-subtext" style={{ marginTop: -30 }}>
          Manage your layouts, track activity, and explore new designs.
        </p>

        {/* ===== Actions ===== */}
        <div className="dashboard-actions">
          <Link to="/" className="dashboard-btn">
            🏠 Home
          </Link>
          <Link to="/profile" className="dashboard-btn">
            👤 View Profile
          </Link>
          <Link to ="/homespace" className="dashboard-btn">
            🌍 Homespace
          </Link>
          

          <button
            className="dashboard-btn switch-role-btn"
            onClick={handleSwitchRole}
            title="Switch Role (Premium)"
          >
            <FaExchangeAlt style={{ marginRight: "6px" }} />
            Switch Role
          </button>

          <button className="dashboard-btn logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>

        {/* ===== Homeowner Services ===== */}
        <div className="dashboard-services">
          <h3>💡 Hominex Homeowner Services</h3>
          <div className="services-grid">
            <Link to="/layout" className="service-card link-card">
              <FaHome className="service-icon" />
              <h4>Layout Generator</h4>
              <p>Generate custom home designs with AI precision.</p>
            </Link>

            <Link to="/hominexcalculator" className="service-card link-card">
              <FaCalculator className="service-icon" />
              <h4>Hominex Calculator</h4>
              <p>Get transparent cost breakdowns for your layouts. Calculate Everything With The Healp Of AI.</p>
            </Link>

            <Link to="/preview-3d" className="service-card link-card">
              <FaCube className="service-icon" />
              <h4>3D View Preview</h4>
              <p>Visualize your dream home in realistic 3D render.</p>
            </Link>

            <Link to="/projects" className="service-card link-card">
              <FaFolderOpen className="service-icon" />
              <h4>My Projects</h4>
              <p>Save, manage, and revisit all your generated layouts.</p>
            </Link>

            {/* <Link to="/smart-tools" className="service-card link-card">
              <FaTools className="service-icon" />
              <h4>Smart Calculators</h4>
              <p>Access tools for cost, area, labour, and materials.</p>
            </Link> */}

            <Link to="/exploreLayout" className="service-card link-card">
              <FaLightbulb className="service-icon" />
              <h4>Pre-made Layouts</h4>
              <p>Explore beautiful sample layouts for inspiration.</p>
            </Link>

            <Link to="/report-download" className="service-card link-card">
              <FaFilePdf className="service-icon" />
              <h4>Download Reports</h4>
              <p>Export layouts and costs in PDF for offline reference.</p>
            </Link>
{/* 
            <Link to="/support" className="service-card link-card">
              <FaHeadset className="service-icon" />
              <h4>Contact Support</h4>
              <p>Get expert help from the Hominex support team.</p>
            </Link> */}
          </div>
        </div>

        {/* ===== Extras ===== */}
        <div className="dashboard-extras">
          <div className="plan-box">
            <h4>🔥 Current Plan: Free Tier</h4>
            <p>Upgrade to access premium layouts & AI smart tools.</p>
            <button className="upgrade-btn">
              <Link
                to="/plans"
                style={{ color: "white", textDecoration: "none" }}
              >
                Upgrade Now
              </Link>
            </button>
          </div>

          <div className="support-box">
            <h4>
              <FaPhone /> Need Help?
            </h4>
            <p>Contact our team for support or feedback.</p>
            <button className="support-btn">
              <Link
                to="/support"
                style={{ color: "white", textDecoration: "none" }}
              >
                Contact Support
              </Link>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeOwnerDashboard;
