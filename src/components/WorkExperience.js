import React from 'react';
import './WorkExperience.css';

const WorkExperience = () => {
  const workExperience = [
    {
      title: "Junior Full Stack Developer",
      company: "Dentsu Data Artist Mongol",
      dates: "2023.04 - 2024.05",
      location: "Ulaanbaatar, Mongolia",
      achievements: [
        "Developed full-stack web applications using React.js and JavaScript, integrating OpenAI APIs for AI-powered features including chatbot translation and meeting summarization.",
        "Built responsive frontend interfaces and backend services for image recognition applications, improving user experience and workflow automation.",
        "Implemented RESTful APIs and database integration for chatbot solutions, handling data processing and user interactions.",
        "Collaborated in agile development environment, contributing to both frontend and backend components of web applications."
      ]
    },
    {
      title: "Software Engineer",
      company: "Mirai LLC",
      dates: "2024.05 - 2025.03",
      location: "Ulaanbaatar, Mongolia",
      achievements: [
        "Developed and maintained web-based applications with focus on system reliability and performance optimization.",
        "Implemented comprehensive testing strategies and created detailed technical documentation for software systems.",
        "Collaborated with clients to gather requirements and deliver technical solutions, demonstrating strong communication skills.",
        "Worked on simulation software development, applying problem-solving skills and technical expertise."
      ]
    },
    {
      title: "Full Stack Engineer",
      company: "NEC Corporation",
      dates: "2025.03 - current",
      location: "Houston, TX",
      achievements: [
        "Developed and maintained full-stack applications in AWS cloud environment, utilizing serverless architecture with Lambda functions and API Gateway.",
        "Implemented backend data processing pipelines using AWS services (Glue, Step Functions, Athena, S3) and refactored Python code for improved performance and maintainability.",
        "Collaborated in agile development environment using Git version control and JIRA project management, contributing to both frontend and backend components.",
        "Demonstrated strong problem-solving skills and adaptability in fast-paced startup-like environment, delivering high-quality solutions under evolving requirements."
      ]
    }
  ];

  return (
    <div className="work-experience">
      <h2 className="main-title">Work Experience</h2>
      
      {workExperience.map((job, index) => (
        <div key={index} className="job-item">
          <div className="job-header">
            <h3 className="job-title">{job.title}</h3>
            <div className="job-company">{job.company}</div>
            <div className="job-details">
              <span className="job-dates">{job.dates}</span>
              <span className="job-separator">•</span>
              <span className="job-location">{job.location}</span>
            </div>
          </div>
          
          <div className="job-achievements">
            {job.achievements.map((achievement, achievementIndex) => (
              <div key={achievementIndex} className="achievement-item">
                <span className="bullet-point">•</span>
                <span className="achievement-text">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default WorkExperience;
