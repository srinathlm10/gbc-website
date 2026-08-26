import { cn } from '@/lib/utils';

/*
 * Wordmark placeholder, 140 x 40.
 *
 * TO SWAP IN THE REAL LOGO: drop the file into public/images/ and replace the
 * contents of this component with an <img> pointing at it, keeping the same
 * outer sizing so the navbar and footer layouts do not shift.
 */

interface LogoProps {
  className?: string;
  /** Inverts the mark for use on a dark ground, as in the footer. */
  inverted?: boolean;
}

export function Logo({ className, inverted = false }: LogoProps) {
  return (
    <span
      className={cn(
        'inline-flex h-10 w-[140px] items-center font-display text-2xl font-semibold tracking-tight',
        inverted ? 'text-background' : 'text-foreground',
        className,
      )}
    >
      Grapevine
      <span className={cn('ml-0.5 text-accent', inverted && 'text-background/70')}>.</span>
    </span>
  );
}
