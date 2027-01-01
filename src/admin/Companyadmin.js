
import React, { useState } from "react";
import "./companyadmin.css";

function ManageCompanies() {
  const defaultCompanies = [
    {
      id: 1,
      name: "Tech Solutions",
      email: "hr@techsolutions.com",
      phone: "9876543210",
      location: "Ahmedabad",
      industry: "IT Services",
      status: "Active"
    },
    {
      id: 2,
      name: "Creative Studio",
      email: "info@creative.com",
      phone: "9876501234",
      location: "Surat",
      industry: "Design",
      status: "Active"
    }
  ];

  const [companies, setCompanies] = useState(() => {
    try {
      const saved = localStorage.getItem("jobconnect-companies");
      return saved ? JSON.parse(saved) : defaultCompanies;
    } catch {
      return defaultCompanies;
    }
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    industry: "",
    status: "Active"
  });

  const saveCompanies = (updated) => {
    setCompanies(updated);
    localStorage.setItem(
      "jobconnect-companies",
      JSON.stringify(updated)
    );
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
      name: "",
      email: "",
      phone: "",
      location: "",
      industry: "",
      status: "Active"
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      const updated = companies.map((company) =>
        company.id === editId
          ? { ...formData, id: editId }
          : company
      );

      saveCompanies(updated);
    } else {
      const newCompany = {
        ...formData,
        id: Date.now()
      };

      saveCompanies([...companies, newCompany]);
    }

    setShowForm(false);
    setEditId(null);
  };

  const editCompany = (company) => {
    setFormData({
      name: company.name,
      email: company.email,
      phone: company.phone,
      location: company.location,
      industry: company.industry,
      status: company.status
    });

    setEditId(company.id);
    setShowForm(true);
  };

  const deleteCompany = (id) => {
    if (window.confirm("Are you sure you want to delete this company?")) {
      saveCompanies(
        companies.filter((company) => company.id !== id)
      );
    }
  };

  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(search.toLowerCase()) ||
      company.email.toLowerCase().includes(search.toLowerCase()) ||
      company.location.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filter === "All" || company.status === filter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="manage-companies-page">

      {/* Header */}
      <div className="companies-header">
        <div>
          <h1>Manage Companies</h1>
          <p>Add, edit and manage registered companies.</p>
        </div>

        <button
          className="add-company-btn"
          onClick={openAddForm}
        >
          + Add Company
        </button>
      </div>

      {/* Statistics */}
      <div className="company-stats">

        <div className="company-stat-card">
          <h3>{companies.length}</h3>
          <p>Total Companies</p>
        </div>

        <div className="company-stat-card">
          <h3>
            {companies.filter(c => c.status === "Active").length}
          </h3>
          <p>Active Companies</p>
        </div>

        <div className="company-stat-card">
          <h3>
            {companies.filter(c => c.status === "Inactive").length}
          </h3>
          <p>Inactive Companies</p>
        </div>

      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="company-form-card">

          <h2>
            {editId !== null ? "Edit Company" : "Add New Company"}
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="company-form-grid">

              <input
                type="text"
                name="name"
                placeholder="Company Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Company Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                title="Enter a 10-digit phone number"
                required
              />

              <input
                type="text"
                name="location"
                placeholder="Company Location"
                value={formData.location}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="industry"
                placeholder="Industry"
                value={formData.industry}
                onChange={handleChange}
                required
              />

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

            </div>

            <div className="company-form-actions">
              <button type="submit" className="save-company-btn">
                {editId !== null ? "Update Company" : "Save Company"}
              </button>

              <button
                type="button"
                className="cancel-company-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Search and Filter */}
      <div className="companies-toolbar">

        <input
          type="text"
          placeholder="Search company, email or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

      </div>

      {/* Company Table */}
      <div className="companies-table-card">

        <div className="companies-table-scroll">

          <table className="companies-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Company Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Location</th>
                <th>Industry</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredCompanies.length > 0 ? (
                filteredCompanies.map((company, index) => (
                  <tr key={company.id}>

                    <td>{index + 1}</td>
                    <td>{company.name}</td>
                    <td>{company.email}</td>
                    <td>{company.phone}</td>
                    <td>{company.location}</td>
                    <td>{company.industry}</td>

                    <td>
                      <span
                        className={`company-status ${company.status.toLowerCase()}`}
                      >
                        {company.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="edit-company-btn"
                        onClick={() => editCompany(company)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-company-btn"
                        onClick={() => deleteCompany(company.id)}
                      >
                        Delete
                      </button>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="no-companies">
                    No companies found.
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

export default ManageCompanies;
