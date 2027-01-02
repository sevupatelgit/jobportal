
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";
import "./adminlogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    // Demo admin credentials
    const adminEmail = "admin@123.com";
    const adminPassword = "admin123";

    const registeredUsers = JSON.parse(
      localStorage.getItem("jobconnect-users") || "[]"
    );
    const companyAdmin = registeredUsers.find(
      (user) =>
        user.role === "Company Admin" &&
        (user.email || "").toLowerCase() === email.trim().toLowerCase()
    );
    const companyAdminPasswordMatches =
      companyAdmin &&
      companyAdmin.passwordHash &&
      companyAdmin.passwordHash === window.btoa(password);

    if (
      (email === adminEmail && password === adminPassword) ||
      companyAdminPasswordMatches
    ) {
      const isSuperAdmin = email === adminEmail && password === adminPassword;

      // Store login information in localStorage
      localStorage.setItem(
        "jobconnect-admin-authenticated",
        "true"
      );

      localStorage.setItem(
        "jobconnect-admin-email",
        email
      );
      localStorage.setItem(
        "jobconnect-admin-role",
        isSuperAdmin ? "Super Admin" : "Company Admin"
      );

      navigate("/admin/dashboard");
    } else {
      setError("Invalid admin email or password.");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">

        <div className="admin-login-left">
          <BrandLogo variant="light" />

          <div className="admin-left-content">
            <span>ADMIN PORTAL</span>
            <h1>Manage Your Job Portal With Ease</h1>
            <p>
              Manage jobs, companies, candidates and
              applications from one central dashboard.
            </p>

            <div className="admin-preview-card" aria-hidden="true">
              <div className="admin-preview-row">
                <div>
                  <small>ACTIVE ROLES</small>
                  <strong>2,048</strong>
                </div>
                <span className="admin-preview-pill">+18%</span>
              </div>
              <div className="admin-preview-bars">
                <i style={{ height: "42%" }} />
                <i style={{ height: "68%" }} />
                <i style={{ height: "54%" }} />
                <i style={{ height: "86%" }} />
                <i style={{ height: "62%" }} />
                <i className="accent" style={{ height: "96%" }} />
              </div>
            </div>
          </div>

          <div className="admin-left-footer">
            © 2026 JobConnect
          </div>
        </div>

        <div className="admin-login-right">
          <div className="admin-icon">🔐</div>

          <h2>Admin Login</h2>

          <p className="admin-subtitle">
            Sign in to access your administration panel.
          </p>

          <form onSubmit={handleLogin}>

            <div className="admin-input-group">
              <label>Admin Email</label>

              <input
                type="email"
                placeholder="Enter admin email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="admin-input-group">
              <label>Password</label>

              <div className="admin-password-box">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <p className="admin-error">{error}</p>
            )}

            <button
              type="submit"
              className="admin-login-btn"
            >
              Login to Dashboard →
            </button>

          </form>

          <a href="/company/login" className="admin-back-link">
            Company Admin Login
          </a>

          <a href="/" className="admin-back-link">
            ← Back to JobConnect
          </a>

        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
