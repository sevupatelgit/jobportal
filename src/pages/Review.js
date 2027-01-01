import React, { useState } from "react";
import "./review.css";

const avatarPalette = [
  "linear-gradient(135deg, #4f46e5 0%, #818cf8 100%)",
  "linear-gradient(135deg, #f59e0b 0%, #f97316 100%)",
  "linear-gradient(135deg, #059669 0%, #10b981 100%)",
  "linear-gradient(135deg, #e11d48 0%, #f43f5e 100%)",
  "linear-gradient(135deg, #312e81 0%, #6366f1 100%)",
  "linear-gradient(135deg, #7c3aed 0%, #c084fc 100%)"
];

function getInitials(name) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Reviews() {
  const reviews = [
    {
      name: "Rahul Patel",
      role: "Frontend Developer",
      text: "JobConnect helped me discover excellent job opportunities. The website is simple, fast, and effortless to use."
    },
    {
      name: "Priya Shah",
      role: "UI/UX Designer",
      text: "I found a great design opportunity through JobConnect. A very thoughtful and inspiring career platform."
    },
    {
      name: "Amit Patel",
      role: "Software Developer",
      text: "The job search experience is smooth and the curated opportunities match real industry demand."
    },
    {
      name: "Neha Desai",
      role: "HR Executive",
      text: "JobConnect makes it much easier to discover talented candidates for different open positions."
    },
    {
      name: "Karan Shah",
      role: "Web Developer",
      text: "A genuinely helpful platform for exploring new career paths and connecting directly with teams."
    },
    {
      name: "Anjali Patel",
      role: "Marketing Executive",
      text: "I enjoyed using JobConnect to browse different career options and land interviews quickly."
    }
  ];

  const [activeReview, setActiveReview] = useState(0);
  const moveReview = (direction) => {
    setActiveReview((current) => (current + direction + reviews.length) % reviews.length);
  };

  return (
    <div className="reviews-page">
      <section className="reviews-banner">
        <span>Testimonials</span>
        <h1>What People Say</h1>
        <p>Real experiences from our growing career community.</p>
      </section>

      <section className="reviews-section">
        <div className="reviews-heading">
          <h2>Our Happy Users</h2>
          <p>Discover what candidates and employers think about JobConnect.</p>
        </div>

        <div className="review-slider" aria-live="polite">
          <div className="review-card">
            <div className="review-user">
              <div
                className="review-avatar"
                style={{ background: avatarPalette[activeReview % avatarPalette.length] }}
                aria-hidden="true"
              >
                {getInitials(reviews[activeReview].name)}
              </div>
              <div>
                <h3>{reviews[activeReview].name}</h3>
                <span>{reviews[activeReview].role}</span>
              </div>
            </div>
            <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <p>“{reviews[activeReview].text}”</p>
          </div>
          <div className="review-controls">
            <button type="button" onClick={() => moveReview(-1)} aria-label="Previous review">←</button>
            <div className="review-dots" aria-label="Choose a review">
              {reviews.map((review, index) => (
                <button
                  type="button"
                  key={review.name}
                  className={index === activeReview ? "active" : ""}
                  onClick={() => setActiveReview(index)}
                  aria-label={`Show review ${index + 1}`}
                  aria-current={index === activeReview ? "true" : undefined}
                />
              ))}
            </div>
            <button type="button" onClick={() => moveReview(1)} aria-label="Next review">→</button>
          </div>
        </div>

        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <div className="review-card" key={review.name}>
              <div className="review-user">
                <div
                  className="review-avatar"
                  style={{ background: avatarPalette[index % avatarPalette.length] }}
                  aria-hidden="true"
                >
                  {getInitials(review.name)}
                </div>
                <div>
                  <h3>{review.name}</h3>
                  <span>{review.role}</span>
                </div>
              </div>

              <div className="review-stars">★★★★★</div>

              <p>{review.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Reviews;
