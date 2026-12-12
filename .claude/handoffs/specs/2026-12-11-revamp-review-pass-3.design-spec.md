---
id: 2026-12-11-revamp-review-pass-3.design-spec
kind: design-spec
status: ready
from: frontend-design
to: main-session
created: 2026-12-12
inputs: [.claude/handoffs/revamp-decisions.md, .claude/handoffs/specs/design-system.md, .claude/handoffs/specs/2026-12-11-revamp-review-pass-1.design-spec.md, .claude/handoffs/specs/2026-12-11-revamp-review-pass-2.design-spec.md, .claude/handoffs/copy/2026-12-11-revamp-review-pass-2.copy-review.md, .claude/handoffs/seo/2026-12-11-revamp-seo-review-pass-2.seo-review.md]
surface: all
---

# Revamp review, pass 3 (design): fine-toothed comb

**Intent:** close the items routed to design, then sweep every page again for wraps, density, motion, focus, print and the light-only promise, and fix what the sweep finds.

## Method

- Headless Chrome over CDP (scratch scripts, not in the repo). Audit per page and width: horizontal overflow, smallest text, heaviest weight, targets under 24px, one-word last lines (headings, paragraphs, list items, cells, links), image natural vs displayed size, sticky elements, computed `color-scheme` and `accent-color` on controls.
- Pages: `/`, `/about`, `/upgrade`, `/blog`, all 12 articles, newsletter archive and issue (fake data on two throwaway routes, deleted), `/pocket-money`, `/origins`, `/arcade`, `/arcade/table-talk`, `/arcade/gut-check` (+ `/practice`), `/arcade/comp-check`, `/games/thecardboardflip`, `/login`, `/signup`, root 404, blog 404, and the mobile menu open at 375 and 768.
- Widths: 375, 768, 1024, 1440 for every page (12 articles at 375 and 1440, the longest title also at 768 and 1024), plus 320 after the fixes. 200% zoom as 720 and 640 CSS px on `/`, the longest-title article, `/pocket-money`, `/arcade`.
- Keyboard: real Tab events through `/` and through `modern-vs-vintage-pokemon-investing` (longest title, 63 chars, 9 outline items) end to end, recording each stop, its ring and whether it is on screen.
- Emulated `prefers-color-scheme: dark` plus `prefers-reduced-motion: reduce` on `/origins`. Layout shift measured on a throttled, cache-off cold load at 375 (DPR 2).

Screenshots: `.claude/handoffs/screenshots/pass-3/` (full pages after the fixes; `before-*` for two baselines; `menu-open-*`; `zoom200-*`).

## Routed items (copy review pass 2, seo review pass 2)

| # | Item | Fix |
|---|---|---|
| 1 | Home and About index badge for Games said "New"; two games are live | `StatusBadge status="live"` in `(home)/page.tsx` and `about/page.tsx`. |
| 2 | Article meta read "Updated: Updated Jul 2026" to screen readers | `MetaRow` items take `showLabel`: the label prints before the value and is announced once. The article passes `{ label: "Updated", showLabel: true, value: "Jul 2026" }`. Visible text unchanged. |
| 3 | Table Talk listed the vendors twice with different lines | Dropped the page's "The vendors" section. The title screen keeps the list, read from `lib/arcade/tabletalk/data.ts`, the one source. |
| 4 | Gut Check showed present-tense "How to play" above "How it will work" | `GameScreen` takes `coming` (rules heading "How it will play", keyboard list hidden: nothing to press yet) and an optional `howToPlay`. Gut Check passes no rules while unlaunched, so "How it will work" is the only rules block. Practice and Comp Check use `coming`. When a game launches the present-tense rules come back by themselves (`coming={!play}`). |
| 5 | Per-section favicon | Skipped, as agreed. |
| 6 | `/pocket-money` mobile CLS 0.102 (seo) | Cause found on home first: JetBrains Mono was not preloaded. At 375 a mono hero kicker wraps to two lines in the fallback, then one line in the real face, and the hero moves up 11px (home 0.035 locally). Mono is now preloaded (`app/fonts-system.ts`). After: home 0.0000, `/pocket-money` 0.0000 on the same throttled cold load. `AppFrame` also pins `aspect-ratio` from its width and height. I could not reproduce the 0.102 locally (it was 0 before too), so re-measure on the preview deploy. |
| 7 | Wordmark name "Binder Grail home" did not contain the visible "Binder Grail / Guides" (WCAG 2.5.3); two nav landmarks named "Main" (seo) | No `aria-label`. The name is the visible text plus a hidden ", home": "Binder Grail Guides, home" (slash and mark aria-hidden, an explicit space keeps the words apart). The mobile nav is now "Menu". |
| 8 | Cardboard Flip: `h3` BUY follows the `h1` with no `h2`; market cells lack `th` (seo) | `index.html`: a visually hidden `h2` "Locations" labels `#places` (absolute, so the board grid is unchanged). Order is now h1, h2, h3. **Not fixed:** the market tables are written by `game.js` template strings, so header cells need a JS edit. Flagged below for the tcgscalper source. |
| 9 | `/origins` has no `h2` (seo) | A visually hidden `h2` "Join the Origins waitlist" (slot max 40) heads the form section. The Single focus layout is unchanged. |

