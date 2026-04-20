import React from 'react';

function Testimonials() {
  const testimonials = [
    { 
      name: 'Sarah Johnson', 
      role: 'Marketing Director', 
      text: 'Amazing work! The designs exceeded our expectations. Highly recommended!',
      avatar: '👩'
    },
    { 
      name: 'Michael Chen', 
      role: 'CEO, TechStart', 
      text: 'Professional, creative, and timely. A pleasure to work with!',
      avatar: '👨'
    },
    { 
      name: 'Emily Davis', 
      role: 'Brand Manager', 
      text: 'Transformed our brand identity completely. Outstanding results!',
      avatar: '👩‍'
    },
  ];

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <h2 className="section-title">Client Testimonials</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div className="testimonial-card" key={index}>
              <div className="testimonial-header">
                <div className="testimonial-avatar">{testimonial.avatar}</div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
              <blockquote>"{testimonial.text}"</blockquote>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;