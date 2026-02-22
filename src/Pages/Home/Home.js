import React from "react";
import "./Home.css";
import videoBg from "./../../assets/home-bg.mp4";
import { Link } from "react-router-dom";

const Home = () => {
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
        <h1 className="home-title">
          Welcome to <span>Hominex</span>
        </h1>

        <p className="home-subtitle">
          A smart <b>Contractor Management Tool</b> designed to simplify your
          daily site work. Manage labour, track attendance, calculate materials,
          handle payments, and monitor project progress — all in one powerful
          dashboard.
        </p>

        <Link to="/exploreLayout">
          <button className="home-btn">🚀 Explore Layout</button>
        </Link>
        
        <p className="homespace-text">
          Built for modern <b>Thekedaar & Site Managers</b> who want to digitize
          their work and grow faster.
        </p>
      </div>
    </div>
  );
};

export default Home;
