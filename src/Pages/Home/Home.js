import React from 'react';
import './Home.css';
import videoBg from './../../assets/home-bg.mp4'; // Make sure this is the correct path
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">
      <video className="video-bg" src={videoBg} autoPlay loop muted playsInline />
      <div className="overlay" />
      <div className="home-content">
        <h1>Welcome to Hominest</h1>
        <p>
          Transform your dream home into reality with Hominest – an AI-powered home layout generator.
          Just input your requirements, and let us create stunning, optimized, and smart layouts in seconds.
        </p>
        <Link to ="coming-soon"> <button className="home-btn"> Explore Layouts </button> </Link>
      </div>
    </div>
  );
};

export default Home;
