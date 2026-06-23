import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero({ onOpenBooking }) {
  return (
    <section className="section-padding" style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
      {/* Background Decorative Grid */}
      <div className="grid-bg"></div>

      <div className="container" style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        
        {/* Hero Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
          style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <div className="badge-premium">
            <ShieldCheck size={14} style={{ marginRight: '0.35rem' }} /> Trusted Finance Advisors
          </div>
          
          <h1 style={{ marginBottom: '1.5rem', lineHeight: 1.2, fontWeight: 800 }}>
            Strategic Finance. <span style={{ color: 'var(--primary)' }}>Compliance.</span> Growth.
          </h1>
          
          <p style={{ fontSize: '1.25rem', color: 'var(--navy-light)', marginBottom: '2.5rem', lineHeight: 1.6, maxWidth: '680px' }}>
            Helping Startups and SMEs build strong financial foundations through Fractional CFO, Accounting, Registration, and Compliance Services.
          </p>

          {/* CTA Actions */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.25rem', marginBottom: '3.5rem' }}>
            <button
              onClick={onOpenBooking}
              className="btn btn-primary"
              style={{ fontSize: '1.05rem', padding: '1.1rem 2.25rem' }}
            >
              Book a Free Consultation <ArrowRight size={18} />
            </button>
            
            <a
              href="#services"
              className="btn btn-secondary"
              style={{ fontSize: '1.05rem', padding: '1.1rem 2.25rem' }}
            >
              Explore Services
            </a>
          </div>

          {/* Quick Proof Pillars */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', borderTop: '1px solid var(--border-light)', paddingTop: '2.25rem', width: '100%', maxWidth: '640px' }}>
            {[
              'Fractional CFO Advisory',
              'End-to-End Compliance & MCA ROC',
              'Active Bookkeeping & MIS'
            ].map((text, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={18} color="var(--accent)" />
                <span style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--navy-medium)' }}>{text}</span>
              </div>
            ))}
          </div>
        </motion.div>
          
      </div>
    </section>
  );
}
