---
id: 2026-12-11-revamp-review-pass-1.design-spec
kind: design-spec
status: ready
from: frontend-design
to: main-session
created: 2026-12-11
inputs: [.claude/handoffs/revamp-decisions.md, .claude/handoffs/specs/design-system.md]
surface: all
---

# Revamp review, pass 1 (design): findings, fixes, deferrals

**Intent:** a fine-toothed sweep of every public, games and account page at 375, 768, 1024 and 1440, with each finding fixed or explained.

## Method

- Headless Chrome over CDP (scratch script, not in the repo). For each page and width it captured a full page plus 900px tiles and measured: horizontal overflow, smallest rendered text, heaviest weight, interactive elements under 44px, images.
- Pages: `/`, `/blog`, all 12 `/blog/<slug>` (measured at 375 and 1440; 2 read top to bottom, the rest checked for MDX constructs by grep: no pipe tables, no h1/h4, no raw images, 2 `<PullQuote>`, 28 run-in heads), `/pocket-money`, `/origins`, `/about`, `/upgrade`, `/arcade`, `/arcade/gut-check`, `/arcade/gut-check/practice`, `/arcade/table-talk`, `/arcade/comp-check`, `/games/thecardboardflip`, `/login`, `/signup`, a 404, and the mobile menu open (live browser).
- `/newsletter` returns 500 locally (no Beehiiv or Supabase env). I rendered `ArchiveView` with 9 fake issues on a throwaway route, then deleted it.
- Live browser: focus ring on the wordmark (Tab), the home Pocket Money screenshot (lazy load), and menu motion (computed opacity mid-transition).

**Baseline, unchanged after the fixes:** 0 pages with horizontal scroll at any width; 12px minimum text everywhere (mono caps labels, at the floor); 500 maximum weight everywhere.

Screenshots: `.claude/handoffs/screenshots/pass-1/` (`<section>-<width>.png`; `surfaces-compare-1440.png` puts all seven surfaces side by side).

## Findings and fixes

| # | Where | Finding | Fix |
|---|---|---|---|
| 1 | All shells (header, footer, auth, settings, 404) | Header and footer still showed the old serif two-tone PNG wordmark, the last piece of the almanac look. | New server component `components/ui/Wordmark.tsx`. It has a 2x2 hairline binder-page mark with the "grail" slot filled in `--accent`, then "Binder Grail" in Inter 500. An optional section tag follows: an accent `/` and the section name in mono caps. Link name is "Binder Grail home"; the tag is aria-hidden. Used in `SiteHeader` (section = current nav label), `Footer` (no tag) and `WordmarkHeader` ("Account"). The focus ring gets 4px of side padding. |
| 2 | Section identity | Side by side, the seven grounds were near-identical paper (C 0.006). Identity came only from the button and the nav tint. | (a) The wordmark's section tag names the surface in the same spot on every page. (b) Raised `-50` ground chroma to 0.01 (cobalt and rose 0.007, their sRGB limit at L 0.985). Proof re-run: 140 pairs, 0 failures. `og-tokens.ts` and the Flip `tokens.css` re-emitted. |
| 3 | Articles with run-in heads (budget, grading, money, modern-vs-vintage, print cycles) | `**Label:** lower-case sentence` renders the label on its own line, so the next line started lower case ("graded cards at local..."). | In `mdx-components.tsx` the text after the label is a block with `first-letter:uppercase`, so the screen capitalizes it and the MDX source is unchanged. A label with no text (`**The inputs:**` over a list) now sits 16px above its list instead of 24px. |
| 4 | `/newsletter`, `/newsletter/[id]`, 404, Gut Check and Table Talk notes | These used a centred `content` or `measure` container, so their left edge sat 112px (1440) inside the header's edge. Every other page aligns to the header. | `Container` gains `column`: a narrower column, left-aligned inside the wide frame. Applied in `ArchiveView`, `IssueView`, `NotFoundContent`, and the gut-check and table-talk note bands. |
| 5 | `/newsletter` rail | At lg the kicker "Common Rare · Issue archive" wrapped at the dot inside the 8rem rail. | At lg it shows as two stacked lines without the dot; below lg it stays one line with the dot. |
| 6 | `/arcade/gut-check`, `/practice`, `/comp-check` | The coming-soon panel repeated the h1 as a visible h2. Its content was centred inside a left-aligned panel. The panel stretched to the side column's height, leaving about 200px of empty tint. The "Play The Cardboard Flip while you wait" link wrapped mid-phrase at 37px tall. | h2 is now `sr-only` ("Gut Check: coming soon"). Content is left-aligned. Panel is `lg:self-start`. The body line and the link are separate, and the link is a 44px accent quiet link with an arrow. |
| 7 | Game pages h1 | The header was capped at 46ch of 16px (~400px), so a 46px title broke after one word ("Practice / calling grades"). | Header cap is `max-w-prose`; the lead keeps `max-w-measure-lead`. |
| 8 | `/arcade` at 768 | Six columns squeezed game names and one-liners to 3 lines. | `DataTable` `hideBelow: "lg"`; Type and Best drop below 1024 (Best is "Not tracked" pre-launch anyway). |
| 9 | `/upgrade` h1 | `text-balance` split "Common Rare Premium" as "Common / Rare Premium". | `TwoTone` (claim "Common Rare", muted "Premium", stacked), the same pattern as the home hero. |
| 10 | `/upgrade` panel footer | The "Go to your account" link wrapped mid-phrase in mono, 38px tall. | Qualifier line, then a 44px quiet mono link with an arrow. |
| 11 | `/signup` | The "Sign in" link was 17px tall. | `inline-flex min-h-11`. |
| 12 | Mobile menu | Snapped open. | 200ms fade + 4px drop on open (`starting:` / `@starting-style`). Close is instant. Reduced motion zeroes it. Opacity measured 0 then 1. |
| 13 | `/games/thecardboardflip` site bar | Binder Grail and Games links were 40px. | `--sitebar-h` 44px, links `min-height: 44px` in `gamestyle.css`. The offsets all read the variable, so the layout is unchanged. |
| 14 | Dead code | `components/CardboardFlipBanner.tsx` was imported nowhere; it was on the retire list. | Deleted. |

