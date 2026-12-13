---
id: 2026-12-11-revamp-lighthouse-pass-2
kind: audit
status: ready
from: seo
to: main-session
created: 2026-12-11
---

# Revamp pass 2: Lighthouse and Core Web Vitals proxies (production build)

**Method.** `npm run build --workspace=bindergrail.com` (exit 0, 45 static pages), served with `next start -p 3100` on localhost. Lighthouse 13.8 with Chrome 158 headless, default mobile (simulated 4x CPU, slow 4G) and `--preset=desktop`, one run per cell. Lab data on localhost: no CDN, no GTM/Ahrefs (lazyOnload, not measured), no field data (Search Console not connected). Treat as diagnostics, not CrUX.

## Scores (Performance / Accessibility / Best Practices / SEO)

| Page | Mobile | LCP | CLS | TBT | Desktop | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| / | 100/100/100/100 | 1.1 s | 0 | 30 ms | 100/100/100/100 | 0.3 s | 0 | 0 |
| /blog | 100/100/100/100 | 1.1 s | 0 | 30 ms | 100/100/100/100 | 0.3 s | 0.001 | 0 |
| /blog/is-grading-pokemon-cards-worth-it | 100/100/100/100 | 1.1 s | 0 | 40 ms | 100/100/100/100 | 0.3 s | 0 | 0 |
| /pocket-money | 96/100/100/100 | 2.1 s | **0.102** | 40 ms | 100/100/100/100 | 0.3 s | 0 | 0 |
| /origins | 100/100/100/100 | 0.9 s | 0 | 70 ms | 100/100/100/100 | 0.2 s | 0 | 0 |
| /arcade | 100/100/96/100 | 0.9 s | 0 | 80 ms | 100/100/96/100 | 0.2 s | 0.004 | 0 |
| /about | 100/100/100/100 | 0.9 s | 0 | 40 ms | 100/100/100/100 | 0.2 s | 0 | 0 |
| /upgrade | 100/100/100/100 | 0.9 s | 0.001 | 60 ms | 100/100/100/100 | 0.2 s | 0 | 0 |
| /login | 100/100/100/**63** | 0.9 s | 0 | 80 ms | 100/100/100/**63** | 0.2 s | 0 | 0 |
| /games/thecardboardflip (extra) | 98/98/100/100 | 0.9 s | 0.089 | 60 ms | 100/98/100/100 | 0.2 s | 0.024 | 0 |

Explained non-issues: `/login` SEO 63 is `is-crawlable` failing because the page is deliberately `noindex`. `/arcade` Best Practices 96 is a console error from `/api/arcade/me` returning 500 locally (no Supabase env); verify on the preview.

## Findings

1. **Pocket Money mobile CLS 0.102** (limit 0.1), reproduced on two reruns (LCP 1.4 s on rerun, so 2.1 s was noise). Culprit: the phone screenshot column (`div.lg:col-span-6 ... figure > img`, `app/(public)/pocket-money/page.tsx` line ~100, `AppFrame`), Lighthouse causes: "media element lacking an explicit size" and a late web font (JetBrains Mono latin, deliberately `preload: false`). The `<img>` has width 600 and height 883, but `h-auto w-full` plus the next/image `sizes` leaves the box unreserved until styles settle. Owner: frontend-design. Fix: give the `AppFrame` image wrapper `style={{ aspectRatio: "600 / 883" }}` (or Tailwind `aspect-[600/883]`) so the space is reserved before decode, then re-run Lighthouse mobile on `/pocket-money`. If CLS stays above 0.1, also set the statement label text in a fixed-height row.
2. **Cardboard Flip CLS 0.089 mobile** (under 0.1, watch). Not in the revamp scope beyond head tags.
3. **`label-content-name-mismatch`** on every page with a section wordmark (`/blog`, article, `/pocket-money`, `/origins`, `/arcade`, `/login`): the home link has `aria-label="Binder Grail home"` but visible text "Binder Grail /GUIDES" (or /GAMES etc.). WCAG 2.5.3: the accessible name must contain the visible text. Owner: frontend-design, shell wordmark component (the `a.group` in the header). Fix: `aria-label` that starts with the visible text, e.g. `Binder Grail /Guides, home`, built from the same section label prop. Does not move the Accessibility score (weight 0) but is a real voice-control issue.
4. **Cardboard Flip a11y 98**: `heading-order` (visually hidden h1 then h3 "BUY" in `#places`, no h2 between) and `td-has-header` (market table cells without `<th>`). Owner: frontend-design for `js/game.bundle.js` sources (`js/*.js`); change the place-group `h3` to `h2`, add `<th scope="col">` headers. Not a ranking issue.
5. `network-dependency-tree-insight` shows on every page: informational (CSS then font chain), no action.

## Production build proxies (curl, gzip level 6)

Shared across routes: 2 render-blocking CSS files, 69 KB raw / 13 KB gzip (7.5 KB is the next/font `@font-face` sheet, 64 KB is app CSS). One preloaded font, Inter latin woff2 (47 KB, the same file serves 400 and 500). JetBrains Mono is intentionally not preloaded. Both families have `font-display: swap` and size-adjusted fallbacks (`Inter Fallback` 107.12%, `JetBrains Mono Fallback` 134.59%), so swap shift is small.

| Route | HTML raw / gzip | JS chunks (raw / gzip) | Total gzip (HTML+CSS+JS+font) | img tags (priority) |
|---|---|---|---|---|
| / | 135 KB / 14 KB | 10 (638 / 191 KB) | ~267 KB | 1 (lazy) |
| /blog | 125 / 14 | 10 (625 / 187) | ~262 | 0 |
| article | 124 / 18 | 10 (643 / 194) | ~273 | 0 |
| /pocket-money | 110 / 13 | 10 (638 / 191) | ~266 | 1 (fetchpriority high) |
| /origins | 78 / 8 | 10 (630 / 189) | ~258 | 0 |
| /arcade | 89 / 10 | 10 (625 / 187) | ~258 | 0 |
| /arcade/table-talk | 75 / 10 | 10 (655 / 197) | ~268 | 0 |
| /about | 99 / 10 | 9 (623 / 186) | ~257 | 0 |
| /upgrade | 85 / 9 | 10 (628 / 188) | ~258 | 0 |
| /login | 51 / 6 | 12 (858 / 250) | ~317 | 0 |

Reading: marketing routes cost about 190 KB gzip of JS, almost all shared framework and shell (largest chunks 69, 38, 38 KB gzip), so route-specific JS is small. `/login` is heaviest (+60 KB, Supabase client for the magic-link form), acceptable for a noindex page. Article HTML is 124 KB raw because the on-page outline and related reading are server-rendered; gzip 18 KB is fine. The only content images are one lazy image on `/` and the priority image on `/pocket-money`; all `<img>` have width, height and alt; no images on `/blog`, `/origins`, `/about`. Pocket Money's priority image is correct for LCP.

## What I own and applied

Cardboard Flip head (see the review). No other code changed for performance. Per the perf architecture memory, I did not touch font preloads or the shell.

## Next

frontend-design: findings 1, 3, 4. Re-run Lighthouse mobile on `/pocket-money` after the aspect-ratio fix and aim for CLS under 0.1 with margin. After deploy, read CrUX/PageSpeed Insights field data; lab numbers on localhost are optimistic.
