# Grapevine

The website of Grapevine, the business and management club of the School of
Management, NIT Rourkela.

Editing content? You want **[CONTRIBUTING.md](./CONTRIBUTING.md)**, not this
file. It covers adding events, board members and photographs without touching
any code.

---

## Stack

| | |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite |
| Styling | Tailwind CSS |
| Components | shadcn/ui on Radix primitives |
| Routing | react-router-dom v6 |
| Icons | lucide-react |
| Forms | react-hook-form + zod |
| Animation | framer-motion |
| Hosting | Netlify |

**Fully static.** No backend, no database, no authentication, no admin panel.
All content is typed TypeScript in `src/data/`. The only network call the site
ever makes is the contact form posting to Netlify Forms.

No browser storage is used anywhere. No `localStorage`, no `sessionStorage`.

---

## Local setup

```bash
npm install
npm run dev        # http://localhost:5173
```

Other commands:

```bash
npm run build      # typecheck, then production build into dist/
npm run preview    # serve the built dist/ locally
npm run lint
```

---

## Project structure

```
src/
  data/           ← ALL CONTENT LIVES HERE. Start here.
    club.ts         club metadata, stats, objectives, verticals, timeline, tokens
    events.ts       every event, past and upcoming, in one array
    speakers.ts     speakers, referenced by id from events
    board.ts        every board member, every session
    sponsors.ts     sponsors (currently empty) plus tiers and benefits
    gallery.ts      photographs, each tied to an event

  types/index.ts  the shape of every content object. Change here first.

  lib/
    selectors.ts    every read of the data files. Components never filter inline.
    utils.ts        cn(), date formatting, isToken()

  components/
    ui/             shadcn primitives
    *.tsx           site components (EventCard, ImagePlaceholder, Lightbox, ...)

  pages/          one file per route

public/
  images/         real image files, organised by kind
  _redirects      SPA fallback for Netlify
  __forms.html    static copy of the contact form, for Netlify form detection
```

### Three conventions worth knowing

**One array of events, filtered by status.** There is no separate "past events"
list. `status: 'upcoming'` renders on `/events`, `status: 'completed'` renders
on `/archive`, `status: 'cancelled'` renders nowhere. Flipping one field moves
an event between pages. `/events/:slug` and `/archive/:slug` are the same
component, `EventDetailView`, branching on status.

**Read data only through `src/lib/selectors.ts`.** Rules like "unpublished
events never render" are written once there, so a new page cannot forget them.

**Optional sections render conditionally, never emptily.** Past Associations,
Speakers, Prizes, Winners, Agenda, Resources, Event Partners and the timeline
all disappear when they have no data. A section that gracefully vanishes is
invisible. One that says "coming soon" three times reads as abandoned. This is
why `src/data/sponsors.ts` ships an empty array rather than placeholder logos.

---

## Placeholder discipline

The site is populated with placeholder content so the layout can be reviewed at
realistic text volume. Two kinds, and the difference matters:

**Lorem ipsum** fills every paragraph, summary, name and title. It is obviously
fake, so it cannot ship by accident.

**`[UPPERCASE_IN_BRACKETS]` tokens** are left wherever a fake value would be a
dead end rather than merely wrong, currently the club email address. Unfilled
contact tokens render as plain grey text rather than as links, so the site
cannot ship a link pointing at a literal bracket string.

**Provisional statistics** are the third kind, and the most dangerous. The
figures on the Home and Sponsors pages are invented placeholders. They are
plausible and mutually consistent, which is exactly the problem: unlike the
Latin they do not look fake, so they can ship unnoticed. Every one carries
`verified: false`, which is a searchable list of what still needs checking.

| | Search for | Meaning |
|---|---|---|
| Prose | `ipsum` | Nobody has written this yet |
| Figures | `verified: false` | Nobody has checked this against records |
| Tokens | `[` | Nobody has filled this in |

All three must come back empty before launch.

---

## Pre-launch checklist

1. **Search the repository for `[` and confirm there are no results outside
   code.** This is the launch checklist. Every remaining bracket is an unfilled
   token.
2. **Search the repository for `ipsum`.** Every result is a paragraph nobody has
   written yet. Must be empty.
3. **Search the repository for `verified: false`.** Every result is an invented
   statistic. Replace it with a real figure and flip the flag, or delete the
   entry. Must be empty.
4. Fill the remaining `TOKENS` in `src/data/club.ts`: club email, tagline,
   faculty advisor. Instagram, LinkedIn and X are already the real accounts,
   and `foundingYear` is provisional at 2021, matching the 5 Years Active
   counter. Correct both together or the pages will disagree.
5. Replace the meta description in `index.html` and in `src/components/SEO.tsx`
   with a real 150 to 160 character description.
