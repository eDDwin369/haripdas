import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp, BarChart3, PieChart, FileText, CheckCircle, 
  HelpCircle, ChevronRight, X, Calendar, Landmark, Percent, Briefcase
} from 'lucide-react';

export default function Services({ onOpenBooking }) {
  const [activeTab, setActiveTab] = useState('cfo');
  const [selectedService, setSelectedService] = useState(null);

  const categories = [
    { id: 'cfo', label: 'Fractional CFO' },
    { id: 'accounting', label: 'Accounting & Bookkeeping' },
    { id: 'registration', label: 'Company Registration' },
    { id: 'compliance', label: 'Compliance Services' }
  ];

  const servicesData = {
    cfo: {
      title: 'Fractional CFO Services',
      description: 'Strategic financial leadership to scale business operations, optimize cash flow, and prepare for investor rounds without the cost of a full-time CFO.',
      items: [
        { name: 'Financial Planning & Analysis (FP&A)', desc: 'Custom forecasting models, operational budgets, and variance analyses.', icon: TrendingUp },
        { name: 'Budgeting & Forecasting', desc: 'Predicting cash flows, setting operational targets, and preparing runway projections.', icon: PieChart },
        { name: 'Cash Flow Management', desc: 'Optimizing working capital, managing burn rates, and building reserves.', icon: Percent },
        { name: 'KPI Dashboards & MIS Reporting', desc: 'Custom real-time reports detailing unit economics and growth velocity.', icon: BarChart3 },
        { name: 'Investor & Boardroom Reporting', desc: 'Preparing pitch financial decks and presenting performance indicators to shareholders.', icon: Briefcase },
        { name: 'Strategic Finance & Advisory', desc: 'Mergers & acquisitions analysis, pricing strategy, and profitability reviews.', icon: Landmark }
      ]
    },
    accounting: {
      title: 'Accounting & Bookkeeping Services',
      description: 'Flawless day-to-day transaction records, tax reconciliation, and financial health summaries managed by senior professionals.',
      items: [
        { name: 'Full Bookkeeping', desc: 'Ledger creation, journal entries, and automated financial transaction mapping.', icon: FileText },
        { name: 'Accounts Payable & Receivable', desc: 'Vendor payment scheduling, invoice collection alerts, and aging audits.', icon: CheckCircle },
        { name: 'Bank & Payment Reconciliation', desc: 'Ensuring bank accounts, credit cards, and payment gateways match accounting ledgers.', icon: TrendingUp },
        { name: 'Monthly Financial Reports', desc: 'Profit & Loss statement, balance sheet, and statement of cash flows.', icon: PieChart },
        { name: 'Payroll Processing & Management', desc: 'Salary processing, payslip dispatch, and employee payroll tax compliance.', icon: Briefcase },
        { name: 'MIS & Management Reporting', desc: 'Tailored management summaries showing departmental spend and performance.', icon: BarChart3 }
      ]
    },
    registration: {
      title: 'Company Registration Services',
      description: 'Quick, hassle-free legal incorporation of corporate entities, licenses, tax registration, and startup status certifications.',
      items: [
        { name: 'Private Limited Company Incorporation', desc: 'End-to-end incorporation including Name Approval, DSC, DIN, and MoA/AoA filings.', icon: Landmark },
        { name: 'LLP Registration', desc: 'Limited Liability Partnership creation for professional services and small teams.', icon: Briefcase },
        { name: 'Partnership Firm Registration', desc: 'Registration of partnership agreements and deeds with local registrars.', icon: FileText },
        { name: 'DPIIT Startup Registration', desc: 'Registering under Startup India scheme to claim tax exemptions and incentives.', icon: CheckCircle },
        { name: 'GST, PAN & TAN Registration', desc: 'Securing mandatory tax accounts for company billing and payroll tax deductions.', icon: Percent },
        { name: 'MSME / Udyam Registration', desc: 'Acquiring micro/small enterprise certificate for interest subsidies and credit access.', icon: Landmark }
      ]
    },
    compliance: {
      title: 'Compliance Services',
      description: 'Proactive management of corporate taxes, filings, and regulatory guidelines to avoid costly penalties and maintain good standing.',
      items: [
        { name: 'GST Compliance', desc: 'Monthly/Quarterly GSTR-1 & GSTR-3B filings, ITC reconciliations, and annual audits.', icon: Percent },
        { name: 'Income Tax Filings', desc: 'Corporate tax computation, advance tax planning, and filing annual tax returns.', icon: FileText },
        { name: 'ROC & MCA Filings', desc: 'Annual filings, board meeting records, Director appointments, and share transfer filings.', icon: Landmark },
        { name: 'TDS & TCS Compliance', desc: 'Quarterly calculations, returns, tax deductions, and certificate issues.', icon: Briefcase },
        { name: 'PF & ESI Compliance', desc: 'Monthly provident fund and employee state insurance calculation and returns.', icon: CheckCircle },
        { name: 'Annual Secretarial Audit', desc: 'Comprehensive checks of board minutes, share registers, and compliance files.', icon: BarChart3 }
      ]
    }
  };

  const getDeliverables = (name) => {
    switch (activeTab) {
      case 'cfo':
        return ['Monthly 3-way forecasting models', 'Bi-weekly cash runway alerts', 'Investor deck ready financial slide-deck', 'Strategic board review sessions'];
      case 'accounting':
        return ['Completed cloud bookkeeping ledger', 'Monthly balance sheets & P&L reports', 'Bank reconciliation certificate', 'Digital expense receipts database'];
      case 'registration':
        return ['Certificate of Incorporation', 'Company PAN & TAN certificates', 'Drafted MoA / AoA documents', 'Corporate bank account opening assistance'];
      case 'compliance':
        return ['GST filing receipts', 'Annual MCA filing confirmations', 'TDS return status reports', 'Advance tax calculation certificates'];
      default:
        return ['Expert Consultation Call', 'Detailed business overview', 'Action plan roadmap', 'Resource checklist'];
    }
  };

  return (
    <section id="services" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Heading */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            What We Do
          </span>
          <h2 style={{ marginTop: '0.5rem', fontWeight: 800 }}>Comprehensive Financial Solutions</h2>
          <div style={{ width: '4rem', height: '4px', backgroundColor: 'var(--primary)', margin: '1.25rem auto 0', borderRadius: '2px' }}></div>
        </div>

        {/* Categories Tab Selector */}
        <div className="tabs-container" style={{ display: 'flex', justifyContent: 'center', borderBottom: '1px solid var(--border-light)' }}>
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Intro Content */}
        <div style={{ maxWidth: '720px', margin: '0 auto 3rem', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', fontWeight: 700 }}>
            {servicesData[activeTab].title}
          </h3>
          <p style={{ fontSize: '1rem', color: 'var(--slate-text)', lineHeight: 1.6 }}>
            {servicesData[activeTab].description}
          </p>
        </div>

        {/* Services Cards Grid */}
        <motion.div
          layout
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid-3"
        >
          {servicesData[activeTab].items.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.name}
                className="card-premium"
                onClick={() => setSelectedService(service)}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
                style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}
              >
                <div>
                  <div className="flex-center" style={{ width: '3rem', height: '3rem', borderRadius: '0.75rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', marginBottom: '1.5rem' }}>
                    <IconComponent size={22} />
                  </div>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--navy-dark)' }}>
                    {service.name}
                  </h4>
                  <p style={{ fontSize: '0.925rem', color: 'var(--slate-text)', lineHeight: 1.5 }}>
                    {service.desc}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 700, marginTop: '1.5rem' }}>
                  Learn More <ChevronRight size={16} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Service Detail Drawer */}
      <AnimatePresence>
        {selectedService && (
          <>
            {/* Backdrop */}
            <motion.div
              className="modal-overlay"
              style={{ zIndex: 100 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
            />
            
            {/* Drawer */}
            <motion.div
              className="drawer-content"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="drawer-header">
                <div>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', display: 'block', letterSpacing: '0.05em' }}>
                    {categories.find(c => c.id === activeTab).label} Solution
                  </span>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '0.25rem' }}>{selectedService.name}</h3>
                </div>
                <button className="close-btn" onClick={() => setSelectedService(null)} aria-label="Close details">
                  <X size={20} />
                </button>
              </div>

              <div className="drawer-body">
                <div style={{ marginBottom: '2rem' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--navy-dark)', marginBottom: '0.5rem' }}>Service Overview</h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--slate-text)', lineHeight: 1.6 }}>{selectedService.desc}</p>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--navy-dark)', marginBottom: '0.75rem' }}>Key Deliverables</h4>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                    {getDeliverables(selectedService.name).map((del, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--navy-light)' }}>
                        <CheckCircle size={16} color="var(--accent)" style={{ flexShrink: 0 }} />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '0.75rem', padding: '1.25rem', marginBottom: '2rem' }}>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--navy-dark)', marginBottom: '0.5rem' }}>Why Outsource This?</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--slate-text)', lineHeight: 1.5 }}>
                    Outsourcing your {selectedService.name.toLowerCase()} tasks to professionals ensures regulatory accuracy, reduces internal payroll expenses, and provides strategic insights backed by 12+ years of corporate advisory experience.
                  </p>
                </div>
              </div>

              <div className="modal-footer" style={{ borderTop: '1px solid var(--border-light)', backgroundColor: 'var(--bg-secondary)', position: 'sticky', bottom: 0, width: '100%' }}>
                <button
                  onClick={() => setSelectedService(null)}
                  className="btn btn-secondary"
                  style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setSelectedService(null);
                    onOpenBooking();
                  }}
                  className="btn btn-primary"
                  style={{ padding: '0.6rem 1.4rem', fontSize: '0.85rem' }}
                >
                  Inquire Now <Calendar size={14} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
