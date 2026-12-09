// About.jsx
import React from 'react';
import { portfolioData } from '../data/portfolioData';

export const About = () => {
  const { personalInfo } = portfolioData;

  const infoItems = [
    { label: "Degree & Batch", value: "MCA (2025 – 2027)" },
    { label: "Academic Record", value: "CGPA 9.11" },
    { label: "Location", value: `${personalInfo.location}, ${personalInfo.country}` },
    { label: "Primary Focus", value: "AI/ML & Software Development" },
    { label: "Core Stack", value: "Python, Java, Flask, MySQL" }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <span className="section-tag reveal">BACKGROUND</span>
        <h2 className="section-title reveal">
          About <span className="gradient-text">Me</span>
        </h2>

        <div className="about-content-layout">
          <div className="about-text-column reveal">
            <p className="about-p-highlight">{personalInfo.aboutIntro}</p>
            <p className="about-p-body">
              As a Master of Computer Applications (MCA) student at Muthoot Institute of Technology and Science, I focus on combining strong computer science fundamentals with practical engineering across machine learning, web development, and database systems.
            </p>
            <p className="about-p-body">{personalInfo.objective}</p>
          </div>

          <div className="about-info-column glass-card reveal delay-100">
            <div className="info-panel-title">Quick Snapshot</div>
            <div className="info-panel-grid">
              {infoItems.map((item, idx) => (
                <div key={idx} className="info-grid-row">
                  <span className="info-row-label">{item.label}</span>
                  <span className="info-row-val">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-content-layout {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 3rem;
          align-items: start;
        }

        @media (max-width: 900px) {
          .about-content-layout {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .about-text-column {
          display: flex;
          flex-direction: column;
          gap: 1.35rem;
        }

        .about-p-highlight {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1.5;
        }

        .about-p-body {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.75;
        }

        .about-info-column {
          padding: 2rem;
        }

        .info-panel-title {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--accent-color);
          margin-bottom: 1.25rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border-color);
        }

        .info-panel-grid {
          display: flex;
          flex-direction: column;
          gap: 1.05rem;
        }

        .info-grid-row {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .info-row-label {
          font-size: 0.76rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          font-weight: 600;
        }

        .info-row-val {
          font-size: 0.98rem;
          color: var(--text-primary);
          font-weight: 600;
        }
      `}</style>
    </section>
  );
};
