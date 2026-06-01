import { motion } from 'framer-motion';
import { MY_REGRET } from '../data/content';

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function MyRegret() {
  return (
    <section
      className="py-24 px-6"
      style={{ background: 'var(--surface)' }}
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
          <p className="section-label mb-3">{MY_REGRET.sectionLabel}</p>
          <h2 className="section-title mb-4">{MY_REGRET.title}</h2>
          <p className="section-subtitle mx-auto text-center">{MY_REGRET.subtitle}</p>
        </motion.div>

        {/* Cards grid — 2 columns on desktop, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MY_REGRET.cards.map((card, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="p-7 rounded-2xl"
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                boxShadow: '0 2px 20px rgba(160,112,106,0.06)',
                transition: 'box-shadow 0.3s, transform 0.3s',
              }}
              whileHover={{ y: -3, boxShadow: '0 8px 32px rgba(160,112,106,0.14)' }}
            >
              {/* Icon + accent bar */}
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: 'var(--surface2)' }}
                >
                  {card.icon}
                </div>
                <div
                  className="flex-1 h-1 rounded-full mt-4"
                  style={{ background: 'linear-gradient(90deg, var(--rose-soft), transparent)' }}
                />
              </div>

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
