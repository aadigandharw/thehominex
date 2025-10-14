import React, { useEffect, useContext } from "react";
import "./ShopkeeperDashboard.css";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUserCircle,
  FaHistory,
  FaPhone,
  FaBoxOpen,
  FaShoppingCart,
  FaMoneyBillWave,
  FaEnvelope,
  FaTag,
} from "react-icons/fa";
import { RoleContext } from "../../context/RoleContext";

const ShopkeeperDashboard = () => {
  const navigate = useNavigate();
  const { role } = useContext(RoleContext);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("hominextUser"));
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
            <span className="dashboard-role">Role: {role || "Shopkeeper"}</span>
          </div>
        </div>

        {/* Welcome */}
        <motion.h1
          className="dashboard-welcome"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Welcome back, {user?.name} 🛍️
        </motion.h1>
        <p className="dashboard-subtext">
          Manage your products, orders, and sales efficiently with Hominex.
        </p>

        {/* Actions */}
        <div className="dashboard-actions">
          <Link to="/" className="dashboard-btn">
            🏠 Home
          </Link>
          <Link to="/inventory" className="dashboard-btn">
            📦 Manage Inventory
          </Link>
          <Link to="/orders" className="dashboard-btn">
            🛒 View Orders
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
            <FaBoxOpen className="stat-icon" />
            <h4>Products Listed</h4>
            <p>120</p>
          </div>
          <div className="stat-card">
            <FaShoppingCart className="stat-icon" />
            <h4>Orders This Week</h4>
            <p>35</p>
          </div>
          <div className="stat-card">
            <FaMoneyBillWave className="stat-icon" />
            <h4>Total Earnings</h4>
            <p>₹2,40,000</p>
          </div>
        </div>

        {/* Shopkeeper Services */}
        <div className="dashboard-services">
          <h3>🛍️ Hominex Shopkeeper Services</h3>
          <div className="services-grid">
            <div className="service-card">
              <FaBoxOpen className="service-icon" />
              <h4>Manage Inventory</h4>
              <p>Add or update stock, pricing & product details.</p>
            </div>
            <div className="service-card">
              <FaShoppingCart className="service-icon" />
              <h4>Sell to Homeowners / Contractors</h4>
              <p>Accept orders, provide quotations, and manage buyers.</p>
            </div>
            <div className="service-card">
              <FaEnvelope className="service-icon" />
              <h4>Messages & Orders</h4>
              <p>Communicate with clients and track order status.</p>
            </div>
            <div className="service-card">
              <FaMoneyBillWave className="service-icon" />
              <h4>Track Sales & Earnings</h4>
              <p>View weekly/monthly earnings & performance stats.</p>
            </div>
            <div className="service-card">
              <FaTag className="service-icon" />
              <h4>Promotions & Discounts</h4>
              <p>Create offers to boost sales and attract buyers.</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dashboard-activity">
          <h3>
            <FaHistory /> Recent Activity
          </h3>
          <ul>
            <li>✅ New order received from Delhi</li>
            <li>🔄 Updated stock for cement & bricks</li>
            <li>🆕 Message from Homeowner regarding quotation</li>
          </ul>
        </div>

        {/* Support & Plans */}
        <div className="dashboard-extras">
          <div className="plan-box">
            <h4>🔥 Current Plan: Free Tier</h4>
            <p>
              Upgrade to access premium inventory tools, analytics & priority
              orders.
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

export default ShopkeeperDashboard;
