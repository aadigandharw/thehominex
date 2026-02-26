import React from "react";
import "./Features.css";

const contractorFeatures = [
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
    icon: "fas fa-file-invoice",
    title: "Digital Records & Reports",
    description:
      "Generate organized digital records for attendance, payments, and project history.",
  },
  {
    icon: "fas fa-mobile-alt",
    title: "Mobile Friendly Dashboard",
    description:
      "Access your contractor dashboard anytime from mobile, tablet, or desktop.",
  },
];

const labourFeatures = [
  {
    icon: "fas fa-id-badge",
    title: "Personal Employee ID",
    description:
      "Receive a unique digital Employee ID From Contractor for tracking work and payment history.",
  },
  {
    icon: "fas fa-calendar-alt",
    title: "Attendance Transparency",
    description:
      "View your daily attendance uploaded by your contractor anytime.",
  },
  {
    icon: "fas fa-money-bill-wave",
    title: "Payment History Access",
    description:
      "See complete payment records and wage breakdown clearly.",
  },
  {
    icon: "fas fa-shield-alt",
    title: "Secure Work Records",
    description:
      "All your work data is securely stored and accessible whenever needed.",
  },
  {
    icon: "fas fa-mobile",
    title: "Mobile Access Anytime",
    description:
      "Check attendance and payments directly from your mobile device.",
  },
  {
    icon: "fas fa-history",
    title: "Work History Tracking",
    description:
      "Maintain a digital record of your past projects and work timeline.",
  },
  {
    icon: "fas fa-bell",
    title: "Payment Notifications",
    description:
      "Get notified when your contractor uploads new attendance or payments.",
  },
  {
    icon: "fas fa-user-shield",
    title: "Transparent Wage System",
    description:
      "Ensure fair wage tracking with complete transparency and accountability.",
  },
];

const Features = () => {
  return (
    <div className="features-section">
      <div className="features-container">

        {/* Contractor Section */}
        <h2 className="features-title">For Contractors</h2>
        <p className="features-subtitle">
          Powerful tools to manage projects, labour, and site operations efficiently.
        </p>

        <div className="features-grid">
          {contractorFeatures.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Labour Section */}
        <h2 className="features-title labour-title">For Labour & Mistri</h2>
        <p className="features-subtitle">
          Digital access to attendance and payment records with full transparency.
        </p>

        <div className="features-grid">
          {labourFeatures.map((feature, index) => (
            <div className="feature-card labour-card" key={index}>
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