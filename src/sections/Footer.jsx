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
        {/* Info Column */}
        <div className="footer-info-col">
          <h3 className="footer-logo">Adithya Asok Kumar</h3>
          <p className="footer-tagline">{personalInfo.title}</p>
        </div>

        {/* Links Column */}
        <div className="footer-links-col">
          <span className="footer-col-title">Navigation</span>
          <ul className="footer-nav-list">
            {footerLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="footer-nav-link">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources Column */}
        <div className="footer-resources-col">
          <span className="footer-col-title">Quick Resources</span>
          <div className="footer-social-links">
            <a href={`mailto:${personalInfo.email}`} className="footer-social-item" title="Send Email">
              <Mail size={18} />
              <span>Email</span>
            </a>
            
            {personalInfo.gitHubUrl ? (
              <a href={personalInfo.gitHubUrl} target="_blank" rel="noopener noreferrer" className="footer-social-item" title="GitHub Profile">
                <GithubIcon size={18} />
                <span>GitHub</span>
              </a>
            ) : (
              <span className="footer-social-item disabled" title="GitHub coming soon">
                <GithubIcon size={18} />
                <span>GitHub (Soon)</span>
              </span>
            )}
            
            
            <a href={personalInfo.resumeUrl} className="footer-social-item" download title="Download Resume">
              <FileText size={18} />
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
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          padding-top: 4rem;
          padding-bottom: 2.5rem;
          color: var(--text-secondary);
        }
        
        .footer-container {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr;
          gap: 4rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 3rem;
          margin-bottom: 2rem;
        }
        
        @media (max-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
        
        .footer-info-col {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        
        .footer-logo {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.02em;
        }
        
        .footer-tagline {
          font-size: 0.95rem;
          color: var(--text-secondary);
          max-width: 320px;
        }
        
        .footer-col-title {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-primary);
          margin-bottom: 1.25rem;
          display: block;
        }
        
        .footer-nav-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }
        
        @media (max-width: 480px) {
          .footer-nav-list {
            grid-template-columns: 1fr;
          }
        }
        
        .footer-nav-link {
          font-size: 0.9rem;
          color: var(--text-secondary);
          transition: color var(--transition-fast);
        }
        
        .footer-nav-link:hover {
          color: var(--text-primary);
        }
        
        .footer-social-links {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }
        
        .footer-social-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
          color: var(--text-secondary);
          transition: color var(--transition-fast);
        }
        
        .footer-social-item:hover {
          color: var(--text-primary);
        }
        
        .footer-social-item.disabled {
          color: var(--text-muted);
          opacity: 0.4;
          cursor: not-allowed;
        }
        
        .footer-copyright-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          color: var(--text-muted);
          flex-wrap: wrap;
          gap: 1rem;
        }
        
        @media (max-width: 600px) {
          .footer-copyright-bar {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};
