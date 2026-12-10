import { useRef } from 'react';
import { useInView } from '../../hooks/useInView';
import styles from './Scribble.module.css';

// Hand-drawn annotations. Each path is normalised with pathLength="1" so the
// draw-on animation is a single dash offset, whatever the real length.
const shapes = {
  arrow: {
    viewBox: '0 0 120 80',
    paths: ['M6 8C22 50 58 70 106 54', 'M92 44l14 10-15 8'],
  },
  arrowUp: {
    viewBox: '0 0 80 120',
    paths: ['M60 112C20 96 12 56 34 10', 'M22 20 34 8l10 15'],
  },
  circle: {
    viewBox: '0 0 220 90',
    paths: ['M160 10C112 0 36 6 14 38c-14 26 52 48 118 44 60-4 86-26 74-48-10-18-48-26-88-22'],
  },
  underline: {
    viewBox: '0 0 220 24',
    paths: ['M4 15c32-9 56 6 88-2s58-9 88 0 30 3 36-4'],
  },
  burst: {
    viewBox: '0 0 48 48',
    paths: ['M24 4v10', 'M24 34v10', 'M4 24h10', 'M34 24h10', 'M10 10l7 7', 'M31 31l7 7', 'M10 38l7-7', 'M31 17l7-7'],
  },
};

export default function Scribble({ shape = 'arrow', play, delay = 0, className = '', strokeWidth = 2.4 }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const visible = play ?? inView;
  const { viewBox, paths } = shapes[shape];
  // Circles and underlines stretch to wrap whatever they annotate.
  const stretch = shape === 'circle' || shape === 'underline';

  return (
    <svg
      ref={ref}
      className={`${styles.scribble} ${visible ? styles.drawn : ''} ${className}`}
      viewBox={viewBox}
      preserveAspectRatio={stretch ? 'none' : undefined}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength="1"
          style={{ '--draw-delay': `${delay + i * (shape === 'burst' ? 50 : 350)}ms` }}
        />
      ))}
    </svg>
  );
}
