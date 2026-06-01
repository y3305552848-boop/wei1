import { motion } from 'framer-motion';
import { ArrowDown, Mail } from 'lucide-react';
import { HERO } from '../data/content';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.18, delayChildren: 0.3 },
  },
};
const item = {
  hidden:  { opacity: 0, y: 28 },
  show:    { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Hero({ onOpenLetter }) {
  const scrollToTimeline = () => {
    document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-bg relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden">

      {/* Decorative floating circles */}
      <motion.div
        className="absolute top-24 right-12 w-48 h-48 rounded-full pointer-events-none opacity-30"
        style={{ background: 'radial-gradient(circle, #EDD4CB 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.45, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-32 left-8 w-72 h-72 rounded-full pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, #B5C8D8 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.05, 1], opacity: [0.2, 0.32, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center max-w-2xl mx-auto"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Label */}
        <motion.p variants={item} className="section-label mb-6">
          A Memory Website · 2025—
        </motion.p>

        {/* Site Title */}
        <motion.h1
          variants={item}
          className="font-display mb-8"
          style={{
            fontSize: 'clamp(2rem, 6vw, 3.6rem)',
            fontWeight: 400,
            color: 'var(--text)',
            lineHeight: 1.25,
            letterSpacing: '0.02em',
          }}
        >
          小袁写给洋洋的<br />
          <span style={{ color: 'var(--rose-deep)', fontStyle: 'italic' }}>回忆网站</span>
        </motion.h1>

        {/* Divider */}
        <motion.div variants={item} className="section-divider my-8">
          <div className="section-divider-dot" />
          <div className="section-divider-dot" style={{ background: 'var(--blue-mist)' }} />
          <div className="section-divider-dot" />
        </motion.div>

        {/* Opening text */}
        <motion.div variants={item} className="mb-12 space-y-1">
          {HERO.openingLines.map((line, i) => (
            <p
              key={i}
              className="font-serif"
              style={{
                fontSize: 'clamp(0.9rem, 2.2vw, 1.05rem)',
                color: i === 0 ? 'var(--text)' : 'var(--text-mid)',
                fontWeight: i === 0 ? 500 : 400,
                lineHeight: 2,
              }}
            >
              {line}
            </p>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="btn-primary" onClick={scrollToTimeline}>
            <ArrowDown size={16} strokeWidth={1.5} />
            {HERO.btnTimeline}
          </button>
          <button className="btn-outline" onClick={onOpenLetter}>
            <Mail size={16} strokeWidth={1.5} />
            {HERO.btnLetter}
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="section-label" style={{ fontSize: '0.65rem' }}>scroll</span>
        <ArrowDown size={14} strokeWidth={1.5} color="var(--text-soft)" />
      </motion.div>
    </section>
  );
}
