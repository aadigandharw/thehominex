import React from "react";
import "./Footer.css";
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaInstagram, FaApple, FaGooglePlay } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-logo">
          <h2>Hominex</h2>
          <p>Design your dream home with AI</p>

          {/* 🔥 Brand or App Icons Section */}
          <div className="footer-brand-icons">
            <FaApple />
            <FaGooglePlay />
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">How It Works</a>
            <a href="#">Testimonials</a>
            <a href="#">Pricing</a>
          </div>
          <div className="footer-column">
            <h4>Support</h4>
            <a href="#">Contact</a>
            <a href="#">Help Center</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#">Explore Layouts</a>
            <a href="#">Generate</a>
            <a href="#">Login</a>
            <a href="#">Signup</a>
          </div>
          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaLinkedinIn /></a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} <strong>Hominex</strong>. Built with ❤️ by <span className="author">Aaduuu</span> + ChatGPT</p>
      </div>
    </footer>
  );
};

export default Footer;
