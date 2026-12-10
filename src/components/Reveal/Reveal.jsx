import { useRef } from 'react';
import { useInView } from '../../hooks/useInView';
import styles from './Reveal.module.css';

/**
 * Animates its children in the first time they scroll into view.
 * variant: 'up' (fade + rise) | 'mask' (wipe up from a clip) | 'fade' | 'scale'
 */
export default function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <Tag
      ref={ref}
      className={`${styles.reveal} ${styles[variant]} ${inView ? styles.in : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Splits a plain string into words that rise one after another. */
export function RevealWords({ text, as: Tag = 'span', stagger = 45, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const words = text.split(' ');

  return (
    <Tag ref={ref} className={`${styles.words} ${inView ? styles.in : ''} ${className}`}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className={styles.wordMask}>
            <span className={styles.word} style={{ '--reveal-delay': `${delay + i * stagger}ms` }}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  );
}
