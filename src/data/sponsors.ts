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

import type { Sponsor } from '@/types';

export const sponsors: Sponsor[] = [];

/* ------------------------------------------------------------------ */
/* Sponsors page: Why Partner With Us                                  */
/* ------------------------------------------------------------------ */

export const WHY_PARTNER: string[] = [
  '[PLACEHOLDER PARAGRAPH 1: who the audience is, the size and profile of the cohort, and why a partner should care about reaching it.]',
  '[PLACEHOLDER PARAGRAPH 2: what associating with Grapevine gives a partner across an academic session, and how the club works with partners in practice.]',
];

/*
 * Leave these as placeholders until every figure is verified. Unverified
 * numbers in a sponsorship pitch are a credibility risk, not a rounding issue.
 * Delete any tile you cannot substantiate rather than guessing at it.
 */
export const PARTNER_METRICS: { value: string; label: string }[] = [
  { value: '[XXX]', label: 'Students in the School of Management' },
  { value: '[XX]', label: 'Events per academic session' },
  { value: '[XXX]', label: 'Social media reach' },
  { value: '[XX]', label: 'Average event footfall' },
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
  '[PLACEHOLDER: add or remove per what the club can actually deliver.]',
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
    description: '[PLACEHOLDER: what this tier includes, and what it costs or requires.]',
  },
  {
    name: 'Event Partner',
    description: '[PLACEHOLDER: what this tier includes, and what it costs or requires.]',
  },
  {
    name: 'Knowledge Partner',
    description: '[PLACEHOLDER: what this tier includes, and what it costs or requires.]',
  },
  {
    name: 'Media Partner',
    description: '[PLACEHOLDER: what this tier includes, and what it costs or requires.]',
  },
];
