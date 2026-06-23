import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Industries from './components/Industries';
import InteractiveCalculator from './components/InteractiveCalculator';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import ToastNotification from './components/ToastNotification';
import { AnimatePresence } from 'framer-motion';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeToast, setActiveToast] = useState(null);

  const handleOpenBooking = () => {
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  const handleBookingSuccess = (toastData) => {
    setActiveToast(toastData);
  };

  const handleContactSuccess = (toastData) => {
    setActiveToast(toastData);
  };

  return (
    <>
      {/* Navigation Header */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenBooking={handleOpenBooking} />
        <About />
        <Services onOpenBooking={handleOpenBooking} />
        <WhyChooseUs onOpenBooking={handleOpenBooking} />
        <Process onOpenBooking={handleOpenBooking} />
        <InteractiveCalculator onOpenBooking={handleOpenBooking} />
        <Testimonials />
        <Industries />
        <FAQ />
        <Contact onContactSuccess={handleContactSuccess} />
      </main>

      {/* Footer Details */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Interactive Consultation Date/Time Scheduler Modal */}
      <AnimatePresence>
        {isBookingOpen && (
          <BookingModal
            isOpen={isBookingOpen}
            onClose={handleCloseBooking}
            onBookingSuccess={handleBookingSuccess}
          />
        )}
      </AnimatePresence>

      {/* Floating Success Notifications */}
      <ToastNotification
        toast={activeToast}
        onClose={() => setActiveToast(null)}
      />
    </>
  );
}
