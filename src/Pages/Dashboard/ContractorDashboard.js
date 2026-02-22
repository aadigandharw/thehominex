import React, { useEffect, useContext, useState } from "react";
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
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

const ContractorDashboard = () => {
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

  // ✅ Fetch Profile Photo from backend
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
            <span className="dashboard-role">Role: {role || "Contractor"}</span>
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
          Welcome back, {user?.name} 👷
        </motion.h1>
        <p className="dashboard-subtext" style={{ marginTop: -30 }}>
          Manage your projects, workersAttendance, and AutoCalculated
          WorkerPayment efficiently with Hominex.
        </p>

        {/* ===== ACTIONS ===== */}
        <div className="dashboard-actions">
          <Link to="/" className="dashboard-btn">
            🏠 Home
          </Link>
          {/* <Link to="/profile" className="dashboard-btn">
            👤 View Profile
          </Link> */}

          {/* <Link to="/homespace" className="dashboard-btn">
            🌍 Homespace
          </Link> */}
          {/* <button
            className="dashboard-btn switch-role-btn"
            onClick={handleSwitchRole}
            title="Switch Role (Premium)"
          >
            <FaExchangeAlt style={{ marginRight: "6px" }} />
            Switch Role
          </button> */}
          <button className="dashboard-btn logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>

        {/* ===== SERVICES ===== */}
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
              <FaProjectDiagram className="service-icon" />
              <h4>Add Project</h4>
              <p>
                Create a new project, assign workers, and track tasks easily.
              </p>
            </Link>

            <Link
              to="/hominexcalculator"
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
              <FaMoneyCheckAlt className="service-icon" />
              <h4>Employee Payment</h4>
              <p>
                Pay your workers project-wise and track remaining amounts
                easily.
              </p>
            </Link>

            <Link
              to="/contractor/payment-record"
              className="service-card link-card"
            >
              <FaFileInvoiceDollar className="service-icon" />
              <h4>Payment Records</h4>
              <p>
                View and manage all payment records with edit, print, and
                tracking features.
              </p>
            </Link>
          </div>
        </div>

        {/* ===== SUPPORT & PLANS ===== */}
        {/* <div className="dashboard-extras">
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
        </div> */}
      </div>
    </div>
  );
};

export default ContractorDashboard;
