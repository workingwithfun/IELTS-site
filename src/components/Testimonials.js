import React from 'react';

const reviews = [
  {
    id: 1,
    name: 'Ashish R.',
    rating: 5,
    text: 'The mock tests felt just like the exam day. My speaking confidence improved massively.',
    avatar: 'https://i.pravatar.cc/100?img=12',
  },
  {
    id: 2,
    name: 'Neha P.',
    rating: 4,
    text: 'AI scoring highlighted where I lost marks. The 1:1 feedback was focused and actionable.',
    avatar: 'https://i.pravatar.cc/100?img=47',
  },
  {
    id: 3,
    name: 'Dhruv K.',
    rating: 4,
    text: 'Great teachers and flexible timings. I saw steady progress over 8 weeks.',
    avatar: 'https://i.pravatar.cc/100?img=56',
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials container" id="testimonials">
      <h2 className="section__title">Student Testimonials</h2>
      <p className="section__lead">Real students. Real results.</p>

      <div className="testimonials__list">
        {reviews.map((r) => (
          <figure className="review" key={r.id}>
            <img
              className="review__avatar"
              src={r.avatar}
              alt={`${r.name} avatar`}
            />

            <div className="review__body">
              {/* ✅ Name at the top */}
              <div className="review__header">
                <strong className="review__name">{r.name}</strong>
              </div>

              {/* ⭐ Rating */}
              <div className="review__rating">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={i < r.rating ? 'star filled' : 'star'}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* ✅ Testimonial text */}
              <blockquote className="review__text">“{r.text}”</blockquote>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
