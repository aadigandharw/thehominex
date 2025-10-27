import React, { useEffect, useContext } from "react";
import "./HomeOwnerDashboard.css";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaUserCircle, FaHistory, FaPhone, FaExchangeAlt } from "react-icons/fa";
import { RoleContext } from "../../context/RoleContext"; // 👈 role from context

const HomeOwnerDashboard = () => {
  const navigate = useNavigate();
  const { role, setRole } = useContext(RoleContext);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("hominexUser"));
    if (!user) {
      navigate("/login");
    } else {
      if (user?.name) {
        localStorage.setItem("username", user.name);
      }
    }
  }, [navigate]);

  const user = JSON.parse(localStorage.getItem("hominexUser"));

  const handleLogout = () => {
    localStorage.removeItem("hominexAccessToken");
    localStorage.removeItem("hominexRefreshToken");
    localStorage.removeItem("hominexUser");
    localStorage.removeItem("hominexLoggedIn");
    localStorage.removeItem("userRole");
    localStorage.removeItem("username");
    localStorage.removeItem("hominexRoleChosen");    

    // setRole(null); // reset context
    navigate("/login");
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
        {/* Profile */}
        <div className="dashboard-profile">
          <FaUserCircle className="profile-icon" />
          <div>
            <h2>{user?.name}</h2>
            <p>{user?.email || "user@hominest.in"}</p>
            <span className="dashboard-role">Role: {role || "Homeowner"}</span>
          </div>
        </div>

        {/* Welcome Message */}
        <motion.h1
          className="dashboard-welcome"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{marginTop:-5}}
        >
          Welcome back, {user?.name} 👨
        </motion.h1>

        <p className="dashboard-subtext" style={{marginTop:-30}}>
          Manage your layouts, track activity, and explore new designs.
        </p>

        {/* Actions */}
        <div className="dashboard-actions">
          <Link to="/" className="dashboard-btn">
            🏠 Home
          </Link>
          <Link to="/layout" className="dashboard-btn">
            🛠 Generate New Layout
          </Link>
          <Link to="/projects" className="dashboard-btn">
            📁 My Projects
          </Link>
          <Link to="/profile" className="dashboard-btn">
            👤 View Profile
          </Link>

          {/* ✅ Switch / Update Role */}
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

        {/* Stats */}
        <div className="dashboard-stats">
          <div className="stat-card">
            <h4>📊 Layouts Generated</h4>
            <p>3 this week</p>
          </div>
          <div className="stat-card">
            <h4>📐 Avg. Area</h4>
            <p>1000 sq. ft</p>
          </div>
          <div className="stat-card">
            <h4>🏠 Top Layout</h4>
            <p>2BHK Modern</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dashboard-activity">
          <h3>
            <FaHistory /> Recent Activity
          </h3>
          <ul>
            <li>✅ Generated 3BHK Layout - 29 July</li>
            <li>🔄 Modified 2BHK Layout - 28 July</li>
            <li>🆕 Signed up - 25 July</li>
          </ul>
        </div>

        {/* Plans / Support */}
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
