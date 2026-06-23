import React from 'react';
import { ShieldCheck, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

const LinkedinIcon = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

export default function Footer({ onOpenBooking }) {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ backgroundColor: 'var(--navy-dark)', color: 'white', paddingTop: '5rem', paddingBottom: '3rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1.25rem' }}>
              <div className="flex-center" style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', backgroundColor: 'var(--primary)', color: 'white' }}>
                <ShieldCheck size={22} />
              </div>
              <div>
                <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.25rem', color: 'white', display: 'block', lineHeight: 1.1 }}>
                  Hari P Das & Co
                </span>
                <span style={{ fontSize: '0.65rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block' }}>
                  Strategic Finance & Compliance
                </span>
              </div>
            </div>
            <p style={{ color: '#94A3B8', fontSize: '0.925rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              Helping Startups, SMEs, and growth-oriented businesses build solid financial systems, improve cash flow, and ensure flawless regulatory compliance.
            </p>
            <a
              href="https://www.linkedin.com/in/hari-p-das-3208271a9?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'white',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: 600,
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                padding: '0.5rem 1rem',
                borderRadius: '0.375rem',
                transition: 'var(--transition-fast)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--primary)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'}
            >
              <LinkedinIcon size={16} /> Connect on LinkedIn
            </a>
          </div>

          {/* Core Services Links */}
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', color: 'white', fontFamily: 'var(--font-heading)' }}>
              Core Solutions
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              {[
                { label: 'Fractional CFO Services', href: '#services' },
                { label: 'Accounting & Bookkeeping', href: '#services' },
                { label: 'Company Registration', href: '#services' },
                { label: 'Regulatory Compliance Filings', href: '#services' },
                { label: 'Financial Planning & Analysis', href: '#services' }
              ].map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    style={{ color: '#94A3B8', textDecoration: 'none', fontSize: '0.925rem', transition: 'var(--transition-fast)' }}
                    onMouseEnter={(e) => e.target.style.color = 'white'}
                    onMouseLeave={(e) => e.target.style.color = '#94A3B8'}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Contact Links */}
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', color: 'white', fontFamily: 'var(--font-heading)' }}>
              Contact Information
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', color: '#94A3B8', fontSize: '0.925rem' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <MapPin size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                <span>
                  Hari P Das & Co<br />
                  Technopark, Thiruvananthapuram,<br />
                  Kerala, India - 695581
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Mail size={16} color="var(--primary)" />
                <a href="mailto:info@haripdas.in" style={{ color: '#94A3B8', textDecoration: 'none' }} onMouseEnter={(e) => e.target.style.color = 'white'} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>
                  info@haripdas.in
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Phone size={16} color="var(--primary)" />
                <a href="tel:+919495037927" style={{ color: '#94A3B8', textDecoration: 'none' }} onMouseEnter={(e) => e.target.style.color = 'white'} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>
                  +91 94950 37927
                </a>
              </li>
            </ul>
          </div>

          {/* Direct CTA Column */}
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', color: 'white', fontFamily: 'var(--font-heading)' }}>
              Engagement Stage
            </h4>
            <p style={{ color: '#94A3B8', fontSize: '0.925rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              Schedule a 30-minute discovery consultation to audit your corporate filings and strategic planning.
            </p>
            <button
              onClick={onOpenBooking}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.75rem', borderRadius: '0.375rem', fontSize: '0.875rem' }}
            >
              Book Free Call
            </button>
          </div>
          
        </div>

        <hr style={{ borderColor: 'rgba(255,255,255,0.08)', marginBottom: '2.5rem' }} />

        {/* Legal and Copyright */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', color: '#64748B', fontSize: '0.875rem' }}>
          <p>© {new Date().getFullYear()} Hari P Das & Co. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#privacy" style={{ color: '#64748B', textDecoration: 'none', transition: 'var(--transition-fast)' }} onMouseEnter={(e) => e.target.style.color = '#94A3B8'} onMouseLeave={(e) => e.target.style.color = '#64748B'}>Privacy Policy</a>
            <a href="#terms" style={{ color: '#64748B', textDecoration: 'none', transition: 'var(--transition-fast)' }} onMouseEnter={(e) => e.target.style.color = '#94A3B8'} onMouseLeave={(e) => e.target.style.color = '#64748B'}>Terms of Service</a>
            <button
              onClick={handleScrollTop}
              style={{
                background: 'none',
                border: 'none',
                color: '#64748B',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.875rem',
                transition: 'var(--transition-fast)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}
            >
              Scroll to top <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
