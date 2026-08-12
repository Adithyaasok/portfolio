// Education.jsx
import React from 'react';
import { Calendar, MapPin, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Education = () => {
  const { education } = portfolioData;

  const primaryEdu = education.filter(e => e.isPrimary);
  const secondaryEdu = education.filter(e => !e.isPrimary);

  return (
    <section id="education" className="education-section">
      <div className="container">
        <span className="section-tag">ACADEMICS</span>
        <h2 className="section-title">Education</h2>
        
        <div className="education-layout">
          {/* Primary Education - Prominent Editorial Blocks */}
          <div className="primary-education-list">
            <h3 className="edu-subsection-heading">University Degrees</h3>
            <div className="edu-blocks-container">
              {primaryEdu.map((edu, idx) => (
                <div key={idx} className="edu-card-editorial">
                  <div className="edu-card-header">
                    <span className="edu-duration-badge">
                      <Calendar size={12} />
                      <span>{edu.duration}</span>
                    </span>
                    <span className="edu-location">
                      <MapPin size={12} />
                      <span>{edu.location}</span>
                    </span>
                  </div>
                  
                  <h4 className="edu-degree">{edu.degree}</h4>
                  <p className="edu-institution">{edu.institution}</p>
                  
                  <p className="edu-desc">{edu.description}</p>
                  
                  <div className="edu-score-badge">
                    <Award size={14} />
                    <strong>{edu.score}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Education - Clean Text List */}
          <div className="secondary-education-list">
            <h3 className="edu-subsection-heading">Schooling</h3>
            <div className="secondary-blocks-container">
              {secondaryEdu.map((edu, idx) => (
                <div key={idx} className="edu-row-editorial">
                  <div className="edu-row-meta">
                    <span className="edu-row-duration">{edu.duration}</span>
                    <span className="edu-row-score">{edu.score}</span>
                  </div>
                  <h4 className="edu-row-degree">{edu.degree}</h4>
                  <p className="edu-row-institution">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .education-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
        }
        
        .education-layout {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          align-items: start;
        }
        
        @media (max-width: 900px) {
          .education-layout {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
        
        .edu-subsection-heading {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 1.5rem;
        }
        
        /* Editorial Cards for MCA and BCA */
        .edu-blocks-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        
        .edu-card-editorial {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-left: 3px solid var(--accent-color);
          border-radius: 6px;
          padding: 2rem;
          box-shadow: var(--shadow-sm);
          position: relative;
        }
        
        .edu-card-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.75rem;
          flex-wrap: wrap;
        }
        
        .edu-duration-badge {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--accent-color);
          background-color: var(--accent-tint);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
        }
        
        .edu-location {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        
        .edu-degree {
          font-size: 1.35rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
        }
        
        .edu-institution {
          font-size: 1rem;
          font-weight: 500;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }
        
        .edu-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
          line-height: 1.6;
        }
        
        .edu-score-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          border: 1px solid var(--border-color);
          background-color: var(--bg-secondary);
          padding: 0.4rem 0.75rem;
          border-radius: 4px;
          font-size: 0.85rem;
          color: var(--text-primary);
        }
        
        /* Smaller Text-Only Rows for High Schooling */
        .secondary-blocks-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        
        .edu-row-editorial {
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1rem;
        }
        
        .edu-row-editorial:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        
        .edu-row-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.25rem;
        }
        
        .edu-row-duration {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
        }
        
        .edu-row-score {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          background-color: var(--bg-primary);
          padding: 0.15rem 0.4rem;
          border-radius: 4px;
          border: 1px solid var(--border-color);
        }
        
        .edu-row-degree {
          font-size: 1.05rem;
          font-weight: 600;
          margin-bottom: 0.1rem;
        }
        
        .edu-row-institution {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }
      `}</style>
    </section>
  );
};
