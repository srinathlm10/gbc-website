import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

/*
 * Used wherever a section genuinely has nothing to show, for example the
 * Events page before anything is scheduled.
 *
 * This is for pages that would otherwise be blank, not for optional sections.
 * An optional section with no data should not render at all, rather than
 * announce its own emptiness. See the conditionals on the Sponsors and event
 * detail pages.
 */

interface EmptyStateProps {
  icon?: LucideIcon;
  heading: string;
  body?: string;
  /** Buttons or links, stacked on mobile and inline from xs upwards. */
  actions?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  heading,
  body,
  actions,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center rounded-lg border border-dashed border-border bg-muted/40 px-5 py-12 text-center sm:px-8 sm:py-16',
        className,
      )}
    >
      {Icon && (
        <Icon
          className="mb-5 h-8 w-8 text-muted-foreground/60 sm:h-10 sm:w-10"
          aria-hidden="true"
        />
      )}
      <h3 className="font-display text-xl font-semibold sm:text-2xl">{heading}</h3>
      {body && (
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          {body}
        </p>
      )}
      {actions && (
        <div className="mt-7 flex w-full flex-col gap-3 xs:w-auto xs:flex-row xs:justify-center">
          {actions}
        </div>
      )}
    </div>
  );
}
