import React, { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="nav__container">
        <div className="nav__brand">
          <div className="nav__logo">Apex IELTS</div>
          <div className="nav__tag">Achieve Band 7+</div>
        </div>

        <button
          className="nav__toggle"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          <span className="hamburger" />
        </button>

        <nav className={`nav__links ${open ? 'nav__links--open' : ''}`}>
          <a href="#home" onClick={() => setOpen(false)}>Home</a>
          <a href="#courses" onClick={() => setOpen(false)}>Courses</a>
          <a href="#mock-tests" onClick={() => setOpen(false)}>Mock Tests</a>
          <a href="#testimonials" onClick={() => setOpen(false)}>Testimonials</a>
          <a className="cta cta--small" href="#contact" onClick={() => setOpen(false)}>Book Trial</a>
        </nav>
      </div>
    </header>
  );
}
