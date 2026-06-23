import React from 'react';
import { Award, Briefcase, Users, Building, Calendar, CheckSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const LinkedinIcon = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

export default function About() {
  return (
    <section id="about" className="section-padding" style={{ backgroundColor: 'white' }}>
      <div className="container">
        
        {/* Section Heading */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Who We Are
          </span>
          <h2 style={{ marginTop: '0.5rem', fontWeight: 800 }}>Your Trusted Finance Partner</h2>
          <div style={{ width: '4rem', height: '4px', backgroundColor: 'var(--primary)', margin: '1.25rem auto 0', borderRadius: '2px' }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3.5rem', alignItems: 'center' }} className="grid-2">
          
          {/* About Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h3 style={{ fontSize: '1.75rem', marginBottom: '1.25rem', fontWeight: 800 }}>
              Strategic Financial Leadership for Modern Businesses
            </h3>
            
            <p style={{ marginBottom: '1.25rem', fontSize: '1.05rem', lineHeight: 1.7 }}>
              Hari P Das & Co is a modern finance and compliance consultancy helping startups and growing businesses streamline accounting, improve financial visibility, stay compliant, and make better strategic decisions.
            </p>
            
            <p style={{ marginBottom: '2rem', fontSize: '1.05rem', lineHeight: 1.7 }}>
              Led by <strong>Hari P Das</strong>, a seasoned finance professional with <strong>12+ years of experience</strong> across EPC Projects, corporate consulting, and high-growth IT industries. We bridge the gap between traditional bookkeeping and high-level strategic CFO guidance.
            </p>

            {/* Founder Highlights Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <div className="flex-center" style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', flexShrink: 0 }}>
                  <Award size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>12+ Years Experience</h4>
                  <p style={{ fontSize: '0.825rem', marginTop: '0.125rem' }}>EPC, IT, & Corporate Consulting</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <div className="flex-center" style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', backgroundColor: 'var(--accent-light)', color: 'var(--accent)', flexShrink: 0 }}>
                  <Briefcase size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Fractional CFO Focus</h4>
                  <p style={{ fontSize: '0.825rem', marginTop: '0.125rem' }}>Startup-first growth modeling</p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '2.5rem' }}>
              <a
                href="https://www.linkedin.com/in/hari-p-das-3208271a9?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ fontSize: '0.9rem', gap: '0.5rem' }}
              >
                <LinkedinIcon size={16} /> View Founder Profile
              </a>
            </div>
          </motion.div>

          {/* About Metric Cards & Credentials */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}
          >
            {/* Card 1 */}
            <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '1rem', padding: '1.75rem', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
              <span style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)', display: 'block', lineHeight: 1 }}>12+</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy-dark)', display: 'block', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Years Experience</span>
              <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--slate-subtle)' }}>Navigating financial landscapes, auditing, and corporate finance planning.</p>
            </div>
            
            {/* Card 2 */}
            <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '1rem', padding: '1.75rem', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
              <span style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--accent)', fontFamily: 'var(--font-heading)', display: 'block', lineHeight: 1 }}>100%</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy-dark)', display: 'block', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Compliance Guarantee</span>
              <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--slate-subtle)' }}>Flawless ROC, GST, Income Tax filings, and regulatory security.</p>
            </div>

            {/* Card 3 */}
            <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '1rem', padding: '1.75rem', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
              <span style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--navy-dark)', fontFamily: 'var(--font-heading)', display: 'block', lineHeight: 1 }}>SaaS</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy-dark)', display: 'block', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>& SME Friendly</span>
              <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--slate-subtle)' }}>Customized metrics, burn-rate modeling, and investor-ready reporting.</p>
            </div>

            {/* Card 4 */}
            <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '1rem', padding: '1.75rem', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
              <span style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)', display: 'block', lineHeight: 1 }}>Tech</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy-dark)', display: 'block', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>HQ Location</span>
              <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--slate-subtle)' }}>Headquartered in Technopark, Thiruvananthapuram - Kerala's IT hub.</p>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
