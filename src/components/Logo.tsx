import { cn } from '@/lib/utils';

/*
 * GRAPEVINE LOGO
 *
 * The geometric G gem mark, plus the wordmark in the display face.
 *
 * BRAND RULES ENFORCED HERE
 *
 *   Two colorways only, solid black and solid white. Never recoloured, never
 *   rotated, no gradients, no outline, no shadow.
 *   Black on light grounds, white on dark grounds, never the reverse.
 *   Height is set and width is left to scale. The mark is never stretched
 *   into a fixed box.
 *   Clear space of at least 25 percent of the mark height on all sides. The
 *   mark renders at 28px, so the gap to the wordmark is 10px, comfortably
 *   above the 7px minimum.
 *   Rendered well above the 14px minimum, below which the inner spiral fills in.
 *
 * WHY NOT prefers-color-scheme
 *
 * The brand sheet suggests swapping the colorways with a
 * `@media (prefers-color-scheme: dark)` query. That would be wrong for this
 * site, and visibly so.
 *
 * Dark mode here is driven by a `dark` class that the theme toggle sets, not
 * by the media query alone. A visitor whose operating system is light who then
 * clicks the toggle would keep the media query's light branch and get the
 * BLACK mark on the now dark page: invisible, and a direct breach of the rule
 * that black never sits on a dark ground.
 *
 * So the swap keys off the same `dark` class as everything else, through
 * Tailwind's `dark:` variant. Both files are in the DOM and CSS decides which
 * one shows, so switching theme is instant with no reload of an image.
 *
 * ALT TEXT
 *
 * The mark is decorative here, because the wordmark beside it already reads
 * "Grapevine". Giving both an accessible name would make a screen reader say
 * the word twice. When the mark is used alone somewhere, it needs alt="Grapevine".
 */

const MARK_BLACK = '/images/assets/grapevine-logo-black.svg';
const MARK_WHITE = '/images/assets/grapevine-logo-white.svg';

interface LogoProps {
  className?: string;
  /**
   * For placement on a permanently dark surface, such as the footer panel,
   * which stays dark in BOTH themes. Always uses the white mark, and does not
   * follow the theme, because the surface underneath never changes.
   */
  inverted?: boolean;
  /** Hide the wordmark and show the mark alone, for tight spaces. */
  markOnly?: boolean;
}

export function Logo({ className, inverted = false, markOnly = false }: LogoProps) {
  /* Height only. Width scales from the mark's own 1.111:1 ratio. */
  const markSize = 'h-7 w-auto';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 font-display text-2xl font-semibold tracking-tight',
        inverted ? 'text-panel-foreground' : 'text-foreground',
        className,
      )}
    >
      {inverted ? (
        /* Always white: the footer panel is dark in both themes. */
        <img src={MARK_WHITE} alt={markOnly ? 'Grapevine' : ''} className={markSize} />
      ) : (
        <>
          <img
            src={MARK_BLACK}
            alt={markOnly ? 'Grapevine' : ''}
            className={cn(markSize, 'block dark:hidden')}
          />
          <img
            src={MARK_WHITE}
            alt=""
            aria-hidden="true"
            className={cn(markSize, 'hidden dark:block')}
          />
        </>
      )}

      {!markOnly && <span>Grapevine</span>}
    </span>
  );
}
