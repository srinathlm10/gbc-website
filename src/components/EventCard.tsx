import { ArrowRight, CalendarDays, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { Badge } from '@/components/ui/badge';
import { formatDate, formatDateRange } from '@/lib/utils';
import { EVENT_FORMAT_LABELS, EVENT_TYPE_LABELS, type Event } from '@/types';

/*
 * One card for one event, in two variants.
 *
 *   upcoming   links to /events/:slug, shows format, venue and registration
 *   archived   links to /archive/:slug, shows the academic year and headcount
 *
 * The whole card is a single link. The arrow is decorative rather than a
 * second tap target, which matters on touch where two nested links inside one
 * card are easy to hit by accident.
 */

interface EventCardProps {
  event: Event;
  variant: 'upcoming' | 'archived';
}

export function EventCard({ event, variant }: EventCardProps) {
  const href =
    variant === 'upcoming' ? '/events/' + event.slug : '/archive/' + event.slug;

  /* Registration is open only while a deadline exists and has not passed. */
  const registrationOpen =
    variant === 'upcoming' &&
    event.registrationUrl !== null &&
    (event.registrationDeadline === null ||
      new Date(event.registrationDeadline + 'T23:59:59') >= new Date());

  return (
    <Link
      to={href}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-foreground/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <ImagePlaceholder
        ratio="16:9"
        src={event.coverImage}
        label={event.title}
        className="w-full"
      />

      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{EVENT_TYPE_LABELS[event.type]}</Badge>
          {variant === 'archived' && (
            <Badge variant="outline">{event.academicYear}</Badge>
          )}
          {registrationOpen && <Badge variant="open">Registrations Open</Badge>}
          {variant === 'upcoming' && !registrationOpen && (
            <Badge variant="closed">Registrations Closed</Badge>
          )}
        </div>

        <h3 className="font-display text-lg font-semibold leading-snug transition-colors group-hover:text-accent sm:text-xl">
          {event.title}
        </h3>

        {/*
          The meta row wraps rather than truncating. On a 375px phone a long
          venue name would otherwise be cut mid word.
        */}
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
          <li className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {variant === 'archived'
                ? formatDateRange(event.startDate, event.endDate)
                : formatDate(event.startDate)}
            </span>
          </li>

          {variant === 'upcoming' && event.venue && (
            <li className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {EVENT_FORMAT_LABELS[event.format]}, {event.venue}
              </span>
            </li>
          )}

          {/* Headcount renders only when a real number exists. */}
          {variant === 'archived' && event.participantCount !== null && (
            <li className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{event.participantCount} participants</span>
            </li>
          )}
        </ul>

        <p className="text-sm leading-relaxed text-muted-foreground">{event.summary}</p>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-accent">
          {variant === 'upcoming' ? 'View Details' : 'Read More'}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
