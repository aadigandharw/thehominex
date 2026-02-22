import React, { useEffect, useContext, useState } from "react";
import "./LabourDashboard.css";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUserCircle,
  FaClipboardList,
  FaFileInvoiceDollar,
  FaExchangeAlt,
  FaPhone,
} from "react-icons/fa";
import { RoleContext } from "../../context/RoleContext";
import axios from "axios";
import { toast } from "react-toastify";

// const BASE_URL = "http://127.0.0.1:8000";
const BASE_URL = "https://hominex-be-1.onrender.com";

const LabourDashboard = () => {
  const navigate = useNavigate();
  const { role } = useContext(RoleContext);
  const [employeeId, setEmployeeId] = useState("");
  const [isIdSaved, setIsIdSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userPhoto, setUserPhoto] = useState(null);

  const token = localStorage.getItem("hominexAccessToken");
  const user = JSON.parse(localStorage.getItem("hominexUser"));

  useEffect(() => {
    if (!user) navigate("/login");
    else if (user?.name) localStorage.setItem("username", user.name);
    fetchEmployeeId();
    fetchUserPhoto();
  }, []);

  // ✅ Fetch Profile Photo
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

  // ✅ Fetch Employee ID from Backend
  const fetchEmployeeId = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/labour-mistri/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 200 && res.data?.employee_id) {
        setEmployeeId(res.data.employee_id);
        setIsIdSaved(true);
      }
    } catch (err) {
      console.log("No ID found or not logged in yet");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Save Employee ID (POST)
  const handleSaveId = async () => {
    if (!employeeId.trim()) {
      alert("⚠️ Please enter your Employee ID first!");
      return;
    }
    try {
      const res = await axios.post(
        `${BASE_URL}/labour-mistri/`,
        { employee_id: employeeId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.status === 201) {
        alert(`✅ Employee ID "${employeeId}" saved successfully!`);
        setIsIdSaved(true);
      }
    } catch (err) {
      alert(err.response?.data?.error || "Failed to save ID");
    }
  };

  // ✅ Change Employee ID (PATCH)
  const handleChangeId = async () => {
    const newId = prompt("Enter new Employee ID:");
    if (!newId) return;
    try {
      const res = await axios.patch(
        `${BASE_URL}/labour-mistri/`,
        { employee_id: newId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.status === 200) {
        setEmployeeId(newId);
        alert("✅ Employee ID updated successfully!");
      }
    } catch (err) {
      alert(err.response?.data?.error || "Failed to update ID");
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

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        {/* ===== Profile Section ===== */}
        <div className="dashboard-profile">
          {userPhoto ? (
            <img src={userPhoto} alt="Profile" className="profile-image" />
          ) : (
            <FaUserCircle className="profile-icon" />
          )}
          <div>
            <h2>{user?.name}</h2>
            <p>{user?.email || "user@hominest.in"}</p>
            <span className="dashboard-role">
              Role: {role || "Labour / Mistri"}
            </span>
          </div>
        </div>

        {/* ===== Welcome ===== */}
        <motion.h1
          className="dashboard-welcome"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Welcome back, {user?.name} 👷
        </motion.h1>

        <p className="dashboard-subtext" style={{ marginTop: -12 }}>
          See your Attendance & Payment uploaded by your Contractor.
        </p>

        {/* ✨ Employee ID Section */}
        <div className="employee-id-mini-box">
          {!isIdSaved ? (
            <>
              <input
                type="text"
                placeholder="Enter your Employee ID..."
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                className="employee-mini-input"
              />
              <button onClick={handleSaveId} className="employee-mini-btn">
                Save ID
              </button>
            </>
          ) : (
            <>
              <p className="employee-id-text">
                Employee ID: <strong>{employeeId}</strong>
              </p>
              <button onClick={handleChangeId} className="employee-mini-btn">
                Change Employee ID
              </button>
            </>
          )}
        </div>

        {/* ===== Actions ===== */}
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
          >
            <FaExchangeAlt style={{ marginRight: "6px" }} />
            Switch Role
          </button> */}
          <button className="dashboard-btn logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>

        {/* ===== Labour Services ===== */}
        <div className="dashboard-services">
          <h3>🛠 Hominex Labour Services</h3>
          <div className="services-grid">
            <Link
              to="/employee/AttendanceList"
              className="service-card link-card"
            >
              <FaClipboardList className="service-icon" />
              <h4>View Attendance Record</h4>
              <p>See all daily uploaded Attendance by Contractor.</p>
            </Link>
            <Link to="/employee/PaymentList" className="service-card link-card">
              <FaFileInvoiceDollar className="service-icon" />
              <h4>View Payment Record</h4>
              <p>See all Payment Records uploaded by your Contractor.</p>
            </Link>
          </div>
        </div>

        {/* ===== Support ===== */}
        {/* <div className="dashboard-extras">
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
        </div> */}
      </div>
    </div>
  );
};

export default LabourDashboard;
