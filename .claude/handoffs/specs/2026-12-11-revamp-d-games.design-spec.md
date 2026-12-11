---
id: 2026-12-11-revamp-d-games.design-spec
kind: design-spec
status: ready
from: frontend-design
to: main-session
created: 2026-12-11
inputs:
  - .claude/handoffs/specs/design-system.md
  - .claude/handoffs/specs/2026-12-11-revamp-shell-and-kit.design-spec.md
  - .claude/handoffs/specs/2026-12-11-revamp-design-audit.audit.md
  - .claude/handoffs/copy/2026-12-11-revamp-copy-inventory.audit.md
  - .claude/handoffs/revamp-decisions.md
surface: arcade
---

# Revamp lane D: Games (arcade look retired)

Built and verified. Paths are relative to `bindergrail.com/apps/web/`. No URL, API call, request body, localStorage key or metadata/JSON-LD changed.

## 1. What changed

- **Layout** `app/arcade/layout.tsx`: `SiteFrame surface="arcade" current="arcade"` + `systemFontClass`. Press Start 2P, Pixelify Sans, VT323, `CrtOverlay`, the ink dot-grid ground and the two inner `data-surface` wrappers are gone. Metadata export untouched.
- **Lobby** `/arcade`, template **Index table**: one h1 ("Games") with mono MetaRow (date, "2 of 4 playable"); `GamesTable` (kit `DataTable`); "How it works" `SpecList` (pre-launch tense for dailies, leaderboards, tokens); one hairline newsletter row with a secondary button. Removed: in-page header and footer (double chrome, dead "HIGH SCORES" `#scores` and "HOW TO PLAY" `/arcade` links), marquee, FeaturedCabinet, DailyTile row, filter cards, "Cast a vote", token frame tiers, Friday recap claim, PlayerHud. Still ISR 300.
- **Game screens**: `GameScreen` frame = "All games" back link, kicker + the page's single h1 + lead, then a 12-col grid: the game panel (`--bg-raised`, hairline, `rounded-3`, cols 1 to 8) and a side column (How to play as numbered mono rules, Keyboard as `kbd` list from md up, More games as hairline rows with status). Below lg the side column stacks under the panel, so phones now see the rules (they were hidden before). Esc still returns to `/arcade`.
- **Gut Check** (daily + practice): game logic, `/api/arcade/gut-check/guess` body, share text and `bg-arcade-anon` / `bg-gutcheck-streak` keys unchanged. Split by job: `GutCheckGame` (state, request, streak, share), `CardViewer` (image in a fixed 320px frame, front/back via kit `FilterGroup`, light zoom dialog; its Escape no longer leaves the page), `GradePicker` (1 to 10 grid, 44px mono; confidence via `FilterGroup`), `RevealPanel` (graded vs called as two mono figures, verdict as status text, crowd bars in `--accent` with % as text), `GutCheckResults` (exact count as a mono display figure, result squares, share / practice / all games). Emoji removed from UI (share text keeps its emoji). **Added:** the keys the page always advertised now work (1 to 9, 0 = 10, Enter locks in / next; Enter on a focused button is left to the button).
- **Table Talk**: engine, RNG and `/api/arcade/table-talk/score` body unchanged. Split: `TableTalkGame` (run state), `TableTalkIntro`, `Negotiation` (mono run strip, vendor + `VendorMood` three-cell meter with text, card block with the asking price as one mono figure, vendor line as a quote with an accent rule, tactics as 56px hairline buttons, Deal / Walk away), `DealSummary`, `RunOver`, `StatRows`. Era bezels (CardFrame) replaced by the era label in mono.
- **Comp Check**: `ComingSoonPanel` with a static mono preview (last sold / next sold / higher / lower). Dropped `revalidate = 300` because the page no longer renders the date (now fully static).
- **Shared**: `useKeepInView` brings the panel top back into view on a phase/card change when it has scrolled above the viewport (phones), instant under reduced motion. Motion elsewhere: 120ms color transitions, zoom dialog fades in over 200ms via `@starting-style`; no blink, no marquee, no keyframes.
- **Cardboard Flip banner** (`components/CardboardFlipBanner.tsx`): "Arcade" labels became "Games", meta "About 10 minutes a run", slot comments added. Layout unchanged.
- **Deleted**: all of `components/arcade/` (26 files: PixelSprite, CrtOverlay, MarqueeTicker, ArcadeButton, CabinetCard, FeaturedCabinet, FeaturedBest, HudPill, TextBox, CardFrame, ui.ts, Chip, GameTopBar, GameShell, SelectGame, DailyTile, PlayerHud, PlayerStreak, StreakStrip, TopBarTokens, ResultTile, ComingSoonScreen, GameKeys, usePlayer, gutcheck/, tabletalk/). Replacements live in `components/games/`. `usePlayer` moved unchanged.
- **`app/legacy.css` deleted** and its `@import` removed from `globals.css` (the one permitted globals edit). Grep before deleting: no file in `app`, `components`, `lib` or `content` used an almanac or arcade token, class or keyframe.

