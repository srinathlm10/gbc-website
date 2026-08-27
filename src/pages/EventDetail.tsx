import { Navigate, useParams } from 'react-router-dom';

import { EventDetailView } from '@/components/EventDetailView';
import { getEventBySlug } from '@/lib/selectors';

/*
 * /events/:slug
 *
 * An unknown slug falls through to the 404. A slug that exists but has already
 * happened redirects to its archive page rather than 404ing, so links shared
 * before an event stay good afterwards.
 */
export default function EventDetail() {
  const { slug } = useParams<{ slug: string }>();
  const event = slug ? getEventBySlug(slug) : undefined;

  if (!event) return <Navigate to="/404" replace />;

  if (event.status === 'completed') {
    return <Navigate to={'/archive/' + event.slug} replace />;
  }

  /* Cancelled events are not published anywhere. */
  if (event.status === 'cancelled') return <Navigate to="/404" replace />;

  return <EventDetailView event={event} />;
}
