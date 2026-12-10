import { useEffect, useRef } from 'react';

const barStyle = {
  position: 'fixed',
  inset: '0 0 auto',
  zIndex: 101,
  height: 3,
  background: 'var(--accent)',
  transformOrigin: 'left',
  transform: 'scaleX(0)',
  pointerEvents: 'none',
};

/** Page progress bar. Updates once per frame at most and never re-renders React. */
export default function ScrollProgress() {
  const ref = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return <div ref={ref} style={barStyle} aria-hidden="true" />;
}
