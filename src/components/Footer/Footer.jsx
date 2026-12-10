import { useRef } from 'react';
import { profile, socials } from '../../data/profile';
import { useLocalTime } from '../../hooks/useLocalTime';
import { useMagnetic } from '../../hooks/useMagnetic';
import Icon from '../Icon';
import styles from './Footer.module.css';

export default function Footer() {
  const time = useLocalTime(profile.timeZone);
  const topRef = useRef(null);
  useMagnetic(topRef, { strength: 0.4 });

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <p className={styles.note}>
            Designed and built from scratch with React and Vite. No UI kits, no animation libraries: just components,
            CSS and a lot of care.
          </p>

          <ul role="list" className={styles.socials} aria-label="Social profiles">
            {socials.map((s) => (
              <li key={s.id}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.social}>
                  <Icon name={s.id} />
                  <span className="visually-hidden">{s.label} (opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${profile.email}`} className={styles.social}>
                <Icon name="mail" />
                <span className="visually-hidden">Email {profile.email}</span>
              </a>
            </li>
          </ul>

          <a ref={topRef} href="#top" className={styles.toTop} data-cursor="Top">
            <Icon name="arrowUp" />
            <span className="visually-hidden">Back to top</span>
          </a>
        </div>

        <p className={styles.wordmark} aria-hidden="true">
          {profile.name.split('').map((char, i) => (
            <span key={i} style={{ '--i': i }}>
              {char === ' ' ? ' ' : char}
            </span>
          ))}
        </p>

        <div className={styles.bottom}>
          <span className="mono">© {new Date().getFullYear()} {profile.name}</span>
          <span className="mono">
            {profile.location} · <time dateTime={time.iso}>{time.label}</time> {profile.timeZoneLabel}
          </span>
        </div>
      </div>
    </footer>
  );
}
