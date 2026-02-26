import React, { useEffect, useState } from "react";
import "./Home.css";
import videoBg from "./../../assets/home-bg.mp4";
import { Link } from "react-router-dom";

const Home = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkLoginStatus = () => {
      const loggedIn = localStorage.getItem("hominexLoggedIn");
      setIsLoggedIn(loggedIn === "true");
    };

    checkLoginStatus();

    // 👇 Important: jab login ho aur user wapas aaye
    window.addEventListener("storage", checkLoginStatus);

    return () => {
      window.removeEventListener("storage", checkLoginStatus);
    };
  }, []);

  return (
    <div className="home">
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

        <p className="homespace-text">
          Built for <b>Thekedaar, Site Managers & Small Builders</b> across
          India.
        </p>
      </div>
    </div>
  );
};

export default Home;