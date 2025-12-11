import React from 'react';
import './Footer.css';

const Footer = () => {
  const builderName = "Muhammad Ahmed";
  
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">
          Built by <span className="footer-name">{builderName}</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;

