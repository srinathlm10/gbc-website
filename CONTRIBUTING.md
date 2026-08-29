# Maintaining the Grapevine website

This guide is for whoever is keeping the site up to date, developer or not.

Every task below is the same shape: **open one file, copy an existing block,
change the words.** You do not need to touch any code outside `src/data/`.

There is no admin panel and no database. That is deliberate. The content lives
in the repository, which means every change is reviewable, reversible, and
cannot be lost when someone graduates and their login stops working.

---

## Before you start

You need the site running locally so you can see your change before it goes
live.

```bash
npm install     # once, the first time only
npm run dev     # then open the address it prints, usually http://localhost:5173
```

Leave `npm run dev` running while you work. The page reloads as you save.

To stop it, press `Ctrl + C` in that terminal.

---

## The golden rules

1. **Never point at an image file that does not exist.** If you do not have the
   photograph yet, write `null`. The site draws a neutral placeholder block.
   Writing a path to a missing file leaves a broken image on the live site.
2. **Keep the quote marks and the commas.** The data files are code. If you
   delete a comma the site will not build. If that happens, undo your change and
   try again more carefully.
3. **Never invent a number.** No headcounts, no reach figures, no founding year.
   A made up `47` is not honest, and nobody will ever catch it. The figures
   currently on the site are provisional placeholders, every one marked
   `verified: false`. See the task below.
4. **Do not use the long dash character.** Use commas, colons or brackets.

---

## Task: add a new event

**File:** `src/data/events.ts`

Copy any existing block between `{` and `},` and paste it as a new one at the
top of the list. Then edit it.

```ts
{
  id: 'ev-2026-01',                       // unique, any format, just not a repeat
  title: 'Reading the Balance Sheet',
  slug: 'reading-the-balance-sheet',      // lowercase, hyphens, becomes the web address
  status: 'upcoming',                     // 'upcoming' | 'completed' | 'cancelled'
  type: 'workshop',                       // speaker_session | competition | workshop | panel | other
  format: 'offline',                      // offline | online | hybrid
  academicYear: '2025-26',
  startDate: '2026-03-14',                // always YYYY-MM-DD
  endDate: null,                          // only for multi day events
  time: '4:00 PM to 6:00 PM',
  venue: 'Seminar Hall, School of Management',
  coverImage: null,                       // or '/images/events/your-file.jpg'
  summary: 'A hands-on session on reading company financials and spotting what the numbers hide.',
  description: [
    'First paragraph shown on the event page.',
    'Second paragraph.',
  ],
  recap: [],                              // stays empty until the event has happened
  registrationUrl: 'https://forms.gle/example',
  registrationDeadline: '2026-03-12',
  participantCount: null,
  speakerIds: [],                         // see the speakers task below
  agenda: [
    { time: '4:00 PM', activity: 'Introduction' },
    { time: '4:30 PM', activity: 'Working through a live balance sheet' },
  ],
  prizes: [],
  winners: [],
  resourceUrl: null,
  sponsorIds: [],
  isPublished: true,                      // false hides it completely, useful for drafts
},
```

Save. The event appears on **/events** by itself.

**`summary` is the single most important field.** It is the line people read on
the card before deciding whether to click. Keep it to 15 to 20 words.

---

## Task: move an event from upcoming to completed

**File:** `src/data/events.ts`

Find the event and make these five changes:

```ts
status: 'completed',                    // 1. was 'upcoming'

recap: [                                // 2. write what actually happened
  'Two or three paragraphs describing the session.',
  'What was covered, and what people took away.',
],

participantCount: 62,                   // 3. ONLY if you have a real number.
                                        //    Otherwise leave it as null.

registrationUrl: null,                  // 4. registration is over
registrationDeadline: null,

winners: [                              // 5. competitions only, otherwise skip
  { position: 1, name: 'Team Nightshift', detail: 'Aarav, Neha, Ishan' },
  { position: 2, name: 'Team Ledger', detail: 'Priya, Rohan' },
],
```

Save. The event disappears from **/events** and appears on **/archive**. You do
not need to move it, copy it, or delete anything. It is the same entry.

---

## Task: add photographs from an event

**File:** `src/data/gallery.ts`

1. Put the image files in `public/images/gallery/`.
2. Add one block per photograph:

