import React, { useEffect, useContext } from "react";
import "./ContractorDashboard.css";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUserCircle,
  FaPhone,
  FaProjectDiagram,
  FaFileInvoiceDollar,
  FaUserPlus,
  FaClipboardList,
  FaUserCheck,
  FaTasks,
  FaCalculator,
  FaMoneyCheckAlt,
  FaExchangeAlt,
} from "react-icons/fa";
import { RoleContext } from "../../context/RoleContext";
import { toast } from "react-toastify";
const ContractorDashboard = () => {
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

    // ✅ Show toast message
    toast.info("You have logged out successfully 👋", {
      position: "top-center",
      autoClose: 2500,
      theme: "colored", // Hominex theme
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
        {/* Profile */}
        <div className="dashboard-profile">
          <FaUserCircle className="profile-icon" />
          <div>
            <h2>{user?.name}</h2>
            <p>{user?.email || "user@hominest.in"}</p>
            <span className="dashboard-role">Role: {role || "Contractor"}</span>
          </div>
        </div>

        {/* Welcome */}
        <motion.h1
          className="dashboard-welcome"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        style={{marginTop:-5}}>
          Welcome back, {user?.name} 👷
        </motion.h1>
        <p className="dashboard-subtext" style={{marginTop:-30}}>
          Manage your projects, workersAttendance , and AutoCalculated WorkerPayment efficiently with Hominex.
        </p>

        {/* Actions */}
        <div className="dashboard-actions">
          <Link to="/" className="dashboard-btn">
            🏠 Home
          </Link>
          {/* <Link to="/projects" className="dashboard-btn">
            📁 My Projects
          </Link>
          <Link to="/layout" className="dashboard-btn">
            🛠 View Layouts
          </Link> */}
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

        {/* Stats
        <div className="dashboard-stats">
          <div className="stat-card">
            <FaProjectDiagram className="stat-icon" />
            <h4>Active Projects</h4>
            <p>12</p>
          </div>
          <div className="stat-card">
            <FaClipboardCheck className="stat-icon" />
            <h4>Completed Projects</h4>
            <p>8</p>
          </div>
          <div className="stat-card">
            <FaMoneyBillWave className="stat-icon" />
            <h4>Total Earnings</h4>
            <p>₹1,20,000</p>
          </div>

          <div className="stat-card">
            <FaUser className="stat-icon" />
            <h4>Total Employ</h4>
            <p>₹20</p>
          </div>
        </div> */}

        {/* Contractor Services / Features */}
        <div className="dashboard-services">
          <h3>🛠 Hominex Contractor Services</h3>
          <div className="services-grid">
            <Link to="/contractor/workers" className="service-card link-card">
              <FaUserPlus className="service-icon" />
              <h4>Labour / Mistri Data</h4>
              <p>Find skilled workers and assign them to your projects.</p>
            </Link>

            <Link
              to="/contractor/project-track"
              className="service-card link-card"
            >
              <FaTasks className="service-icon" />
              <h4>Track Project Progress</h4>
              <p>Monitor all your ongoing projects with real-time updates.</p>
            </Link>

            <Link
              to="/contractor/project-NewProject"
              className="service-card link-card"
            >
              <FaProjectDiagram className="service-icon" /> {/* New Icon */}
              <h4>Add Project</h4>
              <p>
                Create a new project, assign workers, and track tasks easily.
              </p>
            </Link>

            <Link
              to="/contractor/hominexcalculator"
              className="service-card link-card"
            >
              <FaCalculator className="service-icon" />
              <h4>HominexCalculator</h4>
              <p>
                Calculate area, volume, cost, materials, labour & commissions
                easily for your projects.
              </p>
            </Link>

            <Link
              to="/contractor/employ-attendance"
              className="service-card link-card"
            >
              <FaUserCheck className="service-icon" />
              <h4>Mark Attendance</h4>
              <p>Record daily attendance of workers project-wise with ease.</p>
            </Link>

            <Link
              to="/contractor/attendance-record"
              className="service-card link-card"
            >
              <FaClipboardList className="service-icon" />
              <h4>Attendance Records</h4>
              <p>
                View, edit, and manage all attendance records of workers
                project-wise.
              </p>
            </Link>

            <Link
              to="/contractor/employ-payment"
              className="service-card link-card"
            >
              <FaMoneyCheckAlt className="service-icon" /> {/* Icon updated */}
              <h4>Employee Payment</h4> {/* Text updated */}
              <p>
                Pay your workers project-wise and track remaining amounts
                easily.
              </p>
            </Link>

            <Link
              to="/contractor/payment-record"
              className="service-card link-card"
            >
              <FaFileInvoiceDollar className="service-icon" />{" "}
              {/* Updated icon */}
              <h4>Payment Records</h4> {/* Updated text */}
              <p>
                View and manage all payment records with edit, print, and
                tracking features.
              </p>
            </Link>
          </div>
        </div>

        {/* Recent Activity
        <div className="dashboard-activity">
          <h3>
            <FaHistory /> Recent Activity
          </h3>
          <ul>
            <li>✅ Bid placed on 2BHK Renovation</li>
            <li>🔄 Updated project schedule</li>
            <li>🆕 New client message received</li>
          </ul>
        </div> */}

        {/* Support & Plans */}
        <div className="dashboard-extras">
          <div className="plan-box">
            <h4>🔥 Current Plan: Free Tier</h4>
            <p>
              Upgrade to access premium projects, AI bidding tools & smart
              features.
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

export default ContractorDashboard;
