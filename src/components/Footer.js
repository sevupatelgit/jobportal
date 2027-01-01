import React from "react";
import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import "./footer.css";

function Footer() {
  return (
    <footer className="job-footer">
      <div className="footer-container">
        <div className="footer-column footer-brand-col">
          <BrandLogo variant="light" />

          <p className="footer-tagline">
            Connecting ambitious professionals with forward-thinking companies.
            Build a career you love with JobConnect.
          </p>

          <div className="footer-social">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/jobs">Find Jobs</Link>
          <Link to="/about">About Us</Link>
          <Link to="/reviews">Reviews</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          <h3>For Candidates</h3>
          <Link to="/jobs">Browse Jobs</Link>
          <Link to="/jobs">Popular Jobs</Link>
          <Link to="/jobs">Career Opportunities</Link>
          <Link to="/contact">Support</Link>
        </div>

        <div className="footer-column">
          <h3>Contact Us</h3>
          <p className="footer-info-line"><span>Location</span> Surat, Gujarat, India</p>
          <p className="footer-info-line"><span>Phone</span> +91 9876543210</p>
          <p className="footer-info-line"><span>Email</span> info@jobconnect.com</p>
          <p className="footer-info-line"><span>Hours</span> Mon–Sat, 9 AM – 6 PM</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2027 JobConnect. All Rights Reserved.</p>

        <div className="footer-policy">
          <Link to="/contact">Privacy Policy</Link>
          <Link to="/contact">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
