import type { SVGProps } from 'react';

/*
 * BRAND ICONS
 *
 * lucide-react v1 removed its brand marks, so Instagram and LinkedIn are drawn
 * here instead. They are deliberately kept on the same 24 unit grid and the
 * same 2px stroke weight as the rest of the lucide set, so they sit correctly
 * beside icons like Mail without looking heavier or lighter than their
 * neighbours.
 *
 * These accept the same props as a lucide icon, so they are drop in
 * replacements at every call site.
 */

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

export function Instagram(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Linkedin(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

/*
 * The X mark is the one icon here that cannot be drawn as an outline. It is a
 * solid glyph, and stroking it produces something that reads as a stray
 * multiplication sign rather than as the brand.
 *
 * Drawn filled, then inset slightly inside the 24 unit box, because a solid
 * shape at the same nominal size as the stroked icons beside it looks visually
 * heavier than they do. The inset evens out the apparent weight in a row.
 *
 * The inset is 10 percent, tuned by eye against the Instagram and LinkedIn
 * marks at 16px. An earlier 20 percent made the X visibly the runt of the row.
 */
export function X(props: IconProps) {
  return (
    <svg
      {...base}
      stroke="none"
      fill="currentColor"
      viewBox="-1.2 -1.2 26.4 26.4"
      {...props}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