## 2. Index table (lobby) columns

| Column | Content | Shown |
|---|---|---|
| Game | name (ui, 500) + one-liner (meta, muted) | always |
| Type | Story / Quick play / Daily, mono | md+ |
| Status | `StatusBadge`: Live (ok), New (accent), Coming (muted) | always |
| Today | Unlimited; launched daily: `Daily #NNN`, or "Played" (ok) from the local streak record (client leaf `DailyPlayed`); unlaunched: Not open | sm+ |
| Best | Cardboard Flip: signed-in best run from `/api/arcade/me` (client leaf `BestRun`), else "None yet"; others "Not tracked" | sm+ |
| Play | "Play →" in `--accent-text` when launched, "Preview →" muted otherwise; `aria-label` names the game | always |

Order: launched games first, then config order. Status and launch come from `lib/arcade/config.ts` only; display strings live in `components/games/catalog.ts`.

## 3. Copy slots (copywriter)

Placeholders are the copy inventory's proposals where it had one, otherwise neutral. All sentence case; caps come from CSS. Every slot is marked `{{...}}` in code.

| Slot | File | Max | Placeholder |
|---|---|---|---|
| `games.kicker` / `h1` / `lead` | `app/arcade/page.tsx` | 28 / 24 / 140 | Binder Grail games / Games / Free browser games about the Pokémon TCG hobby... |
| `games.rules.*` (5 rows) | same | term 16, detail 110 | Price, Daily games, Leaderboards, Tokens, Paid extras |
| `games.news.title` / `body` / `cta` | same | 40 / 110 / 22 | Between games / ... / Read Common Rare |
| `games.table.*` | `components/games/GamesTable.tsx` | headers 10, cells 14 | Game, Type, Status, Today, Best; Unlimited, Not open, Played, None yet, Not tracked, Play, Preview |
| `game.title` / `game.oneLiner` x4 | `components/games/catalog.ts` | 20 / 90 | per game |
| `game.type` / `game.status` | same | 14 / 10 | Story, Quick play, Daily / Live, New, Coming |
| `game.back`, rule/keys/more heads | `components/games/GameScreen.tsx` | 16 | All games, How to play, Keyboard, More games |
| `game.soon.*` | `components/games/ComingSoonPanel.tsx` | 10 / 60 / 40 | Coming / This game is not live yet. / Play The Cardboard Flip while you wait |
| `gutcheck.kicker` / `h1` / `lead` (live and coming variants) | `app/arcade/gut-check/page.tsx` | 28 / 40 / 120 | Gut Check / Can you guess the PSA grade? / ... |
| `gutcheck.rules.*`, `game.keys.*` | gut-check, practice, table-talk, comp-check pages | 70 / 24 | per page |
| `gutcheck.about.*` | gut-check page | h2 40, para 420 | inventory strings (dash swapped) |
| `gutcheck.practice.*` | practice page | 28 / 40 / 120 | Gut Check · Practice / Gut Check practice / ... |
| `gutcheck.viewer.*`, `picker.*`, `reveal.*`, `verdict.*`, `results.*`, `play.*` | `components/games/gut-check/*` | 24 (verdict 14, error 90) | sentence-case versions of the old strings |
| `compcheck.kicker` / `h1` / `lead` | comp-check page | 28 / 40 / 120 | Comp Check / Higher or lower? / Coming soon: ... |
| `tabletalk.kicker` / `h1` / `lead`, `about.*`, `about.vendor.*` | table-talk page | 28 / 40 / 120; 420; 24/70 | Table Talk · Quick play / Haggle at the card show / ... |
| `tabletalk.intro.*`, `neg.*`, `deal.*`, `over.*`, `mood.*` | `components/games/table-talk/*` | see code comments | "Deal at $x", "Deals made" (one name for the stat), "Leaderboards open soon." |
| `flip.*` | `components/CardboardFlipBanner.tsx` | shell spec §6 | Games · Free game, ... |

