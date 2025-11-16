import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section brand">
          <h2>LearnHub</h2>
          <p>Empowering learners everywhere.</p>
        </div>

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/courses">Courses</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="https://facebook.com"><FaFacebook /></a>
            <a href="https://instagram.com"><FaInstagram /></a>
            <a href="https://twitter.com"><FaTwitter /></a>
            <a href="https://linkedin.com"><FaLinkedin /></a>
          </div>
        </div>

        <div className="footer-section contact">
          <h3>Contact</h3>
          <p>Email: info@learnhub.com</p>
          <p>Phone: +1234567890</p>
          <p>Address: Kigali, Rwanda</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 LearnHub. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
