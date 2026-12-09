// Projects.jsx
import React, { useState } from 'react';
import { Terminal, ArrowRight, Sparkles } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { Button } from '../components/Button';
import { ProjectDetailsModal } from '../components/ProjectDetailsModal';
import { portfolioData } from '../data/portfolioData';

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const { projects } = portfolioData;

  const featuredProject = projects.find((p) => p.isFeatured);
  const secondaryProjects = projects.filter((p) => !p.isFeatured);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <span className="section-tag reveal">SELECTED WORK</span>
        <h2 className="section-title reveal">
          Featured <span className="gradient-text">Projects</span>
        </h2>

        {/* Featured Project Layout */}
        {featuredProject && (
          <div className="featured-project-container glass-card reveal">
            <span className="featured-badge">
              <Sparkles size={12} />
              <span>FLAGSHIP PROJECT</span>
            </span>

            <div className="featured-project-layout">
              <div className="featured-project-details">
                <span className="project-category-tag">{featuredProject.category}</span>
                <h3 className="featured-project-title">{featuredProject.title}</h3>
                <p className="project-brief-desc">{featuredProject.shortDescription}</p>

                <div className="featured-project-problem-solution">
                  <div className="p-s-block">
                    <strong>Problem</strong>
                    <p>{featuredProject.problem}</p>
                  </div>
                  <div className="p-s-block">
                    <strong>Solution</strong>
                    <p>{featuredProject.solution}</p>
                  </div>
                </div>

                <div className="project-tech-list">
                  {featuredProject.technologies.map((tech) => (
                    <span key={tech} className="tech-tag-badge">{tech}</span>
                  ))}
                </div>

                <div className="featured-project-actions">
                  <Button onClick={() => setSelectedProject(featuredProject)} variant="primary">
                    <span>View Case Study</span>
                    <ArrowRight size={16} />
                  </Button>

                  {featuredProject.githubUrl && (
                    <Button
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                    >
                      <GithubIcon size={16} />
                      <span>GitHub Repo</span>
                    </Button>
                  )}
                </div>
              </div>

              {/* Dynamic Architecture Flow */}
              <div className="featured-project-preview">
                <div className="featured-placeholder-card">
                  <div className="placeholder-hdr">
                    <Terminal size={14} />
                    <span>{featuredProject.architectureTitle || `${featuredProject.title} Pipeline`}</span>
                  </div>
                  <div className="placeholder-bdy">
                    <div className="architecture-diagram">
                      {(featuredProject.architectureSteps || []).map((step, i, arr) => (
                        <React.Fragment key={step}>
                          <div className="arch-node">{step}</div>
                          {i < arr.length - 1 && <div className="arch-arrow">↓</div>}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Secondary Projects Grid */}
        <div className="secondary-projects-grid">
          {secondaryProjects.map((project, idx) => (
            <div
              key={project.id}
              className={`secondary-project-card glass-card reveal ${idx === 1 ? 'delay-100' : ''}`}
            >
              <div className="sec-project-header">
                <span className="project-category-tag">{project.category}</span>
                <h3 className="sec-project-title">{project.title}</h3>
              </div>

              <p className="sec-project-desc">{project.shortDescription}</p>

              <div className="sec-project-features-preview">
                <strong>Key Capabilities</strong>
                <ul>
                  {project.features.slice(0, 3).map((feat, i) => (
                    <li key={i}>{feat.split(':')[0]}</li>
                  ))}
                </ul>
              </div>

              <div className="project-tech-list">
                {project.technologies.slice(0, 5).map((tech) => (
                  <span key={tech} className="tech-tag-badge">{tech}</span>
                ))}
                {project.technologies.length > 5 && (
                  <span className="tech-tag-badge-more">+{project.technologies.length - 5}</span>
                )}
              </div>

              <div className="sec-project-actions">
                <button
                  className="sec-view-details-btn"
                  onClick={() => setSelectedProject(project)}
                >
                  <span>Case Study</span>
                  <ArrowRight size={14} />
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sec-git-link"
                    aria-label={`${project.title} GitHub Repository`}
                    title="View on GitHub"
                  >
                    <GithubIcon size={17} />
                    <span>Code</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectDetailsModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}

      <style>{`
        .featured-project-container {
          padding: 2.5rem;
          margin-bottom: 2.5rem;
          position: relative;
        }

        @media (max-width: 768px) {
          .featured-project-container {
            padding: 1.5rem;
          }
        }

        .featured-badge {
          position: absolute;
          top: -13px;
          left: 2rem;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: var(--accent-gradient);
          color: var(--accent-contrast);
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 700;
          padding: 0.3rem 0.85rem;
          border-radius: 9999px;
          letter-spacing: 0.06em;
        }

        .featured-project-layout {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 2.75rem;
          align-items: center;
        }

        @media (max-width: 960px) {
          .featured-project-layout {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .featured-project-details {
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
        }

        .project-category-tag {
          font-family: var(--font-mono);
          font-size: 0.74rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--accent-color);
        }

        .featured-project-title {
          font-size: clamp(1.65rem, 2.5vw, 2.1rem);
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        .project-brief-desc {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.65;
        }

        .featured-project-problem-solution {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 1.25rem;
        }

        @media (max-width: 640px) {
          .featured-project-problem-solution {
            grid-template-columns: 1fr;
          }
        }

        .p-s-block strong {
          font-family: var(--font-mono);
          font-size: 0.74rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-color);
          display: block;
          margin-bottom: 0.35rem;
        }

        .p-s-block p {
          font-size: 0.88rem;
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.55;
        }

        .project-tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }

        .tech-tag-badge {
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          font-size: 0.76rem;
          font-weight: 500;
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
        }

        .tech-tag-badge-more {
          color: var(--text-muted);
          font-size: 0.75rem;
          align-self: center;
          padding-left: 0.2rem;
        }

        .featured-project-actions {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          margin-top: 0.4rem;
          flex-wrap: wrap;
        }

        .featured-placeholder-card {
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          border-radius: 14px;
          overflow: hidden;
        }

        .placeholder-hdr {
          padding: 0.8rem 1.15rem;
          background: var(--bg-secondary);
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-mono);
          font-size: 0.76rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .placeholder-bdy {
          padding: 1.75rem 1.5rem;
        }

        .architecture-diagram {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .arch-node {
          width: 100%;
          text-align: center;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          padding: 0.7rem 1rem;
          border-radius: 10px;
          font-family: var(--font-heading);
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .arch-arrow {
          color: var(--accent-color);
          font-weight: 700;
          font-size: 0.95rem;
        }

        /* Secondary Grid */
        .secondary-projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem;
        }

        @media (max-width: 1024px) {
          .secondary-projects-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 680px) {
          .secondary-projects-grid {
            grid-template-columns: 1fr;
          }
        }

        .secondary-project-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
        }

        .secondary-project-card:hover {
          transform: translateY(-4px);
        }

        .sec-project-title {
          font-size: 1.45rem;
          font-weight: 800;
          margin-top: 0.2rem;
        }

        .sec-project-desc {
          font-size: 0.94rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .sec-project-features-preview {
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          padding: 0.95rem 1.1rem;
          flex-grow: 1;
        }

        .sec-project-features-preview strong {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-color);
          display: block;
          margin-bottom: 0.45rem;
        }

        .sec-project-features-preview ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }

        .sec-project-features-preview li {
          font-size: 0.85rem;
          color: var(--text-secondary);
          padding-left: 0.9rem;
          position: relative;
        }

        .sec-project-features-preview li::before {
          content: "▸";
          color: var(--accent-color);
          position: absolute;
          left: 0;
        }

        .sec-project-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 0.85rem;
          border-top: 1px solid var(--border-color);
          margin-top: auto;
        }

        .sec-view-details-btn {
          background: transparent;
          border: none;
          color: var(--accent-color);
          font-weight: 600;
          font-size: 0.9rem;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          cursor: pointer;
          transition: gap var(--transition-fast);
        }

        .sec-view-details-btn:hover {
          gap: 0.65rem;
        }

        .sec-git-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.4rem 0.85rem;
          border-radius: 9999px;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          font-size: 0.82rem;
          font-weight: 600;
          transition: all var(--transition-fast);
        }

        .sec-git-link:hover {
          border-color: var(--border-hover);
          color: var(--accent-color);
        }
      `}</style>
    </section>
  );
};
