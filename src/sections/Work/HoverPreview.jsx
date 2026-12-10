import { useEffect, useRef } from 'react';
import { projects } from '../../data/projects';
import { usePreferences } from '../../context/PreferencesContext';
import { useFinePointer } from '../../hooks/useMediaQuery';
import styles from './Work.module.css';

/** Floating screenshot that trails the cursor over project rows (mouse + motion only). */
export default function HoverPreview({ project }) {
  const { motion } = usePreferences();
  const fine = useFinePointer();
  return motion && fine ? <PreviewFollower project={project} /> : null;
}

function PreviewFollower({ project }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { ...target };
    let frame = 0;
    let running = false;

    // Lerp towards the pointer and tilt with horizontal speed, like a card on a string.
    const loop = () => {
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      pos.x += dx * 0.12;
      pos.y += dy * 0.12;
      const tilt = Math.max(-14, Math.min(14, dx * 0.08));
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${tilt}deg)`;
      if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) {
        running = false;
        return;
      }
      frame = requestAnimationFrame(loop);
    };

    const onMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!running) {
        running = true;
        frame = requestAnimationFrame(loop);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div ref={ref} className={styles.preview} aria-hidden="true">
      <div className={`${styles.previewCard} ${project ? styles.previewVisible : ''}`}>
        {projects.map((p) => (
          <img
            key={p.id}
            src={p.image}
            alt=""
            loading="lazy"
            decoding="async"
            className={`${styles.previewImg} ${project?.id === p.id ? styles.previewImgActive : ''}`}
          />
        ))}
      </div>
    </div>
  );
}
