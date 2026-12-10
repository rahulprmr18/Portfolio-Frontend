import { useEffect, useRef, useState } from 'react';
import { usePreferences } from '../../context/PreferencesContext';
import styles from './Preloader.module.css';

const GREETINGS = ['Hello', 'नमस्ते', 'નમસ્તે'];
const SESSION_KEY = 'rp:intro-seen';
const COUNT_DURATION = 1100;
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

/**
 * A short intro (about 1.5s) that also waits for the web fonts, so the hero
 * never flashes in a fallback font. Shown once per session; skipped for
 * reduced motion.
 */
export default function Preloader({ onDone }) {
  const { motion } = usePreferences();
  const [skip] = useState(() => !motion || sessionStorage.getItem(SESSION_KEY) === '1');
  const [phase, setPhase] = useState(skip ? 'done' : 'counting');
  const countRef = useRef(null);
  const greetingRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (skip) {
      onDone();
      return undefined;
    }

    const root = document.documentElement;
    root.classList.add('is-locked');
    const fontsReady = Promise.race([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise((resolve) => setTimeout(resolve, 2500)),
    ]);

    let frame = 0;
    let cancelled = false;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / COUNT_DURATION);
      const eased = easeOutCubic(progress);
      // Direct DOM writes: about 60 updates in a second without 60 re-renders.
      countRef.current.textContent = String(Math.round(eased * 100)).padStart(3, '0');
      greetingRef.current.textContent = GREETINGS[Math.min(GREETINGS.length - 1, Math.floor(progress * GREETINGS.length))];
      barRef.current.style.transform = `scaleX(${eased})`;
      if (progress < 1) frame = requestAnimationFrame(tick);
      else fontsReady.then(() => !cancelled && setPhase('leaving'));
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      root.classList.remove('is-locked');
    };
  }, [skip, onDone]);

  useEffect(() => {
    if (phase !== 'leaving') return undefined;
    sessionStorage.setItem(SESSION_KEY, '1');
    document.documentElement.classList.remove('is-locked');
    onDone();
    const timer = setTimeout(() => setPhase('done'), 1100);
    return () => clearTimeout(timer);
  }, [phase, onDone]);

  if (phase === 'done') return null;

  return (
    <div className={`${styles.preloader} ${phase === 'leaving' ? styles.leaving : ''}`} aria-hidden="true">
      <div className={styles.row}>
        <span className="mono">Rahul Parmar</span>
        <span className="mono">Portfolio ©{new Date().getFullYear()}</span>
      </div>
      <p ref={greetingRef} className={styles.greeting}>
        {GREETINGS[0]}
      </p>
      <div className={styles.row}>
        <span ref={countRef} className={styles.count}>
          000
        </span>
        <span className="mono">Warming up the pixels</span>
      </div>
      <span ref={barRef} className={styles.bar} />
    </div>
  );
}
