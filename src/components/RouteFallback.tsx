import { useEffect, useState } from 'react';

/*
 * Shown while a lazily loaded route chunk is being fetched.
 *
 * TWO DELIBERATE CHOICES
 *
 * 1. Nothing is drawn for the first 250ms. On a decent connection a chunk
 *    arrives in well under that, and a spinner that appears and vanishes in
 *    80ms reads as a glitch rather than as progress. The delay means fast
 *    navigations look instant and only genuinely slow ones explain themselves.
 *
 * 2. The wrapper reserves height whether or not the indicator is visible, so
 *    the footer does not jump up the screen and then back down as the chunk
 *    lands. Reserving space costs nothing and removes the only layout shift
 *    that code splitting would otherwise introduce.
 */
export function RouteFallback() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className="flex min-h-[60vh] items-center justify-center"
      role="status"
      aria-live="polite"
    >
      {visible && (
        <>
          <span
            aria-hidden="true"
            className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-accent motion-reduce:animate-none"
          />
          <span className="sr-only">Loading</span>
        </>
      )}
    </div>
  );
}
