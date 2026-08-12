// Skills.jsx
import React from 'react';
import { Code, Globe, Database, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Skills = () => {
  const { skills } = portfolioData;

  const skillCategories = [
    {
      title: "Programming",
      icon: <Code size={18} />,
      list: skills.programming
    },
    {
      title: "Web Development",
      icon: <Globe size={18} />,
      list: skills.webDevelopment
    },
    {
      title: "Database",
      icon: <Database size={18} />,
      list: skills.databases
    },
    {
      title: "Professional Skills",
      icon: <Award size={18} />,
      list: skills.professional
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <span className="section-tag">COMPETENCIES</span>
        <h2 className="section-title">Skills &amp; Technologies</h2>
        
        <div className="skills-categories-layout">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="skills-category-card">
              <div className="skills-category-header">
                <span className="skills-category-icon">{cat.icon}</span>
                <h3 className="skills-category-title">{cat.title}</h3>
              </div>
              <div className="skills-list">
                {cat.list.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skills-section {
          background-color: var(--bg-primary);
        }
        
        .skills-categories-layout {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2.5rem;
        }
        
        @media (max-width: 768px) {
          .skills-categories-layout {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
        
        .skills-category-card {
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 2rem;
          box-shadow: var(--shadow-sm);
        }
        
        .skills-category-header {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.75rem;
        }
        
        .skills-category-icon {
          color: var(--accent-color);
          display: flex;
          align-items: center;
        }
        
        .skills-category-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
        }
      `}</style>
    </section>
  );
};
