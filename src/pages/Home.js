
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import heroTeamImg from "../assets/hero-team.jpg";
import "./home.css";

const categories = [
  { icon: "💻", name: "IT & Software", jobs: "120+ Jobs" },
  { icon: "🎨", name: "Design", jobs: "80+ Jobs" },
  { icon: "📊", name: "Marketing", jobs: "95+ Jobs" },
  { icon: "💼", name: "Business", jobs: "75+ Jobs" },
  { icon: "📱", name: "Mobile Development", jobs: "60+ Jobs" },
  { icon: "📈", name: "Finance", jobs: "50+ Jobs" },
  { icon: "🧑‍💼", name: "Human Resources", jobs: "40+ Jobs" },
  { icon: "✍️", name: "Content Writing", jobs: "35+ Jobs" }
];

const featuredJobs = [
  {
    id: 1,
    icon: "💻",
    title: "React JS Developer",
    company: "Tech Solutions",
    location: "Ahmedabad",
    salary: "₹25K - ₹40K",
    type: "Full Time"
  },
  {
    id: 2,
    icon: "🎨",
    title: "UI/UX Designer",
    company: "Creative Studio",
    location: "Surat",
    salary: "₹20K - ₹35K",
    type: "Part Time"
  },
  {
    id: 3,
    icon: "⚡",
    title: "PHP Developer",
    company: "Web Technology",
    location: "Remote",
    salary: "₹22K - ₹38K",
    type: "Remote"
  }
];

function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/jobs?search=${encodeURIComponent(search)}`);
  };

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">YOUR CAREER STARTS HERE</span>

          <h1>
            Find Your <span>Dream Job</span><br />
            Build Your Future
          </h1>

          <p>
            Discover thousands of opportunities and connect
            with companies that value your talent.
          </p>

          <form className="hero-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Job title or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit">Search Jobs</button>
          </form>

          <div className="hero-popular">
            <b>Popular:</b>
            <Link className="hero-popular-chip" to="/jobs?search=React">React Developer</Link>
            <Link className="hero-popular-chip" to="/jobs?search=Designer">UI/UX Designer</Link>
            <Link className="hero-popular-chip" to="/jobs?search=PHP">PHP Developer</Link>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-image-frame">
            <img
              src={heroTeamImg}
              alt="Diverse professionals collaborating in a bright modern studio"
            />
          </div>
          <div className="hero-floating-badge">● 2K+ LIVE ROLES</div>
          <div className="hero-floating-card">
            <span>🎯</span>
            <div>
              <h4>Find Your Opportunity</h4>
              <p>Take the next career step</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="home-stats">
        <div><h2>500+</h2><p>Companies</p></div>
        <div><h2>10K+</h2><p>Job Seekers</p></div>
        <div><h2>2K+</h2><p>Jobs Posted</p></div>
        <div><h2>1K+</h2><p>Successful Matches</p></div>
      </section>

      {/* Categories */}
      <section className="category-section">
        <div className="section-heading">
          <span>EXPLORE OPPORTUNITIES</span>
          <h2>Popular Job Categories</h2>
          <p>Explore jobs from different industries and find your perfect match.</p>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <Link
              to={`/jobs?search=${encodeURIComponent(category.name)}`}
              className="category-card"
              key={index}
            >
              <div className="category-icon">{category.icon}</div>
              <h3>{category.name}</h3>
              <p>{category.jobs}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="featured-section">
        <div className="section-heading">
          <span>RECENT OPPORTUNITIES</span>
          <h2>Featured Jobs</h2>
          <p>Explore some of the latest opportunities available.</p>
        </div>

        <div className="featured-grid">
          {featuredJobs.map((job) => (
            <div className="featured-card" key={job.id}>
              <div className="featured-top">
                <div className="featured-icon">{job.icon}</div>
                <span>{job.type}</span>
              </div>

              <h3>{job.title}</h3>
              <h4>{job.company}</h4>

              <p>📍 {job.location}</p>
              <p>💰 {job.salary}</p>

              <Link to="/jobs" className="featured-btn">
                View Jobs
              </Link>
            </div>
          ))}
        </div>

        <div className="view-all">
          <Link to="/jobs">Explore All Jobs →</Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <div className="section-heading">
          <span>WHY JOBCONNECT</span>
          <h2>Why Choose Us?</h2>
          <p>We make finding your next opportunity easier.</p>
        </div>

        <div className="why-grid">
          <div className="why-card">
            <div>🔍</div>
            <h3>Easy Job Search</h3>
            <p>Find suitable jobs using simple search and filters.</p>
          </div>

          <div className="why-card">
            <div>🏢</div>
            <h3>Top Companies</h3>
            <p>Explore opportunities from different companies.</p>
          </div>

          <div className="why-card">
            <div>🚀</div>
            <h3>Career Growth</h3>
            <p>Discover opportunities to develop your career.</p>
          </div>

          <div className="why-card">
            <div>🤝</div>
            <h3>Easy Applications</h3>
            <p>Explore job details and apply through one platform.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-section">
        <div className="section-heading">
          <span>SIMPLE PROCESS</span>
          <h2>How It Works</h2>
        </div>

        <div className="how-grid">
          <div className="how-card">
            <span>01</span>
            <h3>Create Account</h3>
            <p>Register and create your job seeker profile.</p>
          </div>

          <div className="how-card">
            <span>02</span>
            <h3>Find Your Job</h3>
            <p>Search and explore suitable job opportunities.</p>
          </div>

          <div className="how-card">
            <span>03</span>
            <h3>Apply for Job</h3>
            <p>Choose a suitable job and submit your application.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta">
        <h2>Ready to Start Your Career?</h2>
        <p>Explore opportunities and take the next step towards your future.</p>
        <Link to="/jobs">Find Jobs Now →</Link>
      </section>

    </div>
  );
}

export default Home;
