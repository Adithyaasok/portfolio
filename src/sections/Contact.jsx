// Contact.jsx
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolioData';

export const Contact = () => {
  const { personalInfo } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setFormNotice(`Email: ${personalInfo.email}`);
    }
  };

  const handleComposeMail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setFormNotice('Opening your email client with the drafted message...');
  };

  const contactMethods = [
    {
      icon: <Mail size={20} />,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      actionLabel: "Send Email",
      canCopy: true
    },
    {
      icon: <Phone size={20} />,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`,
      actionLabel: "Call Now"
    },
    {
      icon: <MapPin size={20} />,
      label: "Location",
      value: `${personalInfo.location} – ${personalInfo.postalCode}, ${personalInfo.country}`,
      href: null,
      actionLabel: null
    }
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <span className="section-tag reveal">COMMUNICATION</span>
        <h2 className="section-title reveal">
          Get In <span className="gradient-text">Touch</span>
        </h2>

        <div className="contact-layout">
          {/* Left: Direct Channels */}
          <div className="contact-info-grid reveal">
            {contactMethods.map((method, idx) => (
              <div key={idx} className="contact-method-card glass-card">
                <div className="method-icon-box">{method.icon}</div>
                <div className="method-details">
                  <span className="method-label">{method.label}</span>
                  <span className="method-value">{method.value}</span>
                  <div className="method-links-row">
                    {method.href && (
                      <a href={method.href} className="method-action-link">
                        {method.actionLabel} &rarr;
                      </a>
                    )}
                    {method.canCopy && (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="copy-email-btn"
                        aria-label="Copy email address"
                      >
                        {copied ? <Check size={13} /> : <Copy size={13} />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            <div className="contact-socials-card glass-card">
              <span className="method-label">PROFILES</span>
              <div className="contact-social-links">
                <a
                  href={personalInfo.gitHubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-pill"
                >
                  <GithubIcon size={17} />
                  <span>GitHub (@Adithyaasok)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Quick Message Composer */}
          <form onSubmit={handleComposeMail} className="contact-form-panel glass-card reveal delay-100">
            <h3 className="connect-heading">Send a Quick Message</h3>
            <p className="connect-text">
              Have an internship, software developer role, or project collaboration in mind? Draft a message directly.
            </p>

            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Recruiter / Collaborator Name"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows="4"
                placeholder="Write your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary send-msg-btn">
              <Send size={16} />
              <span>Compose Email</span>
            </button>

            {formNotice && <p className="form-notice">{formNotice}</p>}
          </form>
        </div>
      </div>

      <style>{`
        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2.25rem;
          align-items: start;
        }

        @media (max-width: 900px) {
          .contact-layout {
            grid-template-columns: 1fr;
          }
        }

        .contact-info-grid {
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
        }

        .contact-method-card,
        .contact-socials-card {
          padding: 1.35rem 1.6rem;
        }

        .contact-method-card {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .method-icon-box {
          color: var(--accent-color);
          background: var(--accent-tint);
          width: 46px;
          height: 46px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .method-details {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          min-width: 0;
        }

        .method-label {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .method-value {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary);
          word-break: break-word;
        }

        .method-links-row {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          margin-top: 0.25rem;
        }

        .method-action-link {
          font-size: 0.84rem;
          font-weight: 600;
          color: var(--accent-color);
        }

        .copy-email-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--text-secondary);
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          padding: 0.18rem 0.6rem;
          border-radius: 9999px;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .copy-email-btn:hover {
          color: var(--accent-color);
          border-color: var(--border-hover);
        }

        .contact-social-links {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: 0.65rem;
        }

        .contact-social-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border-radius: 9999px;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          font-size: 0.88rem;
          font-weight: 600;
          transition: all var(--transition-fast);
        }

        .contact-social-pill:hover {
          border-color: var(--border-hover);
          color: var(--accent-color);
        }

        .contact-form-panel {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .connect-heading {
          font-size: 1.25rem;
          font-weight: 700;
        }

        .connect-text {
          font-size: 0.92rem;
          color: var(--text-secondary);
          margin-bottom: 0.25rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .form-group label {
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 0.75rem 1rem;
          border-radius: 10px;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 0.92rem;
          transition: border-color var(--transition-fast);
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--accent-color);
        }

        .send-msg-btn {
          width: 100%;
          margin-top: 0.35rem;
        }

        .form-notice {
          font-size: 0.84rem;
          color: var(--accent-color);
          text-align: center;
        }
      `}</style>
    </section>
  );
};
