import React from 'react';
import './HowItWorks.css';
import { FaSearch, FaMagic, FaHome } from 'react-icons/fa';

const HowItWorks = () => {
  return (
    <section className="how-it-works-section">
      <h2 className="hiw-title">How Hominest Works</h2>
      <p className="hiw-subtitle">Just 3 simple steps to get your personalized home layout</p>

      <div className="hiw-steps-container">
        <div className="hiw-step-card">
          <FaSearch className="hiw-icon" />
          <h3>Step 1: Enter Your Requirements</h3>
          <p>Provide your plot size, number of rooms, and any special requests.</p>
        </div>

        <div className="hiw-step-card">
          <FaMagic className="hiw-icon" />
          <h3>Step 2: Let AI Do the Magic</h3>
          <p>Our powerful AI (powered by ChatGPT) will instantly generate your ideal home layout.</p>
        </div>

        <div className="hiw-step-card">
          <FaHome className="hiw-icon" />
          <h3>Step 3: Get Your Plan</h3>
          <p>View, download, and start building! Plans are optimized for comfort, style, and efficiency.</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