```ts
{
  id: 'gal-013',                                   // unique
  eventId: 'ev-2025-02',                           // must match an id in events.ts exactly
  src: '/images/gallery/speaker-session-audience.jpg',
  caption: 'The audience during the closing question and answer round',
},
```

`eventId` is what connects the photo to its event. Get it wrong and the photo
will not appear on that event's page.

Write a real `caption`. It is read aloud by screen readers and shown in the
image viewer, so `IMG_4821` helps nobody.

The Gallery page reorganises itself automatically: one mixed wall while photos
are sparse, separate albums per event once three or more events have photos.

---

## Task: add a board member, or set up a new session

**File:** `src/data/board.ts`

```ts
{
  id: 'bm-2526-11',
  name: 'Rhea Menon',
  role: 'Design Head',
  vertical: 'design',              // null for President, VP, Secretary, Treasurer
                                   // otherwise: sponsorship | events | content |
                                   //            design | operations | technology
  batch: 'MBA 2025-27',
  photo: null,                     // or '/images/board/rhea-menon.jpg'
  linkedin: null,                  // or the full https:// address
  academicYear: '2025-26',
  isCore: false,                   // true for office bearers only
  displayOrder: 11,                // controls position within the group
},
```

**For a new session, for example 2026-27:**

1. Add the new members with `academicYear: '2026-27'`.
2. **Leave last year's board in the file.** Do not delete it. The year selector
   finds every session automatically, so the previous board stays browsable.
3. Open `src/data/club.ts` and change `currentAcademicYear` to `'2026-27'`.
   That is what the page opens on by default.

A vertical heading only appears if somebody is in it, so if the club drops a
vertical one year, its heading disappears on its own.

**Photographs:** square, ideally 600 x 600. The cards force a square crop and a
matching background wash, so mismatched submissions will not wreck the grid.
They will be mismatched.

---

## Task: add a speaker

**File:** `src/data/speakers.ts`

Speakers are stored once and referenced by events, so somebody who appears
three times is written down once.

```ts
{
  id: 'sp-04',
  name: 'Ananya Iyer',
  designation: 'Vice President, Strategy',
  company: 'Tata Steel',
  photo: null,
  linkedin: 'https://www.linkedin.com/in/example',
},
```

Then add `'sp-04'` to the `speakerIds` list of the relevant event in
`events.ts`:

```ts
speakerIds: ['sp-04'],
```

---

## Task: add a sponsor

**File:** `src/data/sponsors.ts`

**Only add a sponsor once the club has permission to show their logo.**

```ts
{
  id: 'sp-tata',
  name: 'Tata Steel',
  logo: '/images/sponsors/tata-steel.svg',
  website: 'https://www.tatasteel.com',
  tier: 'title',                   // title | event | knowledge | media
  academicYear: '2025-26',
  isVisible: true,                 // false keeps the record but hides the logo
},
```

The **Past Associations** section on the Sponsors page does not exist while the
list is empty. It appears the moment you add the first visible sponsor. This is
intentional. An empty logo wall makes the club look like it has never had a
partner.

To credit a sponsor on a specific event, add its id to that event's
`sponsorIds` in `events.ts`.

---

## Task: fill in the `[TOKENS]`

**File:** `src/data/club.ts`

Anything in `[SQUARE BRACKETS]` is a blank waiting to be filled. Replace the
whole thing, brackets included.

```ts
email: '[CLUB_EMAIL]',                    // before
email: 'grapevine@nitrkl.ac.in',          // after
```

Still outstanding:

| Token | Where it shows | Notes |
|---|---|---|
| `[CLUB_EMAIL]` | Footer, Contact page | Until filled it shows as plain text, not a link |
| `[FOUNDING_YEAR]` | About timeline | |
| `[XX]` `[XXX]` `[X]` | Home stats, Sponsors metrics | Delete any tile you cannot prove |
| `[YEAR]` | About timeline | |

Already filled, no action needed:

| Value | Set to |
|---|---|
| `instagramUrl` | `instagram.com/grapevine.nitr` |
| `linkedinUrl` | `linkedin.com/company/grapevine-business-club-nit-rourkela` |
| `xUrl` | `x.com/Grapevineclub` |

Unfilled contact tokens deliberately render as plain grey text rather than
clickable links, so the site never ships a link that goes nowhere.

