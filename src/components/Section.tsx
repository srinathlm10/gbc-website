import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

/*
 * Section owns two things so no page has to think about either.
 *
 *   1. Vertical rhythm. Every section gets the same generous padding,
 *      py-20 at desktop, so the page breathes consistently.
 *   2. The one entrance animation used across the whole site: a short
 *      fade-up as the section scrolls into view, played once.
 *
 * There is deliberately a single shared variant. Sprinkling different motion
 * per section is how a site starts to feel busy.
 *
 * WHY THE FULL `motion` IMPORT AND NOT LazyMotion
 *
 * LazyMotion plus `m` would move roughly 23KB gzipped of framer-motion out of
 * the initial download. That was built and measured, and then reverted, because
 * of how it fails.
 *
 * With LazyMotion the feature set arrives as its own chunk fetched at runtime.
 * If that fetch does not return valid JavaScript the subtree throws, and since
 * every Section is wrapped, the entire page renders blank. Not degraded, blank:
 * zero text, zero sections. This was verified by deleting the chunk and loading
 * the site.
 *
 * That failure is not hypothetical on Netlify. The SPA redirect, /* to
 * /index.html with status 200, means a missing asset returns an HTML page
 * rather than a 404, which is exactly the input that breaks the import. A
 * visitor holding a stale index.html after a redeploy can hit it.
 *
 * Trading a whole site blank screen for 23KB on a decorative fade is a bad
 * deal. The animation stays bundled, where it cannot fail independently of the
 * code that renders the content.
 */

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

interface SectionProps {
  children: ReactNode;
  className?: string;
  /** Applied to the inner container, for width overrides. */
  containerClassName?: string;
  /** Tighter padding, for strips rather than full sections. */
  compact?: boolean;
  /** Skip the container so the section can bleed full width. */
  bleed?: boolean;
  id?: string;
  as?: 'section' | 'div';
}

export function Section({
  children,
  className,
  containerClassName,
  compact = false,
  bleed = false,
  id,
}: SectionProps) {
  /* Honour the operating system setting rather than animating regardless. */
  const shouldReduceMotion = useReducedMotion();

  const content = bleed ? (
    children
  ) : (
    <div className={cn('container', containerClassName)}>{children}</div>
  );

  const classes = cn(
    compact ? 'py-12 md:py-16' : 'py-16 md:py-20 lg:py-24',
    className,
  );

  /*
   * Reduced motion skips the animation machinery entirely rather than
   * animating with a zero duration, so nothing is downloaded for a user who
   * has asked not to see movement.
   */
  if (shouldReduceMotion) {
    return (
      <section id={id} className={classes}>
        {content}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      className={classes}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={fadeUp}
    >
      {content}
    </motion.section>
  );
}

export { fadeUp };
