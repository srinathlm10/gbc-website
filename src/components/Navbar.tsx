import { Menu } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

/* One list drives both the desktop bar and the mobile overlay, so they cannot drift. */
export const NAV_LINKS: { label: string; to: string }[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Events', to: '/events' },
  { label: 'Archive', to: '/archive' },
  { label: 'Executive Board', to: '/executive-board' },
  { label: 'Sponsors', to: '/sponsors' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  /* Close the mobile overlay whenever the route changes. */
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  /* Add a hairline border once the page has scrolled off the top. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full bg-background/90 backdrop-blur transition-shadow',
        scrolled && 'border-b border-border',
      )}
    >
      <nav
        aria-label="Primary"
        className="container flex h-20 items-center justify-between gap-6"
      >
        <Link to="/" className="shrink-0" aria-label="Grapevine, home">
          <Logo />
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative py-1 text-sm font-medium transition-colors hover:text-accent',
                    isActive ? 'text-accent' : 'text-foreground/75',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute -bottom-0.5 left-0 h-px w-full bg-accent transition-opacity',
                        isActive ? 'opacity-100' : 'opacity-0',
                      )}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/*
          The theme toggle sits OUTSIDE the mobile menu, next to the hamburger,
          so switching theme on a phone does not mean opening a full screen
          overlay first. It is a one tap control either way.
        */}
        <div className="flex items-center gap-1">
          <ThemeToggle />

          {/* Mobile navigation */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </SheetTrigger>
            <SheetContent side="full" className="flex flex-col bg-background">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="container flex h-20 items-center">
                <Logo />
              </div>
              <ul className="container flex flex-1 flex-col justify-center gap-1 pb-20">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        cn(
                          'block py-3 font-display text-3xl font-semibold transition-colors',
                          isActive ? 'text-accent' : 'text-foreground hover:text-accent',
                        )
                      }
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
