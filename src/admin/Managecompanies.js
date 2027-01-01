import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./managecompanies.css";

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function ManageCompanies() {
  const [users, setUsers] = useState(() => readList("jobconnect-users"));
  const [legacyCompanies, setLegacyCompanies] = useState(() => readList("jobconnect-companies"));
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    industry: "",
    status: "Active",
    documentName: "",
    documentData: ""
  });
  const jobs = useMemo(() => readList("jobconnect-jobs"), []);
  const applications = useMemo(() => readList("jobconnect-applications"), []);
  const employerAccounts = users.filter(
    (user) => user.role === "Employer" || user.role === "Company Admin"
  );
  const employerNames = new Set(
    employerAccounts.map((company) => (company.name || "").trim().toLowerCase()).filter(Boolean)
  );
  const additionalCompanies = legacyCompanies.filter(
    (company) => !employerNames.has((company.name || "").trim().toLowerCase())
  );
  const companies = [
    ...employerAccounts.map((company) => ({ ...company, source: "account" })),
    ...additionalCompanies.map((company) => ({ ...company, source: "directory" }))
  ];
  const activeJobs = jobs.filter((job) => (job.status || "Active") === "Active").length;
  const pendingApplications = applications.filter(
    (application) => application.status === "Pending"
  ).length;
  const filteredCompanies = companies.filter((company) =>
    `${company.name || ""} ${company.email || ""} ${company.location || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openAddForm = () => {
    setEditingCompany(null);
    setForm({ name: "", email: "", phone: "", location: "", industry: "", status: "Active", documentName: "", documentData: "" });
    setShowForm(true);
  };

  const openEditForm = (company) => {
    setEditingCompany(company);
    setForm({
      name: company.name || "",
      email: company.email || "",
      phone: company.phone || "",
      location: company.location || "",
      industry: company.industry || "",
      status: company.status || "Active",
      documentName: company.documentName || "",
      documentData: company.documentData || ""
    });
    setShowForm(true);
  };

  const handleFormChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleDocumentChange = (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((current) => ({
        ...current,
        documentName: file.name,
        documentData: String(reader.result || "")
      }));
    };
    reader.readAsDataURL(file);
  };

  const saveCompany = (event) => {
    event.preventDefault();

    if (editingCompany) {
      if (editingCompany.source === "account") {
        const updatedUsers = users.map((user) =>
          user.id === editingCompany.id ? { ...user, ...form } : user
        );
        setUsers(updatedUsers);
        localStorage.setItem("jobconnect-users", JSON.stringify(updatedUsers));
      } else {
        const updatedCompanies = legacyCompanies.map((company) =>
          company.id === editingCompany.id ? { ...company, ...form } : company
        );
        setLegacyCompanies(updatedCompanies);
        localStorage.setItem("jobconnect-companies", JSON.stringify(updatedCompanies));
      }
    } else {
      const newCompany = { ...form, id: Date.now(), createdAt: new Date().toISOString() };
      const updatedCompanies = [...legacyCompanies, newCompany];
      setLegacyCompanies(updatedCompanies);
      localStorage.setItem("jobconnect-companies", JSON.stringify(updatedCompanies));
    }

    setShowForm(false);
    setEditingCompany(null);
  };

  const removeCompany = (company) => {
    if (!window.confirm(`Remove ${company.name || "this company"} from JobConnect?`)) return;
    if (company.source === "account") {
      const updatedUsers = users.filter((user) => user.id !== company.id);
      setUsers(updatedUsers);
      localStorage.setItem("jobconnect-users", JSON.stringify(updatedUsers));
    } else {
      const updatedCompanies = legacyCompanies.filter((item) => item.id !== company.id);
      setLegacyCompanies(updatedCompanies);
      localStorage.setItem("jobconnect-companies", JSON.stringify(updatedCompanies));
    }
  };

  return (
    <section className="manage-companies-page">
      <header className="companies-heading">
        <div>
          <span className="companies-eyebrow">JOB CONNECT / COMPANY ADMIN</span>
          <h1>Company Administration</h1>
          <p>Manage company accounts, hiring activity and recruitment operations.</p>
        </div>
        <div className="companies-total">
          <span>COMPANY WORKSPACE</span>
          <strong>{String(companies.length).padStart(2, "0")}</strong>
          <small>Registered company accounts</small>
        </div>
      </header>

      <button type="button" className="add-company-admin-btn" onClick={openAddForm}>
        + Add Company
      </button>

      {showForm && (
        <form className="company-admin-form" onSubmit={saveCompany}>
          <div className="company-admin-form-heading">
            <div>
              <span>{editingCompany ? "UPDATE RECORD" : "NEW RECORD"}</span>
              <h2>{editingCompany ? "Edit Company" : "Add Company"}</h2>
            </div>
            <button type="button" onClick={() => setShowForm(false)} aria-label="Close company form">×</button>
          </div>
          <div className="company-admin-form-grid">
            <label>Company Name<input name="name" value={form.name} onChange={handleFormChange} required /></label>
            <label>Email<input type="email" name="email" value={form.email} onChange={handleFormChange} required /></label>
            <label>Phone<input name="phone" value={form.phone} onChange={handleFormChange} /></label>
            <label>Location<input name="location" value={form.location} onChange={handleFormChange} /></label>
            <label>Industry<input name="industry" value={form.industry} onChange={handleFormChange} /></label>
            <label>Status<select name="status" value={form.status} onChange={handleFormChange}><option>Active</option><option>Inactive</option></select></label>
            <label className="company-document-field">
              Verification Document
              <input type="file" name="document" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" onChange={handleDocumentChange} />
              {form.documentName && <small>Selected: {form.documentName}</small>}
            </label>
          </div>
          <div className="company-admin-form-actions">
            <button type="button" className="company-cancel-btn" onClick={() => setShowForm(false)}>Cancel</button>
            <button type="submit" className="company-save-btn">{editingCompany ? "Update Company" : "Save Company"}</button>
          </div>
        </form>
      )}

      <div className="companies-summary">
        <div><span>Employer accounts</span><strong>{companies.length}</strong></div>
        <div><span>Jobs posted</span><strong>{jobs.length}</strong></div>
        <div><span>Active jobs</span><strong>{activeJobs}</strong></div>
        <div><span>Pending applications</span><strong>{pendingApplications}</strong></div>
      </div>

      <div className="company-admin-actions" aria-label="Company admin quick actions">
        <Link to="/admin/jobs">
          <span className="company-action-icon">+</span>
          <div><strong>Manage Jobs</strong><small>Create and review job listings</small></div>
          <span className="company-action-arrow">→</span>
        </Link>
        <Link to="/admin/applications">
          <span className="company-action-icon">▤</span>
          <div><strong>Review Applications</strong><small>{pendingApplications} pending for review</small></div>
          <span className="company-action-arrow">→</span>
        </Link>
      </div>

      <div className="companies-toolbar">
        <input
          type="search"
          aria-label="Search companies"
          placeholder="Search company or email..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <span>Showing <strong>{filteredCompanies.length}</strong> of {companies.length}</span>
      </div>

      <div className="companies-table-wrap">
        <table className="companies-table">
          <thead><tr><th>Company / Contact</th><th>Email</th><th>Phone</th><th>Jobs posted</th><th>Document</th><th>Joined</th><th>Action</th></tr></thead>
          <tbody>
            {filteredCompanies.length ? filteredCompanies.map((company) => {
              const jobCount = jobs.filter((job) =>
                (job.company || "").trim().toLowerCase() === (company.name || "").trim().toLowerCase()
              ).length;
              return (
                <tr key={company.id}>
                  <td><div className="company-identity"><span>{(company.name || "C").trim().charAt(0).toUpperCase()}</span><strong>{company.name || "Unnamed company"}</strong></div></td>
                  <td>{company.email || "—"}</td>
                  <td>{company.phone || "—"}</td>
                  <td><span className="company-job-count">{jobCount}</span></td>
                  <td>
                    {company.documentData ? (
                      <a
                        className="company-document-link"
                        href={company.documentData}
                        download={company.documentName || "company-document"}
                      >
                        {company.documentName || "Download"}
                      </a>
                    ) : "—"}
                  </td>
                  <td>{company.createdAt ? new Date(company.createdAt).toLocaleDateString() : "—"}</td>
                  <td>
                    <div className="company-table-actions">
                      <button className="company-edit" onClick={() => openEditForm(company)}>Edit</button>
                      <button className="company-remove" onClick={() => removeCompany(company)}>Remove</button>
                    </div>
                  </td>
                </tr>
              );
            }) : <tr><td className="companies-empty" colSpan="7">{companies.length ? "No companies match your search." : "No employer or company admin accounts registered yet."}</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ManageCompanies;
