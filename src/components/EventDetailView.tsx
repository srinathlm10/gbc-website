import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  Download,
  MapPin,
  Monitor,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { Lightbox } from '@/components/Lightbox';
import { SEO } from '@/components/SEO';
import { Section } from '@/components/Section';
import { SpeakerCard } from '@/components/SpeakerCard';
import { SponsorLogo } from '@/components/SponsorLogo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  getGalleryForEvent,
  getSpeakersForEvent,
  getSponsorsForEvent,
} from '@/lib/selectors';
import { formatDate, formatDateRange, isToken, ordinal } from '@/lib/utils';
import { EVENT_FORMAT_LABELS, EVENT_TYPE_LABELS, type Event } from '@/types';

/*
 * ONE detail view, shared by /events/:slug and /archive/:slug.
 *
 * The two pages are the same object at different points in its life, so they
 * are the same component branching on status rather than two files that drift
 * apart the first time someone edits only one of them.
 *
 * Every section below the meta row is conditional. Nothing renders a heading
 * over empty content, and nothing announces that it is empty. A section with
 * no data simply is not there.
 */

interface EventDetailViewProps {
  event: Event;
}

export function EventDetailView({ event }: EventDetailViewProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const isUpcoming = event.status === 'upcoming';
  const speakers = getSpeakersForEvent(event);
  const partners = getSponsorsForEvent(event);
  const photos = isUpcoming ? [] : getGalleryForEvent(event.id);

  const body = isUpcoming ? event.description : event.recap;

  const registrationOpen =
    isUpcoming &&
    event.registrationUrl !== null &&
    !isToken(event.registrationUrl) &&
    (event.registrationDeadline === null ||
      new Date(event.registrationDeadline + 'T23:59:59') >= new Date());

  const backHref = isUpcoming ? '/events' : '/archive';
  const backLabel = isUpcoming ? 'All events' : 'All activities';

  return (
    <>
      <SEO title={event.title + ' | Grapevine'} description={event.summary} />

      {/* Full width cover. Fixed 16:9 so a real photo cannot shift the page. */}
      <ImagePlaceholder
        ratio="16:9"
        src={event.coverImage}
        label={event.title + ', event cover'}
        className="max-h-[60vh] w-full border-x-0 border-t-0"
      />

      <Section>
        <div className="mx-auto max-w-3xl">
          <Link
            to={backHref}
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {backLabel}
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{EVENT_TYPE_LABELS[event.type]}</Badge>
            {!isUpcoming && <Badge variant="outline">{event.academicYear}</Badge>}
          </div>

          <h1 className="mt-5 text-display-lg">{event.title}</h1>

          {/*
            Meta row wraps on narrow screens instead of using separators that
            would strand a lone bullet at the start of a line.
          */}
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-muted-foreground">
            <li className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
              {formatDateRange(event.startDate, event.endDate)}
            </li>
            {event.time && (
              <li className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                {event.time}
              </li>
            )}
            {event.venue && (
              <li className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                {event.venue}
              </li>
            )}
            <li className="inline-flex items-center gap-2">
              <Monitor className="h-4 w-4 shrink-0" aria-hidden="true" />
              {EVENT_FORMAT_LABELS[event.format]}
            </li>
            {/* Headcount only when a real number was recorded. */}
            {!isUpcoming && event.participantCount !== null && (
              <li className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                {event.participantCount} participants
              </li>
            )}
          </ul>

          {/* Registration, upcoming events only. */}
          {registrationOpen && (
            <div className="mt-8 flex flex-col gap-2">
              <Button
                asChild
                variant="accent"
                size="lg"
                className="w-full sm:w-auto sm:self-start"
              >
                <a
                  href={event.registrationUrl as string}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Register
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              {event.registrationDeadline && (
                <p className="text-sm text-muted-foreground">
                  Registrations close on {formatDate(event.registrationDeadline)}
                </p>
              )}
            </div>
          )}

          {/* About the Event, or What Happened. */}
          {body.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-2xl font-semibold">
                {isUpcoming ? 'About the Event' : 'What Happened'}
              </h2>
              <div className="mt-5 flex flex-col gap-4">
                {body.map((paragraph, index) => (
                  <p key={index} className="leading-relaxed text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Speakers. */}
          {speakers.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-2xl font-semibold">
                {isUpcoming ? 'Speakers' : 'Speakers and Guests'}
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {speakers.map((speaker) => (
                  <SpeakerCard key={speaker.id} speaker={speaker} />
                ))}
              </div>
            </div>
          )}

          {/* Agenda. */}
          {event.agenda.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-2xl font-semibold">Agenda</h2>
              <ol className="mt-6 flex flex-col">
                {event.agenda.map((item, index) => (
                  <li
                    key={index}
                    className="flex flex-col gap-1 border-b border-border py-4 last:border-0 sm:flex-row sm:gap-6"
                  >
                    <span className="shrink-0 font-medium text-accent sm:w-32">
                      {item.time}
                    </span>
                    <span className="text-muted-foreground">{item.activity}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Prizes, competitions only. */}
          {event.prizes.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-2xl font-semibold">Prizes</h2>
              <ol className="mt-6 grid gap-3 sm:grid-cols-3">
                {event.prizes.map((prize, index) => (
                  <li
                    key={index}
                    className="flex flex-col gap-1 rounded-lg border border-border bg-card p-5"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                      {ordinal(index + 1)}
                    </span>
                    <span className="text-sm text-muted-foreground">{prize}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Winners, completed competitions only. */}
          {event.winners.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-2xl font-semibold">Winners</h2>
              <ol className="mt-6 flex flex-col gap-3">
                {event.winners.map((winner) => (
                  <li
                    key={winner.position}
                    className="flex flex-col gap-1 rounded-lg border border-border bg-card p-5 sm:flex-row sm:items-baseline sm:gap-5"
                  >
                    <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-accent sm:w-14">
                      {ordinal(winner.position)}
                    </span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="font-display text-lg font-semibold">
                        {winner.name}
                      </span>
                      {winner.detail && (
                        <span className="text-sm text-muted-foreground">
                          {winner.detail}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Moments, completed events with photographs only. */}
          {photos.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-2xl font-semibold">Moments</h2>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {photos.slice(0, 6).map((image, index) => (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="overflow-hidden rounded-md transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <ImagePlaceholder
                      ratio="4:3"
                      src={image.src}
                      label={image.caption}
                      className="w-full"
                    />
                    <span className="sr-only">{image.caption}</span>
                  </button>
                ))}
              </div>

              <Link
                to="/archive/gallery"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
              >
                See all photos
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}

          {/* Resources. */}
          {event.resourceUrl && !isToken(event.resourceUrl) && (
            <div className="mt-12">
              <h2 className="font-display text-2xl font-semibold">Resources</h2>
              <Button asChild variant="outline" className="mt-6 w-full sm:w-auto">
                <a href={event.resourceUrl} target="_blank" rel="noreferrer noopener">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download problem statement (PDF)
                </a>
              </Button>
            </div>
          )}

          {/* Event Partners. */}
          {partners.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-2xl font-semibold">Event Partners</h2>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {partners.map((sponsor) => (
                  <SponsorLogo key={sponsor.id} sponsor={sponsor} />
                ))}
              </div>
            </div>
          )}
        </div>
      </Section>

      <Lightbox
        images={photos.slice(0, 6)}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />
    </>
  );
}
