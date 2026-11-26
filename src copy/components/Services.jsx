import React from 'react';
import './Services.css';
import { FaServer, FaDatabase, FaCode, FaTools } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Backend Development',
      description: 'Building secure REST APIs and event-driven microservices in Java and Spring Boot, with JWT/RBAC authentication, rate limiting, RabbitMQ messaging, and Resilience4j circuit breakers.',
      icon: <FaServer />,
      tags: ['Java', 'Spring Boot', 'REST APIs', 'JWT/RBAC', 'RabbitMQ']
    },
    {
      id: 2,
      title: 'Database Design & Caching',
      description: 'Designing and querying data across PostgreSQL, MongoDB, and Redis, with TTL-based caching and a per-user semantic cache (PgVector, OpenAI embeddings) that cut LLM API costs by 40%.',
      icon: <FaDatabase />,
      tags: ['PostgreSQL', 'MongoDB', 'Redis', 'Database Design']
    },
    {
      id: 3,
      title: 'Data Structures & Problem Solving',
      description: 'Strong foundation in object-oriented design and algorithms using C++ and Java. 450+ LeetCode problems solved, ranking in the top 0.71% globally.',
      icon: <FaCode />,
      tags: ['C++', 'Java', 'DSA', 'OOP', 'LeetCode']
    },
    {
      id: 4,
      title: 'Testing, Deployment & Monitoring',
      description: 'Verifying software with JUnit, Mockito, Postman, and regression tests; shipping with Docker, Kubernetes, and GitHub Actions CI/CD; and monitoring services with Prometheus, Grafana, and Loki.',
      icon: <FaTools />,
      tags: ['JUnit', 'Mockito', 'Docker', 'Kubernetes', 'GitHub Actions']
    }
  ];

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title animate-on-scroll">What I Do</h2>
          <p className="section-subtitle animate-on-scroll">
            Building and shipping secure, reliable software with clean, well-tested code.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div
              className="service-card glass-panel animate-on-scroll"
              key={service.id}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-tags">
                {service.tags.map((tag, i) => (
                  <span
                    className="bento-tag primary"
                    key={i}
                    style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
