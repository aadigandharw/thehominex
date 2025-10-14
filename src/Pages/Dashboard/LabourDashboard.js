import React, { useEffect, useContext } from "react";
import "./LabourDashboard.css";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUserCircle,
  FaHistory,
  FaPhone,
  FaTasks,
  FaEnvelope,
  FaMoneyBillWave,
} from "react-icons/fa";
import { RoleContext } from "../../context/RoleContext";

const LabourDashboard = () => {
  const navigate = useNavigate();
  const { role } = useContext(RoleContext);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("hominexUser"));
    if (!user) navigate("/login");
    else if (user?.name) localStorage.setItem("username", user.name);
  }, [navigate]);

  const user = JSON.parse(localStorage.getItem("hominexUser"));

  const handleLogout = () => {
    // ✅ Remove all keys stored during login
    localStorage.removeItem("hominexAccessToken");
    localStorage.removeItem("hominexRefreshToken");
    localStorage.removeItem("hominexUser");
    localStorage.removeItem("hominexLoggedIn");
    localStorage.removeItem("userRole"); // agar tu role bhi store kar raha hai
    localStorage.removeItem("username");
    localStorage.removeItem("hominexRoleChosen");
    
    // ✅ Redirect to login page
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        {/* Profile */}
        <div className="dashboard-profile">
          <FaUserCircle className="profile-icon" />
          <div>
            <h2>{user?.name}</h2>
            <p>{user?.email || "user@hominest.in"}</p>
            <span className="dashboard-role">
              Role: {role || "Labour / Mistri"}
            </span>
          </div>
        </div>

        {/* Welcome */}
        <motion.h1
          className="dashboard-welcome"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Welcome back, {user?.name} 👩‍🏭
        </motion.h1>
        <p className="dashboard-subtext">
          Find work, manage tasks, and track earnings efficiently.
        </p>

        {/* Actions */}
        <div className="dashboard-actions">
          <Link to="/" className="dashboard-btn">
            🏠 Home
          </Link>
          <Link to="/jobs" className="dashboard-btn">
            🛠 View Work Opportunities
          </Link>
          <Link to="/profile" className="dashboard-btn">
            👤 View Profile
          </Link>
          <button className="dashboard-btn logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>

        {/* Stats */}
        <div className="dashboard-stats">
          <div className="stat-card">
            <FaTasks className="stat-icon" />
            <h4>Tasks This Week</h4>
            <p>6</p>
          </div>
          <div className="stat-card">
            <FaMoneyBillWave className="stat-icon" />
            <h4>Earnings</h4>
            <p>₹12,000</p>
          </div>
        </div>

        {/* Labour Services */}
        <div className="dashboard-services">
          <h3>🛠 Hominex Labour Services</h3>
          <div className="services-grid">
            <div className="service-card">
              <FaTasks className="service-icon" />
              <h4>View Work Opportunities</h4>
              <p>See all daily jobs posted by homeowners and contractors.</p>
            </div>
            <div className="service-card">
              <FaTasks className="service-icon" />
              <h4>Accept / Complete Tasks</h4>
              <p>Take jobs and mark them complete as you progress.</p>
            </div>
            <div className="service-card">
              <FaEnvelope className="service-icon" />
              <h4>Messages</h4>
              <p>Communicate with clients for task details or instructions.</p>
            </div>
            <div className="service-card">
              <FaMoneyBillWave className="service-icon" />
              <h4>Earnings & Payments</h4>
              <p>Track daily/weekly income from tasks completed.</p>
            </div>
            <div className="service-card">
              <FaUserCircle className="service-icon" />
              <h4>Profile & Skills</h4>
              <p>Update your skillset and showcase past work experience.</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dashboard-activity">
          <h3>
            <FaHistory /> Recent Activity
          </h3>
          <ul>
            <li>✅ Completed painting job at Delhi site</li>
            <li>🔄 Accepted masonry task in Mumbai</li>
            <li>🆕 Message from contractor regarding task schedule</li>
          </ul>
        </div>

        {/* Support & Plans */}
        <div className="dashboard-extras">
          <div className="plan-box">
            <h4>🔥 Current Plan: Free Tier</h4>
            <p>Upgrade to access premium work, priority tasks & analytics.</p>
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
            <p>Contact our support team for assistance.</p>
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

export default LabourDashboard;
