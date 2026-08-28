import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';
import type { Stat } from '@/types';

/*
 * A single figure in a stats strip, counting up from zero when it scrolls into
 * view and settling on its final value.
 *
 * The count starts on intersection rather than on mount. The stats strip sits
 * below the fold on most screens, so animating at mount would mean the numbers
 * had finished long before anybody scrolled down to look at them.
 *
 * It runs once. Re-running on every scroll past is a distraction, not an
 * effect.
 */

const DURATION_MS = 1700;

/*
 * easeOutExpo. Moves quickly at first, then decelerates hard into a long tail,
 * so the number visibly settles on its final value instead of stopping dead.
 * Linear counting reads like a loading spinner rather than a result.
 */
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/* Indian digit grouping, so a six figure number reads 1,50,000 rather than 150,000. */
const format = (n: number) => n.toLocaleString('en-IN');

interface StatCounterProps extends Stat {
  className?: string;
}

export function StatCounter({
  value,
  label,
  suffix,
  className,
}: StatCounterProps) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  /* A string value is an unfilled token. It renders as is and never animates. */
  const isNumeric = typeof value === 'number';

  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!isNumeric) return;
    const target = value;

    /*
     * Anyone who has asked for reduced motion gets the final number straight
     * away. So does a browser with no IntersectionObserver, because the
     * failure mode of guessing wrong here is a stat permanently stuck at zero,
     * which is far worse than a missing animation.
     */
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setShown(target);
      return;
    }

    const node = ref.current;
    if (!node) {
      setShown(target);
      return;
    }

    let frame = 0;
    let safety = 0;
    let cancelled = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();

        const startedAt = performance.now();
        const tick = (now: number) => {
          if (cancelled) return;
          const progress = Math.min((now - startedAt) / DURATION_MS, 1);
          setShown(Math.round(easeOutExpo(progress) * target));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);

        /*
         * GUARANTEED ENDPOINT.
         *
         * requestAnimationFrame does not run in a backgrounded tab, and some
         * environments throttle it to a standstill. If the animation starts
         * and those frames never arrive, the number would sit at zero for as
         * long as the visitor is looking at it, and '0+ Events Conducted' is a
         * far worse thing to publish than a number that simply appeared
         * without counting.
         *
         * This timer fires once, just after the animation should have ended,
         * and forces the final value. Timers are not frame throttled, so it
         * runs whether or not a single frame was ever painted. When the
         * animation did run normally the value is already correct and setting
         * it again changes nothing.
         */
        safety = window.setTimeout(() => {
          if (!cancelled) setShown(target);
        }, DURATION_MS + 300);
      },
      /* Wait until a decent slice of the tile is on screen, not one stray pixel. */
      { threshold: 0.4 },
    );

    observer.observe(node);

    return () => {
      cancelled = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(safety);
    };
  }, [isNumeric, value, reducedMotion]);

  const finalText = isNumeric ? format(value) + (suffix ?? '') : String(value);
  const runningText = isNumeric ? format(shown) + (suffix ?? '') : String(value);

  return (
    /*
     * flex-col-reverse puts the label first in the DOM and the number second,
     * which is what a description list requires, while still showing the
     * number on top. dt before dd is the valid order inside a dl group.
     */
    <div
      ref={ref}
      className={cn(
        'flex flex-col-reverse gap-1 text-center sm:text-left',
        className,
      )}
    >
      <dt className="text-xs uppercase leading-snug tracking-[0.14em] text-muted-foreground sm:text-sm sm:tracking-[0.1em]">
        {label}
      </dt>

      <dd
        className={cn(
          'font-display text-4xl font-semibold leading-none tracking-tight sm:text-5xl lg:text-6xl',
          /* An unresolved token is muted, so a gap never looks like a result. */
          isNumeric ? 'text-accent' : 'text-muted-foreground/40',
        )}
      >
        {/*
          The visible number changes many times a second. Hiding it from
          assistive technology and exposing the settled value once stops a
          screen reader reciting every intermediate step.
        */}
        <span aria-hidden="true">{runningText}</span>
        <span className="sr-only">{finalText}</span>
      </dd>
    </div>
  );
}
