/*
 * CLUB METADATA AND GLOBAL TOKENS
 * ===============================
 *
 * HOW TO USE THIS FILE
 *
 * Everything wrapped in [SQUARE_BRACKETS] is a placeholder waiting for real
 * information. Replace the whole token, brackets included, with the real value.
 *
 * WORKED EXAMPLE, filling the club email:
 *
 *   Before:  email: '[CLUB_EMAIL]',
 *   After:   email: 'grapevine@nitrkl.ac.in',
 *
 * WORKED EXAMPLE, verifying a stat:
 *
 *   Before:  { value: 27, suffix: '+', label: 'Events Conducted', verified: false },
 *   After:   { value: 24, label: 'Events Conducted', verified: true },
 *
 * PROSE IS CURRENTLY LOREM IPSUM. Every paragraph, summary and description on
 * the site is placeholder Latin, there so the layout can be reviewed with
 * realistic text volume.
 *
 * THE STATISTICS ARE PROVISIONAL. They are plausible, internally consistent
 * placeholders, not measured figures. Unlike the Latin they do not look fake,
 * which is exactly what makes them easy to ship by accident, so every one
 * carries verified: false until somebody checks it against records.
 *
 * BEFORE LAUNCH, three searches, all must come back empty:
 *
 *   1. Search for  ipsum          to find unwritten prose.
 *   2. Search for  verified: false to find unchecked figures.
 *   3. Search for  [              to find unfilled tokens, then confirm
 *                                 there are no results left outside of code.
 */

import type { Stat, Vertical } from '@/types';

/* ------------------------------------------------------------------ */
/* Tokens                                                              */
/* ------------------------------------------------------------------ */

export const TOKENS = {
  /* LOREM: one line, 12 to 18 words, to be finalised by the Executive Board. */
  clubTagline:
    'Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
  /* Still a token. A fake address is a dead link waiting to ship, so this must
     be filled with the real club address by hand before launch. */
  email: '[CLUB_EMAIL]',

  /* Real, verified accounts. */
  instagramUrl: 'https://www.instagram.com/grapevine.nitr/',
  linkedinUrl:
    'https://www.linkedin.com/company/grapevine-business-club-nit-rourkela/',
  /*
   * The ?s=20 the X app appends when you share a profile is a share tracking
   * parameter. It is meaningless in a website link and only makes the URL look
   * untidy, so it is stripped here.
   */
  xUrl: 'https://x.com/Grapevineclub',

  /*
   * PROVISIONAL, not verified. Set to 2021 so it agrees with the 5 Years Active
   * figure in STATS below. Change both together or the About page will
   * contradict the Home page.
   */
  foundingYear: '2021',
  facultyAdvisorName: 'Dr Consectetur Adipiscing',
} as const;

/*
 * Sponsorship deck. Set this to a real path once the deck exists, for example
 * '/files/grapevine-deck.pdf'. While it is null the download button on the
 * Sponsors page does not render at all.
 */
export const DECK_URL: string | null = null;

/* ------------------------------------------------------------------ */
/* Club identity                                                       */
/* ------------------------------------------------------------------ */

export const CLUB = {
  name: 'Grapevine',
  school: 'School of Management',
  institute: 'NIT Rourkela',
  instituteFullName: 'National Institute of Technology Rourkela',
  eyebrow: 'School of Management, NIT Rourkela',
  shortDescription:
    'The business and management club of the School of Management, NIT Rourkela.',
  address: [
    'School of Management',
    'National Institute of Technology Rourkela',
    'Rourkela, Odisha 769008',
  ],
  /* The session currently in progress. Drives the default year selections. */
  currentAcademicYear: '2025-26',
} as const;

/* ------------------------------------------------------------------ */
/* Home page stats strip                                               */
/* ------------------------------------------------------------------ */

/*
 * PROVISIONAL FIGURES, NOT YET VERIFIED. Every entry below is marked
 * verified: false. They were chosen to look plausible for a club of this size
 * and to hold together when read side by side, but nobody has checked them
 * against actual records.
 *
 * They are internally consistent on purpose, because visitors read these
 * together and inconsistent numbers are what gets noticed:
 *
 *   6 events per session x 5 years           is about 27 events
 *   27 events x 85 average footfall          is about 2,300 attendances
 *   2,300 attendances with repeat attendees  is about 1,200 unique students
 *   5 years active                           matches foundingYear 2021
 *
 * If you change one, walk the others across so the set still adds up. The
 * matching figures on the Sponsors page are in src/data/sponsors.ts.
 *
 * TO VERIFY: replace the value with the real figure and set verified: true.
 * If a figure cannot be substantiated, delete the whole entry rather than
 * guessing. The grid reflows on its own.
 *
 * A number counts up from zero when it scrolls into view. A string, such as an
 * unfilled [XX] token, renders exactly as written and is never animated.
 */
export const STATS: Stat[] = [
  { value: 27, suffix: '+', label: 'Events Conducted', verified: false },
  { value: 1200, suffix: '+', label: 'Students Engaged', verified: false },
  { value: 19, label: 'Sessions Hosted', verified: false },
  { value: 5, label: 'Years Active', verified: false },
];

