// Leadership.jsx
import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Leadership = () => {
  const { leadership } = portfolioData;

  return (
    <section id="leadership" className="leadership-section">
      <div className="container">
        <span className="section-tag reveal">VOLUNTEER EXPERIENCE</span>
        <h2 className="section-title reveal">
          Leadership &amp; <span className="gradient-text">NCC Service</span>
        </h2>

        <div className="leadership-layout">
          <div className="leadership-info-block glass-card reveal">
            <div className="ncc-badge-box">
              <div className="ncc-icon-wrap">
                <ShieldCheck size={26} />
              </div>
              <div>
                <h3 className="ncc-role">{leadership.role}</h3>
                <span className="ncc-sub">National Cadet Corps • &apos;B&apos; &amp; &apos;C&apos; Certified</span>
              </div>
            </div>
            <p className="ncc-desc">{leadership.description}</p>
          </div>

          <div className="leadership-qualities-panel glass-card reveal delay-100">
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
        .leadership-layout {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 2rem;
          align-items: stretch;
        }

        @media (max-width: 900px) {
          .leadership-layout {
            grid-template-columns: 1fr;
          }
        }

        .leadership-info-block,
        .leadership-qualities-panel {
          padding: 2rem;
        }

        .ncc-badge-box {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.35rem;
        }

        .ncc-icon-wrap {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: var(--accent-tint);
          color: var(--accent-color);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ncc-role {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.25;
        }

        .ncc-sub {
          font-family: var(--font-mono);
          font-size: 0.74rem;
          font-weight: 600;
          color: var(--accent-color);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .ncc-desc {
          font-size: 0.96rem;
          color: var(--text-secondary);
          line-height: 1.65;
        }

        .qualities-heading {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          font-weight: 700;
          color: var(--accent-color);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 1.25rem;
        }

        .qualities-list-vertical {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .quality-item-row {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .quality-icon {
          color: var(--accent-color);
          padding-top: 0.2rem;
          flex-shrink: 0;
        }

        .quality-name {
          font-size: 1rem;
          color: var(--text-primary);
          font-weight: 600;
          display: block;
          margin-bottom: 0.1rem;
        }

        .quality-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.45;
          margin: 0;
        }
      `}</style>
    </section>
  );
};
