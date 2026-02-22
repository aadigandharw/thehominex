import React from "react";
import "./Features.css";

const featuresData = [
  {
    icon: "fas fa-folder-plus",
    title: "Project Management",
    description:
      "Create and manage multiple construction projects with complete site details in one place.",
  },
  {
    icon: "fas fa-users",
    title: "Labour & Mistri Management",
    description:
      "Add workers, assign them to projects, and maintain organized digital records.",
  },
  {
    icon: "fas fa-calendar-check",
    title: "Daily Attendance Tracking",
    description:
      "Mark and monitor daily attendance easily without maintaining paper registers.",
  },
  {
    icon: "fas fa-rupee-sign",
    title: "Wage & Payment Management",
    description:
      "Calculate wages automatically and track payment history with full transparency.",
  },
  {
    icon: "fas fa-chart-line",
    title: "Project Progress Monitoring",
    description:
      "Track work progress and manage site activities efficiently.",
  },
  {
    icon: "fas fa-calculator",
    title: "Material & Cost Calculator",
    description:
      "Estimate materials, costs, and site expenses using built-in calculation tools.",
  },
  {
    icon: "fas fa-mobile-alt",
    title: "Mobile Friendly",
    description:
      "Access your contractor dashboard anytime from mobile, tablet, or desktop.",
  },
  {
    icon: "fas fa-database",
    title: "Secure Record Keeping",
    description:
      "All attendance, payments, and project data are stored securely for future reference.",
  },
];

const Features = () => {
  return (
    <div className="features-section">
      <div className="features-container">
        <h2 className="features-title">Powerful Tools for Modern Contractors</h2>
        <p className="features-subtitle">
          Explore how  Hominex is revolutionizing home layout generation with AI.
        </p>
        <div className="features-grid">
          {featuresData.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
