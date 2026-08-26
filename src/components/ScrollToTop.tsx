import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/*
 * React Router keeps the scroll position across navigations, which means
 * clicking through to a detail page can land you halfway down it. Reset to the
 * top on every route change, unless the user has asked for reduced motion, in
 * which case jump rather than animate.
 */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  }, [pathname]);

  return null;
}
