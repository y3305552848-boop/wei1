import { motion } from 'framer-motion';
import { HER_LOVE } from '../data/content';

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function HerLove() {
  return (
    <section
      className="py-24 px-6"
      style={{ background: 'linear-gradient(180deg, var(--bg) 0%, var(--surface) 100%)' }}
    >
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">{HER_LOVE.sectionLabel}</p>
          <h2 className="section-title mb-4">{HER_LOVE.title}</h2>
          <p className="section-subtitle mx-auto text-center">{HER_LOVE.subtitle}</p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {HER_LOVE.cards.map((card, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="card p-6"
            >
              {/* Icon */}
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4 text-xl"
                style={{ background: 'var(--rose-soft)' }}
              >
                {card.icon}
              </div>

              {/* Number */}
              <span
                className="font-display block mb-2"
                style={{ fontSize: '0.7rem', letterSpacing: '0.15em', color: 'var(--text-soft)' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* Title */}
              <h3
                className="font-serif mb-3"
                style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text)', lineHeight: 1.5 }}
              >
                {card.title}
              </h3>

              {/* Body */}
              <p
                className="font-serif"
                style={{ fontSize: '0.9rem', color: 'var(--text-mid)', lineHeight: 1.95 }}
              >
                {card.body}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
