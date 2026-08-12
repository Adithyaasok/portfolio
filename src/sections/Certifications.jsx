// Certifications.jsx
import React from 'react';
import { Award, ExternalLink, Calendar } from 'lucide-react';
import { Button } from '../components/Button';
import { portfolioData } from '../data/portfolioData';

export const Certifications = () => {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="certifications-section">
      <div className="container">
        <span className="section-tag">CREDENTIALS</span>
        <h2 className="section-title">Certifications</h2>
        
        <div className="certs-grid">
          {certifications.map((cert, idx) => (
            <div key={idx} className="cert-card">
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
              
              {cert.verificationUrl ? (
                <div className="cert-action">
                  <Button href={cert.verificationUrl} target="_blank" rel="noopener noreferrer" variant="secondary" className="cert-verify-btn">
                    <span>Verify Credential</span>
                    <ExternalLink size={12} />
                  </Button>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .certifications-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
        }
        
        .certs-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }
        
        @media (max-width: 768px) {
          .certs-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
        
        .cert-card {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          box-shadow: var(--shadow-sm);
          transition: border-color var(--transition-fast);
        }
        
        .cert-card:hover {
          border-color: var(--text-muted);
        }
        
        .cert-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .cert-icon-box {
          color: var(--accent-color);
          background-color: var(--accent-tint);
          width: 38px;
          height: 38px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(59, 130, 246, 0.2);
        }
        
        .cert-year-badge {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          padding: 0.15rem 0.5rem;
          border-radius: 4px;
        }
        
        .cert-title {
          font-size: 1.2rem;
          font-weight: 700;
          line-height: 1.3;
        }
        
        .cert-provider {
          font-size: 0.95rem;
          color: var(--text-secondary);
          flex-grow: 1;
        }
        
        .cert-action {
          border-top: 1px solid var(--border-color);
          padding-top: 1rem;
          margin-top: 0.5rem;
        }
        
        .cert-verify-btn {
          padding: 0.4rem 0.8rem;
          font-size: 0.8rem;
          width: fit-content;
        }
      `}</style>
    </section>
  );
};
