import React from 'react';
import { PhoneCall, ClipboardList, Sliders, ArrowUpRight, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Process({ onOpenBooking }) {
  const steps = [
    {
      step: '01',
      title: 'Discovery Call',
      desc: 'A complimentary 30-minute diagnostic session to assess your current bookkeeping systems, corporate filing status, and strategic goals.',
      icon: PhoneCall,
      detail: 'Identify immediate bottlenecks and align timelines.'
    },
    {
      step: '02',
      title: 'Business Assessment',
      desc: 'We conduct a thorough audit of your historical ledgers, internal controls, compliance history, and recurring expense structures.',
      icon: ClipboardList,
      detail: 'Receive a comprehensive diagnostic summary highlighting gaps.'
    },
    {
      step: '03',
      title: 'Customized Solution',
      desc: 'We formulate a personalized engagement scope—defining Fractional CFO hours, report templates, and a calendar of regulatory filings.',
      icon: Sliders,
      detail: 'Tailored engagement proposal that matches your budget.'
    },
    {
      step: '04',
      title: 'Ongoing Support & Growth',
      desc: 'Smooth onboarding of accounting workflows, setting up custom dashboards, and scheduling regular strategic advisory reviews.',
      icon: ArrowUpRight,
      detail: 'Continuous strategic feedback to optimize cash flows.'
    }
  ];

  return (
    <section id="process" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Heading */}
        <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Engagement Flow
          </span>
          <h2 style={{ marginTop: '0.5rem', fontWeight: 800 }}>Our Process to Financial Clarity</h2>
          <div style={{ width: '4rem', height: '4px', backgroundColor: 'var(--primary)', margin: '1.25rem auto 0', borderRadius: '2px' }}></div>
        </div>

        {/* Timeline Layout */}
        <div className="timeline-container">
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <motion.div
                key={idx}
                className="timeline-item"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
              >
                {/* Timeline Dot */}
                <div className="timeline-dot">
                  {step.step}
                </div>

                {/* Content Card */}
                <div
                  style={{
                    backgroundColor: 'white',
                    border: '1px solid var(--border-light)',
                    borderRadius: '1rem',
                    padding: '2rem',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div className="flex-center" style={{ width: '2.25rem', height: '2.25rem', borderRadius: '0.5rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
                        <IconComp size={16} />
                      </div>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--navy-dark)' }}>
                        {step.title}
                      </h3>
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent)', backgroundColor: 'var(--accent-light)', padding: '0.25rem 0.75rem', borderRadius: '999px' }}>
                      {step.detail}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.95rem', color: 'var(--slate-text)', lineHeight: 1.6 }}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic call to action */}
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <button
            onClick={onOpenBooking}
            className="btn btn-primary"
            style={{ padding: '0.875rem 2rem' }}
          >
            Start Step 1: Book Discovery Call
          </button>
        </div>

      </div>
    </section>
  );
}
