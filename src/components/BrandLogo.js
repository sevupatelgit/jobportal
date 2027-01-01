import React from "react";
import { Link } from "react-router-dom";
import "./brandlogo.css";

function BrandLogo({ variant = "default" }) {
  const gradId = `jc-mark-${variant}`;
  return (
    <Link to="/" className={`brand-logo brand-logo--${variant}`} aria-label="JobConnect home">
      <svg className="brand-logo-mark" viewBox="0 0 44 44" role="img" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4F46E5" />
            <stop offset="0.65" stopColor="#6366F1" />
            <stop offset="1" stopColor="#818CF8" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="42" height="42" rx="13" fill={`url(#${gradId})`} />
        <path
          d="M13 28.5h5.2c2.2 0 3.8-1.6 3.8-3.8V14"
          fill="none"
          stroke="#FFFFFF"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3.4"
        />
        <path
          d="M23.5 20.5 29.5 14.5 35.5 20.5M29.5 14.5v15"
          fill="none"
          stroke="#FDE68A"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3.4"
        />
      </svg>
      <span className="brand-logo-name">
        Job<span>Connect</span><i>.</i>
      </span>
    </Link>
  );
}

export default BrandLogo;
