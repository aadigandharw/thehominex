import React, { useState } from 'react';
import './Profile.css';
import {
  FaUserCircle, FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaCrown, FaEdit, FaSave, FaRegCalendarAlt , FaStar
} from 'react-icons/fa';

const Profile = () => {
  const storedUser = JSON.parse(localStorage.getItem('hominestUser')) || {};
  const storedImage = localStorage.getItem('profileImage');

  const [isEditing, setIsEditing] = useState(false);
  const [mobile, setMobile] = useState(storedUser.mobile || '');
  const [location, setLocation] = useState(storedUser.location || '');
  const [profileImage, setProfileImage] = useState(storedImage || null);

  const name = storedUser?.name || "Guest User";
  const email = storedUser?.email || "user@hominest.in";

  const handleSave = () => {
    const updatedUser = { ...storedUser, mobile, location };
    localStorage.setItem('hominestUser', JSON.stringify(updatedUser));
    setIsEditing(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileImage(reader.result);
      localStorage.setItem('profileImage', reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="profile-page">
      <div className="profile-container">

        {/* ===== PROFILE HEADER ===== */}
        <div className="profile-header">
          <div className="profile-avatar-wrapper">
            {profileImage ? (
              <img src={profileImage} alt="Profile" className="profile-avatar" />
            ) : (
              <FaUserCircle className="profile-avatar" />
            )}
            <label className="upload-btn">
              Upload
              <input type="file" accept="image/*" onChange={handleImageUpload} />
            </label>
          </div>

          <div className="profile-header-text">
            <h2 className="profile-name">{name}</h2>
            <p className="profile-role"><FaCrown /> Premium User</p>
          </div>

          <button
            className="edit-profile-btn"
            onClick={() => {
              if (isEditing) handleSave();
              else setIsEditing(true);
            }}
          >
            {isEditing ? <><FaSave /> Save</> : <><FaEdit /> Edit Profile</>}
          </button>
        </div>

        {/* ===== PERSONAL INFORMATION ===== */}
        <div className="improved-info">
          <h3>Personal Information</h3>
          <div className="info-card-grid">
            <div className="info-item">
              <p className="label">Email</p>
              <p className="value"><FaEnvelope /> {email}</p>
            </div>

            <div className="info-item">
              <p className="label">Mobile Number</p>
              {isEditing ? (
                <input
                  type="text"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                />
              ) : (
                <p className="value"><FaPhone /> {mobile ? `+91 ${mobile}` : "+91 ***** *****"}</p>
              )}
            </div>

            <div className="info-item">
              <p className="label">Location</p>
              {isEditing ? (
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Your City, State"
                />
              ) : (
                <p className="value"><FaMapMarkerAlt /> {location || "Indore, MP, India"}</p>
              )}
            </div>

            <div className="info-item">
              <p className="label">Joined</p>
              <p className="value"><FaRegCalendarAlt /> Jan 2024</p>
            </div>
          </div>
        </div>

        {/* ===== PLAN SECTION ===== */}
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

        {/* ===== FEATURES SECTION ===== */}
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
