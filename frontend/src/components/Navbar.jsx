
import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import '../styles/Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-icon">📝</span>
          <span className="logo-text">Feedback Form System</span>
        </div>
        <div className="nav-links">
          <a href="#feedback-form" className="nav-link">Submit</a>
          <a href="#feedback-list" className="nav-link">View All</a>
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;