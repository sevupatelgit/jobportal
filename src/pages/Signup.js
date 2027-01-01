
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import signupVisualImg from "../assets/signup-visual.jpg";
import "./signup.css";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "Job Seeker"
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    const { name, email, phone, password, confirmPassword, role } = formData;

    if (!name || !email || !phone || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Frontend demo: save profile locally.
    // Do not store plain-text passwords in localStorage in a real app.
    const existingUsers = JSON.parse(
      localStorage.getItem("jobconnect-users") || "[]"
    );

    const alreadyExists = existingUsers.some(
      user => user.email.toLowerCase() === email.toLowerCase()
    );

    if (alreadyExists) {
      setError("This email is already registered.");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      phone,
      role,
      passwordHash: window.btoa(password),
      createdAt: new Date().toISOString()
    };

    localStorage.setItem(
      "jobconnect-users",
      JSON.stringify([...existingUsers, newUser])
    );

    alert("Registration successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="signup-page">
      <div className="signup-container">

        {/* Left Banner */}
        <div className="signup-banner">
          <Link to="/" className="signup-logo">
            Job<span>Connect</span>
          </Link>

          <div className="signup-banner-content">
            <span className="signup-banner-tag">START YOUR JOURNEY</span>
            <h1>
              Your Dream Job
              <br />
              Starts <span>Here!</span>
            </h1>
            <p>
              Join JobConnect and discover exciting career opportunities.
              Your next career step starts here.
            </p>

            <div className="signup-banner-image">
              <img
                src={signupVisualImg}
                alt="Diverse professionals walking through a bright modern glass atrium"
              />
            </div>
          </div>

          <p className="signup-banner-footer">
            Find Opportunities. Build Your Future.
          </p>
        </div>

        {/* Signup Form */}
        <div className="signup-right">
          <h2>Create Account</h2>
          <p className="signup-subtitle">
            Enter your details to register with JobConnect.
          </p>

          <form onSubmit={handleSignup}>

            <div className="signup-input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="signup-input-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="signup-input-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter 10 digit phone number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="signup-input-group">
              <label>Account Type</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="Job Seeker">Job Seeker</option>
                <option value="Employer">Employer</option>
                <option value="Company Admin">Company Admin</option>
              </select>
            </div>

            <div className="signup-input-group">
              <label>Password</label>
              <div className="signup-password">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="signup-input-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            {error && <p className="signup-error">{error}</p>}

            <button type="submit" className="signup-btn">
              Create Account →
            </button>

          </form>

          <p className="signup-login-text">
            Already have an account? <Link to="/login">Login Now</Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Signup;
