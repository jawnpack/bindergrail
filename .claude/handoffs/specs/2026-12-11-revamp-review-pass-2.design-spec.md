---
id: 2026-12-11-revamp-review-pass-2.design-spec
kind: design-spec
status: ready
from: frontend-design
to: main-session
created: 2026-12-11
inputs: [.claude/handoffs/revamp-decisions.md, .claude/handoffs/specs/design-system.md, .claude/handoffs/specs/2026-12-11-revamp-review-pass-1.design-spec.md, .claude/handoffs/screenshots/pass-1/surfaces-compare-1440.png]
surface: all
---

# Revamp review, pass 2 (design): one family, seven faces

**Problem (coordinator, after pass 1):** side by side, the seven sections read as the same white page with a different button color. Grounds differed by a 0.007 to 0.01 chroma whisper, and every template opened the same way (kicker, title, lead on plain ground).

**Intent:** each section gets one deliberate, template-specific move, built from tokens only. The type, grid, spacing scale, hairlines and component DNA stay shared, so the sections still read as one family. Body text stays on plain, high-contrast grounds.

Compare: `screenshots/pass-1/surfaces-compare-1440.png` (before) and `screenshots/pass-2/surfaces-compare-1440.png` (after, first viewport of all seven).

## The shared system move

| Layer | Before | After |
|---|---|---|
| Signature ground | none (L 0.985 ground only) | `--bg-band` = ramp `-150`, L 0.93, C 0.032 to 0.055. That is 3 to 5 times the old ground chroma, clearly visible, and inside sRGB. Graphite `--neutral-150` for journal and account. |
| Hairlines | neutral `--neutral-200` everywhere | `--line` uses the section's `-200` step (graphite on journal and account). `--line-band` (`-300`) is the rule drawn on a band. |
| Eyebrow | mono caps, muted | the same, plus one accent **mark** in seven shapes: hub/account square (the wordmark's grail slot), journal margin bar, newsletter ledger rule, Pocket Money coin, Origins diamond, games play triangle. Same size, position and color role; the shape names the section. |
| Section numbers | `01` muted everywhere | per-section prefix and frame: hub `01` in a hairline cell, journal `§ 01`, newsletter `No. 01`, Pocket Money `S-01`, games `#01` |
| Footer | page ground | the section's `--bg-raised` tint, so every page ends in its own color |
| OG card | `--bg` | `--bg-band`, `--line-band` foot rule (`app/api/og/route.tsx`, values from regenerated `og-tokens.ts`) |
| Proof | 140 pairs | 196 pairs (8 band pairs added per surface), 0 failures, hue separation unchanged |

## Per section: before and after

### Hub (Index): cobalt band with visible grid
- **Before:** headline and data strip on near-white; the "grid" existed only as the IndexGrid's hairlines below the fold.
- **After:** the hero sits on the cobalt band, and from 1024px up the twelve column guides are drawn in `--line` behind it (`components/hub/GridLines.tsx`, decorative, `-z-10` inside an isolated hero). The grid you build on is now visible. The data strip is plain `--bg` cells ruled in `--line-band`, so the figures sit on a high-contrast surface. Section numbers are boxed cells (`01`), echoing the index cells. IndexBlock arrows nudge 4px on hover. The latest-guides rows are now whole-row links (fixes pass-1 deferral 5: the 20px links became 44px+ rows).
- `/about` and `/upgrade` inherit the band through `HubHero`.

### Journal (Reader): graphite masthead, double ink rule
- **Before:** "Guides" at title-l on near-white, identical in shape to Games.
- **After:** a full-bleed graphite masthead holds the kicker (margin-bar mark), a mono "Latest YYYY-MM-DD" on the right, "Guides" at display size, and the lead in cols 7 to 12 at lg. It closes with a 3px double `--fg` rule (a newspaper masthead, the one heavy line on the site). Article pages get a slim graphite running head on the reading column's axis (back link left, mark and tag right). The same double rule hands the article head off to the body. The reading column itself stays on the plain graphite ground.

### Newsletter (Ledger): the violet date rail
- **Before:** a rail existed in the grid but was invisible.
- **After:** from lg, one violet column (`components/newsletter/RailBand.tsx`, `--w-rail`, `--bg-band`) runs unbroken from the header to the footer. The kicker, "Topic" and every month cell sit on it. The ledger's month column is exactly the rail width and paints the band, and the rail gap moved into the No. cell. It is the same on the issue page (`IssueView`). The rail kicker hides its mark at lg (the band is the mark there), so "Issue archive" no longer wraps. I tried dotted ledger leaders for row rules and dropped them: border-collapse draws dots per cell and showed seams. Rows use the tinted `--line`.

### Pocket Money (Spec sheet): emerald product stage
- **Before:** the phone screenshot floated in a small raised frame.
- **After:** the screenshot is mounted (plain `--bg` mount, hairline) on an emerald stage that fills the right column: a `--bg-band` panel, `--line-band` frame, `--round-3`, with a mono caption (coin mark) at its head. Spec sections are numbered `S-01` to `S-03`. Spec rows use emerald-tinted hairlines.

### Origins (Single focus): ochre ground, large type
- **Before:** title-l claim on a near-white page.
- **After:** the whole space between header and footer is the ochre band. The claim is display size (three fragments, never broken inside; fits at 375). The field is plain `--bg` with a `--line-strong` edge (3.47:1 on the band). The status line hairline is `--line-band`. The raised footer below it reads as a separate plane.

### Games (Index table): rose header band, scoreboard head
- **Before:** the same kicker/title/lead as Guides, and a plain table.
- **After:** a rose header band on the lobby and on every game page (`GameScreen` head). The table gets a `#01` index column (read as data, under a visually hidden "No." header) and a raised rose header row (`DataTable head="raised"`, first and last columns inset `--space-3`). Game panels are unchanged (plain raised panels).

### Account (Form): sheet on a desk
- **Before:** a form column on a graphite page, indistinguishable from any other page's top-left.
- **After:** `(auth)` pages put the form on one plain sheet (`--bg`, `--line-band`, `--round-3`, 24px/32px padding) on a graphite desk (`--bg-band`). The settings pages (`(dashboard)`) are unchanged, because they cannot render locally.

## Motion
Only additions: the IndexBlock arrow translate (120ms, transform). The existing row and nav color transitions remain. Entrance animations on heroes were rejected, because an opacity-0 h1 delays LCP. The global reduced-motion block zeroes everything.

## Copy slots touched
No strings were rewritten. New structure only:
- `/blog` masthead meta `Latest <date>`: the label "Latest" (max 10 chars) is a copy slot. I removed the duplicate guide count (the filter's live count stays).
- Games table hidden header "No." (max 6).
- Pocket Money stage caption: the existing `caption` prop, now at the stage head.

## Verification
- `npx tsc --noEmit -p apps/web`: exit 0.
- `npm run lint --workspace=bindergrail.com`: 0 errors, 62 warnings, all in `public/games/thecardboardflip/js/*` (pre-existing).
- `node scripts/contrast.mjs --emit-og --emit-flip`: 196 pairs, 0 failures, all primitives in sRGB, tinted grounds at least 60 degrees apart. Both generated files rewritten.
- Diff grep (all changed app files except token files): no hex, `rgb(`, `hsl(` or `oklch(`; no weight above 500; no `: any`; no new `"use client"`.
- Sweep (headless Chrome, scratch CDP script): 11 pages x 375/768/1024/1440. Pages: `/`, `/about`, `/upgrade`, `/blog`, one post, newsletter (fake data on a throwaway route, deleted afterwards), `/pocket-money`, `/origins`, `/arcade`, `/arcade/table-talk`, `/login`. Results: 0 horizontal overflow, 12px minimum text, 500 maximum weight. Tap targets under 44px: none, except the article outline links at xl (32px, single-line items). Those are pointer-only at 1280px+ and meet WCAG 2.5.8 (24px). Raw numbers: `screenshots/pass-2/measure-*.json`.
- 200% zoom (720 and 640 CSS px, the 1440 and 1280 viewports at 200%) on `/`, a post, `/origins`, newsletter and `/arcade`: 0 overflow, 12px minimum, no small targets. Samples: `screenshots/pass-2/zoom200-*.png`.
- Focus: on the Origins band, keyboard focus on "Join the waitlist" draws a 2px ochre-600 ring at a 2px offset (4.93:1 on the band). Proven for every surface's band in the table.
- No font changes, so preload counts are unchanged (1 per route). No `next build` (shared dev server rule).
- Could not see locally: real `/newsletter` data and `/newsletter/[id]` (rendered with fake issues only); `/account`; form error and sent states. Check them on the preview deploy.

## Not done, and why
1. **Per-section favicons.** `app/icon.png` is a single static file. Per-section icons would need an `icon.tsx` ImageResponse route in each section layout, which adds 7 routes for little gain. OG cards carry the section color instead.
2. **Cardboard Flip interior.** It only picks up the regenerated tokens (its `--line` is now rose-tinted). The interior restyle is still the product decision in `specs/2026-12-11-cardboard-flip-restyle.note.md`.
3. **Pocket Money screenshots** still show the pre-revamp app (pass-1 deferral 1). The new stage makes this more visible, so retake them after phase F.
4. **Journal vermilion vs games rose** remain 25 degrees apart (documented exception). The graphite masthead and double rule now separate the two sections more than hue does.

## Needs backend
None.
