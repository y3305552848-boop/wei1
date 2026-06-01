import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { TIMELINE } from '../data/content';

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const contentVariants = {
  hidden:  { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  exit:    { opacity: 0, x: -12, transition: { duration: 0.2 } },
};

// Desktop: two-column layout
function TimelineDesktop({ selected, onSelect }) {
  const node = TIMELINE[selected];
  return (
    <div className="hidden md:grid grid-cols-5 gap-0 min-h-[420px]">
      {/* Left — node list */}
      <div
        className="col-span-2 pr-8"
        style={{ borderRight: '1px solid var(--border)' }}
      >
        <div className="space-y-0 relative">
          {/* Vertical line */}
          <div
            className="absolute top-3 bottom-3 right-0"
            style={{ width: 1, background: 'var(--border)', right: '-1px' }}
          />

          {TIMELINE.map((t, i) => (
            <button
              key={t.id}
              onClick={() => onSelect(i)}
              className="w-full text-left group relative pr-6 py-5 transition-all"
            >
              {/* Active indicator */}
              {i === selected && (
                <motion.div
                  layoutId="activeBar"
                  className="absolute right-0 top-0 bottom-0"
                  style={{ width: 3, background: 'var(--rose)', borderRadius: '2px 0 0 2px' }}
                />
              )}

              <span
                className="font-display block mb-0.5"
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.12em',
                  color: i === selected ? 'var(--rose-deep)' : 'var(--text-soft)',
                  transition: 'color 0.3s',
                }}
              >
                {t.date}
              </span>
              <span
                className="font-serif block"
                style={{
                  fontSize: '0.92rem',
                  fontWeight: i === selected ? 500 : 400,
                  color: i === selected ? 'var(--text)' : 'var(--text-mid)',
                  transition: 'color 0.3s, font-weight 0.1s',
                }}
              >
                {t.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Right — detail */}
      <div className="col-span-3 pl-10 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <span
              className="font-display block mb-3"
              style={{ fontSize: '3rem', color: 'var(--rose-soft)', fontWeight: 300, lineHeight: 1 }}
            >
              {String(selected + 1).padStart(2, '0')}
            </span>
            <p
              className="section-label mb-2"
              style={{ color: 'var(--rose-deep)' }}
            >
              {node.date}
            </p>
            <h3
              className="font-serif mb-2"
              style={{ fontSize: '1.35rem', fontWeight: 500, color: 'var(--text)' }}
            >
              {node.title}
            </h3>
            <p
              className="font-serif mb-4"
              style={{ fontSize: '0.9rem', color: 'var(--rose-deep)', fontStyle: 'italic' }}
            >
              {node.subtitle}
            </p>
            <p
              className="font-serif"
              style={{ fontSize: '0.97rem', color: 'var(--text-mid)', lineHeight: 2.05 }}
            >
              {node.content}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Mobile: accordion layout
function TimelineMobile({ selected, onSelect }) {
  return (
    <div className="md:hidden space-y-3">
      {TIMELINE.map((t, i) => {
        const open = i === selected;
        return (
          <div
            key={t.id}
            className="rounded-2xl overflow-hidden"
            style={{
              border: `1px solid ${open ? 'var(--rose)' : 'var(--border)'}`,
              background: open ? 'var(--surface)' : 'var(--bg)',
              transition: 'border-color 0.3s, background 0.3s',
            }}
          >
            <button
              onClick={() => onSelect(open ? -1 : i)}
              className="w-full flex items-center justify-between px-5 py-4 text-left"
            >
              <div>
                <span
                  className="section-label block mb-0.5"
                  style={{ color: open ? 'var(--rose-deep)' : 'var(--text-soft)' }}
                >
                  {t.date}
                </span>
                <span
                  className="font-serif"
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: open ? 500 : 400,
                    color: 'var(--text)',
                  }}
                >
                  {t.title}
                </span>
              </div>
              <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
                <ChevronDown size={18} strokeWidth={1.5} color="var(--text-soft)" />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1, transition: { duration: 0.38, ease: 'easeOut' } }}
                  exit={{ height: 0, opacity: 0, transition: { duration: 0.25 } }}
                  style={{ overflow: 'hidden' }}
                >
                  <div className="px-5 pb-5 pt-1">
                    <p
                      className="font-serif mb-3"
                      style={{ fontSize: '0.87rem', color: 'var(--rose-deep)', fontStyle: 'italic' }}
                    >
                      {t.subtitle}
                    </p>
                    <p
                      className="font-serif"
                      style={{ fontSize: '0.94rem', color: 'var(--text-mid)', lineHeight: 2 }}
                    >
                      {t.content}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export default function Timeline() {
  const [selected, setSelected] = useState(0);

  return (
    <section id="timeline" className="py-24 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-4xl mx-auto">

        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-16 text-center"
        >
          <p className="section-label mb-3">Our Story</p>
          <h2 className="section-title mb-4">时间轴</h2>
          <p className="section-subtitle mx-auto text-center">
            那些走过来的节点，每一个都值得被认真记住。
          </p>
        </motion.div>

        {/* Timeline layouts */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <TimelineDesktop selected={selected} onSelect={setSelected} />
          <TimelineMobile
            selected={selected}
            onSelect={i => setSelected(i === selected ? -1 : i)}
          />
        </motion.div>

      </div>
    </section>
  );
}
