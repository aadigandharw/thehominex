import React, { useEffect, useState } from "react";
import "./Home.css";
import videoBg from "./../../assets/home-bg.mp4";
import { Link } from "react-router-dom";

const Home = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem("hominexLoggedIn");
    if (loggedIn === "true") {
      setIsLoggedIn(true);
    }
  }, []);

  return (
    <div className="home">
      {/* Background Video */}
      <video
        className="video-bg"
        src={videoBg}
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="overlay" />

      {/* Content */}
      <div className="home-content">

        {/* Company Name */}
        <h1 className="home-title">
          Welcome to <span>Hominex</span>
        </h1>

        <h2 style={{ fontWeight: "600", marginBottom: "20px" }}>
          Digital Labour & Wage Manager for Contractors
        </h2>

        <p className="home-subtitle">
          Track daily labour attendance, automatically calculate wages,
          manage advances & balances — all in one simple dashboard.
          No more notebook confusion. No more payment mistakes.
        </p>

        {/* Conditional Button */}
        {!isLoggedIn ? (
          <Link to="/login">
            <button className="home-btn">Login / Register Free</button>
          </Link>
        ) : (
          <Link to="/dashboard-router">
            <button className="home-btn">Go to Dashboard</button>
          </Link>
        )}

        <p className="homespace-text">
          Built for <b>Thekedaar & Site Managers</b> who want to manage
          labour work faster and more accurately.
        </p>

      </div>
    </div>
  );
};

export default Home;