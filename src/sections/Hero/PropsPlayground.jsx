import { usePreferences } from '../../context/PreferencesContext';
import { ACCENTS } from '../../context/accents';
import styles from './PropsPlayground.module.css';

const P = ({ children }) => <span className={styles.punct}>{children}</span>;
const Attr = ({ children }) => <span className={styles.attr}>{children}</span>;
const Str = ({ children }) => <span className={styles.str}>{children}</span>;
const Line = ({ children, indent }) => (
  <span className={styles.line}>
    {indent && '  '}
    {children}
  </span>
);

/** Clickable prop value. The `key` remount replays a little "bump" each time it changes. */
function PropValue({ onClick, label, value, children }) {
  return (
    <button type="button" className={styles.value} onClick={onClick} aria-label={label} data-cursor="Change">
      <span key={value} className={styles.valueInner}>
        {children}
      </span>
    </button>
  );
}

/**
 * The hero "component" rendered as JSX, where the props really work:
 * theme, accent and motion are wired to the same context the whole site uses.
 */
export default function PropsPlayground() {
  const { theme, accent, motion, toggleTheme, cycleAccent, toggleMotion } = usePreferences();
  const nextAccent = ACCENTS[(ACCENTS.findIndex((a) => a.id === accent) + 1) % ACCENTS.length].id;

  return (
    <figure className={styles.card}>
      <div className={styles.bar}>
        <span className={styles.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={styles.file}>Hero.jsx</span>
        <span className={styles.live}>
          <span className={styles.liveDot} aria-hidden="true" />
          live
        </span>
      </div>

      <pre className={styles.code}>
        <code>
          <Line>
            <P>&lt;</P>
            <span className={styles.tag}>Developer</span>
          </Line>
          <Line indent>
            <Attr>name</Attr>
            <P>=</P>
            <Str>&quot;Rahul Parmar&quot;</Str>
          </Line>
          <Line indent>
            <Attr>role</Attr>
            <P>=</P>
            <Str>&quot;Full Stack Developer&quot;</Str>
          </Line>
          <Line indent>
            <Attr>loves</Attr>
            <P>{'={['}</P>
            <Str>&quot;React&quot;</Str>
            <P>, </P>
            <Str>&quot;CSS&quot;</Str>
            <P>, </P>
            <Str>&quot;a11y&quot;</Str>
            <P>{']}'}</P>
          </Line>
          <Line indent>
            <Attr>theme</Attr>
            <P>=</P>
            <PropValue
              onClick={toggleTheme}
              value={theme}
              label={`theme is ${theme}. Switch to ${theme === 'dark' ? 'light' : 'dark'}.`}
            >
              <Str>&quot;{theme}&quot;</Str>
            </PropValue>
          </Line>
          <Line indent>
            <Attr>accent</Attr>
            <P>=</P>
            <PropValue onClick={cycleAccent} value={accent} label={`accent is ${accent}. Switch to ${nextAccent}.`}>
              <span className={styles.swatch} aria-hidden="true" />
              <Str>&quot;{accent}&quot;</Str>
            </PropValue>
          </Line>
          <Line indent>
            <Attr>motion</Attr>
            <P>{'={'}</P>
            <PropValue
              onClick={toggleMotion}
              value={String(motion)}
              label={`motion is ${motion ? 'on' : 'off'}. Turn it ${motion ? 'off' : 'on'}.`}
            >
              <span className={styles.bool}>{String(motion)}</span>
            </PropValue>
            <P>{'}'}</P>
          </Line>
          <Line>
            <P>/&gt;</P>
          </Line>
        </code>
      </pre>

      <figcaption className="visually-hidden">
        An interactive code card. The theme, accent and motion values are buttons that change this site.
      </figcaption>
    </figure>
  );
}
