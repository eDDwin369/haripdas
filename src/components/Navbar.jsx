import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onOpenBooking }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#why-choose-us', label: 'Why Us' },
    { href: '#process', label: 'Our Process' },
    { href: '#calculator', label: 'Finance Calculator' },
    { href: '#faq', label: 'FAQs' },
    { href: '#contact', label: 'Contact' }
  ];

  return (
    <header className={`navbar-glass ${scrolled ? 'scrolled' : ''}`} style={{ transition: 'var(--transition-smooth)' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '5rem' }}>
        {/* Brand Logo */}
        <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <div className="flex-center" style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', backgroundColor: 'var(--primary)', color: 'white' }}>
            <ShieldCheck size={22} />
          </div>
          <div>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.25rem', color: 'var(--navy-dark)', display: 'block', lineHeight: 1.1 }}>
              Hari P Das & Co
            </span>
            <span style={{ fontSize: '0.65rem', fontWeight: 600, color: 'var(--navy-dark)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block' }}>
              Strategic Finance & Compliance
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-only">
          <ul style={{ display: 'flex', listStyle: 'none', gap: '2rem' }}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  style={{
                    textDecoration: 'none',
                    color: 'var(--navy-light)',
                    fontWeight: 500,
                    fontSize: '0.925rem',
                    transition: 'var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--navy-light)'}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={onOpenBooking}
            className="btn btn-primary"
            style={{ padding: '0.65rem 1.25rem', fontSize: '0.875rem', borderRadius: '0.375rem' }}
          >
            Book Free Call <ArrowRight size={16} />
          </button>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="close-btn mobile-only"
          style={{ display: 'none' }} // Controlled via CSS media query
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              borderTop: '1px solid var(--border-light)',
              backgroundColor: 'white',
              position: 'absolute',
              top: '5rem',
              left: 0,
              right: 0,
              zIndex: 49,
              boxShadow: 'var(--shadow-lg)',
              overflow: 'hidden'
            }}
            className="mobile-menu"
          >
            <div className="container" style={{ padding: '1.5rem' }}>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', listStyle: 'none', marginBottom: '1.5rem' }}>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      style={{
                        textDecoration: 'none',
                        color: 'var(--navy-dark)',
                        fontWeight: 600,
                        fontSize: '1rem',
                        display: 'block'
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenBooking();
                }}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.75rem' }}
              >
                Book Free Call <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1023px) {
          .desktop-only {
            display: none !important;
          }
          .mobile-only {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
