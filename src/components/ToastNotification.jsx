import React, { useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ToastNotification({ toast, onClose }) {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toast, onClose]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          className="toast"
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <CheckCircle color="var(--accent)" size={20} />
            <div>
              <p style={{ color: 'white', fontWeight: 600, fontSize: '0.9rem' }}>{toast.title}</p>
              <p style={{ color: 'var(--slate-subtle)', fontSize: '0.8rem', marginTop: '0.125rem' }}>
                {toast.message}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="close-btn" style={{ padding: '0.25rem', color: '#94A3B8' }}>
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
