import { CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';

import { Instagram } from '@/components/BrandIcons';
import { EmptyState } from '@/components/EmptyState';
import { EventCard } from '@/components/EventCard';
import { PageHeader } from '@/components/PageHeader';
import { SEO } from '@/components/SEO';
import { Section } from '@/components/Section';
import { Button } from '@/components/ui/button';
import { TOKENS } from '@/data/club';
import { getUpcomingEvents } from '@/lib/selectors';
import { isToken } from '@/lib/utils';

export default function Events() {
  const upcoming = getUpcomingEvents();
  const instagramResolved = !isToken(TOKENS.instagramUrl);

  return (
    <>
      <SEO title="Events | Grapevine" />

      <PageHeader title="Events" subtitle="What is coming up at Grapevine." />

      <Section>
        {upcoming.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {upcoming.map((event) => (
              <EventCard key={event.id} event={event} variant="upcoming" />
            ))}
          </div>
        ) : (
          /*
           * The seeded default. Nothing is scheduled, so rather than an empty
           * grid the page points at the two places worth going instead.
           */
          <EmptyState
            icon={CalendarDays}
            heading="Nothing scheduled at the moment"
            body="We are between activities right now. Our next event will be announced on Instagram. In the meantime, our archive has everything we have run so far."
            actions={
              <>
                {instagramResolved && (
                  <Button asChild variant="accent" className="w-full xs:w-auto">
                    <a
                      href={TOKENS.instagramUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      <Instagram className="h-4 w-4" />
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
      </Section>
    </>
  );
}
