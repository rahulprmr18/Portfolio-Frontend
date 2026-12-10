import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ACCENTS } from './accents';

const STORAGE_KEY = 'rp:prefs';
const THEME_COLORS = { light: '#f2eee6', dark: '#121110' };

const PreferencesContext = createContext(null);

// index.html already resolved saved + system preferences before first paint.
function readInitial() {
  const { theme, accent, motion } = document.documentElement.dataset;
  return {
    theme: theme === 'dark' ? 'dark' : 'light',
    accent: ACCENTS.some((a) => a.id === accent) ? accent : ACCENTS[0].id,
    motion: motion !== 'off',
  };
}

function persist(prefs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    /* private mode: preferences just won't persist */
  }
}

export function PreferencesProvider({ children }) {
  const [prefs, setPrefs] = useState(readInitial);
  // Only persist once the visitor has chosen something, so first-time visitors
  // keep following their OS settings.
  const chosen = useRef(false);

  // Mirror state onto <html> so plain CSS can react to it.
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = prefs.theme;
    root.dataset.accent = prefs.accent;
    root.dataset.motion = prefs.motion ? 'on' : 'off';
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute('content', THEME_COLORS[prefs.theme]));
    if (chosen.current) persist(prefs);
  }, [prefs]);

  const update = useCallback((patch) => {
    chosen.current = true;
    setPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  /** Toggle theme with a circular reveal from the click point (View Transitions API). */
  const toggleTheme = useCallback(
    (event) => {
      const theme = prefs.theme === 'dark' ? 'light' : 'dark';
      const apply = () =>
        flushSync(() => {
          document.documentElement.dataset.theme = theme;
          update({ theme });
        });

      if (!document.startViewTransition || !prefs.motion) {
        apply();
        return;
      }

      const rect = event?.currentTarget?.getBoundingClientRect?.();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const y = rect ? rect.top + rect.height / 2 : 0;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

      const transition = document.startViewTransition(apply);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 650, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' },
          );
        })
        .catch(() => {});
    },
    [prefs.theme, prefs.motion, update],
  );

  const cycleAccent = useCallback(() => {
    const index = ACCENTS.findIndex((a) => a.id === prefs.accent);
    update({ accent: ACCENTS[(index + 1) % ACCENTS.length].id });
  }, [prefs.accent, update]);

  const toggleMotion = useCallback(() => update({ motion: !prefs.motion }), [prefs.motion, update]);

  const value = useMemo(
    () => ({ ...prefs, toggleTheme, cycleAccent, toggleMotion }),
    [prefs, toggleTheme, cycleAccent, toggleMotion],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used inside <PreferencesProvider>');
  return ctx;
}
