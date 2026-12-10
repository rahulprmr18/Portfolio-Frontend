import { useEffect, useRef } from 'react';
import { profile, stats } from '../../data/profile';
import { usePreferences } from '../../context/PreferencesContext';
import { useLocalTime } from '../../hooks/useLocalTime';
import { useInView } from '../../hooks/useInView';
import Button from '../../components/Button/Button';
import ProfileCard from './ProfileCard';
import styles from './Hero.module.css';

export default function Hero() {
  const time = useLocalTime(profile.timeZone);

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.glow} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.topline}>
          <p className={styles.status}>
            <span className={styles.pulse} aria-hidden="true" />
            {profile.availability}
          </p>
          <p className={styles.where}>
            {profile.location} · <time dateTime={time.iso}>{time.label}</time> {profile.timeZoneLabel}
          </p>
        </div>

        <h1 id="hero-title" className={styles.title}>
          <span className={styles.kicker}>
            <span className={styles.lineInner} style={{ '--d': '0ms' }}>
              {profile.name} — {profile.role}
              <span className="visually-hidden">.</span>
            </span>
          </span>{' '}
          {/* Explicit spaces between lines keep the headline's text content readable
              ("…Developer. I build secure full-stack web applications.") for SEO and AT. */}
          <span className={styles.line}>
            <span className={styles.lineInner} style={{ '--d': '90ms' }}>
              I build secure
            </span>
          </span>{' '}
          <span className={styles.line}>
            <span className={styles.lineInner} style={{ '--d': '180ms' }}>
              full-stack web
            </span>
          </span>{' '}
          <span className={styles.line}>
            <span className={styles.lineInner} style={{ '--d': '270ms' }}>
              <span className={`marker ${styles.highlight}`}>applications.</span>
            </span>
          </span>
        </h1>

        <div className={styles.intro}>
          <p>{profile.intro}</p>
          <div className={styles.ctas}>
            <Button href="#work" icon="arrowDown">
              See my work
            </Button>
            <Button href={profile.resume} variant="ghost" icon="arrowUpRight" target="_blank" rel="noopener noreferrer">
              Resume
            </Button>
          </div>
        </div>

        <div className={styles.cardArea}>
          <ProfileCard />
        </div>

        <dl className={styles.stats}>
          {stats.map((stat, i) => (
            <Stat key={stat.label} {...stat} index={i} />
          ))}
        </dl>
      </div>
    </section>
  );
}

function Stat({ value, label, suffix = '', decimals = 0, index }) {
  const ref = useRef(null);
  const numberRef = useRef(null);
  const inView = useInView(ref, { rootMargin: '0px' });
  const { motion } = usePreferences();
  // Indian digit grouping, so 3300 reads as 3,300.
  const format = (n) => n.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  useEffect(() => {
    const el = numberRef.current;
    if (!inView || !el) return undefined;
    if (!motion) {
      el.textContent = format(value);
      return undefined;
    }
    let frame = 0;
    const delay = 500 + index * 120;
    const duration = 1600;
    const start = performance.now() + delay;
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = format(value * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, motion, value]);

  return (
    <div ref={ref} className={styles.stat} style={{ '--d': `${index * 80}ms` }}>
      <dt className={styles.statLabel}>{label}</dt>
      <dd className={styles.statValue}>
        <span className="visually-hidden">
          {format(value)}
          {suffix}
        </span>
        <span aria-hidden="true">
          <span ref={numberRef}>{format(motion ? 0 : value)}</span>
          {suffix}
        </span>
      </dd>
    </div>
  );
}
