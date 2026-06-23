import React from 'react';
import { Calendar, Compass, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhyChooseUs({ onOpenBooking }) {
  const cards = [
    {
      title: '12+ Years Experience',
      desc: 'Expertise built over a decade leading finance departments across EPC Projects, Consulting firms, and high-tech IT industries.',
      icon: Calendar,
      color: 'var(--primary)'
    },
    {
      title: 'Startup-Focused Approach',
      desc: 'We understand burn rates, runway forecasts, SaaS KPIs, and equity rounds. We speak the language of founders and venture capitals.',
      icon: Compass,
      color: 'var(--accent)'
    },
    {
      title: 'End-to-End Support',
      desc: 'From initial Private Limited incorporation and tax registrations to monthly bookkeeping and high-level board representation.',
      icon: Layers,
      color: 'var(--navy-dark)'
    },
    {
      title: 'Strategic Business Insights',
      desc: 'We do not just tally receipts; we analyze margins, audit cash leaks, and draft growth checklists to improve profitability.',
      icon: ShieldCheck,
      color: 'var(--primary)'
    }
  ];

  return (
    <section id="why-choose-us" className="section-padding" style={{ backgroundColor: 'white', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Why Partner With Us
          </span>
          <h2 style={{ marginTop: '0.5rem', fontWeight: 800 }}>Engineered for Growing Enterprises</h2>
          <div style={{ width: '4rem', height: '4px', backgroundColor: 'var(--primary)', margin: '1.25rem auto 0', borderRadius: '2px' }}></div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid-4" style={{ marginBottom: '3.5rem' }}>
          {cards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={index}
                className="card-premium"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                style={{ cursor: 'default' }}
              >
                <div
                  className="flex-center"
                  style={{
                    width: '3.25rem',
                    height: '3.25rem',
                    borderRadius: '0.75rem',
                    backgroundColor: card.color === 'var(--accent)' ? 'var(--accent-light)' : 'var(--primary-light)',
                    color: card.color,
                    marginBottom: '1.5rem'
                  }}
                >
                  <IconComponent size={22} />
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--navy-dark)' }}>
                  {card.title}
                </h3>
                <p style={{ fontSize: '0.925rem', color: 'var(--slate-text)', lineHeight: 1.6 }}>
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom micro-card CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            background: 'linear-gradient(135deg, var(--navy-dark), var(--navy-medium))',
            borderRadius: '1rem',
            padding: '2.5rem',
            color: 'white',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem'
          }}
        >
          <div>
            <h3 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '0.5rem', fontWeight: 700 }}>
              Need Strategic Advice Before Committing?
            </h3>
            <p style={{ color: '#94A3B8', fontSize: '0.95rem', maxWidth: '600px' }}>
              We offer a free, no-obligation compliance and finance audit for startup founders to review filings and identify structural gaps.
            </p>
          </div>
          <button
            onClick={onOpenBooking}
            className="btn btn-accent"
            style={{ padding: '0.875rem 1.75rem' }}
          >
            Audit My Business <ArrowRight size={16} />
          </button>
        </motion.div>

      </div>
    </section>
  );
}
