import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ImageOff } from 'lucide-react';
import { PHOTOS } from '../data/content';

// Single photo card
function PhotoCard({ photo, onOpen }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      className="photo-card rounded-2xl overflow-hidden cursor-pointer group"
      style={{
        border: '1px solid var(--border)',
        boxShadow: '0 2px 16px rgba(160,112,106,0.08)',
        background: 'var(--surface)',
      }}
      whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(160,112,106,0.18)' }}
      transition={{ duration: 0.3 }}
      onClick={() => onOpen(photo)}
    >
      {/* Image area */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
        {!imgError ? (
          <img
            src={photo.src}
            alt={photo.title}
            className="photo-placeholder"
            onError={() => setImgError(true)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          />
        ) : (
          /* Gradient placeholder */
          <div
            className="w-full h-full flex flex-col items-center justify-center"
            style={{ background: photo.gradient }}
          >
            <ImageOff size={24} strokeWidth={1.2} color="rgba(160,112,106,0.4)" />
          </div>
        )}

        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'rgba(44,37,32,0.35)' }}
        >
          <span
            className="font-serif text-white"
            style={{ fontSize: '0.85rem', letterSpacing: '0.06em' }}
          >
            点击查看
          </span>
        </div>
      </div>

      {/* Caption */}
      <div className="p-4">
        <h3
          className="font-serif mb-1"
          style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text)' }}
        >
          {photo.title}
        </h3>
        <p
          className="font-serif"
          style={{ fontSize: '0.82rem', color: 'var(--text-soft)', lineHeight: 1.7 }}
        >
          {photo.caption}
        </p>
      </div>
    </motion.div>
  );
}

// Photo detail modal
function PhotoModal({ photo, onClose }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{ background: 'rgba(44,37,32,0.7)', backdropFilter: 'blur(8px)' }}
    >
      <motion.div
        initial={{ scale: 0.88, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } }}
        exit={{ scale: 0.92, opacity: 0 }}
        className="w-full max-w-md rounded-2xl overflow-hidden"
        style={{ background: 'var(--surface)', boxShadow: '0 24px 80px rgba(44,37,32,0.35)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Image */}
        <div className="relative" style={{ aspectRatio: '4/3' }}>
          {!imgError ? (
            <img
              src={photo.src}
              alt={photo.title}
              onError={() => setImgError(true)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div
              className="w-full h-full flex flex-col items-center justify-center gap-3"
              style={{ background: photo.gradient, aspectRatio: '4/3' }}
            >
              <ImageOff size={32} strokeWidth={1.2} color="rgba(160,112,106,0.4)" />
              <span style={{ fontSize: '0.8rem', color: 'rgba(160,112,106,0.6)' }}>
                照片待放入
              </span>
            </div>
          )}

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(44,37,32,0.5)', color: '#fff' }}
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        {/* Info */}
        <div className="p-6">
          <h3
            className="font-serif mb-2"
            style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--text)' }}
          >
            {photo.title}
          </h3>
          <p
            className="font-serif"
            style={{ fontSize: '0.92rem', color: 'var(--text-mid)', lineHeight: 1.85 }}
          >
            {photo.caption}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PhotoWall() {
  const [selected, setSelected] = useState(null);

  return (
    <section
      className="py-24 px-6"
      style={{ background: 'linear-gradient(180deg, var(--surface) 0%, var(--bg) 100%)' }}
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
          <p className="section-label mb-3">Photo Wall</p>
          <h2 className="section-title mb-4">照片墙</h2>
          <p className="section-subtitle mx-auto text-center">
            这些位置先留好，等我们的照片慢慢放进来。
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {PHOTOS.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
            >
              <PhotoCard photo={photo} onOpen={setSelected} />
            </motion.div>
          ))}
        </div>

      </div>

      {/* Photo modal */}
      <AnimatePresence>
        {selected && (
          <PhotoModal photo={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
