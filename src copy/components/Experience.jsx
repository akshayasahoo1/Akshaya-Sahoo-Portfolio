import React from 'react';
import './Experience.css';

const Experience = () => {

  const certifications = [
    {
      id: 1,
      title: 'Oracle Data Platform Certified Foundations Associate',
      issuer: 'Oracle',
      link: 'https://drive.google.com/file/d/14-E9wKwGLyGOYvJkHL3nsa7vMarnU9Qe/view'
    },
    {
      id: 2,
      title: 'Oracle Cloud Infrastructure Certified Foundations Associate',
      issuer: 'Oracle',
      link: 'https://drive.google.com/file/d/1Dy233uFsYvcs52xS6A71DF16b2CJQVrg/view'
    },
    {
      id: 3,
      title: 'Credit-Linked CS Program',
      issuer: 'Daksh Gurukul – IIT Guwahati',
      link: 'https://drive.google.com/file/d/1GsBPk_Rg4DHZDB-lS3d8aB0xzHtONe6I/view'
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">

        {/* EXPERIENCE */}
        <h2 className="section-title animate-on-scroll">Experience</h2>

        <div className="timeline">
          <div className="timeline-item animate-on-scroll">
            <div className="timeline-dot"></div>

            <div className="timeline-content glass-panel">
              <h3 className="timeline-title">Backend Developer Intern</h3>
              <div className="timeline-subtitle">Province App · Remote</div>
              <div className="timeline-date">Apr 2025 – Jun 2025</div>

              <ul className="timeline-details">
                <li>Built backend features and REST APIs in Spring Boot for an event-driven microservices system, with independently deployable services communicating via RabbitMQ.</li>
                <li>Implemented JWT-based authentication with a multi-role RBAC system (Admin/Student/Vendor) and tested route-level permission guards in Postman across valid and invalid access scenarios.</li>
                <li>Applied Redis caching with TTL policies on high-read endpoints, validating response-time improvements and catching stale-cache edge cases.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CERTIFICATIONS */}
        <h2 
          className="section-title animate-on-scroll" 
          style={{ marginTop: '4rem', marginBottom: '2rem' }}
        >
          Certifications
        </h2>

        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <div
              className="cert-card glass-panel animate-on-scroll"
              key={cert.id}
              style={{ animationDelay: `${index * 0.1}s` }}
            >

              <h3 className="cert-title">
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="cert-link"
                >
                  {cert.title}
                </a>
              </h3>

              <p className="cert-issuer">{cert.issuer}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;