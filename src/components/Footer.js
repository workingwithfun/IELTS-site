import React from 'react';

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer__inner">
        <div className="footer__col">
          <div className="footer__brand">Apex IELTS</div>
          <p>Helping students reach their target band with confidence.</p>
          <p className="muted">© {new Date().getFullYear()} Apex IELTS. All rights reserved.</p>
        </div>

        <div className="footer__col">
          <h4>Quick links</h4>
          <ul className="footer__links">
            <li><a href="#courses">Courses</a></li>
            <li><a href="#mock-tests">Mock Tests</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Contact</h4>
          <p>📍 Mumbai, India</p>
          <p>✉️ contact@apexielts.example</p>
          <p>📞 +91 98765 43210</p>
        </div>
      </div>
    </footer>
  );
}
