// Projects.jsx
import React, { useState } from 'react';
import { Eye, Terminal, ArrowRight } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { Button } from '../components/Button';
import { ProjectDetailsModal } from '../components/ProjectDetailsModal';
import { portfolioData } from '../data/portfolioData';

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const { projects } = portfolioData;

  const featuredProject = projects.find(p => p.isFeatured);
  const secondaryProjects = projects.filter(p => !p.isFeatured);

  const openDetails = (project) => {
    setSelectedProject(project);
  };

  const closeDetails = () => {
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <span className="section-tag">PORTFOLIO</span>
        <h2 className="section-title">Projects</h2>

        {/* Featured Project Layout */}
        {featuredProject && (
          <div className="featured-project-container">
            <span className="featured-badge">FEATURED CASE STUDY</span>
            <div className="featured-project-layout">
              {/* Text Side */}
              <div className="featured-project-details">
                <span className="project-category-tag">{featuredProject.category}</span>
                <h3 className="featured-project-title">{featuredProject.title}</h3>
                
                <p className="project-brief-desc">{featuredProject.shortDescription}</p>
                
                <div className="featured-project-problem-solution">
                  <div className="p-s-block">
                    <strong>Problem:</strong>
                    <p>{featuredProject.problem}</p>
                  </div>
                  <div className="p-s-block">
                    <strong>Solution:</strong>
                    <p>{featuredProject.solution}</p>
                  </div>
                </div>

                <div className="project-tech-list">
                  {featuredProject.technologies.slice(0, 6).map((tech) => (
                    <span key={tech} className="tech-tag-badge">{tech}</span>
                  ))}
                  {featuredProject.technologies.length > 6 && (
                    <span className="tech-tag-badge-more">+{featuredProject.technologies.length - 6} more</span>
                  )}
                </div>

                <div className="featured-project-actions">
                  <Button onClick={() => openDetails(featuredProject)} variant="primary">
                    <span>View Case Study Details</span>
                    <ArrowRight size={16} />
                  </Button>
                  
                  {featuredProject.githubUrl ? (
                    <Button href={featuredProject.githubUrl} target="_blank" rel="noopener noreferrer" variant="secondary">
                      <GithubIcon size={16} />
                      <span>Code Repository</span>
                    </Button>
                  ) : (
                    <span className="disabled-badge" title="GitHub coming soon">
                      GitHub coming soon
                    </span>
                  )}
                </div>
              </div>

              {/* Graphic/Screenshot Side */}
              <div className="featured-project-preview">
                <div className="featured-placeholder-card">
                  <div className="placeholder-hdr">
                    <Terminal size={14} />
                    <span>HostelSync System Architecture</span>
                  </div>
                  <div className="placeholder-bdy">
                    <div className="architecture-diagram">
                      <div className="arch-node font-outfit">UI / Swing</div>
                      <div className="arch-arrow">↓</div>
                      <div className="arch-node font-outfit">MVC Controller</div>
                      <div className="arch-arrow">↓</div>
                      <div className="arch-node font-outfit">DAO Layer (JDBC)</div>
                      <div className="arch-arrow">↓</div>
                      <div className="arch-node font-outfit">MySQL DB</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Secondary Projects Grid */}
        <div className="secondary-projects-grid">
          {secondaryProjects.map((project) => (
            <div key={project.id} className="secondary-project-card">
              <div className="sec-project-header">
                <span className="project-category-tag">{project.category}</span>
                <h3 className="sec-project-title">{project.title}</h3>
              </div>
              
              <p className="sec-project-desc">{project.shortDescription}</p>
              
              <div className="sec-project-features-preview">
                <strong>Key Features:</strong>
                <ul>
                  {project.features.slice(0, 2).map((feat, idx) => (
                    <li key={idx}>{feat.split(':')[0]}</li>
                  ))}
                </ul>
              </div>

              <div className="project-tech-list">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span key={tech} className="tech-tag-badge">{tech}</span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="tech-tag-badge-more">+{project.technologies.length - 4}</span>
                )}
              </div>

              <div className="sec-project-actions">
                <button className="sec-view-details-btn" onClick={() => openDetails(project)}>
                  <span>View Project Details</span>
                  <ArrowRight size={14} />
                </button>
                
                {project.githubUrl ? (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="sec-git-link" aria-label="GitHub Repository">
                    <GithubIcon size={18} />
                  </a>
                ) : (
                  <span className="sec-git-link-disabled" title="GitHub coming soon">
                    <GithubIcon size={18} />
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Details Modal */}
      {selectedProject && (
        <ProjectDetailsModal project={selectedProject} onClose={closeDetails} />
      )}

      <style>{`
        .projects-section {
          background-color: var(--bg-primary);
        }
        
        /* Featured Case Study */
        .featured-project-container {
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 2.5rem;
          margin-bottom: 4rem;
          box-shadow: var(--shadow-md);
          position: relative;
        }
        
        @media (max-width: 768px) {
          .featured-project-container {
            padding: 1.5rem;
          }
        }
        
        .featured-badge {
          position: absolute;
          top: -12px;
          left: 2rem;
          background-color: var(--accent-color);
          color: var(--accent-contrast);
          font-family: var(--font-heading);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.25rem 0.75rem;
          border-radius: 4px;
          letter-spacing: 0.05em;
        }
        
        .featured-project-layout {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 3rem;
          align-items: start;
        }
        
        @media (max-width: 992px) {
          .featured-project-layout {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
        
        .featured-project-details {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        
        .project-category-tag {
          font-family: var(--font-heading);
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--accent-color);
        }
        
        .featured-project-title {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }
        
        .project-brief-desc {
          font-size: 1.05rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
        
        .featured-project-problem-solution {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          background-color: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          padding: 1.25rem;
        }
        
        .p-s-block strong {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          display: block;
          margin-bottom: 0.25rem;
        }
        
        .p-s-block p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin: 0;
        }
        
        .project-tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        
        .tech-tag-badge {
          background-color: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          font-size: 0.75rem;
          font-weight: 500;
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
        }
        
        .tech-tag-badge-more {
          color: var(--text-muted);
          font-size: 0.75rem;
          font-weight: 500;
          align-self: center;
        }
        
        .featured-project-actions {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          margin-top: 0.5rem;
          flex-wrap: wrap;
        }
        
        .disabled-badge {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-muted);
          background-color: var(--bg-primary);
          border: 1px solid var(--border-color);
          padding: 0.6rem 1rem;
          border-radius: 6px;
          cursor: not-allowed;
        }
        
        /* Featured Architecture Graphic */
        .featured-project-preview {
          width: 100%;
        }
        
        .featured-placeholder-card {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          box-shadow: var(--shadow-sm);
          overflow: hidden;
        }
        
        .placeholder-hdr {
          background-color: var(--bg-tertiary);
          border-bottom: 1px solid var(--border-color);
          padding: 0.6rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
        }
        
        .placeholder-bdy {
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          text-align: center;
        }
        
        .architecture-diagram {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 200px;
        }
        
        .arch-node {
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.4rem 0.8rem;
          border-radius: 4px;
          width: 100%;
          text-align: center;
        }
        
        .arch-arrow {
          font-size: 0.75rem;
          color: var(--accent-color);
          margin: 0.2rem 0;
          font-weight: bold;
        }
        
        .placeholder-img-lbl {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        
        /* Secondary Grid Layout */
        .secondary-projects-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2.5rem;
        }
        
        @media (max-width: 768px) {
          .secondary-projects-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
        
        .secondary-project-card {
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          box-shadow: var(--shadow-sm);
          transition: border-color var(--transition-fast);
        }
        
        .secondary-project-card:hover {
          border-color: var(--text-muted);
        }
        
        .sec-project-header {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        
        .sec-project-title {
          font-size: 1.5rem;
          font-weight: 700;
        }
        
        .sec-project-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
          flex-grow: 1;
        }
        
        .sec-project-features-preview {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          padding: 1rem;
        }
        
        .sec-project-features-preview strong {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          display: block;
          margin-bottom: 0.5rem;
        }
        
        .sec-project-features-preview ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }
        
        .sec-project-features-preview li {
          font-size: 0.85rem;
          color: var(--text-secondary);
          position: relative;
          padding-left: 0.85rem;
        }
        
        .sec-project-features-preview li::before {
          content: "•";
          color: var(--accent-color);
          position: absolute;
          left: 0;
        }
        
        .sec-project-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--border-color);
          padding-top: 1.25rem;
          margin-top: 0.5rem;
        }
        
        .sec-view-details-btn {
          background: transparent;
          border: none;
          color: var(--accent-color);
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0;
          transition: color var(--transition-fast);
        }
        
        .sec-view-details-btn:hover {
          color: var(--accent-hover);
        }
        
        .sec-git-link {
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          transition: color var(--transition-fast);
        }
        
        .sec-git-link:hover {
          color: var(--text-primary);
        }
        
        .sec-git-link-disabled {
          color: var(--text-muted);
          opacity: 0.4;
          cursor: not-allowed;
          display: flex;
          align-items: center;
        }
      `}</style>
    </section>
  );
};
