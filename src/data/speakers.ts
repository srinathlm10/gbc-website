/*
 * SPEAKERS AND GUESTS
 * ===================
 *
 * Speakers live here once and are referenced by id from events.ts, so a
 * person who appears at three events is written down only once.
 *
 * HOW TO ADD A SPEAKER
 *
 *   1. Copy the worked example below into the speakers array.
 *   2. Give the speaker a unique id, continuing the sp-NN sequence.
 *   3. Add that id to the speakerIds array of the relevant event in events.ts.
 *
 *   {
 *     id: 'sp-04',
 *     name: 'Ananya Iyer',
 *     designation: 'Vice President, Strategy',
 *     company: 'Tata Steel',
 *     photo: '/images/board/ananya-iyer.jpg',
 *     linkedin: 'https://www.linkedin.com/in/example',
 *   },
 *
 * FIELD NOTES
 *
 *   photo      square, 400 x 400. Use null and a placeholder block renders
 *              instead. Never point at a file that does not exist.
 *   linkedin   null hides the LinkedIn icon on the card.
 */

import type { Speaker } from '@/types';

export const speakers: Speaker[] = [
  {
    id: 'sp-01',
    name: '[SPEAKER NAME]',
    designation: '[DESIGNATION]',
    company: '[COMPANY]',
    photo: null,
    linkedin: null,
  },
  {
    id: 'sp-02',
    name: '[SPEAKER NAME]',
    designation: '[DESIGNATION]',
    company: '[COMPANY]',
    photo: null,
    linkedin: null,
  },
  {
    id: 'sp-03',
    name: '[SPEAKER NAME]',
    designation: '[DESIGNATION]',
    company: '[COMPANY]',
    photo: null,
    linkedin: null,
  },
];
