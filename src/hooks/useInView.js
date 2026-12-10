import { useEffect, useState } from 'react';

/*
 * One IntersectionObserver per options set, shared by every component that
 * asks for it, instead of one observer per element.
 */
const observers = new Map();

function getObserver(rootMargin, threshold) {
  const key = `${rootMargin}|${threshold}`;
  if (!observers.has(key)) {
    const callbacks = new WeakMap();
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => callbacks.get(entry.target)?.(entry)),
      { rootMargin, threshold },
    );
    observers.set(key, { observer, callbacks });
  }
  return observers.get(key);
}

export function useInView(ref, { once = true, rootMargin = '0px 0px -12% 0px', threshold = 0 } = {}) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const { observer, callbacks } = getObserver(rootMargin, threshold);

    callbacks.set(el, (entry) => {
      if (entry.isIntersecting) {
        setInView(true);
        if (once) {
          observer.unobserve(el);
          callbacks.delete(el);
        }
      } else if (!once) {
        setInView(false);
      }
    });
    observer.observe(el);

    return () => {
      observer.unobserve(el);
      callbacks.delete(el);
    };
  }, [ref, once, rootMargin, threshold]);

  return inView;
}
