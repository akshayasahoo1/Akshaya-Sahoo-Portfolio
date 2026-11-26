import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'WalletIQ – RAG-based AI Finance Tracker',
      label: 'Live on GCP',
      points: [
        'Built backend APIs for recurring transactions and budget tracking, tested end to end against a React frontend using Postman.',
        'Cut LLM API costs by 40% and reduced query latency with a per-user Redis semantic cache (PgVector, OpenAI embeddings), validated through regression testing.',
        'Shipped live to GCP (Compute Engine) with Docker and GitHub Actions CI pipelines, verifying builds pre-release.'
      ],
      tech: ['Java', 'Spring Boot', 'JavaScript', 'React', 'PostgreSQL', 'Redis', 'GCP', 'Docker', 'GitHub Actions'],
      links: [
        { label: 'Website', url: 'https://www.walletiq.online/home' },
        { label: 'GitHub', url: 'https://github.com/akshayasahoo1/wallet-iq-Finance-Tracker' },
        { label: 'Demo', url: 'https://www.youtube.com/watch?v=fb2GszXC8Lk' }
      ]
    },
    {
      title: 'LuneCare – Distributed Doctor Appointment Booking Platform',
      label: '11 Microservices',
      points: [
        'Eliminated concurrent booking conflicts across 11 microservices with a choreographed SAGA pattern (RabbitMQ), validated through race-condition testing.',
        'Secured all API endpoints by centralizing JWT authentication and rate limiting at Spring Cloud Gateway; wrote JUnit/Mockito unit tests to confirm the logic.',
        'Prevented cascading failures with Resilience4j circuit breakers; monitored services with Prometheus, Grafana, and Loki and deployed on Kubernetes.'
      ],
      tech: ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL', 'MongoDB', 'Redis', 'RabbitMQ', 'Docker', 'Kubernetes'],
      links: [
        { label: 'Website', url: 'https://lunecare.vercel.app/' },
        { label: 'GitHub', url: 'https://github.com/akshayasahoo1/LuneCare--Appointment-Booking' }
      ]
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title animate-on-scroll">Projects</h2>
          <p className="section-subtitle animate-on-scroll">
            Secure, reliable software built end to end: tested, monitored, and deployed.
          </p>
        </div>

        <div className="modern-projects-grid">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card glass-panel animate-on-scroll"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="project-content">
                <div className="project-top">
                  <span className="project-role">{project.label}</span>
                </div>

                <h3 className="project-title text-gradient-color">
                  {project.title}
                </h3>

                <ul className="project-points">
                  {project.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>

                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-chip">{tech}</span>
                  ))}
                </div>
              </div>

              <div className="project-footer project-footer-links">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    <span>{link.label}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="icon">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
