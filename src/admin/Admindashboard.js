import React from "react";
import { Link } from "react-router-dom";
import "./admindashboard.css";

function AdminDashboard() {
  const clients = JSON.parse(
    localStorage.getItem("jobconnect-users") || "[]"
  );
  const jobs = JSON.parse(
    localStorage.getItem("jobconnect-jobs") || "[]"
  );
  const applications = JSON.parse(
    localStorage.getItem("jobconnect-applications") || "[]"
  );

  return (
    <>
      <section className="admin-stats">
        <div className="admin-stat-card">
          <div className="stat-icon blue">👥</div>
          <div>
            <h3>{clients.length}</h3>
            <p>Total Clients</p>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon purple">💼</div>
          <div>
            <h3>{jobs.length}</h3>
            <p>Total Jobs</p>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon orange">📄</div>
          <div>
            <h3>{applications.length}</h3>
            <p>Applications</p>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon green">✓</div>
          <div>
            <h3>
              {applications.filter((app) => app.status === "Pending").length}
            </h3>
            <p>Pending Applications</p>
          </div>
        </div>
      </section>

      <section className="admin-content-card">
        <div className="admin-section-heading">
          <h3>Recent Registered Clients</h3>
          <Link to="/admin/clients">View All</Link>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {clients.slice(-5).reverse().map((client) => (
                <tr key={client.id}>
                  <td>{client.name}</td>
                  <td>{client.email}</td>
                  <td>{client.role}</td>
                </tr>
              ))}
              {clients.length === 0 && (
                <tr>
                  <td colSpan="3" className="admin-empty">
                    No clients registered yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="admin-content-card">
        <div className="admin-section-heading">
          <h3>Recent Job Listings</h3>
          <Link to="/admin/jobs">View All</Link>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Company</th>
                <th>Location</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {jobs.slice(-5).reverse().map((job) => (
                <tr key={job.id}>
                  <td>{job.title}</td>
                  <td>{job.company}</td>
                  <td>{job.location}</td>
                  <td>{job.status}</td>
                </tr>
              ))}
              {jobs.length === 0 && (
                <tr>
                  <td colSpan="4" className="admin-empty">
                    No jobs available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default AdminDashboard;