6. Add `public/images/og/default-og.jpg` at 1200 x 630, the image shown when a
   link is shared.
7. ~~Add the real logo.~~ Done. The gem mark is wired into
   `src/components/Logo.tsx` and the favicon. See Logo assets below.
8. Replace the map placeholder on the Contact page with the commented out
   iframe directly above it.
9. Confirm the club's actual verticals and office bearer titles. Delete any
   that do not exist.
10. Check every page at 375px, 768px and 1440px.
11. Submit the contact form once on the deployed site and confirm it lands in
    the Netlify dashboard under Forms. Turn on a form notification, or nobody
    will see the submissions.

---

## Responsive behaviour

Mobile first throughout. Breakpoints in use:

| | Width | Layout shift |
|---|---|---|
| base | 320px+ | Single column, stacked full width buttons |
| `xs` | 420px | Buttons go inline, empty state actions sit side by side |
| `sm` | 640px | Two column card grids, speaker cards become vertical |
| `md` | 768px | Three column board grid |
| `lg` | 1024px | Desktop navigation replaces the hamburger, three and four column grids, two column page layouts |

Specific decisions worth not undoing:

- **The hero does not use a 21:9 box.** At 21:9 a 375px phone gets a 160px
  strip. The image sits absolutely behind the content and the copy sets the
  height.
- **Filter rows scroll sideways below `sm`** rather than wrapping. Five type
  filters would otherwise wrap to three lines and push results off screen.
- **Every image slot has a locked aspect ratio**, so dropping in real
  photography later cannot shift any layout.
- **Touch targets are at least 44px** on filters, the lightbox controls and the
  menu button.
- **Type scales fluidly** through `clamp()` in `tailwind.config.js` rather than
  stepping at breakpoints.
- The page body never scrolls horizontally at any width.

---

## Dark mode

The site ships light and dark themes, with a toggle in the navigation. It
starts in whichever theme the visitor's operating system is set to.

**No flash on load.** A small inline script in `index.html` sets the theme
class before the browser paints. Doing this in React instead would run it after
hydration, which is exactly when a white flash appears. That script must stay
inline and must not wait on the bundle.

**The choice is not remembered across a hard refresh.** Rule 2 forbids browser
storage, so there is nowhere to keep it. A manual choice survives clicking
around the site, because that is all client side routing, but a reload drops
back to the operating system preference. Most people never touch a theme
toggle, so for them the site already matches their machine every visit. To make
it stick, see the two spots marked PERSISTENCE in `src/lib/theme.ts`, about four
lines, and update the inline script to read the stored value.

While the visitor has not touched the toggle, the site follows the operating
system live. After an explicit choice it stops following, because overriding
somebody's deliberate decision is worse than being stale.

### The dark palette is not an inversion

Three things are tuned by hand in `src/index.css`, and the reasons matter if
you ever rebrand:

1. **The accent lifts**, from a deep claret to a lighter rose. The light mode
   claret is a dark colour; on a near black page it is unreadable. Links, stat
   figures and eyebrow labels all use it.
2. **`--accent-foreground` flips.** Light mode is a dark fill with light text.
   Dark mode is a light fill, so text on top of it goes dark.
3. **The greys stay warm** rather than going neutral, so the dark theme still
   reads as the same site.

### Two tokens that deliberately do not flip

`--panel` and `--overlay` stay dark in both themes.

The footer and the Coming Soon strip were written as `bg-foreground
text-background`, a light theme trick: paint with the text colour to get a dark
panel. Under a dark theme that inverts into a glaring near white footer. The
intent was never "the opposite of the page", it was "a dark panel that anchors
the page", so it has its own token. Same for the modal scrim, which exists to
darken what is behind it and so cannot be derived from the foreground colour.

**If you add a dark surface, use `bg-panel`, never `bg-foreground`.**

### Contrast

Measured in both themes. All text pairs pass WCAG AA (4.5:1); the tightest is
the dark mode accent on cards at 5.56:1. Form control borders pass the 3:1
non-text requirement at 3.54:1 light and 4.70:1 dark.

`--input` is deliberately darker than `--border`. A form field boundary tells
you where to click and type, so it has to meet 3:1; it previously sat at 1.40:1,
which looked tidy and was genuinely hard to see. Decorative separators keep
using `--border` and stay light, which is correct: WCAG's non-text rule covers
meaningful boundaries and state indicators, not hairline dividers.

---

## Code splitting

Every route except the homepage is loaded on demand. The homepage no longer
ships the contact form's validation libraries, the gallery lightbox or the
archive filtering before it can render.

| | Initial JS | Gzipped |
|---|---|---|
| Single bundle | 591,677 | 183,219 |
| Split by route | 420,627 | **135,924** |

That is 47KB gzipped off the first load, a 25 percent reduction, which is the
difference that matters on campus wifi.

