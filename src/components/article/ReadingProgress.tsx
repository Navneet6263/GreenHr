'use client';

import { useEffect, useState } from 'react';

/** Thin bar at the very top that fills as the reader scrolls through a long guide. */
export function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, []);
  return (
    <div aria-hidden className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent print:hidden">
      <div className="h-full origin-left bg-linear-to-r from-brand to-accent" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
