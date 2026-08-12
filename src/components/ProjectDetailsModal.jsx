// ProjectDetailsModal.jsx
import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { Button } from './Button';

export const ProjectDetailsModal = ({ project, onClose }) => {
  // Prevent body scrolling when modal is open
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
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>
        
        <div className="modal-header">
          <span className="modal-category">{project.category}</span>
          <h3 id="modal-title" className="modal-title">{project.title}</h3>
          
          <div className="modal-tech-badges">
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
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
          {project.githubUrl ? (
            <Button href={project.githubUrl} target="_blank" rel="noopener noreferrer" variant="primary">
              <GithubIcon size={16} />
              <span>View Repository</span>
            </Button>
          ) : (
            <Button variant="disabled" title="GitHub repository coming soon">
              <GithubIcon size={16} />
              <span>GitHub — coming soon</span>
            </Button>
          )}

          {project.liveUrl ? (
            <Button href={project.liveUrl} target="_blank" rel="noopener noreferrer" variant="secondary">
              <ExternalLink size={16} />
              <span>Live Demo</span>
            </Button>
          ) : null}
          
          <Button onClick={onClose} variant="secondary">
            Close
          </Button>
        </div>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(3, 7, 18, 0.85);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 1.5rem;
          overflow-y: auto;
        }
        
        .modal-card {
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          width: 100%;
          max-width: 800px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          box-shadow: var(--shadow-lg);
          display: flex;
          flex-direction: column;
        }
        
        .modal-close-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }
        
        .modal-close-btn:hover {
          background-color: var(--bg-tertiary);
          color: var(--text-primary);
        }
        
        .modal-header {
          padding: 2rem 2rem 1rem 2rem;
          border-bottom: 1px solid var(--border-color);
        }
        
        .modal-category {
          font-size: 0.8rem;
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
          gap: 0.5rem;
        }
        
        .tech-badge {
          font-size: 0.75rem;
          font-weight: 500;
          background-color: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
          color: var(--text-primary);
        }
        
        .modal-content {
          padding: 2rem;
          overflow-y: auto;
          flex-grow: 1;
        }
        
        .modal-screenshot-placeholder {
          width: 100%;
          background-color: var(--bg-tertiary);
          border: 1px dashed var(--border-color);
          border-radius: 6px;
          height: 250px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 2rem;
          padding: 1rem;
          text-align: center;
        }
        
        .placeholder-text {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.25rem;
        }
        
        .placeholder-subtext {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        
        .modal-details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          margin-bottom: 2rem;
        }
        
        @media (max-width: 600px) {
          .modal-details-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
        
        .details-block h4,
        .details-features-block h4 {
          font-size: 1rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          margin-bottom: 0.75rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.25rem;
        }
        
        .details-block p {
          font-size: 0.95rem;
          color: var(--text-secondary);
        }
        
        .details-features-block ul {
          list-style-type: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        
        .details-features-block li {
          font-size: 0.95rem;
          color: var(--text-secondary);
          position: relative;
          padding-left: 1.25rem;
        }
        
        .details-features-block li::before {
          content: "•";
          color: var(--accent-color);
          position: absolute;
          left: 0;
          font-weight: bold;
        }
        
        .modal-footer {
          padding: 1.5rem 2rem;
          border-top: 1px solid var(--border-color);
          background-color: var(--bg-tertiary);
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          flex-wrap: wrap;
        }
        
        @media (max-width: 480px) {
          .modal-footer {
            flex-direction: column;
          }
          .modal-footer button,
          .modal-footer a,
          .modal-footer span {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};
