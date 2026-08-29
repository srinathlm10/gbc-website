import { Link } from 'react-router-dom';

import { Logo } from '@/components/Logo';
import { CLUB, TOKENS } from '@/data/club';
import { cn, isToken } from '@/lib/utils';

/*
 * An unfilled token such as [INSTAGRAM_URL] must never become a real href, or
 * the site ships links that go nowhere. Where a token is still unresolved the
 * value renders as plain text instead of an anchor.
 */
function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  if (isToken(href)) {
    return <span className={className}>{children}</span>;
  }
  return (
    <a href={href} target="_blank" rel="noreferrer noopener" className={className}>
      {children}
    </a>
  );
}

const linkClass =
  'text-sm text-panel-foreground/70 transition-colors hover:text-panel-foreground';

export function Footer() {
  const emailHref = isToken(TOKENS.email) ? TOKENS.email : 'mailto:' + TOKENS.email;

  return (
    <footer className="mt-auto border-t border-border bg-panel text-panel-foreground">
      <div className="container grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {/* Column 1: identity */}
        <div className="flex flex-col gap-4 lg:pr-8">
          <Logo inverted />
          <p className="max-w-[32ch] text-sm leading-relaxed text-panel-foreground/70">
            {CLUB.shortDescription}
          </p>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-panel-foreground/50">
            Explore
          </h2>
          <ul className="flex flex-col gap-2.5">
            <li>
              <Link to="/" className={linkClass}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className={linkClass}>
                About
              </Link>
            </li>
            <li>
              <Link to="/events" className={linkClass}>
                Events
              </Link>
            </li>
            <li>
              <Link to="/archive" className={linkClass}>
                Archive
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-panel-foreground/50">
            More
          </h2>
          <ul className="flex flex-col gap-2.5">
            <li>
              <Link to="/executive-board" className={linkClass}>
                Executive Board
              </Link>
            </li>
            <li>
              <Link to="/sponsors" className={linkClass}>
                Sponsors
              </Link>
            </li>
            <li>
              <Link to="/contact" className={linkClass}>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-panel-foreground/50">
            Connect
          </h2>
          <ul className="flex flex-col gap-2.5">
            <li>
              {isToken(TOKENS.email) ? (
                <span className={cn(linkClass, 'break-all')}>{TOKENS.email}</span>
              ) : (
                <a href={emailHref} className={cn(linkClass, 'break-all')}>
                  {TOKENS.email}
                </a>
              )}
            </li>
            <li>
              <ExternalLink href={TOKENS.instagramUrl} className={linkClass}>
                Instagram
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={TOKENS.linkedinUrl} className={linkClass}>
                LinkedIn
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={TOKENS.xUrl} className={linkClass}>
                X
              </ExternalLink>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-panel-foreground/15">
        <div className="container flex flex-col gap-2 py-6 text-xs text-panel-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Grapevine, School of Management, NIT Rourkela.</p>
          <p>Built by the Grapevine team.</p>
        </div>
      </div>
    </footer>
  );
}
