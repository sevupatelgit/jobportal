
import React, { useState, useEffect } from "react";
import "./managejob.css";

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

const additionalDemoJobs = [
  { id: "demo-3", title: "Frontend Developer", company: "Bright Apps", location: "Ahmedabad", type: "Full Time", salary: "₹28,000 - ₹45,000", status: "Active" },
  { id: "demo-4", title: "Backend Developer", company: "CloudNova", location: "Mumbai", type: "Full Time", salary: "₹35,000 - ₹55,000", status: "Active" },
  { id: "demo-5", title: "UI/UX Designer", company: "Design Hub", location: "Remote", type: "Remote", salary: "₹22,000 - ₹38,000", status: "Active" },
  { id: "demo-6", title: "Data Analyst", company: "Insight Works", location: "Remote", type: "Remote", salary: "₹30,000 - ₹50,000", status: "Active" },
  { id: "demo-7", title: "Digital Marketing Associate", company: "Market Pro", location: "Surat", type: "Part Time", salary: "₹15,000 - ₹25,000", status: "Active" },
  { id: "demo-8", title: "Python Developer", company: "Code World", location: "Ahmedabad", type: "Full Time", salary: "₹30,000 - ₹45,000", status: "Active" }
];

const emptyForm = {
  title: "",
  company: "",
  location: "",
  type: "Full Time",
  salary: "",
  status: "Active"
};

const normalizeJob = (job, index) => ({
  ...job,
  id: job?.id ?? index + 1,
  title: String(job?.title ?? ""),
  company: String(job?.company ?? ""),
  location: String(job?.location ?? ""),
  type: String(job?.type ?? "Full Time"),
  salary: String(job?.salary ?? ""),
  status: String(job?.status ?? "Active")
});

function ManageJobs() {
  const [jobs, setJobs] = useState(() => {
    try {
      const saved = localStorage.getItem("jobconnect-jobs");

      if (saved !== null) {
        const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed)) return [...defaultJobs, ...additionalDemoJobs];

        const savedJobs = parsed
          .filter((job) => job && typeof job === "object")
          .map(normalizeJob);
        const savedTitles = new Set(
          savedJobs.map((job) => `${job.title.trim().toLowerCase()}|${job.company.trim().toLowerCase()}`)
        );
        const missingDemoJobs = additionalDemoJobs.filter(
          (job) => !savedTitles.has(`${job.title.toLowerCase()}|${job.company.toLowerCase()}`)
        );

        return [...savedJobs, ...missingDemoJobs];
      }

      return [...defaultJobs, ...additionalDemoJobs];
    } catch (error) {
      console.error("Error loading jobs:", error);
      return defaultJobs;
    }
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  // Save jobs automatically
  useEffect(() => {
    localStorage.setItem("jobconnect-jobs", JSON.stringify(jobs));
  }, [jobs]);

  // Input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Open add form
  const openAddForm = () => {
    setEditId(null);
    setFormData({ ...emptyForm });
    setShowForm(true);
  };

  // Save or update job
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setJobs((prev) =>
        prev.map((job) =>
          job.id === editId
            ? { ...formData, id: editId }
            : job
        )
      );
    } else {
      const newJob = {
        ...formData,
        id: Date.now()
      };

      setJobs((prev) => [...prev, newJob]);
    }

    setShowForm(false);
    setEditId(null);
    setFormData({ ...emptyForm });
  };

  // Edit job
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

  // Delete job
  const deleteJob = (id) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      setJobs((prev) => prev.filter((job) => job.id !== id));
    }
  };

  // Search and filter
  const filteredJobs = jobs.filter((job) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      String(job?.title ?? "").toLowerCase().includes(searchText) ||
      String(job?.company ?? "").toLowerCase().includes(searchText);

    const matchesFilter =
      filter === "All" || job.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="manage-jobs-page">

      {/* Header */}
      <div className="jobs-header">
        <div>
          <h1>Manage Jobs</h1>
          <p>Add, edit and manage job listings.</p>
        </div>

        <button
          className="add-job-btn"
          onClick={openAddForm}
        >
          + Add New Job
        </button>
      </div>

      {/* Statistics */}
      <div className="job-stats">

        <div className="job-stat-card">
          <h3>{jobs.length}</h3>
          <p>Total Jobs</p>
        </div>

        <div className="job-stat-card">
          <h3>
            {jobs.filter((j) => j.status === "Active").length}
          </h3>
          <p>Active Jobs</p>
        </div>

        <div className="job-stat-card">
          <h3>
            {jobs.filter((j) => j.status === "Inactive").length}
          </h3>
          <p>Inactive Jobs</p>
        </div>

      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="job-form-card">

          <h2>
            {editId !== null ? "Edit Job" : "Add New Job"}
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="job-form-grid">

              <input
                type="text"
                name="title"
                placeholder="Job Title"
                value={formData.title}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={formData.company}
                onChange={handleChange}
                required
              />

              <input
                type="text"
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
                type="text"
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

              <button
                type="submit"
                className="save-job-btn"
              >
                {editId !== null ? "Update Job" : "Save Job"}
              </button>

              <button
                type="button"
                className="cancel-job-btn"
                onClick={() => {
                  setShowForm(false);
                  setEditId(null);
                  setFormData({ ...emptyForm });
                }}
              >
                Cancel
              </button>

            </div>

          </form>
        </div>
      )}

      {/* Search and Filter */}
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

      {/* Jobs Table */}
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
                      <span
                        className={`job-status ${(job.status || "Active").toLowerCase()}`}
                      >
                        {job.status || "Active"}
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
