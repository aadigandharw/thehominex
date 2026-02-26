import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaInstagram, FaApple, FaGooglePlay } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-logo">
          <h2> Hominex </h2>
          {/* <p>Design your dream home with AI</p> */}
          <p>Indin Next Gen Tech Construction. </p>

          {/* 🔥 Brand or App Icons Section */}
          {/* <div className="footer-brand-icons">
            <FaApple />
            <FaGooglePlay />
          </div> */}
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/howitworks">How It Works</Link>
            <Link to="/testimonials">Testimonials</Link>
            {/* <Link to="/pricing">Pricing</Link> */}
          </div>
          <div className="footer-column">
            <h4>Support</h4>
            <Link to="/contact">Contact</Link>
            {/* <Link to="/support">Help Center</Link> */}
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
          <div className="footer-column">
            <h4>Explore</h4>
            <Link to="/coming-soon">Explore Layouts</Link>
            {/* <Link to="/layout">Generate</Link> */}
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </div>
          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#"><FaFacebookF /></a>
              <a href="https://x.com/thehominex" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
              <a href="https://www.instagram.com/hominex.ig?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
              <a href="https://www.linkedin.com/company/thehominex/" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} <strong> Hominex</strong>. Built ❤️ by <span className="author">ADITYA</span>GANDHARV</p>
      </div>
    </footer>
  );
};

export default Footer;
