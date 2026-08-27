import { useEffect } from 'react';

/*
 * Per route document head management.
 *
 * Written by hand against the DOM rather than pulling in a helmet library,
 * since the whole need is a title and four meta tags. Values are restored on
 * unmount so navigating away cannot leave a stale description behind.
 *
 * NOTE ON A STATIC SITE: this runs after React mounts, so it drives what a
 * user sees in the tab and what most social scrapers read. The defaults baked
 * into index.html are the fallback for anything that does not execute
 * JavaScript at all.
 */

const DEFAULT_DESCRIPTION =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis.';

const DEFAULT_OG_IMAGE = '/images/og/default-og.jpg';

interface SEOProps {
  /** Full document title, for example 'About | Grapevine'. */
  title: string;
  description?: string;
  /** Absolute or root relative path to the share image. */
  image?: string;
}

function setMeta(selector: string, attribute: string, value: string): string | null {
  const element = document.head.querySelector(selector);
  if (!element) return null;
  const previous = element.getAttribute(attribute);
  element.setAttribute(attribute, value);
  return previous;
}

export function SEO({ title, description = DEFAULT_DESCRIPTION, image = DEFAULT_OG_IMAGE }: SEOProps) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const previous = {
      description: setMeta('meta[name="description"]', 'content', description),
      ogTitle: setMeta('meta[property="og:title"]', 'content', title),
      ogDescription: setMeta('meta[property="og:description"]', 'content', description),
      ogImage: setMeta('meta[property="og:image"]', 'content', image),
    };

    return () => {
      document.title = previousTitle;
      if (previous.description !== null)
        setMeta('meta[name="description"]', 'content', previous.description);
      if (previous.ogTitle !== null)
        setMeta('meta[property="og:title"]', 'content', previous.ogTitle);
      if (previous.ogDescription !== null)
        setMeta('meta[property="og:description"]', 'content', previous.ogDescription);
      if (previous.ogImage !== null)
        setMeta('meta[property="og:image"]', 'content', previous.ogImage);
    };
  }, [title, description, image]);

  return null;
}
