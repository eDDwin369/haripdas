import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote: "Hari P Das stepped in when our burn rate was spiraling out of control. His seed-stage metrics modeling and forecasting helped us secure our Series A with clear, investor-ready runway reports. A game-changer for our finance operations.",
      author: "Aditya Nair",
      role: "Co-Founder & CEO",
      company: "MatrixTech SaaS",
      rating: 5
    },
    {
      quote: "Our previous accountant missed three MCA ROC deadlines, putting our status at risk. Hari P Das & Co audited our secretarial backlog, sorted out the GST reconciliations, and took over payroll. We have zero compliance headache now.",
      author: "Sneha George",
      role: "Managing Director",
      company: "Vibrant E-Commerce",
      rating: 5
    },
    {
      quote: "Highly professional Fractional CFO services. The monthly MIS dashboard and cash flow forecasts give us complete visibility over our profitability. We make strategic hires confidently now because we understand our cash runway.",
      author: "Rahul Krishnan",
      role: "Founder & CEO",
      company: "Aether IT Solutions",
      rating: 5
    }
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Heading */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Client Success
          </span>
          <h2 style={{ marginTop: '0.5rem', fontWeight: 800 }}>Trusted by High-Growth Businesses</h2>
          <div style={{ width: '4rem', height: '4px', backgroundColor: 'var(--primary)', margin: '1.25rem auto 0', borderRadius: '2px' }}></div>
        </div>

        {/* Carousel Container */}
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
          
          {/* Main quote card */}
          <div style={{ position: 'relative', overflow: 'hidden', minHeight: '320px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                style={{
                  backgroundColor: 'white',
                  border: '1px solid var(--border-light)',
                  borderRadius: '1.25rem',
                  padding: '3rem 2.5rem',
                  boxShadow: 'var(--shadow-md)',
                  position: 'relative'
                }}
              >
                {/* Large Quote Icon overlay */}
                <div style={{ position: 'absolute', top: '1.5rem', right: '2.5rem', opacity: 0.05, color: 'var(--navy-dark)' }}>
                  <Quote size={80} />
                </div>

                {/* Stars */}
                <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.5rem' }}>
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} size={16} fill="var(--accent)" color="var(--accent)" />
                  ))}
                </div>

                {/* Quote text */}
                <p style={{ fontSize: '1.2rem', color: 'var(--navy-light)', lineHeight: 1.7, marginBottom: '2rem', fontStyle: 'italic', position: 'relative', zIndex: 1 }}>
                  "{testimonials[activeIndex].quote}"
                </p>

                {/* Author Details */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-light)', paddingTop: '1.5rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--navy-dark)' }}>
                      {testimonials[activeIndex].author}
                    </h4>
                    <p style={{ fontSize: '0.825rem', color: 'var(--slate-subtle)' }}>
                      {testimonials[activeIndex].role}, <strong style={{ color: 'var(--primary)' }}>{testimonials[activeIndex].company}</strong>
                    </p>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', backgroundColor: 'var(--accent-light)', padding: '0.25rem 0.75rem', borderRadius: '999px' }}>
                    Verified Client
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
            <button
              onClick={handlePrev}
              className="close-btn"
              style={{
                width: '3rem',
                height: '3rem',
                borderRadius: '50%',
                backgroundColor: 'white',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-sm)'
              }}
              aria-label="Previous Testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              className="close-btn"
              style={{
                width: '3rem',
                height: '3rem',
                borderRadius: '50%',
                backgroundColor: 'white',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-sm)'
              }}
              aria-label="Next Testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
