import React from 'react';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">
            Score Band 7+ — Confident, Prepared, IELTS-Ready
          </h1>
          <p className="hero__subtitle">
            Personalized lessons, realistic mock tests, and AI-driven band predictions to accelerate your success.
          </p>

          <div className="hero__actions">
            <a className="cta" href="#contact">Book Free Trial</a>
            <a className="btn btn--ghost" href="#courses">View Courses</a>
          </div>

          <ul className="hero__highlights">
            <li>Small batches & 1:1 speaking practice</li>
            <li>Official-style mock tests every week</li>
            <li>AI Band predictor & feedback</li>
          </ul>
        </div>

        <div className="hero__visual" aria-hidden>
          <img
            src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1050&q=80"
            alt="Student studying for IELTS"
          />
          <div className="hero__badge">Free trial • live assessment</div>
        </div>
      </div>
    </section>
  );
}
