import React from 'react';

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-inner">
        <div className="hero-content">
          <h1 className="hero-title">
            Learning that fits your life
          </h1>
          <p className="hero-sub">
            Skills for your present (and your future). Get started with courses
            in tech, business, AI, design, and more.
          </p>
          <button className="btn primary">Browse courses</button>
        </div>

        <div className="hero-graphic">
          <div className="hero-card hero-card-1">
            <p className="hero-card-title">Top categories</p>
            <ul>
              <li>Python</li>
              <li>Web development</li>
              <li>Data science</li>
            </ul>
          </div>
          <div className="hero-card hero-card-2">
            <p className="hero-card-title">Learners are viewing</p>
            <p className="hero-card-meta">Join thousands of students today</p>
          </div>
        </div>
      </div>
    </section>
  );
}
