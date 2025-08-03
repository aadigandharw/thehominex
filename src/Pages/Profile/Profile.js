import React, { useState, useEffect } from 'react';
import './Profile.css';
import {
  FaUserCircle, FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaCrown, FaEdit, FaStar, FaRegCalendarAlt, FaSave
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

        {/* --- Profile Header --- */}
        <div className="profile-header">
          {
            profileImage ? (
              <img src={profileImage} alt="Profile" className="profile-avatar" />
            ) : (
              <FaUserCircle className="profile-avatar" />
            )
          }
          <div>
            <h2 className="profile-name">{name}</h2>
            <p className="profile-role"><FaCrown /> Premium User</p>
          </div>

          <button className="edit-profile-btn" onClick={() => {
            if (isEditing) handleSave();
            else setIsEditing(true);
          }}>
            {isEditing ? <><FaSave /> Save</> : <><FaEdit /> Edit Profile</>}
          </button>
        </div>

        {/* --- Image Upload --- */}
        <div className="profile-upload">
          <input type="file" accept="image/*" onChange={handleImageUpload} />
        </div>

        {/* --- Info --- */}
        <div className="profile-info-section">
          <h3>Personal Information</h3>
          <div className="profile-details">
            <p><FaEnvelope /> {email}</p>

            <p>
              <FaPhone /> {isEditing ? (
                <input
                  type="text"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                />
              ) : (
                mobile ? `+91 ${mobile}` : "+91 ***** *****"
              )}
            </p>

            <p>
              <FaMapMarkerAlt /> {isEditing ? (
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Your City, State"
                />
              ) : (
                location || "Indore, MP, India"
              )}
            </p>

            <p><FaRegCalendarAlt /> Joined: Jan 2024</p>
          </div>
        </div>

        {/* --- Plan Section --- */}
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

        {/* --- Features Section --- */}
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
