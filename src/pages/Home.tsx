import {
  ArrowRight,
  Building2,
  CalendarDays,
  Mic,
  Trophy,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { BoardMemberCard } from '@/components/BoardMemberCard';
import { Instagram } from '@/components/BrandIcons';
import { EmptyState } from '@/components/EmptyState';
import { EventCard } from '@/components/EventCard';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { SEO } from '@/components/SEO';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { StatCounter } from '@/components/StatCounter';
import { Button } from '@/components/ui/button';
import { CLUB, STATS, TOKENS, WHAT_WE_DO } from '@/data/club';
import { getCompletedEvents, getCoreBoardByYear, getUpcomingEvents } from '@/lib/selectors';
import { isToken } from '@/lib/utils';

/* Maps the icon names in club.ts onto real lucide components. */
const ICONS: Record<string, LucideIcon> = {
  Mic,
  Trophy,
  Wrench,
  Building2,
};

export default function Home() {
  const upcoming = getUpcomingEvents();
  const nextUp = upcoming.length > 0 ? upcoming[0] : null;
  const recent = getCompletedEvents().slice(0, 3);
  const core = getCoreBoardByYear(CLUB.currentAcademicYear).slice(0, 4);

  const instagramResolved = !isToken(TOKENS.instagramUrl);

  return (
    <>
      <SEO title="Grapevine | Business and Management Club, SOM NIT Rourkela" />

      {/* ---------------------------------------------------------- */}
      {/* 1.1 Hero                                                    */}
      {/* ---------------------------------------------------------- */}
      {/*
        The 21:9 background is a desktop shape. At 21:9 a 375px phone would get
        a 160px tall strip, so the image is absolutely positioned behind the
        content and the section height is driven by the copy instead. The
        content always sets the height, the image only ever fills behind it.
      */}
      <section className="relative isolate overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          <ImagePlaceholder
            ratio="21:9"
            label="Hero background, campus or event wide shot"
            src={null}
            decorative
            className="h-full w-full border-0"
          />
          {/* Wash keeps the copy readable once a real photograph lands here. */}
          <div className="absolute inset-0 bg-background/75" aria-hidden="true" />
        </div>

        <div className="container flex flex-col gap-6 py-20 sm:py-24 md:py-32 lg:py-40">
          <p className="eyebrow">{CLUB.eyebrow}</p>

          <h1 className="text-display-xl">{CLUB.name}</h1>

          <p className="max-w-2xl text-lg leading-snug text-foreground/80 sm:text-xl md:text-2xl">
            {CLUB.shortDescription}
          </p>

          <p className="max-w-prose text-base leading-relaxed text-muted-foreground">
            {TOKENS.clubTagline}
          </p>

          {/* Buttons go full width on the narrowest screens, inline from xs. */}
          <div className="mt-2 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <Button asChild size="lg" variant="accent" className="w-full xs:w-auto">
              <Link to="/events">Explore Our Events</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full xs:w-auto">
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- */}
      {/* 1.2 Stats strip                                             */}
      {/* ---------------------------------------------------------- */}
      {STATS.length > 0 && (
        <Section compact className="border-b border-border bg-secondary/40">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {STATS.map((stat) => (
              <StatCounter key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </dl>
        </Section>
      )}

      {/* ---------------------------------------------------------- */}
      {/* 1.3 What We Do                                              */}
      {/* ---------------------------------------------------------- */}
      <Section>
        <SectionHeading
          title="What We Do"
          subtitle="Four ways we bring business and management to campus."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {WHAT_WE_DO.map((item) => {
            const Icon = ICONS[item.icon] ?? Building2;
            return (
              <div
                key={item.title}
                className="flex flex-col gap-3 rounded-lg border border-border bg-card p-6"
              >
                <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ---------------------------------------------------------- */}
      {/* 1.4 Next Up                                                 */}
      {/* ---------------------------------------------------------- */}
      <Section className="border-t border-border">
        <SectionHeading title="Next Up" subtitle="Our upcoming activity." />

        <div className="mt-10">
          {nextUp ? (
            /* One card, held to a readable width rather than stretched. */
            <div className="max-w-xl">
              <EventCard event={nextUp} variant="upcoming" />
            </div>
          ) : (
            <EmptyState
              icon={CalendarDays}
              heading="Nothing scheduled right now"
              body="Our next activity will be announced shortly. Follow us on Instagram for announcements, or take a look at what we have done so far."
              actions={
                <>
                  {/* Rendered only once the Instagram URL is a real address. */}
                  {instagramResolved && (
                    <Button asChild variant="accent" className="w-full xs:w-auto">
                      <a
                        href={TOKENS.instagramUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        <Instagram className="h-4 w-4" aria-hidden="true" />
                        Follow on Instagram
                      </a>
                    </Button>
                  )}
                  <Button asChild variant="outline" className="w-full xs:w-auto">
                    <Link to="/archive">Browse the Archive</Link>
                  </Button>
                </>
              }
            />
          )}
        </div>
      </Section>

      {/* ---------------------------------------------------------- */}
      {/* 1.5 Recent Activities                                       */}
      {/* ---------------------------------------------------------- */}
      {recent.length > 0 && (
        <Section className="border-t border-border">
          <SectionHeading
            title="Recent Activities"
            subtitle="A look at what we have been up to."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {recent.map((event) => (
              <EventCard key={event.id} event={event} variant="archived" />
            ))}
          </div>

          <Link
            to="/archive"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            View all activities
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Section>
      )}

      {/* ---------------------------------------------------------- */}
      {/* 1.6 Executive Board preview                                 */}
      {/* ---------------------------------------------------------- */}
      {core.length > 0 && (
        <Section className="border-t border-border">
          <SectionHeading
            title="The Team Behind Grapevine"
            subtitle="Meet the board leading the club this session."
          />

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {core.map((member) => (
              <BoardMemberCard key={member.id} member={member} />
            ))}
          </div>

          <Link
            to="/executive-board"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            Meet the full board
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Section>
      )}

      {/* ---------------------------------------------------------- */}
      {/* 1.7 Coming Soon strip                                       */}
      {/* ---------------------------------------------------------- */}
      <Section compact className="border-t border-border bg-foreground text-background">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-background/50">
            Coming Soon
          </p>
          <h2 className="text-display-md text-background">Grapevine Insights</h2>
          <p className="max-w-prose leading-relaxed text-background/70">
            Commentary, event recaps and member writing on business and management.
            Launching soon.
          </p>
        </div>
      </Section>
    </>
  );
}
