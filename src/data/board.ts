/*
 * EXECUTIVE BOARD
 * ===============
 *
 * One array holds every board member from every session. The Executive Board
 * page groups them by academicYear, then splits office bearers from verticals.
 *
 * HOW TO ADD A BOARD MEMBER
 *
 * Copy the worked example, paste it into the boardMembers array, and edit it.
 *
 *   {
 *     id: 'bm-2526-11',
 *     name: 'Rhea Menon',
 *     role: 'Design Head',
 *     vertical: 'design',
 *     batch: 'MBA 2025-27',
 *     photo: '/images/board/rhea-menon.jpg',
 *     linkedin: 'https://www.linkedin.com/in/example',
 *     academicYear: '2025-26',
 *     isCore: false,
 *     displayOrder: 11,
 *   },
 *
 * HOW TO SET UP A NEW SESSION
 *
 *   1. Add the new members with the new academicYear, for example '2026-27'.
 *   2. Leave the previous session in place. Do not delete it. The year selector
 *      picks up every distinct academicYear automatically, so last year's board
 *      stays browsable.
 *   3. Update currentAcademicYear in src/data/club.ts to the new session. That
 *      is what the year selector defaults to.
 *
 * FIELD NOTES
 *
 *   isCore      true for office bearers (President, Vice President and so on).
 *               These appear in the Office Bearers group and in the four card
 *               preview on the Home page.
 *   vertical    null for office bearers. For everyone else this must be one of
 *               the values in the Vertical type: sponsorship, events, content,
 *               design, operations, technology. A vertical heading renders only
 *               when it has at least one member, so unused verticals disappear.
 *   displayOrder  ascending. Controls order within a group. Leave gaps of one
 *               so you can slot someone in later without renumbering.
 *   photo       square, 600 x 600. Use null and a placeholder block renders.
 *               The card enforces a square crop and a uniform background wash
 *               in CSS, because submitted photos will not match each other.
 */

import type { BoardMember } from '@/types';

export const boardMembers: BoardMember[] = [
  /* ---------------------------------------------------------------- */
  /* Session 2025-26, current                                          */
  /* ---------------------------------------------------------------- */

  /*
   * NAMES ARE LOREM IPSUM. Every person below is a placeholder. Roles and
   * batches are structural rather than invented, but still confirm the actual
   * office bearer titles with the club before launch.
   */
  {
    id: 'bm-2526-01',
    name: 'Lorem Ipsum',
    role: 'President',
    vertical: null,
    batch: 'MBA 2025-27',
    photo: null,
    linkedin: null,
    academicYear: '2025-26',
    isCore: true,
    displayOrder: 1,
  },
  {
    id: 'bm-2526-02',
    name: 'Dolor Amet',
    role: 'Vice President',
    vertical: null,
    batch: 'MBA 2025-27',
    photo: null,
    linkedin: null,
    academicYear: '2025-26',
    isCore: true,
    displayOrder: 2,
  },
  {
    id: 'bm-2526-03',
    name: 'Consectetur Elit',
    role: 'General Secretary',
    vertical: null,
    batch: 'MBA 2025-27',
    photo: null,
    linkedin: null,
    academicYear: '2025-26',
    isCore: true,
    displayOrder: 3,
  },
  {
    id: 'bm-2526-04',
    name: 'Adipiscing Sed',
    role: 'Treasurer',
    vertical: null,
    batch: 'MBA 2025-27',
    photo: null,
    linkedin: null,
    academicYear: '2025-26',
    isCore: true,
    displayOrder: 4,
  },

  /* Vertical heads. Remove any vertical the club does not actually run. */
  {
    id: 'bm-2526-05',
    name: 'Eiusmod Tempor',
    role: 'Sponsorship Head',
    vertical: 'sponsorship',
    batch: 'MBA 2025-27',
    photo: null,
    linkedin: null,
    academicYear: '2025-26',
    isCore: false,
    displayOrder: 5,
  },
  {
    id: 'bm-2526-06',
    name: 'Incididunt Labore',
    role: 'Events Head',
    vertical: 'events',
    batch: 'MBA 2025-27',
    photo: null,
    linkedin: null,
    academicYear: '2025-26',
    isCore: false,
    displayOrder: 6,
  },
  {
    id: 'bm-2526-07',
    name: 'Dolore Magna',
    role: 'Content Head',
    vertical: 'content',
    batch: 'MBA 2025-27',
    photo: null,
    linkedin: null,
    academicYear: '2025-26',
    isCore: false,
    displayOrder: 7,
  },
  {
    id: 'bm-2526-08',
    name: 'Aliqua Enim',
    role: 'Design Head',
    vertical: 'design',
    batch: 'MBA 2025-27',
    photo: null,
    linkedin: null,
    academicYear: '2025-26',
    isCore: false,
    displayOrder: 8,
  },
  {
    id: 'bm-2526-09',
    name: 'Veniam Quis',
    role: 'Operations Head',
    vertical: 'operations',
    batch: 'MBA 2025-27',
    photo: null,
    linkedin: null,
    academicYear: '2025-26',
    isCore: false,
    displayOrder: 9,
  },
  {
    id: 'bm-2526-10',
    name: 'Nostrud Ullamco',
    role: 'Technology Head',
    vertical: 'technology',
    batch: 'MBA 2025-27',
    photo: null,
    linkedin: null,
    academicYear: '2025-26',
    isCore: false,
    displayOrder: 10,
  },

  /* ---------------------------------------------------------------- */
  /* Session 2024-25, past                                             */
  /* ---------------------------------------------------------------- */

  {
    id: 'bm-2425-01',
    name: 'Laboris Aliquip',
    role: 'President',
    vertical: null,
    batch: 'MBA 2024-26',
    photo: null,
    linkedin: null,
    academicYear: '2024-25',
    isCore: true,
    displayOrder: 1,
  },
  {
    id: 'bm-2425-02',
    name: 'Commodo Consequat',
    role: 'Vice President',
    vertical: null,
    batch: 'MBA 2024-26',
    photo: null,
    linkedin: null,
    academicYear: '2024-25',
    isCore: true,
    displayOrder: 2,
  },
];
