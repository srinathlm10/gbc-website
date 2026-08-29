import { useEffect, useState } from 'react';

/*
 * THEME
 *
 * The site starts in whichever theme the visitor's operating system is set to,
 * and the toggle in the navigation flips it.
 *
 * ON PERSISTENCE, WHICH IS THE AWKWARD PART
 *
 * A theme toggle normally remembers the choice in localStorage. Rule 2 of this
 * project forbids browser storage of any kind, so it does not, and the
 * consequence is real and worth stating plainly:
 *
 *   A manual choice survives clicking around the site, because that is all
 *   client side routing. It is FORGOTTEN on a hard refresh or a return visit,
 *   which drops back to the operating system preference.
 *
 * That is a genuinely reasonable default. The overwhelming majority of people
 * never touch a theme toggle at all, and for them the site already matches
 * their machine on every visit. It is only the person who deliberately
 * overrides their own system setting who has to do it again next time.
 *
 * TO MAKE THE CHOICE STICK, if you decide to relax rule 2, there are exactly
 * two places to change, both marked PERSISTENCE below. It is about four lines.
 * Note that doing so also means updating the inline script in index.html to
 * read the stored value, or the page will flash the wrong theme on load.
 */

export type Theme = 'light' | 'dark';

const DARK_QUERY = '(prefers-color-scheme: dark)';

/* Read the theme the pre-paint script in index.html already applied. */
function readFromDom(): Theme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

let current: Theme = readFromDom();

/*
 * Set once the visitor uses the toggle. Until then the site keeps following
 * the operating system, so someone whose machine switches to dark at sunset
 * sees the site follow along. After an explicit choice it stops following,
 * because overriding someone's deliberate decision is worse than being stale.
 */
let userChose = false;

const listeners = new Set<(theme: Theme) => void>();

function apply(theme: Theme) {
  current = theme;

  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');

  /*
   * Tells the browser to render its own chrome to match: scrollbars, form
   * controls and the like. Without it a dark page keeps light scrollbars.
   */
  root.style.colorScheme = theme;

  for (const listener of listeners) listener(theme);
}

export function getTheme(): Theme {
  return current;
}

export function setTheme(theme: Theme) {
  userChose = true;
  /* PERSISTENCE (1 of 2): a write would go here. */
  apply(theme);
}

export function toggleTheme() {
  setTheme(current === 'dark' ? 'light' : 'dark');
}

/*
 * Follow the operating system while the visitor has not made a choice.
 * Registered once, at module load, rather than per component.
 */
if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
  const media = window.matchMedia(DARK_QUERY);
  const onChange = (event: MediaQueryListEvent) => {
    if (userChose) return;
    apply(event.matches ? 'dark' : 'light');
  };

  /* addEventListener on MediaQueryList is unavailable on older Safari. */
  if (typeof media.addEventListener === 'function') {
    media.addEventListener('change', onChange);
  } else if (typeof media.addListener === 'function') {
    media.addListener(onChange);
  }
}

/** Subscribe a component to the current theme. */
export function useTheme() {
  const [theme, setLocal] = useState<Theme>(current);

  useEffect(() => {
    /*
     * PERSISTENCE (2 of 2): a read of the stored value would go here, before
     * syncing, so a remembered choice wins over the system preference.
     *
     * Resync on mount in case the theme changed between module load and this
     * component mounting, which lazy loaded routes make possible.
     */
    setLocal(current);

    listeners.add(setLocal);
    return () => {
      listeners.delete(setLocal);
    };
  }, []);

  return { theme, setTheme, toggleTheme, isDark: theme === 'dark' };
}
