import React from 'react';
import { Link } from 'react-router-dom';
import './BrandLogo.css';

export const BrandLogo = ({ variant = 'light', size = 'medium', clickable = true, showSub = true }) => {
  const content = (
    <div className={`brand-logo-container brand-${variant} brand-size-${size}`}>
      <div className="brand-icon-wrapper">
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="brand-svg">
          <defs>
            <linearGradient id="brandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#006aff" />
              <stop offset="100%" stopColor="#0043a8" />
            </linearGradient>
            <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#006aff" />
            </linearGradient>
          </defs>
          {/* Base Shield/House Silhouette */}
          <rect x="4" y="4" width="32" height="32" rx="10" fill="url(#brandGrad)" />
          {/* Architectural Roof Roofline */}
          <path d="M12 24L20 14L28 24V28C28 28.5523 27.5523 29 27 29H13C12.4477 29 12 28.5523 12 28V24Z" fill="white" fillOpacity="0.95" />
          {/* Inner Accent Window Prism */}
          <path d="M17 22H23V29H17V22Z" fill="url(#accentGrad)" />
          <path d="M20 11L11 18H29L20 11Z" fill="#38bdf8" />
        </svg>
      </div>
      <div className="brand-text-wrapper">
        <div className="brand-main-title">
          <span className="title-primary">ESTATE</span>
          <span className="title-secondary">VUE</span>
        </div>
        {showSub && <div className="brand-subtitle">PREMIER REAL ESTATE</div>}
      </div>
    </div>
  );

  if (clickable) {
    return (
      <Link to="/" className="brand-logo-link text-decoration-none">
        {content}
      </Link>
    );
  }

  return content;
};

export default BrandLogo;
