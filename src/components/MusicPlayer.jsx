import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, VolumeX } from 'lucide-react';

// ─── Path to background music ───────────────────────────────────────
// Replace /public/music/background.mp3 with your actual music file
const MUSIC_SRC = '/music/background.mp3';

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(MUSIC_SRC);
    audio.loop = true;
    audio.volume = 0.45;

    audio.addEventListener('error', () => {
      setAvailable(false);
    });

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  const toggle = () => {
    if (!available) return;
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => {
        setPlaying(true);
      }).catch(() => {
        setAvailable(false);
      });
    }
  };

  if (!available) return null;

  return (
    <motion.button
      className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full flex items-center justify-center"
      style={{
        background: playing ? 'var(--rose-deep)' : 'var(--surface)',
        border: '1px solid var(--border)',
        boxShadow: playing
          ? '0 4px 20px rgba(157,101,96,0.4)'
          : '0 2px 12px rgba(160,112,106,0.15)',
        cursor: 'pointer',
        transition: 'background 0.3s, box-shadow 0.3s',
      }}
      onClick={toggle}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      title={playing ? '暂停音乐' : '播放背景音乐'}
    >
      <AnimatePresence mode="wait">
        {playing ? (
          <motion.div
            key="playing"
            initial={{ scale: 0.7, opacity: 0, rotate: -30 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <Music
              size={18}
              strokeWidth={1.8}
              color="#fff"
              style={{
                animation: 'spin 8s linear infinite',
              }}
            />
          </motion.div>
        ) : (
          <motion.div
            key="stopped"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <Music size={18} strokeWidth={1.8} color="var(--rose-deep)" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ripple when playing */}
      {playing && (
        <motion.div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{ border: '2px solid var(--rose)' }}
          animate={{ scale: [1, 1.5, 1.8], opacity: [0.6, 0.2, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
        />
      )}
    </motion.button>
  );
}