## Checked and fine (no change)

- **Home Pocket Money figure:** empty in headless full-page captures only (lazy load never fires off-viewport). In the browser it loads (`pm-dashboard-desktop.png`, 1328x699).
- **"Small targets" that are not:** IndexBlock titles and blog/newsletter rows report 24px link boxes, but each link's `::after` covers the whole cell or row. Inline links inside prose and table cells are exempt (WCAG 2.5.8 inline exception). The Origins checkbox sits inside a 44px label.
- Focus ring: 2px `--focus-ring`, 2px offset (checked live on the wordmark and nav; global rule covers the rest). Hover states (from code): color or ground change only, 120ms, no movement.
- No pixel fonts, CRT, neon, bevels, gradients, marquees or emoji UI on any page. The one font family per surface is confirmed in computed styles (Inter, JetBrains Mono).

## Not fixed, and why

1. **Pocket Money screenshots show the pre-revamp app** (cream ground, dark header bar). They are real screenshots of the live app, and app internals are out of scope (revamp decision 9). Retake them after phase F moves the app to the emerald surface.
2. **Cardboard Flip interior:** game buttons are 32px tall (BUY, MAX, the status bar toggle), and the intro screen is centred mono. Restyling the interior is a product decision (see `specs/2026-12-11-cardboard-flip-restyle.note.md`). It should be raised to 44px in the tcgscalper source, not patched here.
3. **Root 404 renders in the system font stack** (no Inter). This is deliberate, because a font import in the root segment would preload on every route (perf architecture). Section 404s (blog, newsletter) use Inter.
4. **Origins status line can end a line with "/"** at 375. Lane C5 chose this on purpose (a trailing separator never starts a line). Left as is.
5. **Hub "Latest guides" rows** have 20px title links in a table without a stretched-link overlay. They are desktop pointer targets in a text table (inline exception), so I left them.
6. **`/login` has no "create an account" link.** The magic link creates the account on first use, so a second path would duplicate the same flow. If the copywriter wants the symmetry, it is one footer slot (max 40 chars).
7. **Flip site bar wordmark** is still the plain text "Binder Grail", not the new mark. The static game cannot import the kit. Mirroring it is a CSS-only change to make with the interior restyle.
8. **Vermilion (journal) and rose (games) are both reds** (25 degrees apart). Already a documented exception: journal's identity is its graphite ground, its Reader template and now its "/ Guides" tag.

## Copy slots touched

None rewritten. Structure only: the upgrade h1 is split into claim and rest (same words), the ComingSoonPanel heading is now sr-only, and the newsletter rail kicker is split at the dot (same words).

## Verification

- `npx tsc --noEmit -p apps/web`: exit 0.
- `npm run lint --workspace=bindergrail.com`: 0 errors. 62 warnings, all in `public/games/thecardboardflip/js/*` (pre-existing, other lanes).
- `node scripts/contrast.mjs --emit-og --emit-flip`: 140 pairs, 0 failures, all primitives in sRGB, tinted grounds at least 60 degrees apart.
- Diff grep: no hex, `rgb(`, `hsl(` or `oklch(` outside token files; no weight above 500; no `: any`; no new `"use client"`.
- No `next build` (shared dev server rule). No font changes, so preload counts are unchanged.
- Could not see locally: real `/newsletter` data, `/newsletter/[id]`, `/account`, and form error and sent states (Supabase and Beehiiv). Check them on the preview deploy.

## Needs backend

None.
