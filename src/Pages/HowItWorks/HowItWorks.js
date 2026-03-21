import React from "react";
import "./HowItWorks.css";
import { FaSearch, FaMagic, FaHome } from "react-icons/fa";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

const HowItWorks = () => {
  return (
    <section className="how-it-works-section">

      {/* 🔥 SEO START */}
      <Helmet>
        <title>How Hominex Works | Contractor Management Process</title>
        <meta
          name="description"
          content="Learn how Hominex works in 3 simple steps. Manage labour attendance, track work progress, and handle payments digitally for construction projects."
        />
        <meta
          name="keywords"
          content="how hominex works, contractor management process, labour attendance system, construction workflow india"
        />

        {/* Open Graph */}
        <meta property="og:title" content="How Hominex Works" />
        <meta
          property="og:description"
          content="3 simple steps to manage your construction site using Hominex."
        />
        <meta property="og:url" content="https://thehominex.com/howitworks" />
      </Helmet>
      {/* 🔥 SEO END */}

      <h1 className="hiw-title">How Hominex Works</h1>
      <p className="hiw-subtitle">
        Just 3 simple steps to manage your construction site efficiently
      </p>

      {/* 🔥 Hidden SEO Content */}
      <div style={{ display: "none" }}>
        Hominex workflow helps contractors manage labour attendance, wages,
        payments, and project progress using a digital construction management system.
      </div>

      <div className="hiw-steps-container">
        <div className="hiw-step-card">
          <FaSearch className="hiw-icon" />
          <h2>Step 1: Add Your Project</h2>
          <p>
            Create a new project, enter site details, and assign labour or
            mistri to manage construction work efficiently.
          </p>
        </div>

        <div className="hiw-step-card">
          <FaMagic className="hiw-icon" />
          <h2>Step 2: Manage Attendance & Work</h2>
          <p>
            Track daily labour attendance, monitor project progress, and keep
            all work records organized digitally.
          </p>
        </div>

        <div className="hiw-step-card">
          <FaHome className="hiw-icon" />
          <h2>Step 3: Handle Payments & Reports</h2>
          <p>
            Calculate wages, manage payments, and generate transparent financial
            reports for better control.
          </p>
        </div>
      </div>

      {/* 🔥 INTERNAL LINK BOOST */}
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <Link to="/features" style={{ marginRight: "15px" }}>
          View Features
        </Link>
        <Link to="/contact">
          Contact Us
        </Link>
      </div>

    </section>
  );
};

export default HowItWorks;