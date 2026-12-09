// ProjectDetailsModal.jsx
import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { Button } from './Button';

export const ProjectDetailsModal = ({ project, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card glass-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="modal-header">
          <span className="modal-category">{project.category}</span>
          <h3 id="modal-title" className="modal-title">{project.title}</h3>
          <div className="modal-tech-badges">
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-badge">{tech}</span>
            ))}
          </div>
        </div>

        <div className="modal-content">
          <div className="modal-details-grid">
            <div className="details-block">
              <h4>The Problem</h4>
              <p>{project.problem}</p>
            </div>
            <div className="details-block">
              <h4>The Solution</h4>
              <p>{project.solution}</p>
            </div>
          </div>

          <div className="details-features-block">
            <h4>Key Functionality</h4>
            <ul>
              {project.features.map((feature, index) => {
                const parts = feature.split(':');
                if (parts.length > 1) {
                  return (
                    <li key={index}>
                      <strong>{parts[0]}:</strong>{parts.slice(1).join(':')}
                    </li>
                  );
                }
                return <li key={index}>{feature}</li>;
              })}
            </ul>
          </div>
        </div>

        <div className="modal-footer">
          {project.githubUrl && (
            <Button href={project.githubUrl} target="_blank" rel="noopener noreferrer" variant="primary">
              <GithubIcon size={16} />
              <span>View Repository</span>
            </Button>
          )}
          {project.liveUrl && (
            <Button href={project.liveUrl} target="_blank" rel="noopener noreferrer" variant="secondary">
              <ExternalLink size={16} />
              <span>Live Demo</span>
            </Button>
          )}
          <Button onClick={onClose} variant="secondary">Close</Button>
        </div>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(3, 7, 18, 0.8);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 1.5rem;
          overflow-y: auto;
        }

        .modal-card {
          width: 100%;
          max-width: 780px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          display: flex;
          flex-direction: column;
        }

        .modal-close-btn {
          position: absolute;
          top: 1.15rem;
          right: 1.15rem;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 0.45rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-close-btn:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .modal-header {
          padding: 2rem 2rem 1.25rem;
          border-bottom: 1px solid var(--border-color);
        }

        .modal-category {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--accent-color);
        }

        .modal-title {
          font-size: 1.75rem;
          margin-top: 0.25rem;
          margin-bottom: 1rem;
        }

        .modal-tech-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }

        .tech-badge {
          font-size: 0.75rem;
          font-weight: 500;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
          color: var(--text-primary);
        }

        .modal-content {
          padding: 1.75rem 2rem;
          overflow-y: auto;
          flex-grow: 1;
        }

        .modal-details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 1.75rem;
        }

        @media (max-width: 600px) {
          .modal-details-grid {
            grid-template-columns: 1fr;
          }
        }

        .details-block h4,
        .details-features-block h4 {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-color);
          margin-bottom: 0.65rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.3rem;
        }

        .details-block p {
          font-size: 0.93rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .details-features-block ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
        }

        .details-features-block li {
          font-size: 0.93rem;
          color: var(--text-secondary);
          position: relative;
          padding-left: 1.15rem;
        }

        .details-features-block li::before {
          content: "▸";
          color: var(--accent-color);
          position: absolute;
          left: 0;
        }

        .modal-footer {
          padding: 1.25rem 2rem;
          border-top: 1px solid var(--border-color);
          background: var(--bg-tertiary);
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
      `}</style>
    </div>
  );
};
