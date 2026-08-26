/*
 * EVENTS
 * ======
 *
 * This one array is the single source of truth for everything the club runs.
 * Nothing else needs editing when an event moves through its life cycle.
 *
 *   status: 'upcoming'   shows on /events
 *   status: 'completed'  shows on /archive
 *   status: 'cancelled'  shows nowhere
 *
 * HOW TO ADD A NEW EVENT
 *
 * Copy the worked example below, paste it into the events array, and edit it.
 * Every field must be present. Use null for anything that does not apply yet.
 *
 *   {
 *     id: 'ev-2026-01',
 *     title: 'Reading the Balance Sheet',
 *     slug: 'reading-the-balance-sheet',
 *     status: 'upcoming',
 *     type: 'workshop',
 *     format: 'offline',
 *     academicYear: '2025-26',
 *     startDate: '2026-03-14',
 *     endDate: null,
 *     time: '4:00 PM to 6:00 PM',
 *     venue: 'Seminar Hall, School of Management',
 *     coverImage: '/images/events/balance-sheet.jpg',
 *     summary: 'A hands-on session on reading company financials and spotting what the numbers hide.',
 *     description: [
 *       'First paragraph about the event.',
 *       'Second paragraph about the event.',
 *     ],
 *     recap: [],
 *     registrationUrl: 'https://forms.gle/example',
 *     registrationDeadline: '2026-03-12',
 *     participantCount: null,
 *     speakerIds: ['sp-01'],
 *     agenda: [
 *       { time: '4:00 PM', activity: 'Introduction' },
 *       { time: '4:30 PM', activity: 'Working through a live balance sheet' },
 *     ],
 *     prizes: [],
 *     winners: [],
 *     resourceUrl: null,
 *     sponsorIds: [],
 *     isPublished: true,
 *   },
 *
 * HOW TO FLIP AN EVENT FROM UPCOMING TO COMPLETED
 *
 *   1. Change status from 'upcoming' to 'completed'.
 *   2. Fill the recap array with two or three paragraphs on what happened.
 *   3. Set participantCount, but only if you have a real headcount. Leave it
 *      null otherwise and the participants line simply does not render.
 *   4. Set registrationUrl and registrationDeadline to null.
 *   5. For a competition, fill the winners array.
 *   6. Add photographs in src/data/gallery.ts using this event id.
 *
 * The event moves from /events to /archive on its own. Nothing else to do.
 *
 * FIELD NOTES
 *
 *   slug             lowercase, hyphens only, must be unique. It becomes the URL.
 *   startDate        ISO format, YYYY-MM-DD. Sorting depends on this.
 *   summary          15 to 20 words. This is the line shown on cards.
 *   description      used for upcoming events, under About the Event.
 *   recap            used for completed events, under What Happened.
 *   coverImage       null renders a placeholder block. Never point at a
 *                    file that does not exist.
 *   isPublished      set to false to hide a draft from the site entirely.
 */

import type { Event } from '@/types';

