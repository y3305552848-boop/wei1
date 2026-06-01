import { motion } from 'framer-motion';
import { LONG_LETTER } from '../data/content';

export default function LongLetter() {
  return (
    <section
      className="py-24 px-6"
      style={{
        background: 'linear-gradient(180deg, var(--surface) 0%, var(--bg) 100%)',
      }}
    >
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">{LONG_LETTER.sectionLabel}</p>
          <h2 className="section-title mb-4">{LONG_LETTER.title}</h2>
        </motion.div>

        {/* Letter card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Paper shadow layers (depth effect) */}
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: 'var(--parchment-200, #F0E4D4)',
              transform: 'translate(5px, 6px)',
              borderRadius: 16,
            }}
          />
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: 'var(--parchment-100, #F8F1E8)',
              transform: 'translate(2px, 3px)',
              borderRadius: 16,
            }}
          />

          {/* Main letter surface */}
          <div
            className="relative rounded-2xl px-8 sm:px-12 py-10 sm:py-14"
            style={{
              background: '#FEFCF8',
              border: '1px solid var(--border)',
              boxShadow: '0 4px 32px rgba(160,112,106,0.12)',
            }}
          >
            {/* Top accent */}
            <div
              className="w-full h-1 rounded-full mb-10"
              style={{ background: 'linear-gradient(90deg, var(--rose-soft), var(--rose), var(--rose-soft))' }}
            />

            {/* Salutation */}
            <p
              className="font-serif mb-8"
              style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--rose-deep)' }}
            >
              洋洋，
            </p>

            {/* Letter body */}
            <div className="letter-body">
              {LONG_LETTER.paragraphs.map((para, i) => {
                // Last 3 paragraphs are short, poetic lines — style them differently
                const isPoetic = i >= LONG_LETTER.paragraphs.length - 3;
                return (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: 0.05 }}
                    style={
                      isPoetic
                        ? {
                            fontWeight: 500,
                            color: 'var(--text)',
                            fontSize: '1rem',
                            lineHeight: 2.2,
                            marginBottom: '0.9em',
                          }
                        : {}
                    }
                  >
                    {para}
                  </motion.p>
                );
              })}
            </div>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-10 flex justify-end items-center gap-3"
              style={{ borderTop: '1px solid var(--border)', paddingTop: '24px' }}
            >
              {/* Small rose petal decoration */}
              <span style={{ fontSize: '1.1rem' }}>🌸</span>
              <p className="letter-signature">{LONG_LETTER.signature}</p>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
