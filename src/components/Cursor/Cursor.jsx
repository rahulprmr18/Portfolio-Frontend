import { useEffect, useRef } from 'react';
import { usePreferences } from '../../context/PreferencesContext';
import { useFinePointer } from '../../hooks/useMediaQuery';
import styles from './Cursor.module.css';

const INTERACTIVE = 'a, button, [role="button"], label, summary, [data-cursor]';

/** Custom cursor for mouse users with motion on. Touch and keyboard users never see it. */
export default function Cursor() {
  const { motion } = usePreferences();
  const fine = useFinePointer();
  return motion && fine ? <CursorFollower /> : null;
}

function CursorFollower() {
  const blendRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const bubbleRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const wrap = blendRef.current;
    const bubbleWrap = bubbleRef.current;
    const target = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let frame = 0;
    let running = false;

    const setState = (state) => {
      wrap.dataset.state = state;
      bubbleWrap.dataset.state = state;
    };

    // The ring eases towards the pointer; the loop sleeps once it has caught up.
    const loop = () => {
      ring.x += (target.x - ring.x) * 0.2;
      ring.y += (target.y - ring.y) * 0.2;
      const t = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      ringRef.current.style.transform = t;
      bubbleWrap.style.transform = t;
      if (Math.abs(target.x - ring.x) < 0.1 && Math.abs(target.y - ring.y) < 0.1) {
        running = false;
        return;
      }
      frame = requestAnimationFrame(loop);
    };

    const onMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      wrap.dataset.visible = 'true';
      bubbleWrap.dataset.visible = 'true';
      if (!running) {
        running = true;
        frame = requestAnimationFrame(loop);
      }
    };

    const onOver = (event) => {
      const el = event.target.closest?.(`input, textarea, select, ${INTERACTIVE}`);
      if (!el) return setState('default');
      if (el.matches('input, textarea, select')) return setState('text');
      const label = el.getAttribute('data-cursor');
      if (label) {
        labelRef.current.textContent = label;
        return setState('label');
      }
      return setState('link');
    };

    const onLeave = () => {
      wrap.dataset.visible = 'false';
      bubbleWrap.dataset.visible = 'false';
    };
    const onDown = () => (wrap.dataset.pressed = 'true');
    const onUp = () => (wrap.dataset.pressed = 'false');

    root.classList.add('has-custom-cursor');
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    root.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      root.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <>
      <div ref={blendRef} className={styles.blend} data-state="default" data-visible="false" aria-hidden="true">
        <div ref={ringRef} className={styles.ring}>
          <span />
        </div>
        <div ref={dotRef} className={styles.dot}>
          <span />
        </div>
      </div>
      <div ref={bubbleRef} className={styles.bubbleWrap} data-state="default" data-visible="false" aria-hidden="true">
        <span ref={labelRef} className={styles.bubble} />
      </div>
    </>
  );
}
