
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./job.css";

const USER_AUTH_KEY = "jobconnect-user-authenticated";
const PENDING_JOB_KEY = "jobconnect-pending-job-id";

const jobData = [
  {
    id: 1,
    title: "React JS Developer",
    company: "Tech Solutions",
    location: "Surat",
    salary: "₹25,000 - ₹40,000",
    type: "Full Time",
    experience: "0-2 Years",
    description: "Develop modern web applications using React JS."
  },
  {
    id: 2,
    title: "Web Designer",
    company: "Creative Studio",
    location: "Ahmedabad",
    salary: "₹18,000 - ₹30,000",
    type: "Part Time",
    experience: "0-1 Years",
    description: "Create attractive and responsive website designs."
  },
  {
    id: 3,
    title: "PHP Developer",
    company: "Web Technology",
    location: "Mumbai",
    salary: "₹20,000 - ₹35,000",
    type: "Full Time",
    experience: "1-3 Years",
    description: "Build dynamic websites using PHP and MySQL."
  },
  {
    id: 4,
    title: "UI/UX Designer",
    company: "Design Hub",
    location: "Remote",
    salary: "₹22,000 - ₹38,000",
    type: "Remote",
    experience: "0-2 Years",
    description: "Design user-friendly digital experiences."
  },
  {
    id: 5,
    title: "Python Developer",
    company: "Code World",
    location: "Ahmedabad",
    salary: "₹30,000 - ₹45,000",
    type: "Full Time",
    experience: "1-2 Years",
    description: "Develop applications using Python."
  },
  {
    id: 6,
    title: "Digital Marketing",
    company: "Market Pro",
    location: "Surat",
    salary: "₹15,000 - ₹25,000",
    type: "Part Time",
    experience: "Fresher",
    description: "Manage social media and marketing campaigns."
  },
  {
    id: 7,
    title: "Frontend Developer",
    company: "Bright Apps",
    location: "Ahmedabad",
    salary: "₹28,000 - ₹45,000",
    type: "Full Time",
    experience: "1-3 Years",
    description: "Build responsive interfaces with JavaScript and modern frontend tools."
  },
  {
    id: 8,
    title: "Backend Developer",
    company: "CloudNova",
    location: "Mumbai",
    salary: "₹35,000 - ₹55,000",
    type: "Full Time",
    experience: "2-4 Years",
    description: "Create reliable APIs and services for web applications."
  },
  {
    id: 9,
    title: "Graphic Designer",
    company: "Pixel House",
    location: "Surat",
    salary: "₹18,000 - ₹30,000",
    type: "Part Time",
    experience: "0-2 Years",
    description: "Design graphics for digital campaigns and brand materials."
  },
  {
    id: 10,
    title: "Data Analyst",
    company: "Insight Works",
    location: "Remote",
    salary: "₹30,000 - ₹50,000",
    type: "Remote",
    experience: "1-3 Years",
    description: "Analyze datasets and share findings through reports and dashboards."
  },
  {
    id: 11,
    title: "Content Writer",
    company: "WordCraft Media",
    location: "Ahmedabad",
    salary: "₹16,000 - ₹28,000",
    type: "Part Time",
    experience: "Fresher",
    description: "Write website articles, product content, and social posts."
  },
  {
    id: 12,
    title: "Android Developer",
    company: "Mobile First",
    location: "Mumbai",
    salary: "₹32,000 - ₹52,000",
    type: "Full Time",
    experience: "1-3 Years",
    description: "Develop and improve applications for Android devices."
  },
  {
    id: 13,
    title: "Customer Support Executive",
    company: "HelpDesk Plus",
    location: "Surat",
    salary: "₹15,000 - ₹24,000",
    type: "Full Time",
    experience: "Fresher",
    description: "Help customers resolve questions through chat, email, and phone."
  },
  {
    id: 14,
    title: "HR Coordinator",
    company: "PeopleBridge",
    location: "Ahmedabad",
    salary: "₹20,000 - ₹32,000",
    type: "Full Time",
    experience: "0-2 Years",
    description: "Support recruitment, interview scheduling, and employee onboarding."
  },
  {
    id: 15,
    title: "Software Tester",
    company: "QualityCore",
    location: "Remote",
    salary: "₹25,000 - ₹40,000",
    type: "Remote",
    experience: "1-3 Years",
    description: "Test web applications, document issues, and improve product quality."
  },
  {
    id: 16,
    title: "SEO Specialist",
    company: "SearchSpark",
    location: "Mumbai",
    salary: "₹22,000 - ₹36,000",
    type: "Full Time",
    experience: "1-2 Years",
    description: "Improve website visibility with keyword research and SEO reporting."
  },
  {
    id: 17,
    title: "Sales Associate",
    company: "Northstar Retail",
    location: "Surat",
    salary: "₹18,000 - ₹30,000",
    type: "Full Time",
    experience: "Fresher",
    description: "Understand customer needs and recommend suitable products and services."
  },
  {
    id: 18,
    title: "Cloud Engineer",
    company: "Skyline Systems",
    location: "Remote",
    salary: "₹40,000 - ₹65,000",
    type: "Remote",
    experience: "2-5 Years",
    description: "Maintain cloud infrastructure and support secure deployments."
  },
  {
    id: 19,
    title: "Project Coordinator",
    company: "BuildRight Group",
    location: "Ahmedabad",
    salary: "₹24,000 - ₹38,000",
    type: "Full Time",
    experience: "1-3 Years",
    description: "Coordinate project schedules, updates, and team communication."
  },
  {
    id: 20,
    title: "Video Editor",
    company: "Frame & Focus",
    location: "Mumbai",
    salary: "₹20,000 - ₹34,000",
    type: "Part Time",
    experience: "0-2 Years",
    description: "Edit videos for online audiences and social platforms."
  }
];

