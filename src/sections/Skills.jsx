// Skills.jsx
import React from 'react';
import { Code, Globe, BrainCircuit, Database, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Skills = () => {
  const { skills } = portfolioData;

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code size={18} />,
      list: skills.programming
    },
    {
      title: "AI & Machine Learning",
      icon: <BrainCircuit size={18} />,
      list: skills.machineLearning
    },
    {
      title: "Web Development",
      icon: <Globe size={18} />,
      list: skills.webDevelopment
    },
    {
      title: "Database & Storage",
      icon: <Database size={18} />,
      list: skills.databases
    },
    {
      title: "Soft Skills",
      icon: <Sparkles size={18} />,
      list: skills.professional,
      fullWidth: true
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <span className="section-tag reveal">COMPETENCIES</span>
        <h2 className="section-title reveal">
          Skills &amp; <span className="gradient-text">Technologies</span>
        </h2>

        <div className="skills-categories-layout">
          {skillCategories.map((cat, idx) => (
            <div
              key={cat.title}
              className={`skills-category-card glass-card reveal ${cat.fullWidth ? 'skills-card-wide' : ''} ${idx % 2 === 1 ? 'delay-100' : ''}`}
            >
              <div className="skills-category-header">
                <span className="skills-category-icon">{cat.icon}</span>
                <h3 className="skills-category-title">{cat.title}</h3>
              </div>
              <div className="skills-list">
                {cat.list.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skills-categories-layout {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.75rem;
        }

        @media (max-width: 768px) {
          .skills-categories-layout {
            grid-template-columns: 1fr;
          }
        }

        .skills-card-wide {
          grid-column: 1 / -1;
        }

        .skills-category-card {
          padding: 1.85rem;
        }

        .skills-category-header {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          margin-bottom: 1.25rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.75rem;
        }

        .skills-category-icon {
          color: var(--accent-color);
          background: var(--accent-tint);
          width: 34px;
          height: 34px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .skills-category-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
        }
      `}</style>
    </section>
  );
};
