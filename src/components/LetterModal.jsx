import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail } from 'lucide-react';
import { LETTER_MODAL } from '../data/content';

const backdrop = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1 },
  exit:    { opacity: 0 },
};
const panel = {
  hidden:  { opacity: 0, scale: 0.92, y: 24 },
  visible: { opacity: 1, scale: 1,    y: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, scale: 0.94, y: 12, transition: { duration: 0.28 } },
};

export default function LetterModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8"
          variants={backdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          style={{ background: 'rgba(44,37,32,0.55)', backdropFilter: 'blur(6px)' }}
        >
          <motion.div
            className="modal-paper w-full max-w-lg max-h-[85vh] overflow-y-auto p-8 sm:p-10"
            variants={panel}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={e => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-colors"
              style={{ background: 'var(--surface2)', color: 'var(--text-soft)' }}
            >
              <X size={16} strokeWidth={1.5} />
            </button>

            {/* Icon */}
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mb-6"
              style={{ background: 'var(--rose-soft)' }}
            >
              <Mail size={20} strokeWidth={1.5} color="var(--rose-deep)" />
            </div>

            {/* Title */}
            <h2
              className="font-serif mb-6"
              style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.15rem)',
                fontWeight: 500,
                color: 'var(--text)',
                lineHeight: 1.7,
              }}
            >
              {LETTER_MODAL.title}
            </h2>

            {/* Divider */}
            <div className="section-divider mb-6" style={{ maxWidth: '100%', margin: '0 0 24px' }}>
              <div className="section-divider-dot" />
              <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            </div>

            {/* Body */}
            <p
              className="font-serif"
              style={{
                fontSize: '0.97rem',
                color: 'var(--text-mid)',
                lineHeight: 2.1,
              }}
            >
              {LETTER_MODAL.body}
            </p>

            {/* Footer */}
            <div
              className="mt-8 pt-6 flex items-center justify-between"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              <span
                className="font-display"
                style={{ color: 'var(--rose-deep)', fontSize: '1.1rem', fontStyle: 'italic' }}
              >
                —— 小袁
              </span>
              <button className="btn-primary" style={{ padding: '10px 24px', fontSize: '0.85rem' }} onClick={onClose}>
                我看完了
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
