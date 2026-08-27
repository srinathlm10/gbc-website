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
 * ALL PROSE BELOW IS LOREM IPSUM. Titles, venues, summaries and recaps are
 * placeholder Latin so the cards and detail pages can be reviewed at realistic
 * text volume. Dates are real ISO dates because the sorting and the year
 * filters need to actually work. Participant counts are left null rather than
 * invented, because a fabricated headcount is the kind of number that survives
 * review and ships.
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
    title: 'Consectetur Adipiscing Elit',
    slug: 'placeholder-speaker-session-2025',
    status: 'completed',
    type: 'speaker_session',
    format: 'offline',
    academicYear: '2025-26',
    startDate: '2025-10-18',
    endDate: null,
    time: '5:00 PM to 6:30 PM',
    venue: 'Seminar Hall, Ullamco Laboris',
    coverImage: null,
    summary:
      'Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore magna.',
    description: [],
    recap: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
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
    title: 'Dolore Magna Aliqua Case Challenge',
    slug: 'placeholder-case-competition-2025',
    status: 'completed',
    type: 'competition',
    format: 'offline',
    academicYear: '2025-26',
    startDate: '2025-09-06',
    endDate: '2025-09-07',
    time: '9:00 AM onwards',
    venue: 'Lecture Complex, Nostrud Exercitation',
    coverImage: null,
    summary:
      'Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip commodo consequat.',
    description: [],
    recap: [
      'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.',
      'Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio, nam libero tempore cum soluta nobis est eligendi optio.',
    ],
    registrationUrl: null,
    registrationDeadline: null,
    participantCount: null,
    speakerIds: [],
    agenda: [],
    prizes: [],
    winners: [
      { position: 1, name: 'Team Voluptatem', detail: 'Accusantium Doloremque, Laudantium Totam' },
      { position: 2, name: 'Team Perspiciatis', detail: 'Inventore Veritatis, Architecto Beatae' },
      { position: 3, name: 'Team Consequuntur', detail: 'Magni Dolores, Ratione Sequi' },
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
    title: 'Exercitation Ullamco Laboris',
    slug: 'placeholder-workshop-2024',
    status: 'completed',
    type: 'workshop',
    format: 'offline',
    academicYear: '2024-25',
    startDate: '2025-02-21',
    endDate: null,
    time: '2:00 PM to 5:00 PM',
    venue: 'Computer Lab, Tempor Incididunt',
    coverImage: null,
    summary:
      'Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim.',
    description: [],
    recap: [
      'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.',
      'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur.',
    ],
    registrationUrl: null,
    registrationDeadline: null,
    participantCount: null,
    speakerIds: ['sp-02'],
    agenda: [
      { time: '2:00 PM', activity: 'Lorem ipsum dolor sit amet' },
      { time: '3:15 PM', activity: 'Consectetur adipiscing elit sed do eiusmod' },
      { time: '4:30 PM', activity: 'Tempor incididunt ut labore et dolore' },
    ],
    prizes: [],
    winners: [],
    resourceUrl: null,
    sponsorIds: [],
    isPublished: true,
  },
  {
    id: 'ev-2024-01',
    title: 'Voluptate Velit Esse Panel',
    slug: 'placeholder-panel-2024',
    status: 'completed',
    type: 'panel',
    format: 'hybrid',
    academicYear: '2024-25',
    startDate: '2024-11-09',
    endDate: null,
    time: '6:00 PM to 7:30 PM',
    venue: 'Auditorium, Commodo Consequat',
    coverImage: null,
    summary:
      'Duis aute irure dolor in reprehenderit voluptate velit esse cillum dolore eu fugiat nulla.',
    description: [],
    recap: [
      'Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.',
      'Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.',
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
