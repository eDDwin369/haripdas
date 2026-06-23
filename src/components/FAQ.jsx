import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQ() {
  const [activeId, setActiveId] = useState(null);
  const [filter, setFilter] = useState('all');

  const faqCategories = [
    { id: 'all', label: 'All FAQs' },
    { id: 'cfo', label: 'CFO Services' },
    { id: 'accounting', label: 'Bookkeeping' },
    { id: 'registration', label: 'Registration' },
    { id: 'compliance', label: 'Compliance' },
    { id: 'pricing', label: 'Pricing' }
  ];

  const faqs = [
    {
      id: 1,
      cat: 'cfo',
      q: 'What exactly does a Fractional CFO do?',
      a: 'A Fractional CFO provides strategic financial leadership on a part-time basis. We build 3-way forecasting models (P&L, Balance Sheet, Cash Flow), oversee internal controls, monitor monthly burn rate and cash runway, prepare financial board decks, and guide startup founders through equity fundraising rounds. You get high-level financial intelligence without the six-figure salary of a full-time executive.'
    },
    {
      id: 2,
      cat: 'accounting',
      q: 'How does accounting outsourcing work?',
      a: 'We establish cloud bookkeeping software (like Zoho Books or QuickBooks) linked directly to your business bank accounts. Our team processes transactions, reconciles statements, structures accounts payable/receivable, and uploads digital invoices. At the end of every month, you receive clear MIS dashboards detailing departmental margins, revenue velocity, and cash summaries.'
    },
    {
      id: 3,
      cat: 'registration',
      q: 'How long does company registration take?',
      a: 'Incorporating a Private Limited Company or LLP in India typically takes 7 to 10 business days. This timeline includes securing Digital Signature Certificates (DSC), Director Identification Numbers (DIN), name approval from MCA, and drafting MoA/AoA guidelines. Once incorporated, we assist in securing mandatory PAN, TAN, GST, and MSME registrations.'
    },
    {
      id: 4,
      cat: 'compliance',
      q: 'Can you manage our company tax filings and MCA ROC compliances?',
      a: 'Yes, we provide comprehensive, proactive filing support. This covers monthly/quarterly GST returns, quarterly TDS calculations, employee PF & ESI, corporate advance tax planning, annual MCA/ROC filings, director disclosures, and secretarial board meeting compliance documentation.'
    },
    {
      id: 5,
      cat: 'pricing',
      q: 'What are your pricing and engagement models?',
      a: 'Our engagements are tailored to your company stage. We offer flat-rate monthly retainers for recurring bookkeeping and Fractional CFO services, one-time project fees for company incorporation, and retainer structures for annual compliance maintenance. We outline transparent scopes with no hidden fees before beginning.'
    },
    {
      id: 6,
      cat: 'accounting',
      q: 'Can you migrate our legacy accounts from offline books?',
      a: 'Absolutely. We specialize in ledger cleanup. We audit historic bookkeeping errors, resolve pending bank discrepancies, clear reconciliation backlogs, and securely migrate your historical books into modern, cloud-based accounting systems.'
    }
  ];

  const filteredFaqs = filter === 'all' ? faqs : faqs.filter(item => item.cat === filter);

  const toggleAccordion = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section id="faq" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Heading */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Got Questions?
          </span>
          <h2 style={{ marginTop: '0.5rem', fontWeight: 800 }}>Frequently Asked Questions</h2>
          <div style={{ width: '4rem', height: '4px', backgroundColor: 'var(--primary)', margin: '1.25rem auto 0', borderRadius: '2px' }}></div>
        </div>

        {/* Filter categories */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem', marginBottom: '2.5rem' }}>
          {faqCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setFilter(cat.id);
                setActiveId(null);
              }}
              className={`calc-toggle-btn ${filter === cat.id ? 'active' : ''}`}
              style={{ fontSize: '0.825rem', padding: '0.5rem 1rem', borderRadius: '999px' }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordions List */}
        <div style={{ maxWidth: '760px', margin: '0 auto', backgroundColor: 'white', borderRadius: '1.25rem', border: '1px solid var(--border-light)', padding: '1rem 2rem', boxShadow: 'var(--shadow-sm)' }}>
          {filteredFaqs.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--slate-subtle)' }}>No questions found in this category.</p>
          ) : (
            filteredFaqs.map((item) => {
              const isOpen = activeId === item.id;
              return (
                <div key={item.id} className="faq-accordion">
                  <button
                    onClick={() => toggleAccordion(item.id)}
                    className="faq-trigger"
                    aria-expanded={isOpen}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <HelpCircle size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span style={{ fontWeight: 650 }}>{item.q}</span>
                    </span>
                    {isOpen ? <ChevronUp size={18} color="var(--slate-subtle)" /> : <ChevronDown size={18} color="var(--slate-subtle)" />}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="faq-content" style={{ lineHeight: 1.6, paddingLeft: '2rem', borderLeft: '2px solid var(--primary-light)' }}>
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
}
