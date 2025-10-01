import React from 'react';

const features = [
  {
    id: 1,
    title: 'Speaking Practice',
    text: 'Live 1:1 sessions with certified instructors to boost fluency & coherence.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 3v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 7l4-4 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21 15a8 8 0 1 1-18 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Mock Tests',
    text: 'Full-length, timed tests that mirror the official IELTS format with detailed score reports.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M7 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M7 12h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 3,
    title: 'AI Band Score',
    text: 'Upload speaking recordings & get an instant AI-predicted band with improvement tips.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Personalized Feedback',
    text: 'Actionable corrections on writing & speaking tailored to your common mistakes.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M4 21v-6a4 4 0 0 1 4-4h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 3v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M8 3v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section className="features container" id="courses">
      <h2 className="section__title">What we offer</h2>
      <p className="section__lead">A blend of human coaching and smart tools built for fast progress.</p>

      <div className="features__grid">
        {features.map(f => (
          <article key={f.id} className="card feature">
            <div className="feature__icon">{f.icon}</div>
            <h3 className="feature__title">{f.title}</h3>
            <p className="feature__text">{f.text}</p>
            <a className="feature__more" href="#contact">Learn more →</a>
          </article>
        ))}
      </div>
    </section>
  );
}
