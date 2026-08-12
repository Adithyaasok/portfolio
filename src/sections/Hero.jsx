// Hero.jsx
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { portfolioData } from '../data/portfolioData';

export const Hero = () => {
  const { personalInfo } = portfolioData;

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <div className="hero-text-content">
          <span className="hero-eyebrow">HELLO, I'M</span>
          <h1 className="hero-name">{personalInfo.name}</h1>
          <p className="hero-role">{personalInfo.title}</p>
          <h2 className="hero-headline">{personalInfo.heroHeadline}</h2>
          <p className="hero-description">{personalInfo.heroDescription}</p>
          
          <div className="hero-actions">
            <Button href="#projects" variant="primary">
              <span>View My Projects</span>
              <ArrowRight size={16} />
            </Button>
            <a href="#contact" className="hero-contact-link">
              Contact Me
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          padding-top: calc(var(--header-height) + 4rem);
          padding-bottom: 6rem;
          min-height: 80vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
          background-color: var(--bg-primary);
        }
        
        .hero-section::before {
          content: "";
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, var(--accent-tint) 0%, transparent 70%);
          top: -200px;
          right: -100px;
          pointer-events: none;
          z-index: 1;
        }
        
        .hero-container {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          position: relative;
          z-index: 2;
          width: 100%;
        }
        
        .hero-text-content {
          max-width: 820px;
          width: 100%;
        }
        
        .hero-eyebrow {
          font-family: var(--font-heading);
          font-size: 0.875rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: var(--accent-color);
          margin-bottom: 1rem;
          display: block;
        }
        
        .hero-name {
          font-size: 4rem;
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.1;
          margin-bottom: 0.75rem;
          color: var(--text-primary);
        }
        
        @media (max-width: 768px) {
          .hero-name {
            font-size: 3rem;
          }
        }
        
        .hero-role {
          font-size: 1.25rem;
          font-weight: 500;
          color: var(--text-secondary);
          margin-bottom: 2.25rem;
          display: block;
        }
        
        .hero-headline {
          font-size: 2.25rem;
          font-weight: 700;
          line-height: 1.3;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
        }
        
        @media (max-width: 768px) {
          .hero-headline {
            font-size: 1.65rem;
          }
        }
        
        .hero-description {
          font-size: 1.15rem;
          color: var(--text-secondary);
          margin-bottom: 3rem;
          line-height: 1.65;
        }
        
        .hero-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          flex-wrap: wrap;
        }
        
        .hero-contact-link {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-left: 0.5rem;
          position: relative;
          transition: color var(--transition-fast);
        }
        
        .hero-contact-link::after {
          content: "";
          position: absolute;
          width: 100%;
          height: 1px;
          background-color: var(--text-muted);
          bottom: -2px;
          left: 0;
          transition: background-color var(--transition-fast);
        }
        
        .hero-contact-link:hover {
          color: var(--text-primary);
        }
        
        .hero-contact-link:hover::after {
          background-color: var(--text-primary);
        }
      `}</style>
    </section>
  );
};
