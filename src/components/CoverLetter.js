import React from 'react';
import './CoverLetter.css';

const CoverLetter = () => {
  return (
    <div className="cover-letter">
      <h2 className="cover-title">Cover Letter</h2>
      
      <div className="cover-content">
        <p className="cover-paragraph">
          Dear Sales Marker Hiring Team,
        </p>
        
        <p className="cover-paragraph">
          I am a 24-year-old Mongolian IT engineer with a genuine passion for technology and software development. I am excited about the opportunity to contribute to Sales Marker's innovative product development as a Full Stack Engineer.
        </p>
        
        <p className="cover-paragraph">
          My experience spans both frontend and backend development, with expertise in React.js, TypeScript, AWS services, and database management. I thrive in startup environments and am eager to make meaningful contributions to your team while continuing to grow as a developer.
        </p>
        
        <p className="cover-paragraph">
          Thank you for considering my application. I look forward to discussing how I can add value to Sales Marker.
        </p>
        
        <p className="cover-paragraph">
          Sincerely,<br />
          Ganbaatar Tuguldur
        </p>
      </div>
    </div>
  );
};

export default CoverLetter;
