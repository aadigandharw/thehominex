import React from "react";
import "./Features.css";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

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

      {/* 🔥 SEO START */}
      <Helmet>
        <title>Hominex Features | Contractor Management Tools</title>
        <meta
          name="description"
          content="Explore Hominex features including labour management, attendance tracking, wage calculation, project monitoring and digital construction tools."
        />
        <meta
          name="keywords"
          content="contractor features, labour management system, attendance tracking app, construction software india, hominex features"
        />

        {/* Open Graph */}
        <meta property="og:title" content="Hominex Features" />
        <meta
          property="og:description"
          content="Powerful contractor tools for managing labour, payments and projects."
        />
        <meta property="og:url" content="https://thehominex.com/features" />
      </Helmet>
      {/* 🔥 SEO END */}

      <div className="features-container">

        {/* Contractor Section */}
        <h1 className="features-title">Features for Contractors</h1>
        <p className="features-subtitle">
          Powerful tools to manage projects, labour, attendance, and payments digitally.
        </p>

        <div className="features-grid">
          {contractorFeatures.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h2 className="feature-title">{feature.title}</h2>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Labour Section */}
        <h1 className="features-title labour-title">
          Features for Labour & Mistri
        </h1>
        <p className="features-subtitle">
          Digital access to attendance, wages and payment records with full transparency.
        </p>

        <div className="features-grid">
          {labourFeatures.map((feature, index) => (
            <div className="feature-card labour-card" key={index}>
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h2 className="feature-title">{feature.title}</h2>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* 🔥 INTERNAL LINKS BOOST */}
        <div style={{ marginTop: "30px", textAlign: "center" }}>
          <Link to="/about" style={{ marginRight: "15px" }}>
            About Hominex
          </Link>
          <Link to="/contact">
            Contact Us
          </Link>
        </div>

        {/* 🔥 Hidden SEO content */}
        <div style={{ display: "none" }}>
          Hominex contractor management features include labour attendance tracking,
          wage calculation, project management, digital records, construction software India.
        </div>

      </div>
    </div>
  );
};

export default Features;