export const events: Event[] = [
  /* ---------------------------------------------------------------- */
  /* Session 2025-26                                                   */
  /* ---------------------------------------------------------------- */

  /*
   * No upcoming events are seeded. The /events page therefore shows its
   * empty state, which is the correct default until something is scheduled.
   * Add an entry with status 'upcoming' and it appears automatically.
   */

  {
    id: 'ev-2025-02',
    title: '[EVENT TITLE: speaker session]',
    slug: 'placeholder-speaker-session-2025',
    status: 'completed',
    type: 'speaker_session',
    format: 'offline',
    academicYear: '2025-26',
    startDate: '2025-10-18',
    endDate: null,
    time: '5:00 PM to 6:30 PM',
    venue: '[VENUE]',
    coverImage: null,
    summary:
      'A practitioner walked the cohort through how real business decisions get made under uncertainty.',
    description: [],
    recap: [
      '[PLACEHOLDER RECAP PARAGRAPH 1: what the session covered and who attended.]',
      '[PLACEHOLDER RECAP PARAGRAPH 2: the main themes the speaker returned to.]',
      '[PLACEHOLDER RECAP PARAGRAPH 3: what the audience took away, and how the discussion closed.]',
    ],
    registrationUrl: null,
    registrationDeadline: null,
    participantCount: null,
    speakerIds: ['sp-01'],
    agenda: [],
    prizes: [],
    winners: [],
    resourceUrl: null,
    sponsorIds: [],
    isPublished: true,
  },
  {
    id: 'ev-2025-01',
    title: '[EVENT TITLE: case competition]',
    slug: 'placeholder-case-competition-2025',
    status: 'completed',
    type: 'competition',
    format: 'offline',
    academicYear: '2025-26',
    startDate: '2025-09-06',
    endDate: '2025-09-07',
    time: '9:00 AM onwards',
    venue: '[VENUE]',
    coverImage: null,
    summary:
      'Teams worked a live business problem across two rounds and defended their recommendations to a panel.',
    description: [],
    recap: [
      '[PLACEHOLDER RECAP PARAGRAPH 1: the problem statement and the format of the rounds.]',
      '[PLACEHOLDER RECAP PARAGRAPH 2: how the teams approached it and what the judges looked for.]',
    ],
    registrationUrl: null,
    registrationDeadline: null,
    participantCount: null,
    speakerIds: [],
    agenda: [],
    prizes: [],
    winners: [
      { position: 1, name: '[WINNING TEAM]', detail: '[TEAM MEMBERS]' },
      { position: 2, name: '[RUNNER UP TEAM]', detail: '[TEAM MEMBERS]' },
      { position: 3, name: '[THIRD PLACE TEAM]', detail: '[TEAM MEMBERS]' },
    ],
    resourceUrl: null,
    sponsorIds: [],
    isPublished: true,
  },

  /* ---------------------------------------------------------------- */
  /* Session 2024-25                                                   */
  /* ---------------------------------------------------------------- */

  {
    id: 'ev-2024-02',
    title: '[EVENT TITLE: workshop]',
    slug: 'placeholder-workshop-2024',
    status: 'completed',
    type: 'workshop',
    format: 'offline',
    academicYear: '2024-25',
    startDate: '2025-02-21',
    endDate: null,
    time: '2:00 PM to 5:00 PM',
    venue: '[VENUE]',
    coverImage: null,
    summary:
      'A hands-on afternoon building practical capability in a tool the cohort uses every week.',
    description: [],
    recap: [
      '[PLACEHOLDER RECAP PARAGRAPH 1: what was taught and how the session was structured.]',
      '[PLACEHOLDER RECAP PARAGRAPH 2: what participants built or practised during the workshop.]',
    ],
    registrationUrl: null,
    registrationDeadline: null,
    participantCount: null,
    speakerIds: ['sp-02'],
    agenda: [
      { time: '2:00 PM', activity: '[PLACEHOLDER AGENDA ITEM]' },
      { time: '3:15 PM', activity: '[PLACEHOLDER AGENDA ITEM]' },
      { time: '4:30 PM', activity: '[PLACEHOLDER AGENDA ITEM]' },
    ],
    prizes: [],
    winners: [],
    resourceUrl: null,
    sponsorIds: [],
    isPublished: true,
  },
  {
    id: 'ev-2024-01',
    title: '[EVENT TITLE: panel discussion]',
    slug: 'placeholder-panel-2024',
    status: 'completed',
    type: 'panel',
    format: 'hybrid',
    academicYear: '2024-25',
    startDate: '2024-11-09',
    endDate: null,
    time: '6:00 PM to 7:30 PM',
    venue: '[VENUE]',
    coverImage: null,
    summary:
      'Three practitioners disagreed productively about where the industry is heading over the next decade.',
    description: [],
    recap: [
      '[PLACEHOLDER RECAP PARAGRAPH 1: the question the panel was convened around.]',
      '[PLACEHOLDER RECAP PARAGRAPH 2: where the panellists diverged and what that revealed.]',
    ],
    registrationUrl: null,
    registrationDeadline: null,
    participantCount: null,
    speakerIds: ['sp-01', 'sp-02', 'sp-03'],
    agenda: [],
    prizes: [],
    winners: [],
    resourceUrl: null,
    sponsorIds: [],
    isPublished: true,
  },
];
