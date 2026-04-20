import React from 'react';

function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-image">👨‍🎨</div>
          <div className="about-text">
            <h3>Who Am I?</h3>
            <p>
              I'm a passionate Graphic Designer with over 5 years of experience 
              in creating stunning visual designs. I specialize in brand identity, 
              UI/UX design, and motion graphics. My goal is to help businesses 
              communicate their message effectively through creative design solutions.
            </p>
            <p style={{ marginTop: '20px' }}>
              I believe in creating designs that not only look beautiful but also 
              serve a purpose and provide value to users.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;