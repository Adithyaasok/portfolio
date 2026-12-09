// Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, FileText, Mail, MapPin, GraduationCap } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

const NAV_LINKS = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Education', href: '#education', id: 'education' },
  { name: 'Certifications', href: '#certifications', id: 'certifications' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const { personalInfo } = portfolioData;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const scrollPos = window.scrollY + 120;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!statusModalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setStatusModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [statusModalOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#home" className="nav-logo" aria-label="Adithya Asok Kumar Home">
            <span className="logo-badge">AA</span>
            <span className="logo-text">ADITHYA</span>
          </a>

          {/* Desktop Menu */}
          <ul className="nav-links-desktop">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`nav-link-item ${activeSection === link.id ? 'active' : ''}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Actions */}
          <div className="nav-actions">
            <button
              onClick={() => setStatusModalOpen(true)}
              className="status-pill-btn"
              aria-label="View developer profile card"
              title="Developer Profile & Availability"
            >
              <span className="status-dot" />
              <span className="status-pill-text">Available</span>
            </button>

            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <div className="nav-socials-desktop">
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
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-nav-btn"
                title="View Resume PDF"
                aria-label="View Resume"
              >
                <FileText size={15} />
                <span>Resume</span>
              </a>
            </div>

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
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className={`nav-link-item-mobile ${activeSection === link.id ? 'active' : ''}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="mobile-drawer-divider" />
            <li className="mobile-drawer-actions">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-resume-btn"
                onClick={closeMenu}
              >
                <FileText size={18} />
                <span>View Resume</span>
              </a>
              <div className="mobile-drawer-socials">
                <a
                  href={personalInfo.gitHubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  aria-label="GitHub"
                >
                  <GithubIcon size={22} />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  onClick={closeMenu}
                  aria-label="Email"
                >
                  <Mail size={22} />
                </a>
              </div>
            </li>
          </ul>
        </div>
      </nav>

      {/* Developer Status / Quick Card Modal */}
      {statusModalOpen && (
        <div
          className="status-modal-overlay"
          onClick={() => setStatusModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Developer Status Card"
        >
          <div className="status-id-card glass-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="status-modal-close"
              onClick={() => setStatusModalOpen(false)}
              aria-label="Close status popup"
            >
              <X size={18} />
            </button>
            <div className="id-card-top">
              <div className="id-avatar">AA</div>
              <div>
                <h3 className="id-name">{personalInfo.name}</h3>
                <p className="id-role">{personalInfo.title}</p>
                <span className="id-availability">
                  <span className="status-dot" />
                  {personalInfo.statusBadge}
                </span>
              </div>
            </div>
            <div className="id-card-meta">
              <div className="id-meta-row">
                <GraduationCap size={16} />
                <span>MCA @ MITS Ernakulam (2025–2027) • CGPA 9.11</span>
              </div>
              <div className="id-meta-row">
                <MapPin size={16} />
                <span>{personalInfo.location}, {personalInfo.country}</span>
              </div>
              <div className="id-meta-row">
                <Mail size={16} />
                <span>{personalInfo.email}</span>
              </div>
            </div>
            <div className="id-card-actions">
              <a
                href="#contact"
                className="btn btn-primary"
                onClick={() => setStatusModalOpen(false)}
              >
                <Mail size={16} />
                <span>Let&apos;s Connect</span>
              </a>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FileText size={16} />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: var(--header-height);
          background: transparent;
          border-bottom: 1px solid transparent;
          z-index: 1000;
          transition: all var(--transition-normal);
        }

        .navbar.scrolled {
          background: var(--bg-nav);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-color);
          box-shadow: var(--shadow-sm);
        }

        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
          gap: 1rem;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          text-decoration: none;
        }

        .logo-badge {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: var(--accent-gradient);
          color: var(--accent-contrast);
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          justify-content: center;
          letter-spacing: -0.02em;
        }

        .logo-text {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: 0.04em;
          white-space: nowrap;
        }

        .nav-links-desktop {
          display: flex;
          list-style: none;
          gap: 1.65rem;
        }

        @media (max-width: 1024px) {
          .nav-links-desktop {
            display: none;
          }
        }

        .nav-link-item {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
          position: relative;
          padding: 0.25rem 0;
          transition: color var(--transition-fast);
        }

        .nav-link-item::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -2px;
          width: 0;
          height: 2px;
          background: var(--accent-gradient);
          border-radius: 2px;
          transition: width var(--transition-fast);
        }

        .nav-link-item:hover,
        .nav-link-item.active {
          color: var(--text-primary);
        }

        .nav-link-item.active::after,
        .nav-link-item:hover::after {
          width: 100%;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .status-pill-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          padding: 0.35rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .status-pill-btn:hover {
          border-color: var(--border-hover);
          transform: translateY(-1px);
        }

        @media (max-width: 480px) {
          .status-pill-text {
            display: none;
          }
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);
          display: inline-block;
          flex-shrink: 0;
        }

        .theme-toggle-btn {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          cursor: pointer;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: all var(--transition-fast);
        }

        .theme-toggle-btn:hover {
          border-color: var(--border-hover);
          color: var(--accent-color);
        }

        .nav-socials-desktop {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        @media (max-width: 1024px) {
          .nav-socials-desktop {
            display: none;
          }
        }

        .social-nav-link {
          color: var(--text-secondary);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }

        .social-nav-link:hover {
          color: var(--accent-color);
          border-color: var(--border-hover);
        }

        .resume-nav-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: var(--accent-gradient);
          color: var(--accent-contrast);
          padding: 0.45rem 0.95rem;
          border-radius: 9999px;
          font-size: 0.84rem;
          font-weight: 600;
          transition: all var(--transition-fast);
        }

        .resume-nav-btn:hover {
          color: var(--accent-contrast);
          transform: translateY(-1px);
          filter: brightness(1.06);
        }

        .mobile-menu-toggle {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          padding: 0.4rem;
        }

        @media (max-width: 1024px) {
          .mobile-menu-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }

        .nav-mobile-drawer {
          position: fixed;
          top: var(--header-height);
          left: 0;
          width: 100%;
          height: calc(100vh - var(--header-height));
          background: var(--bg-secondary);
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
          gap: 1.35rem;
        }

        .nav-link-item-mobile {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-secondary);
          display: block;
        }

        .nav-link-item-mobile.active {
          color: var(--accent-color);
        }

        .mobile-drawer-divider {
          height: 1px;
          background-color: var(--border-color);
          margin: 0.5rem 0;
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
          background: var(--accent-gradient);
          color: var(--accent-contrast);
          padding: 0.8rem;
          border-radius: 9999px;
          font-weight: 600;
        }

        .mobile-drawer-socials {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          padding-top: 0.5rem;
        }

        .mobile-drawer-socials a {
          color: var(--text-secondary);
        }

        /* Status ID Card Modal */
        .status-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(3, 7, 18, 0.72);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2100;
          padding: 1.5rem;
        }

        .status-id-card {
          width: 100%;
          max-width: 440px;
          padding: 2rem;
          position: relative;
        }

        .status-modal-close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 0.4rem;
          border-radius: 50%;
        }

        .status-modal-close:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .id-card-top {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .id-avatar {
          width: 58px;
          height: 58px;
          border-radius: 16px;
          background: var(--accent-gradient);
          color: var(--accent-contrast);
          font-family: var(--font-heading);
          font-size: 1.35rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .id-name {
          font-size: 1.2rem;
          font-weight: 800;
          margin-bottom: 0.15rem;
        }

        .id-role {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 0.4rem;
        }

        .id-availability {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.76rem;
          font-weight: 600;
          color: #22c55e;
        }

        .id-card-meta {
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
          padding: 1rem;
          border-radius: 12px;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          margin-bottom: 1.5rem;
        }

        .id-meta-row {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .id-meta-row svg {
          color: var(--accent-color);
          flex-shrink: 0;
        }

        .id-card-actions {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .id-card-actions .btn {
          flex: 1;
          padding: 0.65rem 1rem;
          font-size: 0.85rem;
        }
      `}</style>
    </>
  );
};
