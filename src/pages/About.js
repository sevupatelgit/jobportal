
import React from "react";
import aboutWorkspaceImg from "../assets/about-workspace.jpg";
import "./about.css";

function About() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">ABOUT JOBCONNECT</span>
          <h1>Connecting Talent With <span>Opportunity</span></h1>
          <p>
            We make job searching easier by connecting talented people
            with companies that help them grow and succeed.
          </p>
          <a href="/jobs" className="about-btn">Explore Jobs</a>
        </div>
      </section>

      {/* Who We Are */}
      <section className="about-intro">
        <div className="about-image">
          <img
            src={aboutWorkspaceImg}
            alt="Colleagues collaborating next to a glass whiteboard in a bright modern studio"
          />
        </div>

        <div className="about-text">
          <span className="section-label">WHO WE ARE</span>
          <h2>Building Better Careers, Together</h2>
          <p>
            JobConnect is an online job portal designed to make the
            recruitment process simple and convenient. We help job
            seekers discover suitable opportunities and allow employers
            to connect with talented candidates.
          </p>
          <p>
            Our goal is to create a platform where finding a job and
            hiring the right person becomes easier, faster, and more
            accessible.
          </p>
          <a href="/jobs" className="about-link">Find Your Next Job →</a>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mission-section">
        <div className="mission-card">
          <div className="mission-icon">🎯</div>
          <h3>Our Mission</h3>
          <p>
            To connect job seekers and employers through a simple,
            reliable, and user-friendly recruitment platform.
          </p>
        </div>

        <div className="mission-card">
          <div className="mission-icon">🚀</div>
          <h3>Our Vision</h3>
          <p>
            To become a trusted platform that helps people discover
            career opportunities and supports business growth.
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="about-stats">
        <div>
          <h2>500+</h2>
          <p>Job Opportunities</p>
        </div>
        <div>
          <h2>200+</h2>
          <p>Companies</p>
        </div>
        <div>
          <h2>1,000+</h2>
          <p>Registered Users</p>
        </div>
        <div>
          <h2>50+</h2>
          <p>Job Categories</p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="choose-section">
        <span className="section-label">WHY JOBCONNECT?</span>
        <h2>Why Choose Us</h2>
        <p className="choose-description">
          We provide useful tools to make your job search and recruitment
          experience easier.
        </p>

        <div className="choose-grid">
          <div className="choose-card">
            <span>🔍</span>
            <h3>Easy Job Search</h3>
            <p>Find opportunities based on your skills and interests.</p>
          </div>

          <div className="choose-card">
            <span>🏢</span>
            <h3>Trusted Companies</h3>
            <p>Explore career opportunities from different employers.</p>
          </div>

          <div className="choose-card">
            <span>⚡</span>
            <h3>Quick Applications</h3>
            <p>Apply for suitable jobs through a simple process.</p>
          </div>

          <div className="choose-card">
            <span>🤝</span>
            <h3>Career Support</h3>
            <p>Discover opportunities that support your career growth.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>Your Career Journey Starts Here</h2>
        <p>Discover new opportunities and take the next step in your career.</p>
        <a href="/jobs" className="about-btn">Find Jobs Now</a>
      </section>

    </div>
  );
}

export default About;
