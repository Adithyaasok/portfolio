// Footer.jsx
import React from 'react';
import { Mail, FileText } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolioData';

export const Footer = () => {
  const { personalInfo } = portfolioData;
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="footer-section">
      <div className="container footer-container">
        <div className="footer-info-col">
          <h3 className="footer-logo">Adithya Asok Kumar</h3>
          <p className="footer-tagline">{personalInfo.title}</p>
        </div>

        <div className="footer-links-col">
          <span className="footer-col-title">Navigation</span>
          <ul className="footer-nav-list">
            {footerLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="footer-nav-link">{link.name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-resources-col">
          <span className="footer-col-title">Connect</span>
          <div className="footer-social-links">
            <a href={`mailto:${personalInfo.email}`} className="footer-social-item">
              <Mail size={16} />
              <span>Email</span>
            </a>
            <a
              href={personalInfo.gitHubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-item"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-item"
            >
              <FileText size={16} />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-copyright-bar">
        <p className="copyright-text">
          &copy; {currentYear} Adithya Asok Kumar. All rights reserved.
        </p>
      </div>

      <style>{`
        .footer-section {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          padding-top: 3.5rem;
          padding-bottom: 2rem;
          color: var(--text-secondary);
          position: relative;
          z-index: 1;
        }

        .footer-container {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr;
          gap: 3rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 2.5rem;
          margin-bottom: 1.75rem;
        }

        @media (max-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .footer-logo {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 0.45rem;
        }

        .footer-tagline {
          font-size: 0.92rem;
          color: var(--text-secondary);
          max-width: 320px;
        }

        .footer-col-title {
          font-family: var(--font-mono);
          font-size: 0.76rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--accent-color);
          margin-bottom: 1rem;
          display: block;
        }

        .footer-nav-list {
          list-style: none;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.6rem;
        }

        .footer-nav-link {
          font-size: 0.88rem;
          color: var(--text-secondary);
        }

        .footer-nav-link:hover {
          color: var(--text-primary);
        }

        .footer-social-links {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .footer-social-item {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.88rem;
          color: var(--text-secondary);
        }

        .footer-social-item:hover {
          color: var(--accent-color);
        }

        .footer-copyright-bar {
          font-size: 0.84rem;
          color: var(--text-muted);
          text-align: center;
        }
      `}</style>
    </footer>
  );
};