**Home is intentionally not lazy.** It is a normal import in
`src/App.tsx`. Making it lazy would add a second round trip to the page most
visitors land on: fetch the shell, then fetch the homepage. Splitting the page
nobody has to wait for is not a saving.

### Two things that were tried and rejected

**`LazyMotion` for framer-motion.** framer-motion is 40KB gzipped, roughly a
third of the initial download, for one fade-up. Moving it behind `LazyMotion`
saved 23KB of that. It was reverted, because of how it fails: with the feature
set arriving as a runtime chunk, a fetch that does not return valid JavaScript
throws, and since every `Section` is wrapped, **the entire page renders blank**.
Verified by deleting the chunk: zero text, zero sections, no navigation.

That is not hypothetical here. `public/_redirects` sends unmatched paths to
`index.html` with status 200, so a missing asset returns an HTML page rather
than a 404, which is exactly the input that breaks the import. A visitor holding
a stale `index.html` after a redeploy can hit it. Trading a blank site for 23KB
on a decorative animation is a bad deal.

**Splitting individual components.** Route level is the right granularity.
Dozens of tiny chunks cost more in requests than they save in bytes.

### The error boundary is not optional

`src/components/RouteErrorBoundary.tsx` exists because code splitting
introduces a failure mode that a single bundle does not have: a chunk that
cannot be fetched. Same cause as above, most often a browser holding the
previous `index.html` after a deploy.

Without the boundary, a failed chunk unmounts the whole app and the site goes
blank. With it, the navigation and footer stay put and the visitor is offered
a reload, which is the fix that actually works. Both behaviours were verified
by deleting a route chunk and loading the site.

**If you remove the lazy imports, remove the boundary too. If you add a lazy
route, it is already covered.**

---

## Logo assets

The geometric G gem mark lives in `public/images/assets/`, served at
`/images/assets/...`. Fourteen files: tight crop and square framing, each in
solid black and solid white, all transparent, SVG plus PNG at 1024, 512, 256
and 128.

They are in `public/` because that is the only folder Vite serves. A copy kept
at the repository root would not be reachable from the site at all.

### Which file

| Need | File |
|---|---|
| Anything that renders SVG | `grapevine-logo-{black,white}.svg` (tight crop) |
| Raster: favicon, email, slides | the PNG at or just above display size, 2x for retina |
| A square canvas is required | the `-square` variants |

### Rules the code enforces

- **Two colorways only.** Black on light grounds, white on dark. Never
  recoloured, rotated, outlined, or given a gradient or shadow.
- **Height is set, width scales.** The mark is never stretched into a fixed box.
  It renders at 28px, comfortably above the 14px floor below which the inner
  spiral fills in.
- **Clear space** of at least 25 percent of the mark height. At 28px that is
  7px; the gap to the wordmark is 10px.

### The colorway swap does NOT use prefers-color-scheme

The brand sheet suggests `@media (prefers-color-scheme: dark)`. That is wrong
for this site and would ship a visible bug.

Dark mode here is driven by a `dark` class set by the theme toggle, not by the
media query alone. A visitor on a light operating system who clicks the toggle
would keep the media query's light branch and get the **black mark on a dark
page**: invisible, and a direct breach of the colorway rule.

The swap therefore keys off the same `dark` class as everything else, via
Tailwind's `dark:` variant.

**The footer is the case that proves it.** That panel is dark in *both* themes,
so it always takes the white mark, even in light mode. A media query would get
that backwards. `<Logo inverted />` handles it and deliberately does not follow
the theme.

### Alt text

The mark beside the wordmark is decorative, `alt=""`, because the wordmark
already reads "Grapevine" and a screen reader would otherwise say it twice.
`<Logo markOnly />` gives the mark a real `alt` for use on its own.

---

## Rebranding

The entire palette is CSS custom properties in `src/index.css`. To change the
club accent colour, edit `--accent` and `--accent-foreground` under `:root`.
Nothing else needs touching, because `tailwind.config.js` maps every colour
utility back to those variables.

Typefaces are set in `tailwind.config.js` under `fontFamily`, loaded from
Google Fonts at the top of `src/index.css`. Currently Fraunces for headings and
Public Sans for body.

---

## Deploying

Connected to Netlify. Pushing to `main` builds and deploys automatically.
Build settings live in `netlify.toml`, so there is nothing to configure in the
Netlify dashboard.

Two files matter for deployment and are easy to delete by accident:

- `public/_redirects` sends every route to `index.html`, so a hard refresh on
  `/archive/gallery` works instead of 404ing.
- `public/__forms.html` is a static copy of the contact form. Netlify detects
  forms by parsing HTML at build time and cannot see markup React renders at
  runtime. **If you change a field in `src/pages/Contact.tsx`, make the same
  change here** or that field will be silently dropped from submissions.
