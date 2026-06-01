import { useState } from 'react';
import Hero        from './components/Hero';
import LetterModal from './components/LetterModal';
import Timeline    from './components/Timeline';
import HerLove     from './components/HerLove';
import MyRegret    from './components/MyRegret';
import PhotoWall   from './components/PhotoWall';
import Promises    from './components/Promises';
import LongLetter  from './components/LongLetter';
import MusicPlayer from './components/MusicPlayer';

// Decorative section divider
function SectionDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-2 px-6">
      <div style={{ width: 48, height: 1, background: 'var(--border)' }} />
      <div
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: 'var(--rose)' }}
      />
      <div style={{ width: 48, height: 1, background: 'var(--border)' }} />
    </div>
  );
}

export default function App() {
  const [letterOpen, setLetterOpen] = useState(false);

  return (
    <>
      {/* ── Hero ──────────────────────────────────── */}
      <Hero onOpenLetter={() => setLetterOpen(true)} />

      {/* ── Letter modal ──────────────────────────── */}
      <LetterModal isOpen={letterOpen} onClose={() => setLetterOpen(false)} />

      {/* ── Timeline ──────────────────────────────── */}
      <SectionDivider />
      <Timeline />

      {/* ── Her Love ──────────────────────────────── */}
      <SectionDivider />
      <HerLove />

      {/* ── My Regret ─────────────────────────────── */}
      <SectionDivider />
      <MyRegret />

      {/* ── Photo Wall ────────────────────────────── */}
      <SectionDivider />
      <PhotoWall />

      {/* ── Promises ──────────────────────────────── */}
      <SectionDivider />
      <Promises />

      {/* ── Long Letter ───────────────────────────── */}
      <SectionDivider />
      <LongLetter />

      {/* ── Footer ────────────────────────────────── */}
      <footer
        className="py-10 text-center"
        style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}
      >
        <p
          className="font-display"
          style={{ fontSize: '0.8rem', color: 'var(--text-soft)', letterSpacing: '0.12em' }}
        >
          Made with sincerity · 袁铭浩 写给 李孟洋 · 2025—
        </p>
      </footer>

      {/* ── Music Player ──────────────────────────── */}
      <MusicPlayer />
    </>
  );
}
