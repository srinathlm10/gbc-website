import { cn } from '@/lib/utils';

/*
 * One horizontal row of filter pills, used three times across the site:
 * the Archive year filter, the Archive type filter, and the Executive Board
 * year selector.
 *
 * RESPONSIVE NOTE
 * On a narrow screen the row scrolls sideways inside its own container rather
 * than wrapping. A type filter with five options would otherwise wrap to three
 * lines on a 375px phone and push the actual results below the fold. The row
 * is edge to edge on mobile so it is clear there is more to swipe to.
 */

export interface FilterOption {
  value: string;
  label: string;
}

interface FilterTabsProps {
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
  /** Announced to screen readers, for example 'Filter by year'. */
  label: string;
  className?: string;
}

export function FilterTabs({
  options,
  value,
  onChange,
  label,
  className,
}: FilterTabsProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'scroll-row -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0',
        className,
      )}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={active}
            className={cn(
              /* min-h-10 keeps every pill a comfortable touch target. */
              'inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
              active
                ? 'border-accent bg-accent text-accent-foreground'
                : 'border-border bg-transparent text-foreground/75 hover:border-foreground/30 hover:text-foreground',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
