import React, { useEffect, useContext } from "react";
import "./PainterDashboard.css";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUserCircle,
  FaHistory,
  FaPhone,
  FaBrush,
  FaTasks,
  FaEnvelope,
  FaMoneyBillWave,
} from "react-icons/fa";
import { RoleContext } from "../../context/RoleContext";

const PainterDashboard = () => {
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
            <span className="dashboard-role">Role: {role || "Painter"}</span>
          </div>
        </div>

        {/* Welcome */}
        <motion.h1
          className="dashboard-welcome"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Welcome back, {user?.name} 🎨
        </motion.h1>
        <p className="dashboard-subtext">
          Find painting jobs, manage tasks, and track earnings efficiently.
        </p>

        {/* Actions */}
        <div className="dashboard-actions">
          <Link to="/" className="dashboard-btn">
            🏠 Home
          </Link>
          <Link to="/jobs" className="dashboard-btn">
            🖌 View Painting Jobs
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
            <h4>Jobs This Week</h4>
            <p>5</p>
          </div>
          <div className="stat-card">
            <FaMoneyBillWave className="stat-icon" />
            <h4>Earnings</h4>
            <p>₹15,000</p>
          </div>
        </div>

        {/* Painter Services */}
        <div className="dashboard-services">
          <h3>🎨 Hominex Painter Services</h3>
          <div className="services-grid">
            <div className="service-card">
              <FaBrush className="service-icon" />
              <h4>View Painting Jobs</h4>
              <p>See all available painting tasks posted by clients.</p>
            </div>
            <div className="service-card">
              <FaTasks className="service-icon" />
              <h4>Apply / Accept Jobs</h4>
              <p>Bid or accept tasks and manage your schedule.</p>
            </div>
            <div className="service-card">
              <FaEnvelope className="service-icon" />
              <h4>Messages</h4>
              <p>Communicate with homeowners and contractors for clarity.</p>
            </div>
            <div className="service-card">
              <FaMoneyBillWave className="service-icon" />
              <h4>Earnings & Payments</h4>
              <p>Track your payments and job income efficiently.</p>
            </div>
            <div className="service-card">
              <FaUserCircle className="service-icon" />
              <h4>Profile & Portfolio</h4>
              <p>Showcase your skills and past projects to attract clients.</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dashboard-activity">
          <h3>
            <FaHistory /> Recent Activity
          </h3>
          <ul>
            <li>✅ Accepted painting job in Delhi</li>
            <li>🔄 Updated portfolio with 3BHK villa</li>
            <li>🆕 Message from homeowner regarding color options</li>
          </ul>
        </div>

        {/* Support & Plans */}
        <div className="dashboard-extras">
          <div className="plan-box">
            <h4>🔥 Current Plan: Free Tier</h4>
            <p>Upgrade to get premium jobs, priority listings & analytics.</p>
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

export default PainterDashboard;
