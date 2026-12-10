import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { navLinks, profile, socials } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { usePreferences } from '../../context/PreferencesContext';
import Icon from '../Icon';
import styles from './Nav.module.css';

const SECTION_IDS = navLinks.map((l) => l.id);

export default function Nav() {
  const active = useActiveSection(SECTION_IDS);
  const [hovered, setHovered] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const listRef = useRef(null);
  const menuButtonRef = useRef(null);
  const [indicator, setIndicator] = useState(null);

  // Hide on scroll down, reveal on scroll up. One rAF per frame at most.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        if (Math.abs(y - lastY) > 6) setHidden(y > lastY && y > 520);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The pill indicator follows hover first, then the section in view.
  const target = hovered ?? active;
  const measure = useCallback(() => {
    const link = listRef.current?.querySelector(`[data-id="${target}"]`);
    setIndicator(link ? { x: link.offsetLeft, w: link.offsetWidth } : null);
  }, [target]);

  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  return (
    <>
      <header
        className={`${styles.nav} ${scrolled ? styles.scrolled : ''} ${hidden && !menuOpen ? styles.hidden : ''} ${
          menuOpen ? styles.menuOpen : ''
        }`}
      >
        <div className={styles.inner}>
          <a href="#top" className={styles.logo} aria-label="Rahul Parmar, back to top" onClick={() => setMenuOpen(false)}>
            <span>rp</span>
            <span className={styles.logoDot} aria-hidden="true" />
          </a>

          <nav aria-label="Primary" className={styles.desktopNav}>
            <div className={styles.pill} onPointerLeave={() => setHovered(null)}>
              <span
                className={styles.indicator}
                aria-hidden="true"
                style={indicator ? { '--x': `${indicator.x}px`, '--w': `${indicator.w}px`, opacity: 1 } : { opacity: 0 }}
              />
              <ul ref={listRef} role="list" className={styles.links}>
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      data-id={link.id}
                      className={`${styles.link} ${target === link.id ? styles.linkOnPill : ''}`}
                      aria-current={active === link.id ? 'true' : undefined}
                      onPointerEnter={() => setHovered(link.id)}
                      onFocus={() => setHovered(link.id)}
                      onBlur={() => setHovered(null)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className={styles.actions}>
            <ThemeToggle />
            <a className={styles.resume} href={profile.resume} target="_blank" rel="noopener noreferrer">
              Resume <Icon name="arrowUpRight" />
              <span className="visually-hidden">(PDF, opens in a new tab)</span>
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className={`${styles.iconBtn} ${styles.menuBtn}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
              <span className={styles.burger} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} active={active} />
    </>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = usePreferences();
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      className={`${styles.iconBtn} ${styles.themeBtn}`}
      onClick={toggleTheme}
      aria-label={`Switch to ${next} theme`}
      data-theme-icon={theme}
    >
      <span className={styles.sun}>
        <Icon name="sun" />
      </span>
      <span className={styles.moon}>
        <Icon name="moon" />
      </span>
    </button>
  );
}

function MobileMenu({ open, onClose, active }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    root.classList.add('is-locked');
    panelRef.current?.querySelector('a')?.focus();

    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      // Keep focus inside the menu (the toggle button lives in the header, so allow it too).
      if (event.key === 'Tab') {
        const focusables = [
          document.querySelector('[aria-controls="mobile-menu"]'),
          ...panelRef.current.querySelectorAll('a, button'),
        ].filter(Boolean);
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      root.classList.remove('is-locked');
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      className={`${styles.menu} ${open ? styles.menuVisible : ''}`}
      inert={open ? undefined : ''}
      aria-hidden={!open}
    >
      <nav aria-label="Mobile" className={styles.menuNav}>
        <ul role="list">
          {navLinks.map((link, i) => (
            <li key={link.id} style={{ '--i': i }}>
              <a
                href={`#${link.id}`}
                onClick={onClose}
                aria-current={active === link.id ? 'true' : undefined}
                className={styles.menuLink}
              >
                <span className="mono">0{i + 1}</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.menuFooter}>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className={styles.menuSocials}>
          <a href={profile.resume} target="_blank" rel="noopener noreferrer">
            Resume ↗
          </a>
          {socials.slice(0, 2).map((s) => (
            <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label} ↗
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
