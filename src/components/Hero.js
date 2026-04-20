import React from 'react';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Graphic Designer</h1>
        <p>Creative Designer & Developer</p>
        <div className="hero-buttons">
          <a href="#portfolio" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-secondary">Get In Touch</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;