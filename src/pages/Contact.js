import React from "react";
import contactOfficeImg from "../assets/contact-office.jpg";
import "./contact.css";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been submitted.");
    e.target.reset();
  };

  return (
    <div className="contact-page">
      <section className="contact-banner">
        <span>Get In Touch</span>
        <h1>Contact JobConnect</h1>
        <p>We are here to help you with your career journey.</p>
      </section>

      <section className="contact-section">
        <div className="contact-info">
          <h2>Let's Connect With Us</h2>

          <p>
            Have questions about jobs, companies, or our platform? Send us a
            message and our team will get back to you promptly.
          </p>

          <div className="contact-visual">
            <img
              src={contactOfficeImg}
              alt="Minimalist sunlit JobConnect office reception lounge"
            />
          </div>

          <div className="contact-details-grid">
            <div className="contact-detail">
              <h3>📍 Location</h3>
              <p>Ahmedabad, Gujarat, India</p>
            </div>

            <div className="contact-detail">
              <h3>📞 Phone</h3>
              <p>+91 9876543210</p>
            </div>

            <div className="contact-detail">
              <h3>✉ Email</h3>
              <p>info@jobconnect.com</p>
            </div>

            <div className="contact-detail">
              <h3>⏰ Working Hours</h3>
              <p>Mon – Sat: 9 AM – 6 PM</p>
            </div>
          </div>
        </div>

        <div className="contact-form-box">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input type="text" placeholder="Enter your name" required />

            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />

            <label>Subject</label>
            <input type="text" placeholder="Enter subject" required />

            <label>Your Message</label>
            <textarea rows="5" placeholder="Write your message..." required />

            <button type="submit">Send Message →</button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;
