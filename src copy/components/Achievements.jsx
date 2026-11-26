import React from 'react';
import './Projects.css'; // reuse same styling

export default function Achievements() {
  const achievements = [
    {
      id: 1,
      title: '🎯 LeetCode Guardian – Top 0.71% Globally',
      description: 'Guardian (2250+) on LeetCode with 450+ problems solved, reflecting strong problem-solving and analytical thinking.'
    },
    {
      id: 2,
      title: '🌐 Contributor – Open Source Connect India 2026',
      description: "Selected as a Contributor for Open Source Connect India 2026, one of India's largest collaborative open-source initiatives."
    },
    {
      id: 3,
      title: '⚡ HackVega 2.0 – Nationwide Hackathon',
      description: 'Competed in HackVega 2.0, ranking among top participants out of 47,000+ students.'
    }
  ];

  return (
    <section id="achievements" className="section">
      <div className="container">

        <div className="section-header">
          <h2 className="section-title animate-on-scroll">Achievements</h2>
          <p className="section-subtitle animate-on-scroll">
            Highlights of my problem-solving journey, open-source work, and hackathon experience.
          </p>
        </div>

        <div className="modern-projects-grid">
          {achievements.map((item, index) => (
            <div
              key={item.id}
              className="project-card glass-panel animate-on-scroll"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="project-content">
                <h3 className="project-title text-gradient-color">{item.title}</h3>
                <p className="project-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
