import React from 'react';
import './Projects.css';

export default function Certifications() {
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
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title animate-on-scroll">Certifications</h2>
          <p className="section-subtitle animate-on-scroll">
            Verified certifications in cloud, data platforms, and computer science.
          </p>
        </div>

        <div className="modern-projects-grid">
          {certifications.map((cert, index) => (
            <div
              className="project-card glass-panel animate-on-scroll"
              key={cert.id}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="project-content">

                <h3 className="project-title text-gradient-color">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    {cert.title}
                  </a>
                </h3>

                <p className="project-description">{cert.issuer}</p>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}