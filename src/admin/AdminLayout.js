import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./admindashboard.css";

function AdminLayout({ children }) {
  const navigate = useNavigate();
  const adminRole =
    localStorage.getItem("jobconnect-admin-role") || "Administrator";
  const adminEmail =
    localStorage.getItem("jobconnect-admin-email") || "";

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("jobconnect-admin-authenticated");
      localStorage.removeItem("jobconnect-admin-role");
      localStorage.removeItem("jobconnect-admin-email");
      localStorage.removeItem("jobconnect-company-admin-authenticated");
      navigate("/admin/login");
    }
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <h2>JobConnect</h2>
          <p>Admin Panel</p>
        </div>

        <nav className="admin-navigation" aria-label="Admin navigation">
          {adminRole !== "Company Admin" && <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `sidebar-link${isActive ? " active" : ""}`
            }
          >
            <span>🏠</span>
            Dashboard
          </NavLink>}

          {adminRole !== "Company Admin" && <NavLink
            to="/admin/clients"
            className={({ isActive }) =>
              `sidebar-link${isActive ? " active" : ""}`
            }
          >
            <span>👥</span>
            Manage Clients
          </NavLink>}

          <NavLink
            to="/admin/companies"
            className={({ isActive }) =>
              `sidebar-link${isActive ? " active" : ""}`
            }
          >
            <span>🏢</span>
            Company Admin
          </NavLink>

          {adminRole !== "Company Admin" && <NavLink
            to="/admin/jobs"
            className={({ isActive }) =>
              `sidebar-link${isActive ? " active" : ""}`
            }
          >
            <span>💼</span>
            Manage Jobs
          </NavLink>}

          {adminRole !== "Company Admin" && <NavLink
            to="/admin/applications"
            className={({ isActive }) =>
              `sidebar-link${isActive ? " active" : ""}`
            }
          >
            <span>📄</span>
            Applications
          </NavLink>}

          <button className="sidebar-logout" onClick={handleLogout}>
            <span>🚪</span>
            Logout
          </button>
        </nav>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <h2>{adminRole === "Company Admin" ? "Company Admin Panel" : "Admin Panel"}</h2>
            <p>{adminRole === "Company Admin" ? "Company administration workspace" : "Welcome to JobConnect Administration"}</p>
          </div>

          <div className="admin-profile">
            <span className="admin-avatar">
              {(adminRole === "Company Admin" ? "C" : "A")}
            </span>
            <div>
              <strong>{adminRole}</strong>
              <small>{adminEmail || "Administrator"}</small>
            </div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}

export default AdminLayout;
