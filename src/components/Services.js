import React from 'react';

function Services() {
  const services = [
    { icon: '🎨', title: 'Brand Identity', description: 'Creating unique brand identities that stand out' },
    { icon: '💻', title: 'UI/UX Design', description: 'Designing intuitive and beautiful user interfaces' },
    { icon: '🎬', title: 'Motion Graphics', description: 'Bringing designs to life with animation' },
  ];

  return (
    <section className="section services" id="services">
      <div className="container">
        <h2 className="section-title">My Services</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;