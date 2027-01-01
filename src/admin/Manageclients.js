
import React, { useState } from "react";
import "./manageclient.css";

function ManageClients() {
  const [clients, setClients] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("jobconnect-users")) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  const deleteClient = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this client?"
    );

    if (!confirmDelete) return;

    const updatedClients = clients.filter(
      (client) => client.id !== id
    );

    setClients(updatedClients);
    localStorage.setItem(
      "jobconnect-users",
      JSON.stringify(updatedClients)
    );
  };

  const filteredClients = clients.filter((client) => {
    const matchesSearch =
      (client.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (client.email || "").toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      roleFilter === "All" || client.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const jobSeekers = clients.filter(
    (client) => client.role === "Job Seeker"
  ).length;
  const employers = clients.filter((client) => client.role === "Employer").length;
  const companyAdmins = clients.filter((client) => client.role === "Company Admin").length;

  return (
    <div className="manage-clients-page">
      <div className="clients-heading">
        <div>
          <span className="clients-eyebrow">JOB CONNECT / PEOPLE DIRECTORY</span>
          <h1>Manage Clients</h1>
          <p>View and manage registered JobConnect users.</p>
        </div>

        <div className="total-clients">
          <span className="total-clients-label">TOTAL MEMBERS</span>
          <strong>{String(clients.length).padStart(2, "0")}</strong>
          <span className="total-clients-caption">Registered profiles</span>
        </div>
      </div>

      <section className="client-stats" aria-label="Client account summary">
        <article className="client-stat-card">
          <span className="client-stat-icon">◎</span>
          <div>
            <p>All members</p>
            <strong>{clients.length}</strong>
          </div>
          <span className="client-stat-note">In directory</span>
        </article>
        <article className="client-stat-card">
          <span className="client-stat-icon seeker-icon">↗</span>
          <div>
            <p>Job seekers</p>
            <strong>{jobSeekers}</strong>
          </div>
          <span className="client-stat-note">Looking for roles</span>
        </article>
        <article className="client-stat-card">
          <span className="client-stat-icon employer-icon">⌂</span>
          <div>
            <p>Employers</p>
            <strong>{employers}</strong>
          </div>
          <span className="client-stat-note">Hiring on JobConnect</span>
        </article>
        <article className="client-stat-card">
          <span className="client-stat-icon company-admin-icon">◆</span>
          <div>
            <p>Company Admins</p>
            <strong>{companyAdmins}</strong>
          </div>
          <span className="client-stat-note">Managing companies</span>
        </article>
      </section>

      <div className="clients-toolbar">
        <input
          type="text"
          aria-label="Search clients by name or email"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          aria-label="Filter clients by account type"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="All">All Roles</option>
          <option value="Job Seeker">Job Seeker</option>
          <option value="Employer">Employer</option>
          <option value="Company Admin">Company Admin</option>
        </select>
        <span className="clients-result-count">
          Showing <strong>{filteredClients.length}</strong> of {clients.length}
        </span>
      </div>

      <div className="clients-table-card">
        <div className="table-responsive">
          <table className="clients-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Client Name</th>
                <th>Email Address</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Registered Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredClients.length > 0 ? (
                filteredClients.map((client, index) => (
                  <tr key={client.id}>
                    <td>{index + 1}</td>
                    <td>
                      <div className="client-identity">
                        <span className="client-avatar" aria-hidden="true">
                          {(client.name || "N")
                            .split(/\s+/)
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </span>
                        <strong>{client.name || "N/A"}</strong>
                      </div>
                    </td>
                    <td>{client.email || "N/A"}</td>
                    <td>{client.phone || "N/A"}</td>
                    <td>
                      <span
                        className={`client-role ${
                          client.role === "Employer"
                            ? "employer-role"
                            : client.role === "Job Seeker"
                              ? "seeker-role"
                              : client.role === "Company Admin"
                                ? "company-admin-role"
                                : ""
                        }`}
                      >
                        {client.role || "N/A"}
                      </span>
                    </td>
                    <td>
                      {client.createdAt
                        ? new Date(client.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td>
                      <button
                        className="delete-client-btn"
                        aria-label={`Delete ${client.name || "client"}`}
                        onClick={() => deleteClient(client.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="no-clients">
                    No clients found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ManageClients;
