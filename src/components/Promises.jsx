import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Feather } from 'lucide-react';
import { PROMISES } from '../data/content';

// Each note color varies slightly
const NOTE_ACCENTS = [
  { bg: '#FEF9F2', border: '#EDD4CB', top: '#D4A9A0' },
  { bg: '#F5F8FE', border: '#C8D8E8', top: '#8EB4D0' },
  { bg: '#F5FDF5', border: '#C8DEC8', top: '#8EB48E' },
  { bg: '#FEF5FA', border: '#E8C8DC', top: '#C890B0' },
  { bg: '#FDFAF0', border: '#DDD8B0', top: '#B8AC70' },
];

export default function Promises() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section
      className="py-24 px-6"
      style={{ background: 'var(--bg)' }}
    >
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Promises</p>
          <h2 className="section-title mb-4">点开一张小纸条</h2>
          <p className="section-subtitle mx-auto text-center">
            看看我想认真做到的事。
          </p>
        </motion.div>

        {/* Notes */}
        <div className="space-y-4">
          {PROMISES.map((promise, i) => {
            const accent = NOTE_ACCENTS[i % NOTE_ACCENTS.length];
            const isOpen = openIndex === i;

            return (
              <motion.div
                key={promise.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
              >
                <div
                  className={`note-card ${isOpen ? 'open' : ''}`}
                  style={{ '--note-top': accent.top, background: accent.bg, borderColor: accent.border }}
                  onClick={() => toggle(i)}
                >
                  {/* Top accent bar */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(90deg, ${accent.top}88, ${accent.top})`,
                      opacity: isOpen ? 1 : 0,
                    }}
                  />

                  {/* Header row */}
                  <div className="flex items-center justify-between px-6 py-5">
                    <div className="flex items-center gap-3">
                      {/* Feather icon */}
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `${accent.top}20` }}
                      >
                        <Feather size={15} strokeWidth={1.5} color={accent.top} />
                      </div>

                      <div>
                        <span
                          className="font-display block"
                          style={{ fontSize: '0.7rem', letterSpacing: '0.15em', color: accent.top }}
                        >
                          {promise.preview}
                        </span>
                        {!isOpen && (
                          <span
                            className="font-serif"
                            style={{ fontSize: '0.88rem', color: 'var(--text-soft)' }}
                          >
                            点击展开这张纸条…
                          </span>
                        )}
                        {isOpen && (
                          <span
                            className="font-serif"
                            style={{ fontSize: '0.88rem', color: 'var(--text-mid)', fontWeight: 500 }}
                          >
                            我的承诺
                          </span>
                        )}
                      </div>
                    </div>

                    <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.28 }}>
                      <ChevronDown size={18} strokeWidth={1.5} color={accent.top} />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1, transition: { duration: 0.35, ease: 'easeOut' } }}
                        exit={{ height: 0, opacity: 0, transition: { duration: 0.22 } }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div
                          className="mx-5 mb-5 px-5 py-4 rounded-xl"
                          style={{
                            background: 'rgba(255,255,255,0.7)',
                            borderLeft: `3px solid ${accent.top}60`,
                          }}
                        >
                          <p
                            className="font-serif"
                            style={{
                              fontSize: '1.02rem',
                              color: 'var(--text)',
                              lineHeight: 1.95,
                              fontWeight: 400,
                            }}
                          >
                            {promise.text}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
