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
 * WORKED EXAMPLE, filling a stat:
 *
 *   Before:  { value: '[XX]', label: 'Events Conducted' },
 *   After:   { value: '24',   label: 'Events Conducted' },
 *
 * Only publish numbers you can actually substantiate. If you cannot verify a
 * figure, delete that entry from the stats array rather than guessing. The
 * StatCounter component renders an unresolved [XX] token as is, on purpose,
 * so an unfilled stat is impossible to miss during review.
 *
 * BEFORE LAUNCH: search this whole repository for the character [ and confirm
 * there are no results left outside of code. That is the launch checklist.
 */

import type { Vertical } from '@/types';

/* ------------------------------------------------------------------ */
/* Tokens                                                              */
/* ------------------------------------------------------------------ */

export const TOKENS = {
  clubTagline: '[CLUB_TAGLINE]',
  email: '[CLUB_EMAIL]',
  instagramUrl: '[INSTAGRAM_URL]',
  linkedinUrl: '[LINKEDIN_URL]',
  foundingYear: '[FOUNDING_YEAR]',
  facultyAdvisorName: '[FACULTY_ADVISOR_NAME]',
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
 * Replace with verified figures only. Omit any counter you cannot substantiate:
 * delete the object from this array and the grid reflows on its own.
 */
export const STATS: { value: string; label: string }[] = [
  { value: '[XX]', label: 'Events Conducted' },
  { value: '[XXX]', label: 'Students Engaged' },
  { value: '[XX]', label: 'Sessions Hosted' },
  { value: '[X]', label: 'Years Active' },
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

export const WHO_WE_ARE: string[] = [
  'Grapevine is the business and management club of the School of Management, NIT Rourkela. [PLACEHOLDER: two to three sentences on the club origin and purpose, to be provided by the Executive Board.]',
  '[PLACEHOLDER: what the club does across a typical academic session, the kinds of activities it runs, and who it is for.]',
  '[PLACEHOLDER: what the club aims to build for its members and the wider student body.]',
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
    year: TOKENS.foundingYear,
    title: 'Grapevine founded',
    description:
      'Grapevine founded at the School of Management, NIT Rourkela. [PLACEHOLDER]',
  },
  {
    year: '[YEAR]',
    title: '[PLACEHOLDER MILESTONE]',
    description: '[PLACEHOLDER: one or two lines on what happened this year.]',
  },
  {
    year: '[YEAR]',
    title: '[PLACEHOLDER MILESTONE]',
    description: '[PLACEHOLDER: one or two lines on what happened this year.]',
  },
];

/* Shown instead of the timeline when TIMELINE has fewer than three entries. */
export const TIMELINE_FALLBACK =
  '[PLACEHOLDER: a short paragraph covering the club history so far, to be used until there are at least three verified milestones worth listing.]';

/* ------------------------------------------------------------------ */
/* About page: Where We Sit                                            */
/* ------------------------------------------------------------------ */

export const AFFILIATION =
  'Grapevine operates under the School of Management, NIT Rourkela. [PLACEHOLDER: one or two lines on the school and the standing of the club within it, plus faculty advisor mention if applicable: ' +
  TOKENS.facultyAdvisorName +
  '.]';

/* ------------------------------------------------------------------ */
/* Contact page                                                        */
/* ------------------------------------------------------------------ */

export const MEMBERSHIP_NOTE =
  'Recruitment opens at the start of each academic session and is announced through our Instagram and on campus. [PLACEHOLDER: adjust to match the actual process the club follows.]';
