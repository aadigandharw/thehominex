import React from "react";
import "./About.css";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="about-section">
      <motion.h1
        className="about-title"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        About Hominest
      </motion.h1>

      <motion.p
        className="about-description"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Hominest is a revolutionary platform that lets anyone—no matter their
        income—generate AI-powered home layouts instantly. Whether you’re
        planning a 500 sq.ft. compact home or a luxurious 3000 sq.ft. house, we
        simplify it all.
      </motion.p>

      <div className="about-features">
        <motion.div
          className="feature-card"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <i className="fas fa-magic"></i>
          <h3>AI-Powered Layout</h3>
          <p>Instantly generate home structures using AI trained with modern design intelligence.</p>
        </motion.div>

        <motion.div
          className="feature-card"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <i className="fas fa-users"></i>
          <h3>Made for Everyone</h3>
          <p>From poor to premium, we support everyone with affordable planning tools.</p>
        </motion.div>

        <motion.div
          className="feature-card"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <i className="fas fa-clock"></i>
          <h3>Fast & Easy</h3>
          <p>Get results in seconds—no more long waits for home planning or design drafts.</p>
        </motion.div>
      </div>

      <div className="vision-message">
        <h2>🌍 Our Vision</h2>
        <p>
          Hominest is not just a tech tool — it's a **mission** to make housing
          smarter, faster, and more accessible for all. Our AI engine works for the
          poor, middle-class, and rich alike. We believe **every human deserves a dignified
          space** — and we’re here to make that a reality using innovation.
        </p>
        <p>
          Whether you're dreaming of a better home or building for someone else — Hominest
          will **guide you, plan with you, and grow with you.**
        </p>
        <p>
          The future is affordable, fast, and AI-backed — and it's called **Hominest.**
        </p>
      </div>

      <div className="founder-message">
        <h2>🎥 Message from Founder</h2>
        <video width="90%" height="auto" autoPlay loop muted playsInline>
          <source src="/founder-message.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <p className="credit">Built with ❤️ by Aditya Gandharv</p>
      </div>
    </div>
  );
};

export default About;
