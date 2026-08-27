import { Link } from 'react-router-dom';

import { SEO } from '@/components/SEO';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found | Grapevine" />

      <div className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-display-lg">Page not found</h1>
        <p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">
          That page does not exist, or it may have moved.
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 xs:w-auto xs:flex-row">
          <Button asChild variant="accent" className="w-full xs:w-auto">
            <Link to="/">Back to Home</Link>
          </Button>
          <Button asChild variant="outline" className="w-full xs:w-auto">
            <Link to="/archive">Browse Archive</Link>
          </Button>
        </div>
      </div>
    </>
  );
}
