import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./companyadminlogin.css";

function CompanyAdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (email.trim().toLowerCase() === "companyadmin@123.com" && password === "company123") {
      localStorage.setItem("jobconnect-admin-authenticated", "true");
      localStorage.setItem("jobconnect-admin-role", "Company Admin");
      localStorage.setItem("jobconnect-admin-email", email.trim());
      navigate("/admin/companies", { replace: true });
      return;
    }

    setError("Invalid Company Admin email or password.");
  };

  return (
    <main className="company-admin-login-page">
      <section className="company-admin-login-card">
        <p className="company-admin-login-eyebrow">JOB CONNECT</p>
        <h1>Company Admin Login</h1>
        <p className="company-admin-login-description">
          Sign in to manage company information.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="company-admin-email">Email</label>
          <input
            id="company-admin-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter Company Admin email"
            required
          />

          <label htmlFor="company-admin-password">Password</label>
          <input
            id="company-admin-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter password"
            required
          />

          {error && <p className="company-admin-login-error" role="alert">{error}</p>}
          <button type="submit">Login to Company Admin</button>
        </form>

        <p className="company-admin-login-demo">
          Demo login: companyadmin@123.com / company123
        </p>
        <Link to="/admin/login">Back to Admin Login</Link>
      </section>
    </main>
  );
}

export default CompanyAdminLogin;
