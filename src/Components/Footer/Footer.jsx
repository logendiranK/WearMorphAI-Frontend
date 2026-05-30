import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="custom-footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-box">
          <h2>
            WearMorph<span>AI</span>
          </h2>

          <p>
            Cutting-edge AI fashion platform. Create,
            morph, and visualize garments in real-time.
          </p>
        </div>

        {/* Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/morph-room">Morph Room</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-box">
          <h3>Stay Connected</h3>

          <p>info@wearmorph.ai</p>

          <div className="social-links">
            <a href="#">Twitter</a>
            <a href="#">GitHub</a>
          </div>
        </div>

      </div>

    </footer>
  );
};

export default Footer;