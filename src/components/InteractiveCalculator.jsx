import React, { useState, useEffect } from 'react';
import { ShieldCheck, Sliders, Calculator, Check, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InteractiveCalculator({ onOpenBooking }) {
  const [stage, setStage] = useState('seed'); // pre-seed, seed, series-a, sme
  const [expense, setExpense] = useState(500000); // INR monthly burn
  const [concern, setConcern] = useState('runway'); // compliance, runway, reporting, margins
  const [recommendation, setRecommendation] = useState({
    model: 'Blended Fractional CFO',
    hours: '8-10 Hours / Month',
    desc: 'Ideal for seed-stage startups requiring routine cash flow monitoring, monthly board reporting, and baseline tax compliance.',
    checklist: ['Monthly Runway Forecasts', 'GST Filings & ROC Audits', 'Monthly MIS Reports']
  });

  const stages = [
    { id: 'pre-seed', label: 'Pre-Seed / Bootstrapped' },
    { id: 'seed', label: 'Seed Funded Startup' },
    { id: 'series-a', label: 'Series A Tech Startup' },
    { id: 'sme', label: 'Established SME / Growth' }
  ];

  const concerns = [
    { id: 'compliance', label: 'Tax & Compliance Filings' },
    { id: 'runway', label: 'Cash Runway & Burn Planning' },
    { id: 'reporting', label: 'Investor & Board Reports' },
    { id: 'margins', label: 'Margin & Profitability Review' }
  ];

  // Run calculation effect
  useEffect(() => {
    let model = 'Blended Fractional CFO';
    let hours = '6-8 Hours / Month';
    let desc = '';
    let checklist = [];

    if (stage === 'pre-seed') {
      model = 'Compliance + Core Bookkeeping';
      hours = '4-6 Hours / Month';
      desc = 'Focuses on registering tax licenses, setting up basic ledger systems, and ensuring corporate files remain in good standing.';
      checklist = ['Company Registration (Pvt Ltd/LLP)', 'Mandatory PAN/TAN/GST setup', 'Monthly bank statement reconciliation'];
    } else if (stage === 'seed') {
      model = 'Fractional CFO + Bookkeeping';
      hours = '8-12 Hours / Month';
      desc = 'Geared towards seed-funded companies needing ongoing runway models, cash flow forecasts, and structured investor reporting.';
      checklist = ['12-Month Rolling Cash Forecast', 'Investor Pitch Financial Decks', 'Monthly GST & TDS returns'];
    } else if (stage === 'series-a') {
      model = 'Full Strategic CFO Advisory';
      hours = '15-25 Hours / Month';
      desc = 'High-touch strategic support including M&A forecasting, unit economic analysis, department budget management, and boardroom reporting.';
      checklist = ['Full Boardroom Performance Reporting', 'Internal Control & Audit Preparation', 'Advanced FP&A Forecasting Models'];
    } else if (stage === 'sme') {
      model = 'Strategic Advisory & Virtual CFO';
      hours = '12-18 Hours / Month';
      desc = 'Structured for profitable growth businesses looking to optimize work capital, identify vendor leakages, and audit margins.';
      checklist = ['Departmental Margin Audits', 'Working Capital Cash Management', 'Annual MCA Secretarial filngs'];
    }

    // Adjust hours based on monthly spend
    if (expense > 2500000 && stage !== 'pre-seed') {
      hours = hours.replace(/\d+/g, (m) => parseInt(m) + 4);
    }

    setRecommendation({ model, hours, desc, checklist });
  }, [stage, expense, concern]);

  const formatCurrency = (val) => {
    if (val >= 100000) {
      return `₹${(val / 100000).toFixed(1)} Lakh`;
    }
    return `₹${val.toLocaleString('en-IN')}`;
  };

  return (
    <section id="calculator" className="section-padding" style={{ backgroundColor: 'white', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Heading */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Interactive Audit
          </span>
          <h2 style={{ marginTop: '0.5rem', fontWeight: 800 }}>Strategic Finance & CFO Estimator</h2>
          <p style={{ color: 'var(--slate-text)', marginTop: '0.5rem', fontSize: '1rem' }}>
            Gauge your startup's financial support requirements and get immediate action checklists.
          </p>
          <div style={{ width: '4rem', height: '4px', backgroundColor: 'var(--primary)', margin: '1.25rem auto 0', borderRadius: '2px' }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', alignItems: 'stretch' }} className="grid-2">
          
          {/* Left Inputs Card */}
          <div className="calc-card" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Stage Selector */}
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <Sliders size={18} color="var(--primary)" /> 1. Business Stage
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem' }}>
                {stages.map((stg) => (
                  <button
                    key={stg.id}
                    onClick={() => setStage(stg.id)}
                    className={`calc-toggle-btn ${stage === stg.id ? 'active' : ''}`}
                    style={{ textAlign: 'left' }}
                  >
                    {stg.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Monthly Burn Expense Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Calculator size={18} color="var(--primary)" /> 2. Monthly Operating Expense
                </h3>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--primary)', backgroundColor: 'var(--primary-light)', padding: '0.25rem 0.75rem', borderRadius: '0.5rem' }}>
                  {formatCurrency(expense)}
                </span>
              </div>
              <input
                type="range"
                min="50000"
                max="5000000"
                step="50000"
                value={expense}
                onChange={(e) => setExpense(parseInt(e.target.value))}
                className="calc-slider"
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--slate-subtle)' }}>
                <span>₹50K / Mo</span>
                <span>₹25L / Mo</span>
                <span>₹50L+ / Mo</span>
              </div>
            </div>

            {/* Pain Point concern */}
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <ShieldCheck size={18} color="var(--primary)" /> 3. Primary Financial Goal
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }} className="grid-2">
                {concerns.map((cnc) => (
                  <button
                    key={cnc.id}
                    onClick={() => setConcern(cnc.id)}
                    className={`calc-toggle-btn ${concern === cnc.id ? 'active' : ''}`}
                    style={{ padding: '0.6rem 0.5rem', fontSize: '0.85rem' }}
                  >
                    {cnc.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Outputs Recommendation Card */}
          <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '1.25rem', padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: 'var(--shadow-sm)' }}>
            
            {/* Recommend Header */}
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Recommended CFO Support Scope
              </span>
              <h3 style={{ fontSize: '1.85rem', fontWeight: 800, marginTop: '0.5rem', color: 'var(--navy-dark)' }}>
                {recommendation.model}
              </h3>
              
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'white', border: '1px solid var(--border-light)', padding: '0.5rem 1rem', borderRadius: '0.5rem', marginTop: '1rem', boxShadow: 'var(--shadow-sm)' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--slate-subtle)', fontWeight: 600 }}>Estimated Hours:</span>
                <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--primary)' }}>{recommendation.hours}</span>
              </div>

              <p style={{ color: 'var(--slate-text)', fontSize: '0.95rem', lineHeight: 1.6, marginTop: '1.5rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1.5rem' }}>
                {recommendation.desc}
              </p>
            </div>

            {/* Checklist items */}
            <div style={{ margin: '1.5rem 0' }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--navy-dark)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                Required Checklist
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {recommendation.checklist.map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--navy-light)' }}>
                    <div className="flex-center" style={{ width: '1.25rem', height: '1.25rem', borderRadius: '50%', backgroundColor: 'var(--accent-light)', color: 'var(--accent)', flexShrink: 0 }}>
                      <Check size={12} />
                    </div>
                    <span style={{ fontWeight: 500 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA action */}
            <div>
              <button
                onClick={onOpenBooking}
                className="btn btn-primary"
                style={{ width: '100%', padding: '1rem' }}
              >
                Request Proposal for This Scope <ArrowRight size={18} />
              </button>
              <p style={{ fontSize: '0.75rem', color: 'var(--slate-subtle)', textAlign: 'center', marginTop: '0.75rem' }}>
                Includes a complimentary 30-minute bookkeeping audit.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
