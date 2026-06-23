import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const LinkedinIcon = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

export default function Contact({ onContactSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    stage: 'seed',
    message: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email';
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    }
    if (!formData.message.trim()) tempErrors.message = 'Please write a brief message';
    return tempErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const tempErrors = validate();
    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    const contactMessage = `Hi Hari P Das & Co,

I'd like to reach out regarding strategic finance/compliance assistance:
• Name: ${formData.name}
• Email: ${formData.email}
• Phone: ${formData.phone}
• Business Stage: ${formData.stage}
• Message: ${formData.message}`;

    // 1. WhatsApp API URL (target phone: 9495037927) - Opens pre-filled chat
    const whatsappUrl = `https://api.whatsapp.com/send?phone=919495037927&text=${encodeURIComponent(contactMessage)}`;
    window.open(whatsappUrl, '_blank');
    
    // 2. Background Email Send via FormSubmit (target email: haripdas819@yahoo.in)
    fetch("https://formsubmit.co/ajax/haripdas819@yahoo.in", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        _subject: `New Website Contact Inquiry - ${formData.name}`,
        Name: formData.name,
        Email: formData.email,
        Phone: formData.phone,
        Stage: formData.stage,
        Message: formData.message
      })
    })
    .catch(error => console.error("Error sending email:", error));

    onContactSuccess({
      title: 'Inquiry Sent!',
      message: `We have launched WhatsApp and sent the email notification to haripdas819@yahoo.in in the background.`
    });

    // Reset Form
    setFormData({
      name: '',
      email: '',
      phone: '',
      stage: 'seed',
      message: ''
    });
  };

  return (
    <section id="contact" className="section-padding" style={{ backgroundColor: 'white' }}>
      <div className="container">
        
        {/* Section Heading */}
        <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Get in Touch
          </span>
          <h2 style={{ marginTop: '0.5rem', fontWeight: 800 }}>Ready to Build a Stronger Financial Future?</h2>
          <p style={{ color: 'var(--slate-text)', marginTop: '0.5rem', fontSize: '1rem', maxWidth: '620px', margin: '0.5rem auto 0' }}>
            Whether you're launching a startup or scaling an established business, we can help you simplify finance, stay compliant, and make confident business decisions.
          </p>
          <div style={{ width: '4rem', height: '4px', backgroundColor: 'var(--primary)', margin: '1.25rem auto 0', borderRadius: '2px' }}></div>
        </div>

        <div className="grid-2" style={{ gap: '3.5rem', alignItems: 'stretch' }}>
          
          {/* Left Column: Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--navy-dark)' }}>
                Office Information
              </h3>
              <p style={{ color: 'var(--slate-text)', fontSize: '0.975rem', marginBottom: '2.5rem', lineHeight: 1.6 }}>
                Drop us a line directly or schedule an appointment at our Technopark office. We serve clients across India, Southeast Asia, and overseas.
              </p>

              {/* Info Rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', marginBottom: '2.5rem' }}>
                
                {/* Location */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div className="flex-center" style={{ width: '2.75rem', height: '2.75rem', borderRadius: '0.75rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', flexShrink: 0 }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-dark)' }}>Office Address</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--slate-text)', marginTop: '0.25rem', lineHeight: 1.5 }}>
                      Technopark, Thiruvananthapuram,<br />
                      Kerala, India - 695581
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div className="flex-center" style={{ width: '2.75rem', height: '2.75rem', borderRadius: '0.75rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', flexShrink: 0 }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-dark)' }}>Email Address</h4>
                    <a href="mailto:info@haripdas.in" style={{ fontSize: '0.9rem', color: 'var(--primary)', textDecoration: 'none', fontWeight: 600, display: 'inline-block', marginTop: '0.25rem' }}>
                      info@haripdas.in
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div className="flex-center" style={{ width: '2.75rem', height: '2.75rem', borderRadius: '0.75rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', flexShrink: 0 }}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-dark)' }}>Phone Call</h4>
                    <a href="tel:+919495037927" style={{ fontSize: '0.9rem', color: 'var(--primary)', textDecoration: 'none', fontWeight: 600, display: 'inline-block', marginTop: '0.25rem' }}>
                      +91 94950 37927
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Social card */}
            <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '1rem', padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Follow founder updates</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--slate-subtle)', marginTop: '0.125rem' }}>Weekly corporate governance & CFO checklists.</p>
              </div>
              <a
                href="https://www.linkedin.com/in/hari-p-das-3208271a9?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', gap: '0.25rem' }}
              >
                <LinkedinIcon size={16} /> LinkedIn
              </a>
            </div>

          </motion.div>

          {/* Right Column: Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '1.25rem', padding: '2.5rem', boxShadow: 'var(--shadow-sm)' }}
          >
            <h3 style={{ fontSize: '1.35rem', fontWeight: 750, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MessageSquare size={20} color="var(--primary)" /> Send a Message
            </h3>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="e.g. Hari P Das"
                />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div className="grid-2" style={{ gap: '1rem', marginBottom: '1.25rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="e.g. startup@acme.com"
                  />
                  {errors.email && <p className="form-error">{errors.email}</p>}
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="e.g. +91 99999 99999"
                  />
                  {errors.phone && <p className="form-error">{errors.phone}</p>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Business Structure / Stage</label>
                <select
                  name="stage"
                  value={formData.stage}
                  onChange={handleInputChange}
                  className="form-control"
                >
                  <option value="pre-seed">Pre-Seed / Bootstrapped</option>
                  <option value="seed">Seed-Funded Startup</option>
                  <option value="series-a">Series A+ Tech Startup</option>
                  <option value="sme">Growth SME / Family Business</option>
                  <option value="other">Other / Individual</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">How can we help you?</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  className="form-control"
                  placeholder="Describe your accounting needs, pending tax filing checklist, or Fractional CFO requirements..."
                  style={{ resize: 'none' }}
                />
                {errors.message && <p className="form-error">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', padding: '1rem', marginTop: '0.5rem' }}
              >
                Send Message <Send size={16} />
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
