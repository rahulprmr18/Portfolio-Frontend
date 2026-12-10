import { useEffect, useMemo, useState } from 'react';

/** A clock for a given time zone that ticks once a minute, aligned to the minute. */
export function useLocalTime(timeZone) {
  const formatter = useMemo(
    () => new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }),
    [timeZone],
  );
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let interval;
    const msToNextMinute = 60_000 - (Date.now() % 60_000);
    const timeout = setTimeout(() => {
      setNow(new Date());
      interval = setInterval(() => setNow(new Date()), 60_000);
    }, msToNextMinute);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  return { label: formatter.format(now), iso: now.toISOString() };
}
