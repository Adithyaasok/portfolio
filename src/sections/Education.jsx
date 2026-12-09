// Education.jsx
import React from 'react';
import { Calendar, MapPin, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Education = () => {
  const { education } = portfolioData;

  const primaryEdu = education.filter((e) => e.isPrimary);
  const secondaryEdu = education.filter((e) => !e.isPrimary);

  return (
    <section id="education" className="education-section">
      <div className="container">
        <span className="section-tag reveal">ACADEMICS</span>
        <h2 className="section-title reveal">
          Education &amp; <span className="gradient-text">Credentials</span>
        </h2>

        <div className="education-layout">
          {/* Primary University Degrees */}
          <div className="primary-education-list reveal">
            <h3 className="edu-subsection-heading">University Degrees</h3>
            <div className="edu-blocks-container">
              {primaryEdu.map((edu, idx) => (
                <div key={idx} className="edu-card-editorial glass-card">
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

          {/* Schooling */}
          <div className="secondary-education-list glass-card reveal delay-100">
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
        .education-layout {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 2.5rem;
          align-items: start;
        }

        @media (max-width: 900px) {
          .education-layout {
            grid-template-columns: 1fr;
          }
        }

        .edu-subsection-heading {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent-color);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 1.25rem;
        }

        .edu-blocks-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .edu-card-editorial {
          padding: 1.85rem;
          border-left: 3px solid var(--accent-color);
        }

        .edu-card-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.75rem;
          flex-wrap: wrap;
        }

        .edu-duration-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-family: var(--font-mono);
          font-size: 0.76rem;
          font-weight: 600;
          color: var(--accent-color);
          background: var(--accent-tint);
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
        }

        .edu-location {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.82rem;
          color: var(--text-muted);
        }

        .edu-degree {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
        }

        .edu-institution {
          font-size: 0.98rem;
          font-weight: 500;
          color: var(--text-secondary);
          margin-bottom: 0.85rem;
        }

        .edu-desc {
          font-size: 0.92rem;
          color: var(--text-secondary);
          margin-bottom: 1.15rem;
          line-height: 1.6;
        }

        .edu-score-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          border: 1px solid var(--border-color);
          background: var(--bg-tertiary);
          padding: 0.38rem 0.8rem;
          border-radius: 9999px;
          font-size: 0.84rem;
          color: var(--text-primary);
        }

        .edu-score-badge svg {
          color: var(--accent-color);
        }

        .secondary-education-list {
          padding: 1.85rem;
        }

        .secondary-blocks-container {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .edu-row-editorial {
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1.1rem;
        }

        .edu-row-editorial:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .edu-row-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.3rem;
        }

        .edu-row-duration {
          font-family: var(--font-mono);
          font-size: 0.76rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        .edu-row-score {
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--accent-color);
          background: var(--accent-tint);
          padding: 0.18rem 0.55rem;
          border-radius: 9999px;
        }

        .edu-row-degree {
          font-size: 1.02rem;
          font-weight: 600;
          margin-bottom: 0.15rem;
        }

        .edu-row-institution {
          font-size: 0.88rem;
          color: var(--text-secondary);
        }
      `}</style>
    </section>
  );
};
