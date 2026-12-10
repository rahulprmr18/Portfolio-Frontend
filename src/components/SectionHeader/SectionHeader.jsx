import Reveal from '../Reveal/Reveal';
import styles from './SectionHeader.module.css';

/** Consistent section opener: index + kicker, a big title and an optional intro. */
export default function SectionHeader({ index, kicker, title, titleId, children, aside }) {
  return (
    <header className={styles.head}>
      <Reveal variant="fade" className={styles.meta}>
        <span className="mono">({index})</span>
        <span className={styles.rule} aria-hidden="true" />
        <span className="mono">{kicker}</span>
      </Reveal>
      <div className={styles.body}>
        <Reveal as="h2" variant="mask" id={titleId} className={styles.title}>
          {title}
        </Reveal>
        {children && (
          <Reveal delay={120} className={styles.intro}>
            {children}
          </Reveal>
        )}
        {aside}
      </div>
    </header>
  );
}
