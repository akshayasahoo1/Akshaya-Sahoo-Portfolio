import React from 'react';
import './Skills.css';
import { FaReact, FaGithub, FaDocker, FaAws, FaLinux, FaJava } from 'react-icons/fa';
import {
  SiCplusplus, SiJavascript, SiMongodb, SiPostgresql, SiRedis, SiPostman,
  SiSpringboot, SiKubernetes, SiGooglecloud, SiGrafana, SiPrometheus,
  SiRabbitmq, SiJunit5, SiGithubactions, SiGit, SiJson
} from 'react-icons/si';
import { DiDatabase } from 'react-icons/di';
import { TbBrain } from 'react-icons/tb';

const getSkillIcon = (skillName) => {
  switch (skillName) {
    case 'Java': return <FaJava className="skill-logo" />;
    case 'JavaScript': return <SiJavascript className="skill-logo" />;
    case 'C++': return <SiCplusplus className="skill-logo" />;
    case 'SQL': return <DiDatabase className="skill-logo" />;
    case 'React': return <FaReact className="skill-logo" />;
    case 'JSON': return <SiJson className="skill-logo" />;
    case 'Git': return <SiGit className="skill-logo" />;
    case 'GitHub': return <FaGithub className="skill-logo" />;
    case 'GitHub Actions (CI/CD)': return <SiGithubactions className="skill-logo" />;
    case 'JUnit': return <SiJunit5 className="skill-logo" />;
    case 'Spring Boot': return <SiSpringboot className="skill-logo" />;
    case 'RabbitMQ': return <SiRabbitmq className="skill-logo" />;
    case 'PostgreSQL': return <SiPostgresql className="skill-logo" />;
    case 'MongoDB': return <SiMongodb className="skill-logo" />;
    case 'Redis': return <SiRedis className="skill-logo" />;
    case 'Docker': return <FaDocker className="skill-logo" />;
    case 'Kubernetes': return <SiKubernetes className="skill-logo" />;
    case 'GCP': return <SiGooglecloud className="skill-logo" />;
    case 'AWS': return <FaAws className="skill-logo" />;
    case 'Linux': return <FaLinux className="skill-logo" />;
    case 'Postman': return <SiPostman className="skill-logo" />;
    case 'Prometheus': return <SiPrometheus className="skill-logo" />;
    case 'Grafana': return <SiGrafana className="skill-logo" />;
    case 'Object-Oriented Design':
    case 'Data Structures & Algorithms':
    case 'DBMS':
    case 'Operating Systems':
    case 'Computer Networks':
    case 'System Design':
      return <TbBrain className="skill-logo" />;
    default: return null;
  }
};

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['Java', 'JavaScript', 'C++', 'SQL'],
      icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
    },
    {
      title: 'Backend & Security',
      skills: ['Spring Boot', 'Microservices', 'JWT/RBAC Authentication', 'Rate Limiting', 'RabbitMQ', 'Resilience4j'],
      icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z'
    },
    {
      title: 'Databases',
      skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Database Design'],
      icon: 'M4 7c0-1.657 3.582-3 8-3s8 1.343 8 3-3.582 3-8 3-8-1.343-8-3zm0 0v10c0 1.657 3.582 3 8 3s8-1.343 8-3V7M4 12c0 1.657 3.582 3 8 3s8-1.343 8-3'
    },
    {
      title: 'Cloud & Tools',
      skills: ['Docker', 'Kubernetes', 'GCP', 'AWS', 'Linux', 'Postman', 'Prometheus', 'Grafana', 'Loki'],
      icon: 'M12 6v6l4 2'
    },
    {
      title: 'Web & API Integration',
      skills: ['JavaScript', 'React', 'REST APIs', 'HTTP', 'JSON'],
      icon: 'M5 3v4M3 5h4M5 21v-4M3 19h4M19 3v4M17 5h4M19 21v-4M17 19h4'
    },
    {
      title: 'Software Development Process',
      skills: ['SDLC', 'Git', 'GitHub', 'GitHub Actions (CI/CD)', 'JUnit', 'Mockito', 'Regression Testing', 'Code Debugging'],
      icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3'
    }
  ];

  const coreCS = [
    'Object-Oriented Design',
    'Data Structures & Algorithms',
    'DBMS',
    'Operating Systems',
    'Computer Networks',
    'System Design'
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title animate-on-scroll">Technical Arsenal</h2>

        <div className="bento-grid">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bento-card glass-panel animate-on-scroll"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bento-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={category.icon} />
                </svg>
              </div>
              <h3 className="bento-title">{category.title}</h3>
              <div className="bento-tags">
                {category.skills.map((skill, i) => (
                  <span key={i} className="bento-tag">
                    {getSkillIcon(skill)}
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div className="bento-card glass-panel bento-wide animate-on-scroll" style={{ animationDelay: '0.4s' }}>
            <h3 className="bento-title">Core CS</h3>
            <div className="bento-tags large-tags">
              {coreCS.map((skill, i) => (
                <span key={i} className="bento-tag primary">
                  {getSkillIcon(skill)} {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