Copywriter to also review: the Gut Check "About" paragraph still describes the daily in present tense (shown only below a "Coming soon" panel while unlaunched).

## 4. Needs seo / backend / others

- **seo (h1 moved):** each game page's single h1 is now in the `GameScreen` header ("Can you guess the PSA grade?", "Haggle at the card show", "Higher or lower?", "Gut Check practice"); the old crawlable sections use h2. Gut Check's old h1 was "Can You Guess the PSA Grade? | Gut Check".
- **seo (noindex, decision 3):** `/arcade/gut-check`, `/arcade/gut-check/practice` and `/arcade/comp-check` are unlaunched: add `robots: { index: false }` until launch. Metadata still has em dashes and live-tense descriptions (inventory W8): titles and descriptions are seo's with copywriter strings.
- **backend-developer:** `lib/arcade/config.ts` titles and `playsLabel` are all caps (`catalog.ts` overrides them for display; sentence-case them at the source and drop the override); `lib/arcade/tabletalk/data.ts` tactic hints carry em dashes ("Big swing — big risk.", "Might snap a discount — or snap them.") that now render in the UI; `/api/arcade/me` exposes only `flipBest`, so Best shows "Not tracked" for Table Talk until a per-game best exists.
- **Main session:** `app/theme-reset.css` line 4 comment still names `legacy.css` (lanes may not edit it). Kit note for the queue: `DataTable` applies a column's `className` to both `th` and `td`, so text styles must go inside the cell (done here); consider a `cellClassName`. No kit additions requested otherwise.
- **Cardboard Flip interior** (decision 10): untouched, still Press Start 2P and black; restyle is a later pass and must land in the tcgscalper repo too.

## 5. Verification (2026-12-11)

From `bindergrail.com/`: `npx tsc --noEmit -p apps/web` exit 0; `npm run test:arcade --workspace=bindergrail.com` 21 pass, 0 fail; `npx eslint app/arcade components/games components/CardboardFlipBanner.tsx` exit 0; `node scripts/contrast.mjs` exit 0 (no new tokens or pairs). `next build` not run (shared repo, per task).

Greps on changed files: no hex/rgb/hsl/oklch, no weight above 500, no `any`, no arbitrary shadows, no pixel fonts or arcade jargon; `"use client"` only on game leaves (no page or layout). Em dashes remain only in metadata (seo) and one code comment.

Shared dev server (`localhost:3000`), five arcade routes at 375, 768, 1024 and 1440 (same-origin frames): horizontal overflow 0, smallest text 12px, computed weights 400 and 500 only, one h1 each, Inter and JetBrains Mono only, `data-surface="arcade"`. Screenshots at 375 and 1440 of the lobby, Gut Check (coming state), Comp Check and Table Talk (title, negotiation, end of run); keyboard focus ring visible on the Play link (768). Fixed during review: header cells sized by column classes, "Deal at $x" wrapping at 375 (buttons stack below sm), "1 vendors", vendor name set in mono, empty coming-soon panel (grade preview added), phase changes opening off-screen on phones (`useKeepInView`). Site-wide statuses after deleting `legacy.css`: `/`, `/about`, `/upgrade`, `/blog`, `/pocket-money`, `/origins`, `/login`, `/signup`, all arcade routes 200; `/games` 308; `/zzz` 404.

**Font preloads** (`.next/dev/server/next-font-manifest.json`, dev server): all five arcade routes **1** (the same Inter file as hub and origins), down from 3. The production manifest on disk predates this change: re-read it after the main session's build to confirm 1.

**Not seen locally (check on preview deploy):** Gut Check play, reveal and results (no Supabase, so both Gut Check pages show the coming panel); the zoom dialog; the share sheet or clipboard; signed-in Best value; "Played" state in Today; the Table Talk score post.
