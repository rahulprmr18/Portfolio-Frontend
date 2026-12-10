import { useEffect } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { useFinePointer } from './useMediaQuery';

/**
 * Pulls an element gently towards the pointer while hovered.
 * Writes transforms straight to the DOM: no React re-render per frame.
 */
export function useMagnetic(ref, { strength = 0.3, enabled = true } = {}) {
  const { motion } = usePreferences();
  const fine = useFinePointer();
  const active = enabled && motion && fine;

  useEffect(() => {
    const el = ref.current;
    if (!el || !active) return undefined;

    let frame = 0;
    const move = (event) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
      const y = (event.clientY - (rect.top + rect.height / 2)) * strength;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transition = 'transform 0.2s var(--ease-out)';
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      el.style.transition = 'transform 0.7s var(--ease-spring)';
      el.style.transform = '';
    };

    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      el.style.transform = '';
      el.style.transition = '';
    };
  }, [ref, strength, active]);
}
