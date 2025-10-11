import React from 'react';
import './Home.css';
import videoBg from './../../assets/home-bg.mp4';
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">
      {/* Background Video */}
      <video className="video-bg" src={videoBg} autoPlay loop muted playsInline />
      <div className="overlay" />

      {/* Content */}
      <div className="home-content">
        <h1 className="home-title">Welcome to <span>Hominex</span></h1>
        <p className="home-subtitle">
          Transform your dream home into reality with <b>AI-powered layouts</b>.  
          Just input your requirements, and let us create stunning, optimized,  
          and smart designs in seconds.
        </p>

        
        <Link to="/exploreLayout">
          <button className="home-btn">🚀 Explore Layout</button>
        </Link>

        <p className="homespace-text">
          Click <Link to='/homespace' className="homespace-link"> HomeSpace </Link>  
         <span> </span> to join our social and <b>grow your network</b>.
        </p>
      </div>
    </div>
  );
};

export default Home;
