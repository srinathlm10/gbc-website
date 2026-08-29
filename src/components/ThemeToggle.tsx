import { Moon, Sun } from 'lucide-react';

import { useTheme } from '@/lib/theme';
import { cn } from '@/lib/utils';

/*
 * Light and dark switch.
 *
 * Both icons are always rendered and cross faded, rather than swapping one for
 * the other. Swapping makes the button's contents change size for a frame and
 * the whole navigation twitches; cross fading keeps the box perfectly still.
 *
 * The label says what the button will DO, not what the theme currently is,
 * because that is what somebody reaching it with a screen reader needs to know
 * before activating it.
 */

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={cn(
        /* 40px box, comfortably above the minimum touch target. */
        'relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-foreground/75 transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className,
      )}
    >
      <Sun
        className={cn(
          'absolute h-5 w-5 transition-all duration-300 motion-reduce:transition-none',
          isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100',
        )}
        aria-hidden="true"
      />
      <Moon
        className={cn(
          'absolute h-5 w-5 transition-all duration-300 motion-reduce:transition-none',
          isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0',
        )}
        aria-hidden="true"
      />
    </button>
  );
}
