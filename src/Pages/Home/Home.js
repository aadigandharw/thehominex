import React, { useEffect, useState } from "react";
import "./Home.css";
import videoBg from "./../../assets/home-bg.mp4";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

const Home = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkLoginStatus = () => {
      const loggedIn = localStorage.getItem("hominexLoggedIn");
      setIsLoggedIn(loggedIn === "true");
    };

    checkLoginStatus();

    window.addEventListener("storage", checkLoginStatus);
    return () => {
      window.removeEventListener("storage", checkLoginStatus);
    };
  }, []);

  return (
    <div className="home">

      {/* 🔥 SEO START */}
      <Helmet>
        <title>Hominex | Contractor Management System India</title>
        <meta
          name="description"
          content="Hominex is a smart contractor management system to track labour attendance, wages, payments and projects digitally. Built for Indian contractors."
        />
        <meta
          name="keywords"
          content="contractor management system, labour attendance app, construction management India, thekedaar app, hominex"
        />

        {/* Open Graph (for social sharing) */}
        <meta property="og:title" content="Hominex Contractor Management System" />
        <meta
          property="og:description"
          content="Manage labour attendance, wages and payments easily with Hominex."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://thehominex.com/" />
      </Helmet>
      {/* 🔥 SEO END */}

      <video
        className="video-bg"
        src={videoBg}
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="overlay" />

      <div className="home-content">
        <h1 className="home-title">
          Manage Labour Attendance & Wages Without Notebooks
        </h1>

        <h2 className="home-subheading">
          Smart Digital Site Register for Indian Contractors
        </h2>

        <p className="home-subtitle">
          Track daily labour attendance, auto-calculate wages, manage advances &
          balances — all in one powerful dashboard. Eliminate payment disputes.
          Stop register confusion.
        </p>

        {/* 🔥 CONDITIONAL BUTTON */}
        {isLoggedIn ? (
          <Link to="/dashboard-router">
            <button className="home-btn">
              Go To Dashboard
            </button>
          </Link>
        ) : (
          <Link to="/login">
            <button className="home-btn">
              Start Free Contractor Account
            </button>
          </Link>
        )}

        {/* 🔥 SEO INTERNAL LINKS (IMPORTANT) */}
        <div style={{ marginTop: "20px" }}>
          <Link to="/about" style={{ marginRight: "15px", color: "#fff" }}>
            Learn More About Hominex
          </Link>
          <Link to="/contact" style={{ color: "#fff" }}>
            Contact Us
          </Link>
        </div>

        <p className="homespace-text">
          Built for <b>Thekedaar, Site Managers & Small Builders</b> across
          India.
        </p>
      </div>
    </div>
  );
};

export default Home;