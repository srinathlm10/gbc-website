/*
 * SPONSORS AND PARTNERSHIPS
 * =========================
 *
 * The sponsors array is deliberately EMPTY. Do not seed it with placeholders.
 *
 * The Past Associations section on the Sponsors page renders only when at
 * least one sponsor has isVisible set to true. An empty logo wall actively
 * hurts a sponsorship pitch, so with no cleared sponsors the section is
 * absent from the page entirely rather than showing an empty grid.
 *
 * HOW TO ADD A SPONSOR
 *
 * Only add a sponsor once the club has permission to display their mark.
 *
 *   {
 *     id: 'sp-tata',
 *     name: 'Tata Steel',
 *     logo: '/images/sponsors/tata-steel.svg',
 *     website: 'https://www.tatasteel.com',
 *     tier: 'title',
 *     academicYear: '2025-26',
 *     isVisible: true,
 *   },
 *
 * FIELD NOTES
 *
 *   logo        SVG preferred. Rendered contained, max height 60px, grayscale
 *               by default and full colour on hover. Use null and a placeholder
 *               block renders instead.
 *   tier        one of: title, event, knowledge, media.
 *   isVisible   set to false to keep a record without publishing the logo,
 *               for example while approval is still pending.
 *
 * To credit a sponsor on a specific event, add this id to that event's
 * sponsorIds array in events.ts. The Event Partners section on the detail
 * page appears only when that array is non-empty.
 */

import type { Sponsor, Stat } from '@/types';

export const sponsors: Sponsor[] = [];

/* ------------------------------------------------------------------ */
/* Sponsors page: Why Partner With Us                                  */
/* ------------------------------------------------------------------ */

/*
 * LOREM.
 *   Paragraph 1: who the audience is, the size and profile of the cohort.
 *   Paragraph 2: what a partner gets across a session, and how the club works.
 */
export const WHY_PARTNER: string[] = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
];

/*
 * PROVISIONAL FIGURES, NOT YET VERIFIED.
 *
 * These are the highest risk numbers on the entire site. A wrong figure in a
 * sponsorship pitch is not a rounding error, it is a credibility problem in
 * front of the exact audience the club is asking for money. Check every one
 * against records before this page is shown to a prospective partner.
 *
 * They are set to agree with the Home page counters in src/data/club.ts:
 *
 *   6 events per session x 5 years    is about the 27 events claimed there
 *   85 footfall x 27 events           is about 2,300 attendances, which is
 *                                     the 1,200 unique students claimed there
 *                                     once repeat attendees are allowed for
 *
 * Change one and walk the others across, on both pages.
 *
 * TO VERIFY: replace the value with the real figure and set verified: true.
 * Delete any tile you cannot substantiate rather than guessing at it.
 */
export const PARTNER_METRICS: Stat[] = [
  { value: 240, label: 'Students in the School of Management', verified: false },
  { value: 6, label: 'Events per academic session', verified: false },
  { value: 12000, suffix: '+', label: 'Social media reach', verified: false },
  { value: 85, label: 'Average event footfall', verified: false },
];

/* ------------------------------------------------------------------ */
/* Sponsors page: What You Get                                         */
/* ------------------------------------------------------------------ */

/* Add or remove entries to match what the club can actually deliver. */
export const PARTNER_BENEFITS: string[] = [
  'Logo placement across event collateral, digital and physical',
  'On-campus visibility through stalls, banners and branded segments',
  'Speaking or session slots at relevant events',
  'Mentions across our social media and communication channels',
  'Direct access to an MBA cohort at a national institute',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor',
];

/* ------------------------------------------------------------------ */
/* Sponsors page: Ways to Work Together                                */
/* ------------------------------------------------------------------ */

/*
 * [PLACEHOLDER: confirm these tiers with the Sponsorship Team before
 * publishing.] Remove any tier the club does not offer.
 */
export const PARTNERSHIP_TIERS: { name: string; description: string }[] = [
  {
    name: 'Title Partner',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    name: 'Event Partner',
    description:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  },
  {
    name: 'Knowledge Partner',
    description:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  },
  {
    name: 'Media Partner',
    description:
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  },
];
