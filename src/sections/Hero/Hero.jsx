import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { profile, stats } from '../../data/profile';
import { usePreferences } from '../../context/PreferencesContext';
import { useLocalTime } from '../../hooks/useLocalTime';
import { useInView } from '../../hooks/useInView';
import Button from '../../components/Button/Button';
import Scribble from '../../components/Scribble/Scribble';
import PropsPlayground from './PropsPlayground';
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
              ("…Developer. I build React interfaces that feel alive.") for SEO and AT. */}
          <span className={styles.line}>
            <span className={styles.lineInner} style={{ '--d': '90ms' }}>
              I build <ReactAtom /> React
            </span>
          </span>{' '}
          <span className={styles.line}>
            <span className={styles.lineInner} style={{ '--d': '180ms' }}>
              interfaces that
            </span>
          </span>{' '}
          <span className={styles.line}>
            <span className={styles.lineInner} style={{ '--d': '270ms' }}>
              feel <RotatingWord words={profile.heroWords} />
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
          <p className={styles.hint} aria-hidden="true">
            psst… these props are <em>live</em>. click one!
            <Scribble shape="arrow" className={styles.hintArrow} delay={1400} />
          </p>
          <PropsPlayground />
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

// One orbit as path data (an 11 × 4.2 ellipse, the React logo's proportions),
// so electrons can follow it with <animateMotion>.
const ORBIT = 'M-11 0a11 4.2 0 1 0 22 0a11 4.2 0 1 0 -22 0';
const ORBITS = [
  { angle: 0, duration: 2.6, offset: 0 },
  { angle: 60, duration: 3.1, offset: 1.1 },
  { angle: 120, duration: 2.8, offset: 2 },
];

/**
 * Animated React atom set into the headline like a word: the whole logo spins
 * slowly (CSS), electrons travel each orbit (SVG animateMotion), and hovering
 * gives it a quick whirl. Decorative, so hidden from assistive tech.
 * SMIL ignores CSS, so the electrons are paused from JS when motion is off.
 */
function ReactAtom() {
  const { motion } = usePreferences();
  const ref = useRef(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg?.pauseAnimations) return;
    if (motion) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }, [motion]);

  return (
    <svg ref={ref} className={styles.atom} viewBox="-12.5 -12.5 25 25" aria-hidden="true" focusable="false">
      <g className={styles.atomWhirl}>
        <g className={styles.atomSpin}>
          {ORBITS.map(({ angle, duration, offset }) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path className={styles.orbit} d={ORBIT} />
              <circle className={styles.electron} r="1.15">
                <animateMotion dur={`${duration}s`} begin={`-${offset}s`} repeatCount="indefinite" path={ORBIT} />
              </circle>
            </g>
          ))}
          <circle className={styles.nucleus} r="2.3" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Cycles through words with a slot-machine roll. The highlighter behind it
 * resizes to fit each word (measured, then animated via CSS width).
 * The visible words are drawn with CSS attr() content, so screen readers and
 * search engines read one clean headline ("…feel alive.") with no churn.
 */
function RotatingWord({ words }) {
  const { motion } = usePreferences();
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState();
  const wordRefs = useRef([]);
  const current = motion ? index : 0;

  useEffect(() => {
    if (!motion) return undefined;
    const id = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % words.length);
    }, 2600);
    return () => clearInterval(id);
  }, [motion, words.length]);

  useLayoutEffect(() => {
    const el = wordRefs.current[current];
    if (!el) return undefined;
    const measure = () => setWidth(el.offsetWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [current]);

  const previous = (current - 1 + words.length) % words.length;

  return (
    <span className={`marker ${styles.rotator}`} style={{ width }}>
      <span className={styles.sizer} data-word={words[current]} aria-hidden="true" />
      <span className="visually-hidden">{words[0]}</span>
      <span className={styles.track} aria-hidden="true">
        {words.map((word, i) => (
          <span
            key={word}
            ref={(el) => (wordRefs.current[i] = el)}
            data-word={word}
            className={`${styles.word} ${i === current ? styles.wordActive : ''} ${
              i === previous && motion ? styles.wordExit : ''
            }`}
          />
        ))}
      </span>
    </span>
  );
}

function Stat({ value, label, suffix = '', decimals = 0, index }) {
  const ref = useRef(null);
  const numberRef = useRef(null);
  const inView = useInView(ref, { rootMargin: '0px' });
  const { motion } = usePreferences();
  // "0 libraries" counts down from 24 instead of up from 0. A tiny joke.
  const from = value === 0 ? 24 : 0;
  const format = (n) => n.toFixed(decimals);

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
      el.textContent = format(from + (value - from) * eased);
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
          <span ref={numberRef}>{format(motion ? from : value)}</span>
          {suffix}
        </span>
      </dd>
    </div>
  );
}
