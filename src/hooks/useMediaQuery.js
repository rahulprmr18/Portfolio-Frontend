import { useSyncExternalStore } from 'react';

/** Subscribes to a CSS media query. Tear-free thanks to useSyncExternalStore. */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)');
