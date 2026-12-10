import { useEffect } from 'react';
import Button from '../components/Button/Button';
import Scribble from '../components/Scribble/Scribble';
import styles from './NotFound.module.css';

export default function NotFound({ onReady }) {
  const path = window.location.pathname;

  useEffect(() => {
    onReady?.();
    document.title = 'Page not found — Rahul Parmar';
    const robots = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' });
    document.head.appendChild(robots);
    return () => robots.remove();
  }, [onReady]);

  return (
    <main id="main" className={styles.page}>
      <a href="/" className={styles.logo} aria-label="Rahul Parmar, home">
        rp<span aria-hidden="true" />
      </a>

      <div className={styles.inner}>
        <p className="mono">Error 404</p>
        <h1 className={styles.title}>
          This page <span className="serif">wandered off.</span>
        </h1>

        <pre className={styles.trace}>
          <code>
            <span className={styles.err}>Uncaught RouteError:</span> no component renders &quot;{path}&quot;
            {'\n'}
            {'    '}at &lt;App /&gt;
            {'\n'}
            {'    '}at &lt;PreferencesProvider /&gt;
            {'\n'}
            {'    '}at you, being curious <span className={styles.ok}>✓ (good)</span>
          </code>
        </pre>

        <div className={styles.cta}>
          <Button href="/" icon="arrowRight">
            Take me home
          </Button>
          <Scribble shape="circle" className={styles.circle} delay={600} />
        </div>
      </div>
    </main>
  );
}
