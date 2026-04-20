import React from 'react';

function Portfolio() {
  const projects = [
    { id: 1, title: 'Brand Identity Design', description: 'Complete branding for tech startup', image: '🎨' },
    { id: 2, title: 'Mobile App UI', description: 'E-commerce app design', image: '📱' },
    { id: 3, title: 'Website Design', description: 'Modern corporate website', image: '💻' },
    { id: 4, title: 'Motion Graphics', description: 'Animated promotional video', image: '🎬' },
    { id: 5, title: 'Social Media Design', description: 'Marketing campaign visuals', image: '📢' },
    { id: 6, title: 'Print Design', description: 'Magazine and brochure design', image: '📰' },
  ];

  return (
    <section className="section portfolio" id="portfolio">
      <div className="container">
        <h2 className="section-title">My Portfolio</h2>
        <div className="portfolio-grid">
          {projects.map((project) => (
            <div className="portfolio-card" key={project.id}>
              <div style={{ 
                fontSize: '120px', 
                textAlign: 'center', 
                padding: '50px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)'
              }}>
                {project.image}
              </div>
              <div className="portfolio-card-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;