## Sweep findings and fixes

| # | Where | Finding | Fix |
|---|---|---|---|
| 1 | Site-wide | `color-scheme` was `normal`, so a dark OS could render native controls, scrollbars and autofill dark. Checkboxes were browser blue. | `html { color-scheme: light }`, `[data-surface] { accent-color: var(--accent) }`. Verified under emulated dark: page, input and checkbox stay light; the Origins checkbox is ochre. The Flip's `gamestyle.css` also declares `color-scheme: light`. |
| 2 | Site-wide | Wrap rules lived only on some elements, and `text-pretty` on inline spans did nothing (`text-wrap` acts on block boxes). Hub "Latest" titles at 375 ended on "test"; Beehiiv issue HTML had no wrap rule; one Upgrade h3 orphaned. | Base layer: `:where(h1–h4, figcaption) { text-wrap: balance }`, `:where(p, li, dd, dt, blockquote, td) { text-wrap: pretty }` at zero specificity. Hub latest titles are block links with `text-balance`. Outline entries balance. The Comp Check tagline pretty-wraps. |
| 3 | Two-tone headings | "The Cardboard Flip. A / 30-day card shop sim." (lone "A"); "Free, / honest about status."; "Common / Rare Premium" at 375. | `TwoTone`: short leading words (a, an, the, for, of, to, no) take a no-break space. When the claim is a whole sentence, the qualifier starts its own line below md. `stacked` now stacks at every width. |
| 4 | Home, Pocket Money band at 375 | The desktop dashboard screenshot shrank to about 4px text. | New `hub/DashboardShot`: an art-directed `<picture>` (Next `getImageProps`) with the phone screenshot (600x883, max 24rem) below 768 and the desktop shot from 768. Each source carries its own width and height. |
| 5 | `/arcade` table at 375 | The Status column squeezed Game to about 100px; one-liners wrapped every two words (7-line rows). | Below 640 the status badge folds under the one-liner and its column hides (only one badge is ever displayed). The Game cell roughly doubles in width. |
| 6 | `/newsletter` (and every tagged section) at 1024 | The wordmark's section tag pushed the nav: "Pocket / Money" wrapped and "Sign up free" broke onto two lines. | Nav links and every `Button` label are `whitespace-nowrap`. The section tag hides from 1024 to 1279 (the active nav item names the section there) and below 360. Verified: all header items are 44px single-line at 1024 on four sections. |
| 7 | `/arcade` "Between games" at 768 | "Read Common / Rare" wrapped inside its button. | No-wrap buttons, and the band splits 7/5 at md (8/4 from lg). |
| 8 | 320px | Pre-existing: wordmark plus tag plus Menu needed 357px, so `/pocket-money` and `/newsletter` scrolled sideways (37px and 21px). | Tag hides below 360px. 320 scroll width is now 320 on every page. |
| 9 | Articles, keyboard and screen reader order | The margin outline came after the article and related reading in source, though it sits top-left. | Source order is now head, outline, body. The reader grid places the outline in column 1 across both rows, so the layout is unchanged. Tab: running head, then outline 01 to 09, then the body links. Screen readers still meet the h1 first. |
| 10 | Article outline, sticky | Not capped to the viewport. | `max-height: 100dvh - 2 x space-8`, scrolls inside, with 4px inner padding so focus rings are not clipped. Measured: sticks at 64px through the article, releases at its end. An outline jump lands the heading 48px from the top and the marker follows. |
| 11 | Print | No print rules: header, menu, footer, outline and signup printed, and grounds could print tinted. | `@media print`: grounds transparent, `[data-print="hide"]` on header, footer, outline and article signup, and article links print their URL. |
| 12 | Fragment jumps outside articles | No scroll margin. | `:where([id]) { scroll-margin-top: var(--space-6) }` (article h2s keep their own, larger value). |
| 13 | Pocket Money S-03 at 375 | "Start tracking free" sat between the heading and the questions. | `SheetSection` shows the aside after the content below lg and in the rail from lg (one copy displayed). |
| 14 | Cardboard Flip | The hidden `h1` (and the inventory `th`) used browser-default bold, 700. | `h1, th, strong, b { font-weight: 500 }` in `gamestyle.css`. Measured max weight on the page is now 500. |