/* ------------------------------------------------------------------ */
/* Home page: What We Do                                               */
/* ------------------------------------------------------------------ */

/*
 * icon is the name of a lucide-react icon. The What We Do section maps these
 * names onto real components, so use a name that exists in lucide-react.
 */
export const WHAT_WE_DO: { icon: string; title: string; body: string }[] = [
  {
    icon: 'Mic',
    title: 'Speaker Sessions',
    body: 'Conversations with industry practitioners on how business decisions are actually made.',
  },
  {
    icon: 'Trophy',
    title: 'Case Competitions',
    body: 'Structured problem-solving contests that put strategy, finance and operations thinking under time pressure.',
  },
  {
    icon: 'Wrench',
    title: 'Workshops',
    body: 'Hands-on sessions building practical capability in tools, frameworks and functional skills.',
  },
  {
    icon: 'Building2',
    title: 'Industry Interaction',
    body: 'Bridging the classroom and the market through panels, visits and collaborative engagements.',
  },
];

/* ------------------------------------------------------------------ */
/* About page: Who We Are                                              */
/* ------------------------------------------------------------------ */

/*
 * LOREM. Paragraph one keeps its real opening sentence, because that line is
 * factual and already correct. Everything after it is placeholder Latin.
 *
 *   Paragraph 1: the club origin and purpose.
 *   Paragraph 2: what the club does across a session, and who it is for.
 *   Paragraph 3: what the club aims to build for its members.
 */
export const WHO_WE_ARE: string[] = [
  'Grapevine is the business and management club of the School of Management, NIT Rourkela. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.',
  'Eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
];

/* ------------------------------------------------------------------ */
/* About page: Our Objectives                                          */
/* ------------------------------------------------------------------ */

/*
 * EDITABLE. These are starting drafts, not settled copy. Rewrite each line in
 * the club's own words or discard it and write four fresh ones. Keep each
 * objective to a single line.
 */
export const OBJECTIVES: string[] = [
  'Create consistent exposure to business and management practice beyond the classroom',
  'Build a platform for students to test ideas through competition and structured problem-solving',
  'Connect the cohort with industry practitioners and alumni',
  'Develop the communication, analytical and organisational skills that management roles demand',
];

/* ------------------------------------------------------------------ */
/* About page: How We Are Structured                                   */
/* ------------------------------------------------------------------ */

/*
 * [PLACEHOLDER: confirm the actual vertical list with the President.
 * Remove or rename any that do not exist.]
 *
 * If you remove a vertical here, also remove it from the Vertical union type
 * in src/types/index.ts and from any board member that references it.
 */
export const VERTICALS: { id: Vertical; name: string; description: string }[] = [
  {
    id: 'sponsorship',
    name: 'Sponsorship',
    description: 'Builds and manages partnerships that fund and amplify club activity.',
  },
  {
    id: 'events',
    name: 'Events',
    description: 'Plans, schedules and executes every activity end to end.',
  },
  {
    id: 'content',
    name: 'Content',
    description: 'Owns writing, communication and everything the club publishes.',
  },
  {
    id: 'design',
    name: 'Design',
    description: 'Handles visual identity, collateral and creative output.',
  },
  {
    id: 'operations',
    name: 'Operations',
    description: 'Manages logistics, coordination and on-ground execution.',
  },
  {
    id: 'technology',
    name: 'Technology',
    description: 'Maintains the digital presence and tooling of the club.',
  },
];

/* ------------------------------------------------------------------ */
/* About page: Our Journey timeline                                    */
/* ------------------------------------------------------------------ */

/*
 * The timeline renders only when it holds three or more entries. Below that
 * the About page falls back to a single paragraph, because a thin timeline
 * reads worse than none at all.
 *
 * WORKED EXAMPLE of a filled entry:
 *
 *   {
 *     year: '2023',
 *     title: 'First inter-college case competition',
 *     description: 'Grapevine ran its first inter-college case competition with 40 teams.',
 *   },
 */
export const TIMELINE: { year: string; title: string; description: string }[] = [
  {
    /* Years stay as tokens. A wrong founding year is the kind of error that
       survives review precisely because it looks like a real answer. */
    year: TOKENS.foundingYear,
    title: 'Grapevine founded',
    description:
      'Grapevine founded at the School of Management, NIT Rourkela. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
  },
  {
    year: '[YEAR]',
    title: 'Dolore Magna Aliqua',
    description:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  },
  {
    year: '[YEAR]',
    title: 'Voluptate Velit Esse',
    description:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  },
];

/* Shown instead of the timeline when TIMELINE has fewer than three entries. */
export const TIMELINE_FALLBACK =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

/* ------------------------------------------------------------------ */
/* About page: Where We Sit                                            */
/* ------------------------------------------------------------------ */

export const AFFILIATION =
  'Grapevine operates under the School of Management, NIT Rourkela. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. The club is guided by ' +
  TOKENS.facultyAdvisorName +
  ', quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

/* ------------------------------------------------------------------ */
/* Contact page                                                        */
/* ------------------------------------------------------------------ */

export const MEMBERSHIP_NOTE =
  'Recruitment opens at the start of each academic session and is announced through our Instagram and on campus. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
