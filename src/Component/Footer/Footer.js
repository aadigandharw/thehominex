import React from 'react';
import './Footer.css';
import { Link, useLocation } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

function Footer() {
  const location = useLocation();

  // Hide footer on home page
  if (location.pathname === '/') {
    return null;
  }

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>Hominex</h2>
          <p>The AI-powered revolution in home design. Personalized layouts for every dream.  
            Affordable solutions built with heart.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/features">Features</Link></li>
            <li><Link to="/howitworks">How It Works</Link></li>
            <li><Link to="/testimonials">Testimonials</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/blog">BlogPage</Link></li>
            <li><Link to="/faq">FAQ</Link></li>

          </ul>
        </div>

        <div className="footer-social">
          <h3>Connect With Us</h3>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 <span>Hominex</span>. All rights reserved. | Built with ❤️ by <span className="author">Aaduuu</span> & ChatGPT</p>
      </div>
    </footer>
  );
}

export default Footer;
