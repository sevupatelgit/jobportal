
import React, { useState } from "react";
import "./managejob.css";

function ManageJobs() {
  const defaultJobs = [
    {
      id: 1,
      title: "React Developer",
      company: "Tech Solutions",
      location: "Ahmedabad",
      type: "Full Time",
      salary: "₹25,000 - ₹40,000",
      status: "Active"
    },
    {
      id: 2,
      title: "Web Designer",
      company: "Creative Studio",
      location: "Surat",
      type: "Part Time",
      salary: "₹15,000 - ₹25,000",
      status: "Active"
    }
  ];

  const [jobs, setJobs] = useState(() => {
    try {
      const saved = localStorage.getItem("jobconnect-jobs");
      return saved ? JSON.parse(saved) : defaultJobs;
    } catch {
      return defaultJobs;
    }
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full Time",
    salary: "",
    status: "Active"
  });

  const saveJobs = (updatedJobs) => {
    setJobs(updatedJobs);
    localStorage.setItem("jobconnect-jobs", JSON.stringify(updatedJobs));
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const openAddForm = () => {
    setEditId(null);
    setFormData({
      title: "",
      company: "",
      location: "",
      type: "Full Time",
      salary: "",
      status: "Active"
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      const updated = jobs.map((job) =>
        job.id === editId ? { ...formData, id: editId } : job
      );
      saveJobs(updated);
    } else {
      const newJob = {
        ...formData,
        id: Date.now()
      };
      saveJobs([...jobs, newJob]);
    }

    setShowForm(false);
    setEditId(null);
  };

  const editJob = (job) => {
    setFormData({
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type,
      salary: job.salary,
      status: job.status
    });
    setEditId(job.id);
    setShowForm(true);
  };

  const deleteJob = (id) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      saveJobs(jobs.filter((job) => job.id !== id));
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || job.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="manage-jobs-page">
      <div className="jobs-header">
        <div>
          <h1>Manage Jobs</h1>
          <p>Add, edit and manage job listings.</p>
        </div>

        <button className="add-job-btn" onClick={openAddForm}>
          + Add New Job
        </button>
      </div>

      <div className="job-stats">
        <div className="job-stat-card">
          <h3>{jobs.length}</h3>
          <p>Total Jobs</p>
        </div>

        <div className="job-stat-card">
          <h3>{jobs.filter(j => j.status === "Active").length}</h3>
          <p>Active Jobs</p>
        </div>

        <div className="job-stat-card">
          <h3>{jobs.filter(j => j.status === "Inactive").length}</h3>
          <p>Inactive Jobs</p>
        </div>
      </div>

      {showForm && (
        <div className="job-form-card">
          <h2>{editId !== null ? "Edit Job" : "Add New Job"}</h2>

          <form onSubmit={handleSubmit}>
            <div className="job-form-grid">
              <input
                name="title"
                placeholder="Job Title"
                value={formData.title}
                onChange={handleChange}
                required
              />

              <input
                name="company"
                placeholder="Company Name"
                value={formData.company}
                onChange={handleChange}
                required
              />

              <input
                name="location"
                placeholder="Job Location"
                value={formData.location}
                onChange={handleChange}
                required
              />

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option>Full Time</option>
                <option>Part Time</option>
                <option>Internship</option>
                <option>Remote</option>
              </select>

              <input
                name="salary"
                placeholder="Salary"
                value={formData.salary}
                onChange={handleChange}
                required
              />

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            <div className="job-form-actions">
              <button type="submit" className="save-job-btn">
                {editId !== null ? "Update Job" : "Save Job"}
              </button>

              <button
                type="button"
                className="cancel-job-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="jobs-toolbar">
        <input
          type="text"
          placeholder="Search job or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Job Types</option>
          <option value="Full Time">Full Time</option>
          <option value="Part Time">Part Time</option>
          <option value="Internship">Internship</option>
          <option value="Remote">Remote</option>
        </select>
      </div>

      <div className="jobs-table-card">
        <div className="jobs-table-scroll">
          <table className="manage-jobs-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Job Title</th>
                <th>Company</th>
                <th>Location</th>
                <th>Job Type</th>
                <th>Salary</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job, index) => (
                  <tr key={job.id}>
                    <td>{index + 1}</td>
                    <td>{job.title}</td>
                    <td>{job.company}</td>
                    <td>{job.location}</td>
                    <td>{job.type}</td>
                    <td>{job.salary}</td>
                    <td>
                      <span className={`job-status ${job.status.toLowerCase()}`}>
                        {job.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="edit-job-btn"
                        onClick={() => editJob(job)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-job-btn"
                        onClick={() => deleteJob(job.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="empty-jobs">
                    No jobs found.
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

export default ManageJobs;
