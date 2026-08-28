/*
 * Grapevine content types.
 *
 * This file is the single source of truth for the shape of every piece of
 * content on the site. If you add a field here, TypeScript will tell you
 * exactly which data files and components need updating.
 *
 * Nothing here talks to a server. All content is authored by hand in the
 * files under src/data/.
 */

export type EventStatus = 'upcoming' | 'completed' | 'cancelled';
export type EventType = 'speaker_session' | 'competition' | 'workshop' | 'panel' | 'other';
export type EventFormat = 'offline' | 'online' | 'hybrid';
export type Vertical = 'sponsorship' | 'events' | 'content' | 'design' | 'operations' | 'technology';
export type SponsorTier = 'title' | 'event' | 'knowledge' | 'media';

export interface Speaker {
  id: string;
  name: string;
  designation: string;
  company: string;
  photo: string | null;
  linkedin: string | null;
}

export interface AgendaItem {
  time: string;
  activity: string;
}

export interface Winner {
  position: number;
  name: string;
  detail?: string;
}

export interface GalleryImage {
  id: string;
  eventId: string;
  src: string | null;
  caption: string;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  status: EventStatus;
  type: EventType;
  format: EventFormat;
  academicYear: string;        // '2025-26'
  startDate: string;           // ISO 'YYYY-MM-DD'
  endDate: string | null;
  time: string | null;
  venue: string | null;
  coverImage: string | null;
  summary: string;             // 15 to 20 words, used on cards
  description: string[];       // paragraphs, upcoming events
  recap: string[];             // paragraphs, completed events
  registrationUrl: string | null;
  registrationDeadline: string | null;
  participantCount: number | null;
  speakerIds: string[];
  agenda: AgendaItem[];
  prizes: string[];
  winners: Winner[];
  resourceUrl: string | null;
  sponsorIds: string[];
  isPublished: boolean;
}

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  vertical: Vertical | null;   // null for office bearers
  batch: string;               // 'MBA 2025-27'
  photo: string | null;
  linkedin: string | null;
  academicYear: string;
  isCore: boolean;
  displayOrder: number;
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string | null;
  website: string | null;
  tier: SponsorTier;
  academicYear: string;
  isVisible: boolean;
}

/*
 * A single figure in a stats strip, on the Home page or the Sponsors page.
 *
 * value is a number when the figure is known, and StatCounter counts up to it
 * from zero. value can also be a string, which renders exactly as written and
 * is never animated, so an unfilled [XX] token still works.
 */
export interface Stat {
  value: number | string;
  label: string;
  /** Rendered tight against the number, for example the plus in '27+'. */
  suffix?: string;
  /**
   * False marks a figure nobody has checked against records yet. It does not
   * change what renders. It exists so the unverified figures can be listed
   * before launch with a single search for 'verified: false'.
   */
  verified: boolean;
}

/* Display labels. Keep these in sync with the union types above. */

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  speaker_session: 'Speaker Session',
  competition: 'Competition',
  workshop: 'Workshop',
  panel: 'Panel',
  other: 'Event',
};

export const EVENT_FORMAT_LABELS: Record<EventFormat, string> = {
  offline: 'Offline',
  online: 'Online',
  hybrid: 'Hybrid',
};

export const VERTICAL_LABELS: Record<Vertical, string> = {
  sponsorship: 'Sponsorship',
  events: 'Events',
  content: 'Content',
  design: 'Design',
  operations: 'Operations',
  technology: 'Technology',
};

export const SPONSOR_TIER_LABELS: Record<SponsorTier, string> = {
  title: 'Title Partner',
  event: 'Event Partner',
  knowledge: 'Knowledge Partner',
  media: 'Media Partner',
};

/* Fixed display order for the vertical groups on the Executive Board page. */
export const VERTICAL_ORDER: Vertical[] = [
  'sponsorship',
  'events',
  'content',
  'design',
  'operations',
  'technology',
];
