// Contact.jsx
import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { Button } from '../components/Button';
import { portfolioData } from '../data/portfolioData';

export const Contact = () => {
  const { personalInfo } = portfolioData;

  const contactMethods = [
    {
      icon: <Mail size={20} />,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      actionLabel: "Email Me"
    },
    {
      icon: <Phone size={20} />,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`,
      actionLabel: "Call Me"
    },
    {
      icon: <MapPin size={20} />,
      label: "Location",
      value: `${personalInfo.location}, ${personalInfo.postalCode}`,
      href: null,
      actionLabel: null
    }
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <span className="section-tag">COMMUNICATION</span>
        <h2 className="section-title">Contact</h2>
        
        <div className="contact-layout">
          {/* Main Info Blocks */}
          <div className="contact-info-grid">
            {contactMethods.map((method, idx) => (
              <div key={idx} className="contact-method-card">
                <div className="method-icon-box">{method.icon}</div>
                <div className="method-details">
                  <span className="method-label">{method.label}</span>
                  <span className="method-value">{method.value}</span>
                  {method.href && (
                    <a href={method.href} className="method-action-link">
                      {method.actionLabel} &rarr;
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Connect Actions */}
          <div className="contact-actions-panel">
            <h3 className="connect-heading">Quick Recruitment Links</h3>
            <p className="connect-text">
              Direct access channels for recruiters. You can email, dial, or view profiles immediately.
            </p>
            
            <div className="connect-buttons-grid">
              <Button href={`mailto:${personalInfo.email}`} variant="primary">
                <Mail size={16} />
                <span>Email Me Directly</span>
              </Button>
              
              {personalInfo.gitHubUrl ? (
                <Button href={personalInfo.gitHubUrl} target="_blank" rel="noopener noreferrer" variant="secondary">
                  <GithubIcon size={16} />
                  <span>GitHub Profile</span>
                </Button>
              ) : (
                <Button variant="disabled" title="GitHub profile coming soon">
                  <GithubIcon size={16} />
                  <span>GitHub — coming soon</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-section {
          background-color: var(--bg-primary);
        }
        
        .contact-layout {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 4rem;
          align-items: start;
        }
        
        @media (max-width: 900px) {
          .contact-layout {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
        
        /* Direct Info Cards */
        .contact-info-grid {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        
        .contact-method-card {
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 1.5rem 2rem;
          display: flex;
          align-items: center;
          gap: 1.5rem;
          box-shadow: var(--shadow-sm);
        }
        
        .method-icon-box {
          color: var(--accent-color);
          background-color: var(--accent-tint);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border: 1px solid rgba(59, 130, 246, 0.15);
        }
        
        .method-details {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }
        
        .method-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        
        .method-value {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
          word-break: break-all;
        }
        
        .method-action-link {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--accent-color);
          display: inline-block;
          margin-top: 0.15rem;
        }
        
        .method-action-link:hover {
          color: var(--accent-hover);
        }
        
        /* Connect Buttons Panel */
        .contact-actions-panel {
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 2.25rem;
          box-shadow: var(--shadow-sm);
        }
        
        .connect-heading {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.75rem;
        }
        
        .connect-text {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-bottom: 1.75rem;
          line-height: 1.5;
        }
        
        .connect-buttons-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }
      `}</style>
    </section>
  );
};
