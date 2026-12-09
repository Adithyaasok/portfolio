// Resume.jsx
import React from 'react';
import { FileText, Download } from 'lucide-react';
import { Button } from '../components/Button';
import { GithubIcon } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolioData';

export const Resume = () => {
  const { personalInfo } = portfolioData;

  return (
    <section id="resume" className="resume-section">
      <div className="container">
        <div className="resume-cta-card glass-card reveal">
          <div className="resume-cta-content">
            <span className="cta-eyebrow">RECRUITER RESOURCES</span>
            <h2 className="cta-title">
              Ready to build <span className="gradient-text">together?</span>
            </h2>
            <p className="cta-desc">
              Review my complete academic record, technical projects, and certifications in my resume or browse my repositories on GitHub.
            </p>
          </div>

          <div className="resume-cta-actions">
            <Button
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              <FileText size={16} />
              <span>View Resume</span>
            </Button>
            <Button href={personalInfo.resumeUrl} download variant="secondary">
              <Download size={16} />
              <span>Download PDF</span>
            </Button>
            <Button
              href={personalInfo.gitHubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </Button>
          </div>
        </div>
      </div>

      <style>{`
        .resume-cta-card {
          padding: 2.75rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2.5rem;
          background: var(--accent-gradient-soft);
          border-color: var(--border-hover);
        }

        @media (max-width: 900px) {
          .resume-cta-card {
            flex-direction: column;
            text-align: center;
            padding: 2rem;
          }
        }

        .resume-cta-content {
          max-width: 540px;
        }

        .cta-eyebrow {
          font-family: var(--font-mono);
          font-size: 0.76rem;
          font-weight: 600;
          color: var(--accent-color);
          text-transform: uppercase;
          letter-spacing: 0.14em;
          margin-bottom: 0.5rem;
          display: block;
        }

        .cta-title {
          font-size: clamp(1.55rem, 2.5vw, 2rem);
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .cta-desc {
          font-size: 0.98rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .resume-cta-actions {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          flex-wrap: wrap;
        }

        @media (max-width: 900px) {
          .resume-cta-actions {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};
