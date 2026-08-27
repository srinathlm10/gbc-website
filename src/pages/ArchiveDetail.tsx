import { Navigate, useParams } from 'react-router-dom';

import { EventDetailView } from '@/components/EventDetailView';
import { getEventBySlug } from '@/lib/selectors';

/*
 * /archive/:slug
 *
 * The mirror of EventDetail. An event that has not happened yet redirects
 * forward to its live events page instead of showing an empty recap.
 */
export default function ArchiveDetail() {
  const { slug } = useParams<{ slug: string }>();
  const event = slug ? getEventBySlug(slug) : undefined;

  if (!event) return <Navigate to="/404" replace />;

  if (event.status === 'upcoming') {
    return <Navigate to={'/events/' + event.slug} replace />;
  }

  if (event.status === 'cancelled') return <Navigate to="/404" replace />;

  return <EventDetailView event={event} />;
}
