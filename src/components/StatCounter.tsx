import { cn, isToken } from '@/lib/utils';

/*
 * A single figure in a stats strip.
 *
 * The value is a string, not a number, because unverified figures ship as
 * [XX] tokens. An unresolved token renders exactly as written and is styled
 * back to muted so it reads as a gap rather than as a real statistic.
 */

interface StatCounterProps {
  value: string;
  label: string;
  className?: string;
}

export function StatCounter({ value, label, className }: StatCounterProps) {
  const unresolved = isToken(value);

  return (
    <div className={cn('flex flex-col gap-1 text-center sm:text-left', className)}>
      <span
        className={cn(
          'font-display text-4xl font-semibold leading-none tracking-tight sm:text-5xl lg:text-6xl',
          unresolved ? 'text-muted-foreground/40' : 'text-accent',
        )}
      >
        {value}
      </span>
      <span className="text-xs uppercase leading-snug tracking-[0.14em] text-muted-foreground sm:text-sm sm:tracking-[0.1em]">
        {label}
      </span>
    </div>
  );
}
