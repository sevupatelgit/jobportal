
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import loginVisualImg from "../assets/login-visual.jpg";
import "./login.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    const registeredUsers = JSON.parse(
      window.localStorage.getItem("jobconnect-users") || "[]"
    );
    const client = registeredUsers.find(
      (user) =>
        (user.email || "").toLowerCase() === email.trim().toLowerCase()
    );
    const clientName = client && client.name
      ? client.name
      : email.trim().split("@")[0];

    window.sessionStorage.setItem("jobconnect-user-authenticated", "true");
    window.sessionStorage.setItem("jobconnect-user-email", email.trim());
    window.sessionStorage.setItem("jobconnect-user-name", clientName);

    const pendingJobId = location.state && location.state.pendingJobId;
    if (pendingJobId) {
      window.sessionStorage.setItem("jobconnect-pending-job-id", String(pendingJobId));
      navigate("/jobs", { replace: true });
      return;
    }

    alert("Login successful!");
    navigate("/");
  };

  return (
    <div className="login-wrapper">

      <div className="login-box">

        {/* Left Side */}
        <div className="login-banner">

          <Link to="/" className="login-logo">
            Job<span>Connect</span>
          </Link>

          <div className="banner-content">
            <span className="banner-tag">WELCOME BACK</span>

            <h1>
              Your Dream Job
              <br />
              Is Just One Step
              <br />
              <span>Away!</span>
            </h1>

            <p>
              Login to discover exciting career opportunities
              and connect with top companies.
            </p>

            <div className="banner-image">
              <img
                src={loginVisualImg}
                alt="Evening minimalist desk overlooking city skyline at twilight"
              />
            </div>
          </div>

          <p className="banner-footer">
            Find Opportunities. Build Your Future.
          </p>

        </div>

        {/* Right Side */}
        <div className="login-form-area">

          <div className="form-heading">
            <h2>Login to Your Account</h2>
            <p>
              {location.state && location.state.pendingJobId
                ? "Log in to continue with your job application."
                : "Welcome back! Please enter your details."}
            </p>
          </div>

          <form onSubmit={handleLogin}>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="example@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Password</label>

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="form-extra">
              <label>
                <input type="checkbox" />
                Remember me
              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            {error && <p className="login-error">{error}</p>}

            <button type="submit" className="login-submit">
              Login Now
            </button>

          </form>

          <div className="register-text">
            Don't have an account?
            <Link to="/signup"> Sign Up</Link>
          </div>

          <div className="login-divider">
            <span>OR</span>
          </div>

          <Link to="/jobs" className="guest-login">
            Explore Jobs as Guest
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;
