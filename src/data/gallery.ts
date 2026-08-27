/*
 * PHOTO GALLERY
 * =============
 *
 * Every photograph is tied to an event by eventId. That is what lets the
 * Moments strip on an archive detail page pull its own photos, and what lets
 * the Gallery page group images by event once there are enough of them.
 *
 * HOW TO ADD PHOTOGRAPHS
 *
 *   1. Drop the image files into public/images/gallery/.
 *   2. Add one entry per photograph, copying the worked example below.
 *   3. Set eventId to the id of an event in src/data/events.ts. It must match
 *      exactly, or the photo will not appear on that event's detail page.
 *
 *   {
 *     id: 'gal-014',
 *     eventId: 'ev-2025-02',
 *     src: '/images/gallery/speaker-session-audience.jpg',
 *     caption: 'The audience during the closing question and answer round',
 *   },
 *
 * FIELD NOTES
 *
 *   src       4:3 landscape, 1200 x 900. Use null while the real photograph is
 *             not available yet and a placeholder block renders in its place.
 *             Never point at a file that does not exist.
 *   caption   shown in the lightbox and read out by screen readers, so write
 *             something descriptive rather than 'IMG_4821'.
 *
 * LAYOUT NOTE
 *
 * The Gallery page shows a single mixed masonry grid while photographs are
 * sparse. It switches to per-event album sections automatically once three or
 * more events have images attached. Nothing needs configuring, it just changes.
 */

import type { GalleryImage } from '@/types';

export const galleryImages: GalleryImage[] = [
  /* Speaker session, 2025-26 */
  { id: 'gal-001', eventId: 'ev-2025-02', src: null, caption: 'Lorem ipsum dolor sit amet during the opening remarks' },
  { id: 'gal-002', eventId: 'ev-2025-02', src: null, caption: 'Consectetur adipiscing elit as the session got under way' },
  { id: 'gal-003', eventId: 'ev-2025-02', src: null, caption: 'Sed do eiusmod tempor incididunt ut labore' },

  /* Case competition, 2025-26 */
  { id: 'gal-004', eventId: 'ev-2025-01', src: null, caption: 'Ut enim ad minim veniam quis nostrud' },
  { id: 'gal-005', eventId: 'ev-2025-01', src: null, caption: 'Exercitation ullamco laboris nisi ut aliquip' },
  { id: 'gal-006', eventId: 'ev-2025-01', src: null, caption: 'Ex ea commodo consequat duis aute irure' },
  { id: 'gal-007', eventId: 'ev-2025-01', src: null, caption: 'Dolor in reprehenderit in voluptate velit' },

  /* Workshop, 2024-25 */
  { id: 'gal-008', eventId: 'ev-2024-02', src: null, caption: 'Esse cillum dolore eu fugiat nulla pariatur' },
  { id: 'gal-009', eventId: 'ev-2024-02', src: null, caption: 'Excepteur sint occaecat cupidatat non proident' },
  { id: 'gal-010', eventId: 'ev-2024-02', src: null, caption: 'Sunt in culpa qui officia deserunt mollit' },

  /* Panel discussion, 2024-25 */
  { id: 'gal-011', eventId: 'ev-2024-01', src: null, caption: 'Anim id est laborum sed ut perspiciatis' },
  { id: 'gal-012', eventId: 'ev-2024-01', src: null, caption: 'Unde omnis iste natus error sit voluptatem' },
];
