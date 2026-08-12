// About.jsx
import React from 'react';
import { portfolioData } from '../data/portfolioData';

export const About = () => {
  const { personalInfo } = portfolioData;

  const infoItems = [
    { label: "Degree & Batch", value: "MCA (2025–2027)" },
    { label: "Current Academic Record", value: "CGPA 9.11" },
    { label: "Location", value: "Alappuzha, Kerala, India" },
    { label: "Core Focus", value: "Software Development" },
    { label: "Interest Fields", value: "AI / Emerging Technologies" }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <span className="section-tag">BACKGROUND</span>
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content-layout">
          {/* About Text */}
          <div className="about-text-column">
            <p className="about-p-highlight">
              I enjoy turning ideas into practical software solutions and continuously improving my technical skills through hands-on development.
            </p>
            <p className="about-p-body">
              As an MCA student at the Muthoot Institute of Technology and Science, I am building a strong foundation in software development, programming, databases, and machine learning. My practical experience includes developing desktop applications using Java, web applications, and AI-based projects using Python and computer vision.
            </p>
            <p className="about-p-body">
              I am driven by a problem-solving mindset and enjoy working on real-world challenges, from developing software solutions to exploring AI-based applications. I am looking forward to gaining industry experience through an internship or junior developer role while continuing to strengthen my technical skills.
            </p>
          </div>

          {/* Quick Info Grid */}
          <div className="about-info-column">
            <div className="info-panel-title">Overview</div>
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
        .about-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
        }
        
        .about-content-layout {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 4rem;
          align-items: start;
        }
        
        @media (max-width: 900px) {
          .about-content-layout {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
        
        .about-text-column {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        
        .about-p-highlight {
          font-size: 1.25rem;
          font-weight: 500;
          color: var(--text-primary);
          line-height: 1.5;
          margin-bottom: 0.5rem;
        }
        
        .about-p-body {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
        
        /* Info Grid Panel */
        .about-info-column {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 2rem;
          box-shadow: var(--shadow-sm);
        }
        
        .info-panel-title {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 1.5rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        
        .info-panel-grid {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        
        .info-grid-row {
          display: flex;
          flex-direction: column;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.75rem;
        }
        
        .info-grid-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        
        .info-row-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.25rem;
        }
        
        .info-row-val {
          font-size: 1rem;
          font-weight: 500;
          color: var(--text-primary);
        }
      `}</style>
    </section>
  );
};
