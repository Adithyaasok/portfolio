// Resume.jsx
import React from 'react';
import { portfolioData } from '../data/portfolioData';

export const Resume = () => {
  const { personalInfo } = portfolioData;

  return (
    <section id="resume" className="resume-section">
      <div className="container">
        <div className="resume-cta-card">
          <div className="resume-cta-content">
            <span className="cta-eyebrow">RECRUITER RESOURCES</span>
            <h2 className="cta-title">Let's connect professionally.</h2>
            <p className="cta-desc">
              Interested in my work or background? Feel free to get in touch and explore my professional profiles.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .resume-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
        }
        
        .resume-cta-card {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 3rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 3rem;
          box-shadow: var(--shadow-sm);
        }
        
        @media (max-width: 900px) {
          .resume-cta-card {
            flex-direction: column;
            text-align: center;
            padding: 2rem;
            gap: 2rem;
          }
        }
        
        .resume-cta-content {
          max-width: 580px;
        }
        
        .cta-eyebrow {
          font-family: var(--font-heading);
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--accent-color);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 0.5rem;
          display: block;
        }
        
        .cta-title {
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
          letter-spacing: -0.01em;
        }
        
        .cta-desc {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        
        .resume-cta-actions {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          flex-shrink: 0;
        }
        
        @media (max-width: 900px) {
          .resume-cta-actions {
            width: 100%;
            justify-content: center;
            flex-wrap: wrap;
          }
        }
        
        @media (max-width: 480px) {
          .resume-cta-actions button,
          .resume-cta-actions a,
          .resume-cta-actions span {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};
