import React from 'react';
import { Cpu, RotateCcw, ShoppingBag, Landmark, Factory, Globe, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Industries() {
  const industries = [
    {
      title: 'Technology Startups',
      problem: 'High burn rate, funding runway tracking, equity options planning.',
      solution: 'DPIIT registration, rolling cash flow forecasts, capitalization tables.',
      icon: Cpu
    },
    {
      title: 'SaaS Companies',
      problem: 'Tracking SaaS unit economics, ARR/MRR, recurring billings.',
      solution: 'Cohorts modeling, LTV/CAC tracking, automated invoice reconciliations.',
      icon: RotateCcw
    },
    {
      title: 'E-commerce Businesses',
      problem: 'Complex inventory values, multi-channel sales, payment gateways.',
      solution: 'Cost of Goods Sold (COGS) audits, gateway reconciliations, GST filings.',
      icon: ShoppingBag
    },
    {
      title: 'Consulting & Professional Services',
      problem: 'Invoicing audits, payroll compliance, service tax brackets.',
      solution: 'Vendor invoice automation, timesheet audits, TDS calculations, local tax filings.',
      icon: Landmark
    },
    {
      title: 'Manufacturing SMEs',
      problem: 'Working capital bottlenecks, factory overhead audits, stock values.',
      solution: 'Cost-center allocations, working capital optimization models, inventory ledger systems.',
      icon: Factory
    },
    {
      title: 'Overseas Businesses',
      problem: 'FEMA regulations, cross-border payments, double taxation (DTAA).',
      solution: 'Foreign inward remittance compliance, virtual ledger accounting, transfer pricing audits.',
      icon: Globe
    }
  ];

  return (
    <section id="industries" className="section-padding" style={{ backgroundColor: 'white', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Heading */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Who We Support
          </span>
          <h2 style={{ marginTop: '0.5rem', fontWeight: 800 }}>Tailored Solutions Across Sectors</h2>
          <div style={{ width: '4rem', height: '4px', backgroundColor: 'var(--primary)', margin: '1.25rem auto 0', borderRadius: '2px' }}></div>
        </div>

        {/* Grid layout */}
        <div className="grid-3">
          {industries.map((ind, idx) => {
            const IconComponent = ind.icon;
            return (
              <motion.div
                key={idx}
                className="card-premium"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                style={{ cursor: 'default', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <div className="flex-center" style={{ width: '3rem', height: '3rem', borderRadius: '0.75rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', marginBottom: '1.5rem' }}>
                    <IconComponent size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--navy-dark)' }}>
                    {ind.title}
                  </h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
                    <div>
                      <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#EF4444', textTransform: 'uppercase', display: 'block', letterSpacing: '0.05em' }}>
                        Core Challenge
                      </span>
                      <p style={{ fontSize: '0.875rem', color: 'var(--slate-text)', marginTop: '0.125rem' }}>
                        {ind.problem}
                      </p>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', display: 'block', letterSpacing: '0.05em' }}>
                        Our Solution
                      </span>
                      <p style={{ fontSize: '0.875rem', color: 'var(--navy-light)', fontWeight: 500, marginTop: '0.125rem', display: 'flex', alignItems: 'flex-start', gap: '0.25rem' }}>
                        <Check size={14} color="var(--accent)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                        <span>{ind.solution}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
