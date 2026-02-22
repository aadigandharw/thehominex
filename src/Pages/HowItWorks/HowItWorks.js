import React from "react";
import "./HowItWorks.css";
import { FaSearch, FaMagic, FaHome } from "react-icons/fa";

const HowItWorks = () => {
  return (
    <section className="how-it-works-section">
      <h2 className="hiw-title">How Hominex Works</h2>
      <p className="hiw-subtitle">
        Just 3 simple steps to manage your construction site efficiently
      </p>

      <div className="hiw-steps-container">
        <div className="hiw-step-card">
          <FaSearch className="hiw-icon" />
          <h3>Step 1: Add Your Project</h3>
          <p>
            Create a new project, enter basic site details, and assign labour or
            mistri to the work.
          </p>
        </div>

        <div className="hiw-step-card">
          <FaMagic className="hiw-icon" />
          <h3>Step 2: Manage Attendance & Work</h3>
          <p>
            Mark daily attendance, track project progress, and keep all labour
            records organized digitally.
          </p>
        </div>

        <div className="hiw-step-card">
          <FaHome className="hiw-icon" />
          <h3>Step 3: Handle Payments & Reports</h3>
          <p>
            Calculate wages, manage payments, and generate clear records for
            better financial control and transparency.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
