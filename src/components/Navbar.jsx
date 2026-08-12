// Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, FileText } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

export const Navbar = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { personalInfo } = portfolioData;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#home" className="nav-logo" aria-label="Adithya Asok Kumar Home">
          <span className="logo-text">ADITHYA ASOK KUMAR</span>
        </a>

        {/* Desktop Menu */}
        <ul className="nav-links-desktop">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="nav-link-item">
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Actions */}
        <div className="nav-actions">
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Social Links - Desktop Only */}
          <div className="nav-socials-desktop">
            {personalInfo.gitHubUrl ? (
              <a
                href={personalInfo.gitHubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-nav-link"
                title="GitHub Profile"
                aria-label="GitHub"
              >
                <GithubIcon size={18} />
              </a>
            ) : null}
            <a
              href={personalInfo.resumeUrl}
              className="resume-nav-btn"
              title="Download Resume"
              aria-label="Download Resume"
              download
            >
              <FileText size={16} />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMenu}
            className="mobile-menu-toggle"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`nav-mobile-drawer ${isOpen ? 'open' : ''}`}>
        <ul className="nav-links-mobile">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} onClick={closeMenu} className="nav-link-item-mobile">
                {link.name}
              </a>
            </li>
          ))}
          <li className="mobile-drawer-divider"></li>
          <li className="mobile-drawer-actions">
            <a
              href={personalInfo.resumeUrl}
              className="mobile-resume-btn"
              onClick={closeMenu}
              download
            >
              <FileText size={18} />
              <span>Download Resume</span>
            </a>
            <div className="mobile-drawer-socials">
              {personalInfo.gitHubUrl ? (
                <a
                  href={personalInfo.gitHubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  aria-label="GitHub"
                >
                  <GithubIcon size={22} />
                </a>
              ) : (
                <span className="disabled-social" title="GitHub coming soon">
                  <GithubIcon size={22} />
                </span>
              )}
            </div>
          </li>
        </ul>
      </div>

      {/* CSS specific to Navbar component */}
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: var(--header-height);
          background-color: transparent;
          border-bottom: 1px solid transparent;
          z-index: 1000;
          transition: all var(--transition-normal);
        }
        
        .navbar.scrolled {
          background-color: var(--bg-secondary);
          border-bottom: 1px solid var(--border-color);
          box-shadow: var(--shadow-sm);
        }
        
        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
        }
        
        .nav-logo {
          display: flex;
          align-items: baseline;
          gap: 0.25rem;
          text-decoration: none;
        }
        
        .logo-text {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.01em;
          white-space: nowrap;
        }
        
        @media (max-width: 480px) {
          .logo-text {
            font-size: 1.05rem;
          }
        }
        
        .nav-links-desktop {
          display: flex;
          list-style: none;
          gap: 2rem;
          margin: 0;
          padding: 0;
        }
        
        @media (max-width: 900px) {
          .nav-links-desktop {
            display: none;
          }
        }
        
        .nav-link-item {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: color var(--transition-fast);
        }
        
        .nav-link-item:hover {
          color: var(--text-primary);
        }
        
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .theme-toggle-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: all var(--transition-fast);
        }
        
        .theme-toggle-btn:hover {
          background-color: var(--bg-tertiary);
          color: var(--text-primary);
        }
        
        .nav-socials-desktop {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        @media (max-width: 900px) {
          .nav-socials-desktop {
            display: none;
          }
        }
        
        .social-nav-link {
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          transition: color var(--transition-fast);
        }
        
        .social-nav-link:hover {
          color: var(--text-primary);
        }
        
        .resume-nav-btn {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          background-color: var(--accent-tint);
          border: 1px solid var(--accent-color);
          color: var(--accent-color);
          padding: 0.4rem 0.8rem;
          border-radius: 4px;
          font-size: 0.85rem;
          font-weight: 600;
          transition: all var(--transition-fast);
        }
        
        .resume-nav-btn:hover {
          background-color: var(--accent-color);
          color: var(--accent-contrast);
        }
        
        .mobile-menu-toggle {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          padding: 0.5rem;
        }
        
        @media (max-width: 900px) {
          .mobile-menu-toggle {
            display: block;
          }
        }
        
        /* Mobile Drawer */
        .nav-mobile-drawer {
          position: fixed;
          top: var(--header-height);
          left: 0;
          width: 100%;
          height: calc(100vh - var(--header-height));
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          z-index: 999;
          transform: translateY(-100%);
          opacity: 0;
          visibility: hidden;
          transition: transform var(--transition-normal), opacity var(--transition-normal), visibility var(--transition-normal);
        }
        
        .nav-mobile-drawer.open {
          transform: translateY(0);
          opacity: 1;
          visibility: visible;
        }
        
        .nav-links-mobile {
          display: flex;
          flex-direction: column;
          list-style: none;
          padding: 2rem 1.5rem;
          gap: 1.5rem;
          margin: 0;
        }
        
        .nav-link-item-mobile {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
          display: block;
        }
        
        .mobile-drawer-divider {
          height: 1px;
          background-color: var(--border-color);
          margin: 1rem 0;
        }
        
        .mobile-drawer-actions {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .mobile-resume-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          background-color: var(--accent-color);
          color: var(--accent-contrast);
          padding: 0.75rem;
          border-radius: 6px;
          font-weight: 600;
          text-align: center;
        }
        
        .mobile-drawer-socials {
          display: flex;
          justify-content: center;
          gap: 2rem;
          padding-top: 0.5rem;
        }
        
        .mobile-drawer-socials a, 
        .mobile-drawer-socials .disabled-social {
          color: var(--text-secondary);
        }
        
        .mobile-drawer-socials .disabled-social {
          opacity: 0.4;
          cursor: not-allowed;
        }
      `}</style>
    </nav>
  );
};
