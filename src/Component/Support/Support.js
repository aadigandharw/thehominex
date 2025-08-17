// components/Support/Support.jsx

import React from "react";
import "./Support.css";
import { FaWhatsapp, FaEnvelope, FaPhoneAlt, FaQuestionCircle } from "react-icons/fa";

const Support = () => {
  return (
    <div className="support-section">
      <div className="support-container">
        <h1>Need Help? <span>We’re Here for You</span></h1>
        <p className="support-subtitle">
          Find answers, get support, or connect with us directly — made simple for you.
        </p>

        <div className="support-grid">
          <div className="support-card">
            <FaQuestionCircle className="support-icon" />
            <h3>Browse Help Topics</h3>
            <p>Step-by-step guidance on how to use Hominex and generate layouts easily.</p>
          </div>

          <div className="support-card">
            <FaEnvelope className="support-icon" />
            <h3>Email Us</h3>
            <p>Send us your issue at <b>official.thehominex@gmail.com</b> and we’ll reply within 24 hours.</p>
          </div>

          <div className="support-card">
            <FaPhoneAlt className="support-icon" />
            <h3>Call Support</h3>
            <p>Need urgent help? Call our team at <b>+91-96914-72034</b></p>
          </div>

          <div className="support-card">
            <FaWhatsapp className="support-icon" />
            <h3>Chat on WhatsApp</h3>
            <p>Start a WhatsApp chat with our bot for guided help.</p>
            <a
              href="https://wa.me/919691472034"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-button"
            >
              Start Chat
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
