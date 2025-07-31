// src/components/Dashboard/Dashboard.jsx
import React, { useEffect } from 'react';
import './Dashboard.css';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('hominexUser'));
    if (!user) {
      navigate('/login');
    }
  }, [navigate]);

  const user = JSON.parse(localStorage.getItem('hominexUser'));

  const handleLogout = () => {
    localStorage.removeItem('hominexUser');
    navigate('/login');
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <motion.h1 
          className="dashboard-welcome"
          initial={{ opacity: 0, y: -30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }}>
          Welcome, {user?.name} 👋
        </motion.h1>

        <p className="dashboard-subtext">
          You're now on your personal dashboard. Start generating layouts or explore your projects.
        </p>

        <div className="dashboard-actions">
          <button className="dashboard-btn"> 🛠 <Link to='/layout'style={{color:"white",textDecoration:"none"}} > Generate New Layout</Link> </button>
          <button className="dashboard-btn">📁 My Projects</button>
          <button className="dashboard-btn logout-btn" onClick={handleLogout}>🚪 Logout</button>
        </div>

        <div className="dashboard-static">
          <h3>🔍 Quick Overview</h3>
          <ul>
            <li>✅ 3 Projects generated this week</li>
            <li>📐 1000 sq. ft average size</li>
            <li>🎯 Most used layout: 2BHK Modern</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