## Checked and fine

- **Keyboard, home** (1440): 40 stops in visual order. Skip link first, then header, hero, index, latest rows, bands and footer. Every stop has the 2px ring and none is off screen.
- **Reduced motion:** the menu transition computes to 0.01ms, and no other motion runs.
- **Mobile menu** at 375 and 768: the active item is tinted, the panel overlays without shifting content, and Close is labelled.
- **Hover and focus:** one convention per link type, unchanged. Inline prose links are always underlined. Quiet links underline on hover or focus. Row links tint the row.
- **Images:** every image's srcset covers its displayed size, and no article renders a hero image today.
- **200% zoom** (720 and 640 CSS px) on four pages: no overflow, 12px minimum, no small targets.
- **Long title** (63 chars) at 375 to 1440: balanced, no overflow, and the running head and outline hold.

## Not fixed, and why

1. **Flip market tables need `th`.** The rows come from `js/game.js` (`renderMarket`, the `<table class="mk">` strings). The fix is a header row (`<tr><th scope="col">Box</th><th scope="col">Price</th><th scope="col"><span class="vh">Actions</span></th></tr>`) in the tcgscalper source. This pass was limited to HTML and CSS (no game logic), and it belongs in the restyle note `specs/2026-12-11-cardboard-flip-restyle.note.md`.
2. **Two paragraphs where Chrome's `pretty` declines to rebalance:** the Pocket Money step "...has its own password sign-in." at 768 and 1440, and one modern-vs-vintage paragraph. A no-break space in the string would fix them, which is the copywriter's or blog-writer's call.
3. **`/login` at 375:** the sheet-on-desk leaves the lower desk empty. That is the pass-2 Form template, and a short form should look short. Left.
4. **Not seen locally:** real Beehiiv data, `/newsletter/[id]` gating, `/account`, and form error and sent states. Check them on the preview deploy, along with mobile CLS on `/pocket-money`.

## Copy slots touched

- Visually hidden `h2` on `/origins`: "Join the Origins waitlist" (max 40).
- Visually hidden `h2` on the Flip: "Locations" (max 20).
- `GameScreen` label "How it will play" (max 16).
- Wordmark hidden suffix ", home".
- No visible strings were rewritten. Removed: the duplicate Table Talk vendor list (`VENDOR_NOTES`).

## Verification

- `npx tsc --noEmit -p apps/web`: exit 0.
- `npm run lint --workspace=bindergrail.com`: exit 0, 0 errors, 62 warnings, all in `public/games/thecardboardflip/js/*` (pre-existing).
- `node scripts/contrast.mjs`: 196 pairs, 0 failures. No palette changes, so `og-tokens.ts` and the Flip `tokens.css` were not regenerated.
- Diff grep over the changed app files: no hex, `rgb(`, `hsl(` or `oklch(`; no weight above 500; no `: any`; no new `"use client"`.
- Final audit, 19 pages at 320, 375, 768, 1024 and 1440: 0 overflow, 12px minimum, 500 maximum, `color-scheme: light` everywhere. Small targets: only the Origins checkbox, inside its 44px label.
- Font preloads: **2 per route** (Inter plus one JetBrains Mono file), was 1. Read from the dev server's flight hints on home, Pocket Money, blog, arcade and login. No `next build` (shared dev server rule), so confirm the counts in `.next/server/next-font-manifest.json` after the next production build.
- The throwaway routes `newsletter/zz-pass3-fake` and `zz-pass3-issue` are deleted.

## Needs backend

None.
