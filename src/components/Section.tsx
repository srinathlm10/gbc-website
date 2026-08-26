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

  return (
    <motion.section
      id={id}
      className={cn(compact ? 'py-12 md:py-16' : 'py-16 md:py-20 lg:py-24', className)}
      initial={shouldReduceMotion ? undefined : 'hidden'}
      whileInView={shouldReduceMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.15 }}
      variants={fadeUp}
    >
      {content}
    </motion.section>
  );
}

export { fadeUp };
