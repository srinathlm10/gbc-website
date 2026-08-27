import { Component, type ReactNode } from 'react';

import { Button } from '@/components/ui/button';

/*
 * WHY THIS EXISTS
 *
 * Code splitting means each page arrives as its own file, fetched when someone
 * navigates to it. That fetch can fail, and the most likely cause is mundane:
 * the club pushes a change, Netlify deploys new filenames, and a visitor whose
 * browser is holding the previous index.html asks for a chunk that no longer
 * exists.
 *
 * That case is worse than a plain 404 here, because public/_redirects sends
 * every unmatched path to index.html with status 200. A missing chunk therefore
 * comes back as an HTML page, the import fails to parse, and React unmounts.
 * Without a boundary the whole site goes blank, navigation included.
 *
 * This boundary catches that and offers the fix that actually works, a reload,
 * which fetches the current index.html and the filenames that go with it.
 *
 * Only rendering errors are caught. A boundary cannot catch errors inside event
 * handlers or async callbacks, so this is not a general safety net.
 */

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class RouteErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    /* Left visible in the console so a real bug is still debuggable. */
    console.error('Route failed to render:', error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <h1 className="font-display text-2xl font-semibold sm:text-3xl">
          This page did not load
        </h1>
        <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">
          Something went wrong while loading this page. Reloading usually fixes
          it, particularly if the site was updated while you were browsing.
        </p>
        <Button
          variant="accent"
          className="mt-8 w-full xs:w-auto"
          onClick={() => window.location.reload()}
        >
          Reload the page
        </Button>
      </div>
    );
  }
}
