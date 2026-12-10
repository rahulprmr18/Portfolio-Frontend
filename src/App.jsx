import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { PreferencesProvider } from './context/PreferencesContext';
import Cursor from './components/Cursor/Cursor';
import Home from './pages/Home';

// The 404 page is rarely needed, so it's split into its own chunk.
const NotFound = lazy(() => import('./pages/NotFound'));

// Old URLs from the previous version of the site still land on the right section.
const ROUTES = {
  '/': null,
  '/home': null,
  '/index.html': null,
  '/projects': 'work',
  '/skills': 'skills',
  '/contact': 'contact',
};

function resolveRoute() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return path in ROUTES ? { page: 'home', section: ROUTES[path] } : { page: 'not-found' };
}

export default function App() {
  const [route] = useState(resolveRoute);

  // Flips html[data-loaded], which the hero's entrance animations key off.
  const markLoaded = useCallback(() => {
    document.documentElement.dataset.loaded = 'true';
  }, []);

  useEffect(() => {
    if (route.page !== 'home' || !window.location.pathname.match(/[^/]/)) return;
    window.history.replaceState(null, '', route.section ? `/#${route.section}` : '/');
    if (route.section) document.getElementById(route.section)?.scrollIntoView();
  }, [route]);

  return (
    <PreferencesProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {route.page === 'home' ? (
        <Home onIntroDone={markLoaded} />
      ) : (
        <Suspense fallback={null}>
          <NotFound onReady={markLoaded} />
        </Suspense>
      )}
      <Cursor />
    </PreferencesProvider>
  );
}
