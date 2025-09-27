import React from 'react';
import './PersonalInfo.css';

const PersonalInfo = () => {
  return (
    <div className="personal-info">
      <div className="header-section">
        <h1 className="name">Ganbaatar Tuguldur</h1>
        <h2 className="title">Full Stack Engineer</h2>
      </div>

      <div className="contact-section">
        <h3 className="section-title">Contact</h3>
        <div className="contact-item">
          <span className="contact-label">Email:</span>
          <span className="contact-value">tuguldur.gee.2001@gmail.com</span>
        </div>
        <div className="contact-item">
          <span className="contact-label">Phone:</span>
          <span className="contact-value">(070) 9022-0650</span>
        </div>
        <div className="contact-item">
          <span className="contact-label">Location:</span>
          <span className="contact-value">Japan, Tokyo</span>
        </div>
        {/* <div className="contact-item">
          <span className="contact-label">LinkedIn:</span>
          <span className="contact-value">linkedin.com/in/CodyCody</span>
        </div> */}
      </div>

      <div className="education-section">
        <h3 className="section-title">Education</h3>
        <div className="education-item">
          <h4 className="degree">Collage degree of electronic engineering</h4>
          <div className="institution">National Institute of Technology Tomakomai College</div>
          <div className="education-dates">2020 - 2023</div>
          <div className="education-location">Hokkaido Tomakomai, JP</div>
        </div>
      </div>

      <div className="skills-section">
        <h3 className="section-title">Technical Skills</h3>
        <div className="skills-list">
          <div className="skill-item">React.js</div>
          <div className="skill-item">TypeScript</div>
          <div className="skill-item">JavaScript</div>
          <div className="skill-item">Python</div>
          <div className="skill-item">Node.js</div>
          <div className="skill-item">AWS Services (Lambda, S3, Amplify, API Gateway, Cognito)</div>
          <div className="skill-item">PostgreSQL</div>
          <div className="skill-item">DynamoDB</div>
          <div className="skill-item">Docker</div>
        </div>
      </div>

      <div className="certifications-section">
        <h3 className="section-title">Languages</h3>
        <div className="certifications-list">
          <div className="cert-item">English (TOEIC 850)</div>
          <div className="cert-item">Japanese (JLPT N2)</div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfo;
