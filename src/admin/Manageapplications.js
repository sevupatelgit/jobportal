import React, { useState } from "react";
import "./manageapplications.css";

function ManageApplications() {
  const [applications, setApplications] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("jobconnect-applications")) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const saveApplications = (updatedApplications) => {
    setApplications(updatedApplications);
    localStorage.setItem(
      "jobconnect-applications",
      JSON.stringify(updatedApplications)
    );
  };

  const updateStatus = (id, status) => {
    saveApplications(
      applications.map((application) =>
        application.id === id ? { ...application, status } : application
      )
    );
  };

  const deleteApplication = (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }
    saveApplications(
      applications.filter((application) => application.id !== id)
    );
  };

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      (application.name || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (application.email || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (application.job || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || application.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const pendingCount = applications.filter(
    (application) => application.status === "Pending"
  ).length;
  const acceptedCount = applications.filter(
    (application) => application.status === "Accepted"
  ).length;
  const rejectedCount = applications.filter(
    (application) => application.status === "Rejected"
  ).length;

  return (
    <div className="manage-applications-page">
      <div className="applications-heading">
        <div>
          <span className="applications-eyebrow">
            JOB CONNECT / APPLICATIONS
          </span>
          <h1>Manage Applications</h1>
          <p>Review candidates and manage their application status.</p>
        </div>

        <div className="total-applications">
          <span className="total-applications-label">TOTAL APPLICATIONS</span>
          <strong>{String(applications.length).padStart(2, "0")}</strong>
          <span className="total-applications-caption">Submitted profiles</span>
        </div>
      </div>

      <section
        className="application-stats"
        aria-label="Application summary"
      >
        <article className="application-stat-card">
          <span className="application-stat-icon">◎</span>
          <div>
            <p>All applications</p>
            <strong>{applications.length}</strong>
          </div>
          <span className="application-stat-note">In directory</span>
        </article>
        <article className="application-stat-card">
          <span className="application-stat-icon pending-icon">◷</span>
          <div>
            <p>Pending</p>
            <strong>{pendingCount}</strong>
          </div>
          <span className="application-stat-note">Needs review</span>
        </article>
        <article className="application-stat-card">
          <span className="application-stat-icon accepted-icon">✓</span>
          <div>
            <p>Accepted</p>
            <strong>{acceptedCount}</strong>
          </div>
          <span className="application-stat-note">Approved candidates</span>
        </article>
        <article className="application-stat-card">
          <span className="application-stat-icon rejected-icon">×</span>
          <div>
            <p>Rejected</p>
            <strong>{rejectedCount}</strong>
          </div>
          <span className="application-stat-note">Not selected</span>
        </article>
      </section>

      <div className="applications-toolbar">
        <input
          type="text"
          aria-label="Search applications"
          placeholder="Search by name, email or job..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          aria-label="Filter applications by status"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Accepted">Accepted</option>
          <option value="Rejected">Rejected</option>
        </select>
        <span className="applications-result-count">
          Showing <strong>{filteredApplications.length}</strong> of{" "}
          {applications.length}
        </span>
      </div>

      <div className="applications-table-card">
        <div className="applications-table-scroll">
          <table className="applications-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Candidate</th>
                <th>Email Address</th>
                <th>Job</th>
                <th>Resume</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.length > 0 ? (
                filteredApplications.map((application, index) => (
                  <tr key={application.id}>
                    <td>{index + 1}</td>
                    <td>
                      <div className="application-candidate">
                        <span
                          className="application-avatar"
                          aria-hidden="true"
                        >
                          {(application.name || "N")
                            .split(/\s+/)
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </span>
                        <strong>{application.name || "N/A"}</strong>
                      </div>
                    </td>
                    <td>{application.email || "N/A"}</td>
                    <td>{application.job || "N/A"}</td>
                    <td>
                      {application.resumeData ? (
                        <div className="application-resume-actions">
                          <a
                            className="application-resume-link"
                            href={application.resumeData}
                            target="_blank"
                            rel="noreferrer"
                          >
                            View
                          </a>
                          <a
                            className="application-resume-link application-resume-download"
                            href={application.resumeData}
                            download={application.resumeName || "resume"}
                          >
                            Download
                          </a>
                        </div>
                      ) : (
                        "N/A"
                      )}
                    </td>
                    <td>
                      {application.submittedAt
                        ? new Date(application.submittedAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td>
                      <select
                        className={`application-status-select ${
                          (application.status || "pending").toLowerCase()
                        }`}
                        aria-label={`Status for ${application.name || "candidate"}`}
                        value={application.status || "Pending"}
                        onChange={(event) =>
                          updateStatus(application.id, event.target.value)
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                    <td>
                      <button
                        className="delete-application-btn"
                        aria-label={`Delete ${application.name || "application"}`}
                        onClick={() => deleteApplication(application.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="no-applications">
                    No applications found.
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

export default ManageApplications;
