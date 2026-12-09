// Certifications.jsx
import React from 'react';
import { Award, ExternalLink, Calendar, BadgeCheck } from 'lucide-react';
import { Button } from '../components/Button';
import { portfolioData } from '../data/portfolioData';

export const Certifications = () => {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="certifications-section">
      <div className="container">
        <span className="section-tag reveal">CREDENTIALS</span>
        <h2 className="section-title reveal">
          Verified <span className="gradient-text">Certifications</span>
        </h2>

        <div className="certs-grid">
          {certifications.map((cert, idx) => (
            <div key={cert.title} className={`cert-card glass-card reveal ${idx % 2 === 1 ? 'delay-100' : ''}`}>
              <div className="cert-header">
                <span className="cert-icon-box">
                  <Award size={20} />
                </span>
                {cert.year && (
                  <span className="cert-year-badge">
                    <Calendar size={12} />
                    <span>{cert.year}</span>
                  </span>
                )}
              </div>

              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-provider">{cert.provider}</p>

              {cert.badge && (
                <div className="cert-score-pill">
                  <BadgeCheck size={14} />
                  <span>{cert.badge}</span>
                </div>
              )}

              {cert.verificationUrl && (
                <div className="cert-action">
                  <Button
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    className="cert-verify-btn"
                  >
                    <span>View Certificate</span>
                    <ExternalLink size={12} />
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .certs-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.75rem;
        }

        @media (max-width: 768px) {
          .certs-grid {
            grid-template-columns: 1fr;
          }
        }

        .cert-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .cert-card:hover {
          transform: translateY(-3px);
        }

        .cert-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cert-icon-box {
          color: var(--accent-color);
          background: var(--accent-tint);
          width: 40px;
          height: 40px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cert-year-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-family: var(--font-mono);
          font-size: 0.74rem;
          font-weight: 600;
          color: var(--text-secondary);
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          padding: 0.22rem 0.6rem;
          border-radius: 9999px;
        }

        .cert-title {
          font-size: 1.18rem;
          font-weight: 700;
          line-height: 1.3;
        }

        .cert-provider {
          font-size: 0.92rem;
          color: var(--text-secondary);
          flex-grow: 1;
        }

        .cert-score-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          width: fit-content;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--accent-color);
          background: var(--accent-gradient-soft);
          border: 1px solid var(--border-hover);
          padding: 0.3rem 0.75rem;
          border-radius: 9999px;
        }

        .cert-action {
          border-top: 1px solid var(--border-color);
          padding-top: 0.95rem;
          margin-top: 0.25rem;
        }

        .cert-verify-btn {
          padding: 0.45rem 0.95rem;
          font-size: 0.8rem;
        }
      `}</style>
    </section>
  );
};
