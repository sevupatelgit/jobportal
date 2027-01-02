
import React from "react";
import { Link, NavLink } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import "./header.css";

function Header() {
  const isAdminAuthenticated =
    localStorage.getItem("jobconnect-admin-authenticated") === "true";
  const clientName =
    sessionStorage.getItem("jobconnect-user-authenticated") === "true"
      ? sessionStorage.getItem("jobconnect-user-name")
      : "";

  return (
    <header className="job-header">

      <BrandLogo />

      <nav className="job-nav">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/jobs">Find Jobs</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/reviews">Reviews</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      <div className="job-header-buttons">
        <Link
          to="/login"
          className="login-btn"
        >
          Client
          {clientName && (
            <span className="client-name">Hi, {clientName}</span>
          )}
        </Link>

        <Link
          to={isAdminAuthenticated ? "/admin/dashboard" : "/admin/login"}
          className="login-btn"
        >
          Admin
        </Link>

        <Link to="/jobs" className="signup-btn">
          Find a Job
        </Link>
      </div>

    </header>
  );
}

export default Header;
