// Hero.jsx
import React, { useState, useEffect } from 'react';
import { ArrowRight, FileText, Send, Mail, Terminal, Cpu, Smartphone, Shield, Database } from 'lucide-react';
import { Button } from '../components/Button';
import { GithubIcon } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolioData';

export const Hero = () => {
  const { personalInfo, projects } = portfolioData;
  const roles = personalInfo.typingRoles;

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayedText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 55);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 30);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, roles]);

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        {/* Left Column */}
        <div className="hero-text-content reveal visible">
          <div className="hero-status-tag">
            <span className="hero-pulse-dot" />
            <span>{personalInfo.statusBadge}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <div className="hero-typing-row" aria-live="polite">
            <span className="typing-prefix">I build </span>
            <span className="typing-dynamic">{displayedText}</span>
            <span className="typing-cursor" aria-hidden="true">|</span>
          </div>

          <p className="hero-description">{personalInfo.heroDescription}</p>

          <div className="hero-actions">
            <Button href="#projects" variant="primary">
              <span>View Projects</span>
              <ArrowRight size={16} />
            </Button>
            <Button
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              <FileText size={16} />
              <span>View Resume</span>
            </Button>
            <Button href="#contact" variant="secondary">
              <Send size={15} />
              <span>Let&apos;s Talk</span>
            </Button>
          </div>

          <div className="hero-socials">
            <a
              href={personalInfo.gitHubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-pill"
              title="GitHub"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={18} />
              <span>github.com/Adithyaasok</span>
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hero-social-pill"
              title="Email"
              aria-label="Email Adithya"
            >
              <Mail size={17} />
              <span>{personalInfo.email}</span>
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Engineering Console Card */}
        <div className="hero-visual reveal visible delay-100">
          <div className="hero-terminal glass-card">
            <div className="terminal-topbar">
              <div className="terminal-dots" aria-hidden="true">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <span className="terminal-title">
                <Terminal size={13} />
                <span>adithya@mits:~/portfolio</span>
              </span>
            </div>

            <div className="terminal-body">
              <div className="terminal-stat-grid">
                <div className="terminal-stat">
                  <span className="stat-label">CURRENTLY</span>
                  <strong className="stat-val">MCA @ MITS</strong>
                  <span className="stat-sub">CGPA 9.11 • 2025–2027</span>
                </div>
                <div className="terminal-stat">
                  <span className="stat-label">CERTIFIED</span>
                  <strong className="stat-val">96% Gold</strong>
                  <span className="stat-sub">NPTEL Cyber Security</span>
                </div>
              </div>

              <div className="terminal-focus-box">
                <span className="focus-eyebrow">FEATURED BUILD</span>
                <div className="focus-row">
                  <Cpu size={18} className="focus-icon" />
                  <div>
                    <strong>BrainCare AI</strong>
                    <p>EEG Seizure Detection • Flask, XGBoost &amp; MySQL</p>
                  </div>
                </div>
              </div>

              <div className="terminal-projects-mini">
                <span className="focus-eyebrow">ACTIVE REPOSITORIES</span>
                <div className="mini-repo-list">
                  {projects.map((p, idx) => (
                    <a key={p.id} href="#projects" className="mini-repo-item">
                      <span className="mini-repo-icon">
                        {idx === 0 ? <Cpu size={14} /> : idx === 1 ? <Smartphone size={14} /> : idx === 2 ? <Shield size={14} /> : <Database size={14} />}
                      </span>
                      <span className="mini-repo-name">{p.title}</span>
                      <span className="mini-repo-cat">{p.technologies[0]}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          padding-top: calc(var(--header-height) + 3.5rem);
          padding-bottom: 5.5rem;
          min-height: 92vh;
          display: flex;
          align-items: center;
          position: relative;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 3.5rem;
          align-items: center;
        }

        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 2.75rem;
          }
          .hero-section {
            min-height: auto;
            padding-top: calc(var(--header-height) + 2.5rem);
          }
        }

        .hero-status-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          background: var(--accent-gradient-soft);
          border: 1px solid var(--border-hover);
          color: var(--accent-color);
          padding: 0.4rem 0.95rem;
          border-radius: 9999px;
          font-size: 0.8rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
        }

        .hero-pulse-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.22);
        }

        .hero-title {
          font-size: clamp(2.4rem, 4.8vw, 3.85rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.12;
          margin-bottom: 1rem;
        }

        .hero-typing-row {
          font-family: var(--font-heading);
          font-size: clamp(1.2rem, 2.2vw, 1.55rem);
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          min-height: 2.2rem;
        }

        .typing-dynamic {
          color: var(--text-primary);
          font-weight: 700;
        }

        .typing-cursor {
          color: var(--accent-color);
          animation: blinkCursor 0.9s steps(1) infinite;
          margin-left: 2px;
        }

        @keyframes blinkCursor {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }

        .hero-description {
          font-size: 1.05rem;
          color: var(--text-secondary);
          max-width: 590px;
          line-height: 1.7;
          margin-bottom: 2.25rem;
        }

        .hero-actions {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          flex-wrap: wrap;
          margin-bottom: 2rem;
        }

        .hero-socials {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          flex-wrap: wrap;
        }

        .hero-social-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.45rem 0.9rem;
          border-radius: 9999px;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          font-size: 0.84rem;
          font-weight: 500;
          transition: all var(--transition-fast);
        }

        .hero-social-pill:hover {
          color: var(--accent-color);
          border-color: var(--border-hover);
          transform: translateY(-1px);
        }

        /* Terminal Visual Card */
        .hero-terminal {
          overflow: hidden;
        }

        .terminal-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem 1.25rem;
          background: var(--bg-tertiary);
          border-bottom: 1px solid var(--border-color);
        }

        .terminal-dots {
          display: flex;
          gap: 0.45rem;
        }

        .terminal-dots .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .dot.red { background: #ef4444; }
        .dot.yellow { background: #eab308; }
        .dot.green { background: #22c55e; }

        .terminal-title {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--font-mono);
          font-size: 0.76rem;
          color: var(--text-muted);
        }

        .terminal-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .terminal-stat-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.85rem;
        }

        .terminal-stat {
          padding: 0.9rem 1rem;
          border-radius: 12px;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .stat-label,
        .focus-eyebrow {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: var(--accent-color);
          display: block;
          margin-bottom: 0.25rem;
        }

        .stat-val {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          color: var(--text-primary);
        }

        .stat-sub {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .terminal-focus-box {
          padding: 1rem;
          border-radius: 12px;
          background: var(--accent-gradient-soft);
          border: 1px solid var(--border-hover);
        }

        .focus-row {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .focus-icon {
          color: var(--accent-color);
          margin-top: 2px;
          flex-shrink: 0;
        }

        .focus-row strong {
          font-size: 0.98rem;
          color: var(--text-primary);
          display: block;
        }

        .focus-row p {
          font-size: 0.82rem;
          color: var(--text-secondary);
          margin: 0;
        }

        .mini-repo-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .mini-repo-item {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          padding: 0.55rem 0.75rem;
          border-radius: 10px;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          font-size: 0.84rem;
          transition: all var(--transition-fast);
        }

        .mini-repo-item:hover {
          border-color: var(--border-hover);
          transform: translateX(3px);
        }

        .mini-repo-icon {
          color: var(--accent-color);
          display: flex;
          align-items: center;
        }

        .mini-repo-name {
          font-weight: 600;
          flex: 1;
        }

        .mini-repo-cat {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--text-muted);
        }
      `}</style>
    </section>
  );
};
