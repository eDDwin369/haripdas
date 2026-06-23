import React, { useState } from 'react';
import { X, Calendar, Clock, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BookingModal({ isOpen, onClose, onBookingSuccess }) {
  const [step, setStep] = useState(1); // 1: Date & Time, 2: Form Details
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceNeeded: 'Fractional CFO Services',
    challenges: ''
  });
  const [formErrors, setFormErrors] = useState({});

  // Generate calendar dates starting from today
  const getCalendarDays = () => {
    const days = [];
    const today = new Date();
    // Start generating dates
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const days = getCalendarDays();
  const timeSlots = [
    { id: '10:00 AM', label: '10:00 AM', period: 'Morning' },
    { id: '11:30 AM', label: '11:30 AM', period: 'Morning' },
    { id: '02:00 PM', label: '02:00 PM', period: 'Afternoon' },
    { id: '03:30 PM', label: '03:30 PM', period: 'Afternoon' },
    { id: '05:00 PM', label: '05:00 PM', period: 'Evening' },
  ];

  const handleDateSelect = (date) => {
    // Disable Sundays
    if (date.getDay() === 0) return;
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Full Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email';
    }
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone.trim())) {
      errors.phone = 'Please provide a valid phone number';
    }
    if (!formData.company.trim()) errors.company = 'Company name is required';
    return errors;
  };

  const handleNextStep = () => {
    if (!selectedDate || !selectedTime) return;
    setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Success response
    const formattedDate = selectedDate.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric'
    });

    const bookingMessage = `Hi Hari P Das & Co,

I'd like to book a Free Consultation.
• Name: ${formData.name}
• Email: ${formData.email}
• Phone: ${formData.phone}
• Company: ${formData.company}
• Service Needed: ${formData.serviceNeeded}
• Date: ${formattedDate}
• Time: ${selectedTime}
• Challenges: ${formData.challenges || 'None specified'}`;

    // 1. WhatsApp API URL (target phone: 9495037927) - Opens pre-filled chat
    const whatsappUrl = `https://api.whatsapp.com/send?phone=919495037927&text=${encodeURIComponent(bookingMessage)}`;
    window.open(whatsappUrl, '_blank');
    
    // 2. Background Email Send via FormSubmit (target email: haripdas819@yahoo.in)
    fetch("https://formsubmit.co/ajax/haripdas819@yahoo.in", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        _subject: `New Free Consultation Booking - ${formData.company}`,
        Name: formData.name,
        Email: formData.email,
        Phone: formData.phone,
        Company: formData.company,
        Service: formData.serviceNeeded,
        Date: formattedDate,
        Time: selectedTime,
        Challenges: formData.challenges || 'None specified'
      })
    })
    .catch(error => console.error("Error sending email:", error));
    
    onBookingSuccess({
      title: 'Booking Details Sent!',
      message: `We have launched WhatsApp and sent the email notification to haripdas819@yahoo.in in the background.`
    });

    // Reset State
    setStep(1);
    setSelectedDate(null);
    setSelectedTime(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      serviceNeeded: 'Fractional CFO Services',
      challenges: ''
    });
    onClose();
  };

  const formatDateLabel = (date) => {
    if (!date) return '';
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', duration: 0.4 }}
      >
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Book a Free Consultation</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--slate-subtle)' }}>
              {step === 1 ? 'Step 1: Select Date & Time' : 'Step 2: Business & Contact Details'}
            </p>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {step === 1 ? (
            <div>
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <Calendar size={16} color="var(--primary)" /> Select Date
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
                  {days.map((date, idx) => {
                    const isSunday = date.getDay() === 0;
                    const isSelected = selectedDate && selectedDate.toDateString() === date.toDateString();
                    const isToday = new Date().toDateString() === date.toDateString();
                    return (
                      <button
                        key={idx}
                        disabled={isSunday}
                        onClick={() => handleDateSelect(date)}
                        className={`calc-toggle-btn ${isSelected ? 'active' : ''}`}
                        style={{
                          opacity: isSunday ? 0.4 : 1,
                          cursor: isSunday ? 'not-allowed' : 'pointer',
                          padding: '0.75rem 0.5rem',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '0.125rem'
                        }}
                      >
                        <span style={{ fontSize: '0.7rem', color: isSelected ? 'var(--primary)' : 'var(--slate-subtle)', textTransform: 'uppercase', fontWeight: 600 }}>
                          {date.toLocaleDateString('en-US', { weekday: 'short' })}
                        </span>
                        <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                          {date.getDate()}
                        </span>
                        {isToday && (
                          <span style={{ fontSize: '0.6rem', color: isSelected ? 'var(--primary)' : 'var(--primary)', fontWeight: 600 }}>
                            TODAY
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedDate && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ marginBottom: '1.5rem' }}
                >
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <Clock size={16} color="var(--primary)" /> Available Slots for {formatDateLabel(selectedDate)}
                  </h4>
                  <div className="time-slots-grid">
                    {timeSlots.map((slot) => {
                      const isSelected = selectedTime === slot.id;
                      return (
                        <button
                          key={slot.id}
                          onClick={() => setSelectedTime(slot.id)}
                          className={`time-slot-btn ${isSelected ? 'selected' : ''}`}
                        >
                          {slot.label}
                          <span style={{ display: 'block', fontSize: '0.65rem', opacity: 0.8 }}>
                            {slot.period}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="e.g. John Doe"
                  />
                  {formErrors.name && <p className="form-error">{formErrors.name}</p>}
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="e.g. john@company.com"
                  />
                  {formErrors.email && <p className="form-error">{formErrors.email}</p>}
                </div>
              </div>

              <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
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
                  {formErrors.phone && <p className="form-error">{formErrors.phone}</p>}
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Company Name</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="e.g. Acme SaaS Corp"
                  />
                  {formErrors.company && <p className="form-error">{formErrors.company}</p>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Service of Interest</label>
                <select
                  name="serviceNeeded"
                  value={formData.serviceNeeded}
                  onChange={handleInputChange}
                  className="form-control"
                >
                  <option value="Fractional CFO Services">Fractional CFO Services</option>
                  <option value="Accounting & Bookkeeping Services">Accounting & Bookkeeping Services</option>
                  <option value="Company Registration Services">Company Registration Services</option>
                  <option value="Compliance Services">Compliance Services</option>
                  <option value="Other Financial Advisory">Other Financial Advisory</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Briefly describe your business stage or core financial challenges</label>
                <textarea
                  name="challenges"
                  value={formData.challenges}
                  onChange={handleInputChange}
                  rows="3"
                  className="form-control"
                  placeholder="e.g., We are a seed-stage tech startup looking to outsource bookkeeping and prepare financial models for investor reporting."
                  style={{ resize: 'none' }}
                />
              </div>
            </form>
          )}
        </div>

        <div className="modal-footer">
          {step === 2 && (
            <button
              onClick={() => setStep(1)}
              className="btn btn-secondary"
              style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}
            >
              Back
            </button>
          )}
          <button
            onClick={step === 1 ? handleNextStep : handleSubmit}
            disabled={step === 1 && (!selectedDate || !selectedTime)}
            className="btn btn-primary"
            style={{
              padding: '0.6rem 1.4rem',
              fontSize: '0.85rem',
              opacity: step === 1 && (!selectedDate || !selectedTime) ? 0.6 : 1,
              cursor: step === 1 && (!selectedDate || !selectedTime) ? 'not-allowed' : 'pointer'
            }}
          >
            {step === 1 ? 'Continue' : 'Confirm Free Booking'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