**When pasting a social link, strip the tracking bits.** Sharing from the X app
gives you something like `x.com/Grapevineclub?s=20`. The `?s=20` is share
tracking and means nothing on a website, so drop everything from the `?`
onwards. Instagram and Facebook add `?igsh=`, `?utm_source=` and similar.

---

## Task: verify the statistics

**Files:** `src/data/club.ts` (Home page) and `src/data/sponsors.ts` (Sponsors page)

**Every number on the site right now is made up.** They are plausible and they
agree with each other, but nobody has checked them against records. They are
the single most likely thing on this site to be wrong in public, because unlike
the placeholder Latin they do not look fake.

Each one carries `verified: false`. To find every unchecked figure, search the
project for:

```
verified: false
```

Currently showing:

| Where | Figure | Shown as |
|---|---|---|
| Home | Events Conducted | 27+ |
| Home | Students Engaged | 1,200+ |
| Home | Sessions Hosted | 19 |
| Home | Years Active | 5 |
| Sponsors | Students in the School of Management | 240 |
| Sponsors | Events per academic session | 6 |
| Sponsors | Social media reach | 12,000+ |
| Sponsors | Average event footfall | 85 |

To fix one, put in the real figure and flip the flag:

```ts
{ value: 24, label: 'Events Conducted', verified: true },
```

Drop `suffix: '+'` if the number is exact rather than a floor.

**If you cannot substantiate a figure, delete the whole entry.** The grid
reflows on its own. A missing tile costs nothing; a wrong one in a sponsorship
pitch costs a partner.

**Keep the set consistent.** Visitors read these together, and numbers that
contradict each other are what people notice. The current set was built to add
up:

```
6 events per session x 5 years           = about 27 events
27 events x 85 average footfall          = about 2,300 attendances
2,300 attendances, allowing repeats      = about 1,200 unique students
5 years active                           matches foundingYear 2021
```

Change one and walk the others across, on **both** files.

Numbers count up from zero when they scroll into view. That is automatic. A
value written as a number animates; a value written as text in quotes, such as
an unfilled `'[XX]'`, is shown exactly as typed and never animates.

---

## Task: add the sponsorship deck

**File:** `src/data/club.ts`

1. Put the PDF in `public/files/` (create the folder).
2. Change `DECK_URL` from `null` to `'/files/grapevine-deck.pdf'`.

The download button on the Sponsors page appears on its own. While `DECK_URL`
is `null` there is no button, because there is no file.

---

## Image sizes, at a glance

| What | Shape | Size | Goes in |
|---|---|---|---|
| Event cover | 16:9 | 1200 x 675 | `public/images/events/` |
| Board member | square | 600 x 600 | `public/images/board/` |
| Speaker | square | 400 x 400 | `public/images/board/` |
| Gallery photo | 4:3 | 1200 x 900 | `public/images/gallery/` |
| Sponsor logo | any | height 60px, SVG preferred | `public/images/sponsors/` |
| Hero background | 21:9 | 1920 x 823 | `public/images/hero/` |
| Social preview | 1.91:1 | 1200 x 630 | `public/images/og/` |
| Club logo | fixed | already supplied, do not edit | `public/images/assets/` |

Compress before uploading. A 4MB photograph will make the page slow on a phone
on campus wifi. [Squoosh](https://squoosh.app) is free and needs no account.

---

## Deploying

The site is hosted on Netlify and deploys itself.

**Push to `main` and the site rebuilds and goes live in about a minute.**

```bash
git add .
git commit -m "Add March workshop"
git push
```

If you want to check a change before it is public, push to a branch instead and
open a pull request. Netlify builds a preview at its own address, and nothing on
the live site changes until the branch is merged.

**Contact form submissions** arrive in the Netlify dashboard under
**Forms**, not by email. Set up an email notification there once, under
*Forms, then Form notifications*, or nobody will ever read them.

---

## Before you make the site public

Run these two searches across the whole project. Both must come back empty.

1. Search for `ipsum` , finds every paragraph still holding placeholder Latin.
2. Search for `[` , finds every unfilled token. Ignore results inside code
   files that are not in `src/data/`.

Then click every page on a phone and on a laptop.

---

## If something breaks

The site will not build if a comma or quote mark is missing. The error message
names the file and the line.

Undo your last change and it will work again:

```bash
git checkout -- src/data/events.ts     # replace with whichever file you edited
```

That throws away your uncommitted edits to that file and restores the last
working version. Nothing else is affected.
