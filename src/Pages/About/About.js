import React from "react";
import "./About.css";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="about-section">

      {/* 🔥 SEO START */}
      <Helmet>
        <title>About Hominex | Contractor Management System India</title>
        <meta
          name="description"
          content="Learn about Hominex, a smart contractor management system designed for Indian construction sites. Manage labour, attendance, wages and projects digitally."
        />
        <meta
          name="keywords"
          content="about hominex, contractor management system india, construction software india, labour management app, thekedaar software"
        />

        {/* Open Graph */}
        <meta property="og:title" content="About Hominex" />
        <meta
          property="og:description"
          content="Smart contractor management tool for labour, attendance and project tracking."
        />
        <meta property="og:url" content="https://thehominex.com/about" />
      </Helmet>
      {/* 🔥 SEO END */}

      <motion.h1
        className="about-title"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        About Hominex
      </motion.h1>

      <motion.p
        className="about-description"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Hominex is a powerful Contractor Management Tool designed to simplify
        daily site operations. From managing labour attendance to tracking
        project progress and handling payments — everything is organized in one
        smart digital dashboard built for Indian contractors.
      </motion.p>

      {/* 🔥 Hidden SEO Content */}
      <div style={{ display: "none" }}>
        Hominex is a contractor management software in India that helps manage
        labour attendance, wage calculation, project tracking and construction
        operations digitally for contractors and site managers.
      </div>

      <div className="about-features">
        <motion.div
          className="feature-card"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <i className="fas fa-hard-hat"></i>
          <h2>Labour Management</h2>
          <p>
            Easily manage mistri and workers, assign them to projects, and keep
            all records organized digitally.
          </p>
        </motion.div>

        <motion.div
          className="feature-card"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <i className="fas fa-calendar-check"></i>
          <h2>Attendance & Payment</h2>
          <p>
            Track daily attendance, calculate wages automatically, and maintain
            complete payment transparency.
          </p>
        </motion.div>

        <motion.div
          className="feature-card"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <i className="fas fa-chart-line"></i>
          <h2>Project Tracking</h2>
          <p>
            Monitor project progress, materials, and costs — helping contractors
            stay efficient and profitable.
          </p>
        </motion.div>
      </div>

      <div className="vision-message">
        <h2>🏗 Our Vision</h2>
        <p>
          Hominex aims to modernize traditional thekedari work by bringing
          digital tools to construction sites. We believe contractors deserve
          simple, powerful systems that save time, reduce errors, and increase
          profits.
        </p>
        <p>
          Our mission is to replace paper registers with smart dashboards,
          making site management faster, clearer, and more professional.
        </p>
        <p>
          Today we simplify contractor work. Tomorrow we expand with advanced
          smart features and automation.
        </p>
      </div>

      <div className="founder-message">
        <h2>🎥 Message from Founder</h2>
        <video width="90%" height="auto" autoPlay loop muted playsInline>
          <source src="/founder-message.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <p className="credit">Built ❤️ by Aditya Gandharv</p>
      </div>

      {/* 🔥 INTERNAL LINK BOOST */}
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <Link to="/features" style={{ marginRight: "15px" }}>
          Explore Features
        </Link>
        <Link to="/contact">
          Contact Us
        </Link>
      </div>

    </div>
  );
};

export default About;