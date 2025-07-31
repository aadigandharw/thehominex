import React from 'react';
import './Profile.css';
import { FaUserCircle, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCrown, FaEdit, FaStar, FaRegCalendarAlt } from 'react-icons/fa';

const Profile = () => {
  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <FaUserCircle className="profile-avatar" />
          <div>
            <h2 className="profile-name">Aditya Gandharv</h2>
            <p className="profile-role"><FaCrown /> Premium User</p>
          </div>
          <button className="edit-profile-btn">
            <FaEdit /> Edit Profile
          </button>
        </div>

        <div className="profile-info-section">
          <h3>Personal Information</h3>
          <div className="profile-details">
            <p><FaEnvelope /> aditya@example.com</p>
            <p><FaPhone /> +91 98765 43210</p>
            <p><FaMapMarkerAlt /> Indore, MP, India</p>
            <p><FaRegCalendarAlt /> Joined: Jan 2024</p>
          </div>
        </div>

        <div className="profile-plan-section">
          <h3>Current Plan</h3>
          <div className="plan-card">
            <h4>Premium</h4>
            <p>Unlimited Layout Generations</p>
            <p>Priority Support</p>
            <p>WhatsApp Bot Access</p>
            <button className="manage-plan-btn">Manage Plan</button>
          </div>
        </div>

        <div className="profile-feature-section">
          <h3>Special Features</h3>
          <div className="features-grid">
            <div className="feature-card">
              <FaStar className="feature-icon" />
              <h4>Saved Layouts</h4>
              <p>All your generated layouts are auto-saved and accessible anytime.</p>
            </div>
            <div className="feature-card">
              <FaUserCircle className="feature-icon" />
              <h4>Personalized Suggestions</h4>
              <p>Get AI-powered suggestions based on your profile.</p>
            </div>
            <div className="feature-card">
              <FaCrown className="feature-icon" />
              <h4>Priority Generation</h4>
              <p>Faster processing for premium users like you.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