function Jobs() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [type, setType] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicationMode, setApplicationMode] = useState(false);
  const [appliedJobs, setAppliedJobs] = useState(() => {
    const userEmail = window.sessionStorage.getItem("jobconnect-user-email") || "";
    const applications = JSON.parse(window.localStorage.getItem("jobconnect-applications") || "[]");
    return applications
      .filter(application => application.email && application.email.toLowerCase() === userEmail.toLowerCase())
      .map(application => application.jobId)
      .filter(Boolean);
  });
  const [resume, setResume] = useState(null);
  const [resumeError, setResumeError] = useState("");

  useEffect(() => {
    const pendingJobId = Number(window.sessionStorage.getItem(PENDING_JOB_KEY));
    if (!pendingJobId) return;

    window.sessionStorage.removeItem(PENDING_JOB_KEY);
    if (window.sessionStorage.getItem(USER_AUTH_KEY) !== "true") return;

    const pendingJob = jobData.find(job => job.id === pendingJobId);
    if (!pendingJob) return;

    setSelectedJob(pendingJob);
    setApplicationMode(true);
  }, []);

  const filteredJobs = jobData.filter((job) => {
    const matchSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchLocation =
      location === "All" || job.location === location;

    const matchType =
      type === "All" || job.type === type;

    return matchSearch && matchLocation && matchType;
  });

  const handleApply = (job) => {
    if (appliedJobs.includes(job.id)) return;

    if (window.sessionStorage.getItem(USER_AUTH_KEY) !== "true") {
      navigate("/login", { state: { pendingJobId: job.id } });
      return;
    }

    setResume(null);
    setResumeError("");
    setSelectedJob(job);
    setApplicationMode(true);
  };

  const submitApplication = (event) => {
    event.preventDefault();
    if (!resume || !selectedJob) {
      setResumeError("Please attach your resume to continue.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const users = JSON.parse(window.localStorage.getItem("jobconnect-users") || "[]");
      const userEmail = window.sessionStorage.getItem("jobconnect-user-email") || "";
      const user = users.find(candidate => candidate.email.toLowerCase() === userEmail.toLowerCase());
      const applications = JSON.parse(window.localStorage.getItem("jobconnect-applications") || "[]");
      const application = {
        id: Date.now(),
        jobId: selectedJob.id,
        name: user ? user.name : userEmail || "Job seeker",
        email: userEmail,
        job: selectedJob.title,
        status: "Pending",
        resumeName: resume.name,
        resumeData: reader.result,
        submittedAt: new Date().toISOString()
      };

      try {
        window.localStorage.setItem("jobconnect-applications", JSON.stringify([...applications, application]));
        setAppliedJobs(currentJobs => [...currentJobs, selectedJob.id]);
        setSelectedJob(null);
        setApplicationMode(false);
        setResume(null);
        window.alert("Your application and resume were submitted successfully.");
      } catch {
        setResumeError("Could not save this resume in the browser. Please try a smaller file.");
      }
    };
    reader.onerror = () => setResumeError("The selected resume could not be read. Please try again.");
    reader.readAsDataURL(resume);
  };

  const clearFilters = () => {
    setSearch("");
    setLocation("All");
    setType("All");
  };

  if (selectedJob && applicationMode) {
    return (
      <div className="application-page">
        <button className="application-back" onClick={() => { setApplicationMode(false); setSelectedJob(null); }}>
          <span aria-hidden="true">←</span> Back to jobs
        </button>

        <div className="application-layout">
          <section className="application-intro">
            <span className="application-eyebrow">YOUR NEXT CHAPTER</span>
            <h1>Apply with<br /><em>confidence.</em></h1>
            <p>One quick step brings you closer to your next opportunity. Review the role and attach your latest resume.</p>
            <div className="application-role-card">
              <div className="application-role-mark">{selectedJob.company?.slice(0, 1) || "J"}</div>
              <div>
                <h2>{selectedJob.title}</h2>
                <p>{selectedJob.company}</p>
              </div>
              <span className="application-role-type">{selectedJob.type}</span>
              <div className="application-role-meta">
                <span>⌖ {selectedJob.location}</span>
                <span>{selectedJob.salary}</span>
                <span>{selectedJob.experience} experience</span>
              </div>
            </div>
            <div className="application-note"><span>✓</span><p><b>Your details stay private.</b><br />Your resume is shared with this employer for hiring purposes.</p></div>
          </section>

          <section className="application-panel">
            <div className="application-panel-head">
              <div className="application-step">STEP 1 OF 1</div>
              <h2>Send your application</h2>
              <p>Upload a resume so the hiring team can learn more about you.</p>
            </div>
            <form className="application-form" onSubmit={submitApplication}>
              <label className="resume-dropzone" htmlFor="application-resume">
                <span className="resume-upload-icon">↑</span>
                <strong>{resume ? resume.name : "Choose your resume · Required"}</strong>
                <span>{resume ? "Ready to attach" : "PDF, DOC, or DOCX · up to 2 MB"}</span>
                <input
                  id="application-resume"
                  type="file"
                  required
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={event => {
                    const file = event.target.files && event.target.files[0];
                    setResumeError("");
                    if (!file) return setResume(null);
                    if (!/\.(pdf|doc|docx)$/i.test(file.name)) {
                      setResume(null);
                      setResumeError("Choose a PDF, DOC, or DOCX resume.");
                    } else if (file.size > 2 * 1024 * 1024) {
                      setResume(null);
                      setResumeError("Resume must be 2 MB or smaller.");
                    } else {
                      setResume(file);
                    }
                  }}
                />
              </label>
              {resumeError && <p className="application-error" role="alert">{resumeError}</p>}
              <button className="application-submit" type="submit" disabled={appliedJobs.includes(selectedJob.id)}>
                {appliedJobs.includes(selectedJob.id) ? "Already applied" : "Submit application"}<span aria-hidden="true">→</span>
              </button>
              <p className="application-submit-hint">By submitting, you confirm that the information in your resume is accurate.</p>
            </form>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="jobs-page">

      <div className="jobs-heading">
        <h1>Find Your Dream Job</h1>
        <p>Discover opportunities that match your skills and career goals.</p>
      </div>

      <div className="job-search">

        <input
          type="text"
          placeholder="Search job title or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          <option value="All">All Locations</option>
          <option value="Surat">Surat</option>
          <option value="Ahmedabad">Ahmedabad</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Remote">Remote</option>
        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="All">All Job Types</option>
          <option value="Full Time">Full Time</option>
          <option value="Part Time">Part Time</option>
          <option value="Remote">Remote</option>
        </select>

        <button onClick={clearFilters}>Clear Filters</button>

      </div>

      <div className="results-heading">
        <h2>Available Jobs</h2>
        <p>{filteredJobs.length} jobs found</p>
      </div>

      <div className="job-list">

        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <div className="job-card" key={job.id}>

              <div className="job-top">
                <div className="job-icon">💼</div>
                <span className="job-type">{job.type}</span>
              </div>

              <h2>{job.title}</h2>
              <h4>{job.company}</h4>

              <p>📍 {job.location}</p>
              <p>💰 {job.salary}</p>
              <p>Experience: {job.experience}</p>

              <div className="job-buttons">
                <button
                  className="details-btn"
                  onClick={() => setSelectedJob(job)}
                >
                  View Details
                </button>

                <button
                  className="apply-btn"
                  onClick={() => handleApply(job)}
                  disabled={appliedJobs.includes(job.id)}
                >
                  {appliedJobs.includes(job.id) ? "Applied" : "Apply Now"}
                </button>
              </div>

            </div>
          ))
        ) : (
          <div className="no-jobs">
            <h2>No Jobs Found!</h2>
            <p>Try changing your search or filters.</p>
            <button onClick={clearFilters}>Show All Jobs</button>
          </div>
        )}

      </div>

      {selectedJob && (
        <div className="modal-overlay">
          <div className="job-modal">

            <button
              className="close-btn"
              onClick={() => setSelectedJob(null)}
            >
              ×
            </button>

            <h2>{selectedJob.title}</h2>
            <h4>{selectedJob.company}</h4>

            <p><b>Location:</b> {selectedJob.location}</p>
            <p><b>Salary:</b> {selectedJob.salary}</p>
            <p><b>Job Type:</b> {selectedJob.type}</p>
            <p><b>Experience:</b> {selectedJob.experience}</p>

            <h3>Job Description</h3>
            <p>{selectedJob.description}</p>

            <form className="application-form" onSubmit={submitApplication}>
              <label htmlFor="application-resume">Attach your resume (required · PDF, DOC, or DOCX; max 2 MB)</label>
              <input
                id="application-resume"
                type="file"
                required
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={event => {
                  const file = event.target.files && event.target.files[0];
                  setResumeError("");
                  if (!file) return setResume(null);
                  if (!/\.(pdf|doc|docx)$/i.test(file.name)) {
                    setResume(null);
                    setResumeError("Choose a PDF, DOC, or DOCX resume.");
                  } else if (file.size > 2 * 1024 * 1024) {
                    setResume(null);
                    setResumeError("Resume must be 2 MB or smaller.");
                  } else {
                    setResume(file);
                  }
                }}
              />
              {resumeError && <p className="application-error" role="alert">{resumeError}</p>}
              <button className="apply-btn" type="submit" disabled={appliedJobs.includes(selectedJob.id)}>
                {appliedJobs.includes(selectedJob.id) ? "Already Applied" : "Submit Application"}
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default Jobs;
