import { ArrowRight, Images } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { EmptyState } from '@/components/EmptyState';
import { EventCard } from '@/components/EventCard';
import { FilterTabs, type FilterOption } from '@/components/FilterTabs';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { PageHeader } from '@/components/PageHeader';
import { SEO } from '@/components/SEO';
import { Section } from '@/components/Section';
import { Button } from '@/components/ui/button';
import { getAcademicYears, getCompletedEvents } from '@/lib/selectors';
import type { EventType } from '@/types';

const ALL = 'all';

/* Only the four types the club actually runs get a filter pill. */
const TYPE_OPTIONS: FilterOption[] = [
  { value: ALL, label: 'All' },
  { value: 'speaker_session', label: 'Speaker Sessions' },
  { value: 'competition', label: 'Competitions' },
  { value: 'workshop', label: 'Workshops' },
  { value: 'panel', label: 'Panels' },
];

export default function Archive() {
  const [year, setYear] = useState<string>(ALL);
  const [type, setType] = useState<string>(ALL);

  const allEvents = getCompletedEvents();
  const years = getAcademicYears();

  const yearOptions: FilterOption[] = [
    { value: ALL, label: 'All' },
    ...years.map((value) => ({ value, label: value })),
  ];

  /* Both filters combine. Recomputed only when a filter actually changes. */
  const filtered = useMemo(
    () =>
      allEvents.filter((event) => {
        const yearMatch = year === ALL || event.academicYear === year;
        const typeMatch = type === ALL || event.type === (type as EventType);
        return yearMatch && typeMatch;
      }),
    [allEvents, year, type],
  );

  const filtersActive = year !== ALL || type !== ALL;

  const clearFilters = () => {
    setYear(ALL);
    setType(ALL);
  };

  return (
    <>
      <SEO title="Archive | Grapevine" />

      <PageHeader
        title="Archive"
        subtitle="Everything Grapevine has run, session by session."
      />

      <Section>
        {/*
          Two filter rows, each labelled. They stack on mobile and sit side by
          side from lg, where there is room for both without crowding.
        */}
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
          {years.length > 1 && (
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Year
              </span>
              <FilterTabs
                label="Filter by academic year"
                options={yearOptions}
                value={year}
                onChange={setYear}
              />
            </div>
          )}

          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Type
            </span>
            <FilterTabs
              label="Filter by activity type"
              options={TYPE_OPTIONS}
              value={type}
              onChange={setType}
            />
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {/*
            The gallery entry sits as the first grid item so it reads as part
            of the archive rather than as a banner above it. It is pinned
            regardless of filters, since the gallery spans every year.
          */}
          <Link
            to="/archive/gallery"
            className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-secondary/40 transition-colors hover:border-foreground/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <ImagePlaceholder
              ratio="4:3"
              label="Gallery collage"
              src={null}
              className="w-full border-x-0 border-t-0"
            />
            <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
              <Images className="h-5 w-5 text-accent" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold transition-colors group-hover:text-accent sm:text-xl">
                Photo Gallery
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Images from across our events.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-accent">
                View Gallery
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>

          {filtered.map((event) => (
            <EventCard key={event.id} event={event} variant="archived" />
          ))}
        </div>

        {/* Shown when the filters exclude everything. */}
        {filtered.length === 0 && (
          <EmptyState
            className="mt-8"
            heading="No activities in this selection"
            body="Try a different year or category."
            actions={
              filtersActive ? (
                <Button variant="outline" onClick={clearFilters} className="w-full xs:w-auto">
                  Clear filters
                </Button>
              ) : undefined
            }
          />
        )}
      </Section>
    </>
  );
}
