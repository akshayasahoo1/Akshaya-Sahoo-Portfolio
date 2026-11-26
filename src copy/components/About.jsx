import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title animate-on-scroll">
          About <span className="text-neon">Me</span>
        </h2>

        <div className="about-content">

          <div className="about-text glass-panel animate-on-scroll">
            <p>
              I'm <strong>Akshaya Kumar Sahoo</strong>, a Computer Science student (B.Tech, 2027) at
              Lovely Professional University. I build and ship{' '}
              <span className="text-highlight">secure, reliable software end to end</span>, from an
              11-microservice booking platform to a RAG-based finance app that cut LLM costs by 40%.
            </p>

            <p>
              I work with{' '}
              <span className="text-highlight">Java, Spring Boot, PostgreSQL, MongoDB, Redis, Docker, and GCP</span>,
              with a focus on testing, performance, and system design. I also have hands-on
              experience with <strong>JWT/RBAC authentication</strong>, <strong>RabbitMQ</strong>, and
              monitoring with <strong>Prometheus, Grafana, and Loki</strong>.
            </p>

            <p>
              I strengthen my problem-solving skills with{' '}
              <span className="text-highlight">Data Structures and Algorithms</span>
              {' '}(450+ LeetCode problems, top 0.71% globally) and apply them in real backend projects.
              I enjoy tackling race conditions, caching edge cases, and cascading failures with
              structured tests and live metrics dashboards.
            </p>

            <p>
              I work in teams through hackathons and open-source contribution, and I'm seeking a{' '}
              <span className="text-highlight">Software Engineering Internship</span> to build
              reliable, user-focused applications at scale.
            </p>
          </div>

          <div className="about-stats animate-on-scroll" style={{ animationDelay: '0.2s' }}>

            <div className="stat-card glass-panel">
              <h3 className="stat-number text-neon">450+</h3>
              <p className="stat-label">DSA Problems Solved</p>
            </div>

            <div className="stat-card glass-panel">
              <h3 className="stat-number text-neon">40%</h3>
              <p className="stat-label">LLM Cost Reduction</p>
            </div>

            <div className="stat-card glass-panel">
              <h3 className="stat-number text-neon">11</h3>
              <p className="stat-label">Microservices in LuneCare</p>
            </div>

            <div className="stat-card glass-panel">
              <h3 className="stat-number text-neon">2</h3>
              <p className="stat-label">Major Projects</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
