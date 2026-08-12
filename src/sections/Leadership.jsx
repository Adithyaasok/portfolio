// Leadership.jsx
import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Leadership = () => {
  const { leadership } = portfolioData;

  return (
    <section id="leadership" className="leadership-section">
      <div className="container">
        <span className="section-tag">CO-CURRICULAR</span>
        <h2 className="section-title">{leadership.title}</h2>
        
        <div className="leadership-layout">
          {/* Service Info Block */}
          <div className="leadership-info-block">
            <div className="ncc-badge-box">
              <ShieldCheck size={28} />
              <div>
                <h3 className="ncc-role">{leadership.role}</h3>
                <span className="ncc-sub">National Cadet Corps service</span>
              </div>
            </div>
            <p className="ncc-desc">{leadership.description}</p>
          </div>

          {/* Transferable Skills Grid */}
          <div className="leadership-qualities-panel">
            <h3 className="qualities-heading">Core Transferable Competencies</h3>
            <div className="qualities-list-vertical">
              {leadership.qualities.map((qual, idx) => (
                <div key={idx} className="quality-item-row">
                  <span className="quality-icon"><CheckCircle2 size={16} /></span>
                  <div className="quality-text-box">
                    <strong className="quality-name">{qual.name}</strong>
                    <p className="quality-desc">{qual.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .leadership-section {
          background-color: var(--bg-primary);
        }
        
        .leadership-layout {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 4rem;
          align-items: start;
        }
        
        @media (max-width: 900px) {
          .leadership-layout {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
        
        /* NCC Info Block */
        .leadership-info-block {
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 2.25rem;
          box-shadow: var(--shadow-sm);
        }
        
        .ncc-badge-box {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
          color: var(--accent-color);
        }
        
        .ncc-role {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.2;
        }
        
        .ncc-sub {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        
        .ncc-desc {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
        
        /* Qualities Panel */
        .leadership-qualities-panel {
          padding-left: 1rem;
        }
        
        @media (max-width: 900px) {
          .leadership-qualities-panel {
            padding-left: 0;
          }
        }
        
        .qualities-heading {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 1.75rem;
        }
        
        .qualities-list-vertical {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        
        .quality-item-row {
          display: flex;
          align-items: start;
          gap: 0.75rem;
        }
        
        .quality-icon {
          color: var(--accent-color);
          display: flex;
          align-items: center;
          padding-top: 0.2rem;
        }
        
        .quality-text-box {
          display: flex;
          flex-direction: column;
        }
        
        .quality-name {
          font-size: 1.05rem;
          color: var(--text-primary);
          font-weight: 600;
          line-height: 1.3;
          margin-bottom: 0.15rem;
        }
        
        .quality-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }
      `}</style>
    </section>
  );
};
