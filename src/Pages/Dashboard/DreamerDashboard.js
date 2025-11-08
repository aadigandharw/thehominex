import React, { useEffect, useContext, useState } from "react";
import "./ContractorDashboard.css"; // same CSS
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUserCircle,
  FaPhone,
  FaLightbulb,
  FaHome,
  FaRulerCombined,
  FaHeart,
  FaClipboardList,
  FaMoneyBillWave,
  FaExchangeAlt,
  FaComments,
} from "react-icons/fa";
import { RoleContext } from "../../context/RoleContext";
import { toast } from "react-toastify";
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

const DreamerDashboard = () => {
  const navigate = useNavigate();
  const { role } = useContext(RoleContext);
  const [userPhoto, setUserPhoto] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("hominexUser"));
    if (!user) navigate("/login");
    else if (user?.name) localStorage.setItem("username", user.name);
    fetchUserPhoto();
  }, [navigate]);

  const token = localStorage.getItem("hominexAccessToken");
  const user = JSON.parse(localStorage.getItem("hominexUser"));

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
        {/* ===== PROFILE SECTION ===== */}
        <div className="dashboard-profile">
          {userPhoto ? (
            <img src={userPhoto} alt="Profile" className="profile-image" />
          ) : (
            <FaUserCircle className="profile-icon" />
          )}
          <div>
            <h2>{user?.name}</h2>
            <p>{user?.email || "user@hominest.in"}</p>
            <span className="dashboard-role">Role: {role || "Dreamer"}</span>
          </div>
        </div>

        {/* ===== WELCOME ===== */}
        <motion.h1
          className="dashboard-welcome"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ marginTop: -5 }}
        >
          Welcome back, {user?.name} 🌟
        </motion.h1>
        <p className="dashboard-subtext" style={{ marginTop: -30 }}>
          Visualize, design, and dream your perfect home layout with Hominex AI.
        </p>

        {/* ===== ACTIONS ===== */}
        <div className="dashboard-actions">
          <Link to="/" className="dashboard-btn">
            🏠 Home
          </Link>
          <Link to="/profile" className="dashboard-btn">
            👤 View Profile
          </Link>
          <Link to="/homespace" className="dashboard-btn">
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

        {/* ===== DREAMER SERVICES ===== */}
        <div className="dashboard-services">
          <h3>💫 Hominex Dreamer Services</h3>
          <div className="services-grid">
            <Link to="/layout" className="service-card link-card">
              <FaLightbulb className="service-icon" />
              <h4>AI Home Layout Generator</h4>
              <p>
                Enter your dream size and watch AI create your perfect layout.
              </p>
            </Link>

            <Link to="/explorelayout" className="service-card link-card">
              <FaHome className="service-icon" />
              <h4>Explore Layouts</h4>
              <p>Browse from curated pre-built designs and inspirations.</p>
            </Link>

            <Link to="/hominexcalculator" className="service-card link-card">
              <FaRulerCombined className="service-icon" />
              <h4>Hominex Calculator</h4>
              <p>
                Calculate area, materials, and cost estimation for your dream
                project.
              </p>
            </Link>

            <Link to="/homespace" className="service-card link-card">
              <FaComments className="service-icon" />
              <h4>Homespace Community</h4>
              <p>Share, comment & like designs from other dreamers and creators.</p>
            </Link>

            {/* <Link to="/saved-designs" className="service-card link-card">
              <FaHeart className="service-icon" />
              <h4>Saved Layouts</h4>
              <p>
                Access and manage all your saved AI-generated or liked designs.
              </p>
            </Link> */}

            {/* <Link to="/dreamer/projects" className="service-card link-card">
              <FaClipboardList className="service-icon" />
              <h4>My Dream Projects</h4>
              <p>Track progress of your ongoing home projects and plans.</p>
            </Link> */}

            {/* <Link to="/dreamer/budget-planner" className="service-card link-card">
              <FaMoneyBillWave className="service-icon" />
              <h4>Budget Planner</h4>
              <p>Plan your home budget with AI assistance and smart suggestions.</p>
            </Link> */}
          </div>
        </div>

        {/* ===== SUPPORT & PLANS ===== */}
        <div className="dashboard-extras">
          <div className="plan-box">
            <h4>🔥 Current Plan: Free Tier</h4>
            <p>
              Upgrade to unlock AI-based design export, cost prediction & AR
              visualization.
            </p>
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
            <p>Contact our support team for assistance and design advice.</p>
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

export default DreamerDashboard;
