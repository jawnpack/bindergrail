---
id: 2026-12-11-revamp-c3-newsletter.design-spec
kind: design-spec
status: ready
from: frontend-design
to: copywriter
created: 2026-12-11
inputs:
  - .claude/handoffs/specs/design-system.md
  - .claude/handoffs/specs/2026-12-11-revamp-shell-and-kit.design-spec.md
  - .claude/handoffs/revamp-decisions.md
  - .claude/handoffs/copy/2026-12-11-revamp-copy-inventory.audit.md
  - .claude/handoffs/copy/2026-12-11-newsletter.copy-deck.md
  - .claude/handoffs/specs/2026-12-11-revamp-backend.audit.md
surface: newsletter
---

# Design spec: newsletter (lane C3), `/newsletter` and `/newsletter/[id]`

**Intent:** the Common Rare archive reads as a dated ledger of issues, and an issue reads as a quiet column, on the violet palette.
**Surface and tokens used:** `data-surface="newsletter"` (set by the existing layout). Semantic tokens only: `bg`, `bg-raised`, `fg`, `fg-muted`, `line`, `line-strong`, `accent`, `accent-text`, `accent-tint`, `focus-ring`. No new tokens; every pair used is already proven (design-system.md section 6, newsletter rows: fg/bg 17.30, fg-muted/bg 5.98, fg-muted/bg-raised 5.46, accent-text/bg 8.39, accent-fg/accent 6.57, focus/bg 6.28). `contrast.mjs` not re-run: no token changed.
**Template:** Ledger (archive) and Reader column on the Ledger rail (issue).
**URLs, metadata, JSON-LD:** unchanged. `metadata`, `generateMetadata`, `robots: noindex`, `force-dynamic`, the auth gate (`getUser()` + `redirect('/login')`) and the `.prose` wrapper for Beehiiv HTML are as before. One `<h1>` per page.

## Layout

One grid for the whole surface: `RailLayout`, a left rail `--w-rail` (8rem) + `--space-6` gap + main column, inside `Container width="content"` (64rem). The ledger's first column is exactly rail + gap wide (`table-fixed`), so header, filter, table rows, gate, issue body and pager share one left edge.

| Width | Archive | Issue |
|---|---|---|
| 375 | Kicker stacks above h1. Table: No. / Title / Date (short `Dec 07`). Month is a full-width group row (`December 2026`). Gate frame full width, actions wrap. | "Common Rare · No. 009" stacks as a mono kicker. Prose at full width; pager cells stack. |
| 640+ | Tag column appears. | Pager becomes two cells. |
| 768+ | Subtitle line (one line, truncated, `--measure-card`) under each title. | |
| 1024+ | Rail appears: kicker, "Topic" label, and the **date rail**: a month/year cell spanning its rows, its label sticky (`top: --space-6`) while the rows scroll. Mobile group rows hide. | Rail holds "Common Rare / No. 009"; title, meta, prose, pager in the main column at `--measure`. |
| 1440 | Same, centered at 64rem. | Same. |

**Archive, top to bottom:** rail kicker + h1 (`title-l`, not display: display is hub/product only) + lead + `MetaRow` (`9 issues`, `Published {NEWSLETTER_CADENCE}`, `Latest {date}`) + subscribe prompt (secondary button, mono helper) → filter row (kit `FilterGroup`) → ledger table (mono caps headers, `line-strong` under the header, hairline rows, `bg-raised` row hover, whole row clickable via a stretched title link) → gate.

**Gate (logic unchanged):** signed-out readers see the first 2 issues of the active filter, then **one framed `Card`**: up to 3 locked rows (number, title, date) under the `.fade-out` mask (`aria-hidden`, `inert`, no blur now), a hairline, then `h2` "{n} more in the archive", body, one primary (`/signup`) and one quiet (`/login`). Same `FREE_PREVIEW_COUNT = 2`, same slices, same counts. Signed-in readers get the full ledger, no gate.

**Issue page:** back link (quiet, `← Archive`) → rail meta + h1 (`title-l`, `--measure`) + `MetaRow` (long date, `N min read`) → `.prose` body → pager (`nav`, collapsed hairline grid, `--measure` wide: "Previous issue" = older, "Next issue" = newer, each with title, `No.` and date; a missing neighbor becomes an "Archive" cell; one cell if the issue is not in the list) → end band: rail kicker, `title-m` line, **primary** subscribe button + mono helper.

**Subscribe prompt is honest:** it links to `NEWSLETTER_URL` (Beehiiv, `commonrare.bindergrail.com`), and the helper names that host and the cadence from `lib/site-config` (`Email from commonrare.bindergrail.com. Free, weekly.`). No "unlock", no welcome-email claim, no send day.

**Motion:** row and pager-cell hover background 120ms; link underline 120ms; on filter change the ledger groups and the gate fade in over 160ms via `@starting-style` (Tailwind `starting:`), opacity only. `motion-reduce:transition-none` on those, plus the global reduced-motion block.

## Components (`components/newsletter/`, all server except one)

| File | Job |
|---|---|
| `ArchiveView.tsx` | `/newsletter` composition (bands, containers) |
| `ArchiveHeader.tsx` | kicker, h1, lead, meta line, subscribe prompt |
| `IssueArchive.tsx` | **client island**: filter state and the gate decision (the only `"use client"`) |
| `IssueLedger.tsx` | the ledger `<table>`, one `<tbody>` per month, date rail |
| `IssueGate.tsx` | the framed gate: faded teaser rows + notice + actions |
| `ArchiveEmpty.tsx` | empty / failed-fetch state |
| `IssueView.tsx` | `/newsletter/[id]` composition |
| `IssueHeader.tsx` | back link, rail meta, h1, meta line |
| `IssueBody.tsx` | Beehiiv HTML inside `.prose` |
| `IssuePager.tsx` | previous / next issue nav |
| `IssueSubscribe.tsx` | end-of-issue subscribe band |
| `SubscribeLink.tsx` | the honest subscribe button + helper (used twice) |
| `RailLayout.tsx` | rail + main grid (used 8 times) |
| `format.ts` | pure: UTC date formats (server and island always agree, no hydration drift), issue number `009`, month grouping, reading minutes, neighbors |

The route files are now data only. `NewsletterArchive.tsx` (whole-archive client component) is deleted. The issue page also calls `getIssues()` (fetch-cached 1 h in `lib/beehiiv.ts`) for the number and neighbors.

## Copy slots (copywriter fills these; each is marked `{{slot}}` in the file)

| Slot id | File | Max | Placeholder now |
|---|---|---|---|
| archive.kicker | ArchiveHeader | 28 | Common Rare · Issue archive |
| archive.h1 | ArchiveHeader | 32 | Every issue, one place. |
| archive.lead | ArchiveHeader | 140 | current deck string |
| archive.meta.count / cadence / latest | ArchiveHeader | 16 / 22 / 28 | `9 issues` / `Published {NEWSLETTER_CADENCE}` / `Latest {date}` |
| subscribe.button | SubscribeLink | 18 | Subscribe free |
| subscribe.helper | SubscribeLink | 70 | Email from {host}. Free, {NEWSLETTER_CADENCE}. (keep host + constant) |
| filter.rail / filter.label | IssueArchive | 10 / 24 | Topic / Filter issues by topic |
| ledger.head.month / number / title / tag / date | IssueLedger | 8 / 4 / 10 / 8 / 8 | Month / No. / Title / Tag / Date |
| ledger.caption (sr-only) / ledger.empty | IssueArchive | 40 / 60 | Common Rare issues, newest first / No {tag} issues yet. |
| gate.title / body / primary / secondary | IssueGate | 32 / 110 / 24 / 12 | {n} more in the archive / deck string / Create a free account / Sign in |
| empty.title / body / action | ArchiveEmpty | 40 / 120 / 24 | The archive didn’t load. / Recent issues are on the Common Rare site. / Read on Common Rare |
| issue.backLink / issue.kicker | IssueHeader | 16 / 16 | Archive / Common Rare |
| issue.meta.reading | IssueHeader | 12 | {n} min read |
| pager.label / prev / next / archive / archive.title | IssuePager | 20 / 16 / 16 / 16 / 24 | More issues / Previous issue / Next issue / Archive / Every issue, one place |
| issue.cta.kicker / issue.cta.line | IssueSubscribe | 16 / 48 | Common Rare / Get the next issue by email. |

Cadence wording must interpolate `NEWSLETTER_CADENCE`; never write a frequency literally.

## States

- **Empty / failed fetch:** `ArchiveEmpty` (does not claim nothing was published; links to the Beehiiv site). Meta line drops count and latest.
- **Filter with no matches:** ledger empty row.
- **Signed out:** gate. **Signed in:** full ledger.
- **Issue not in list** (list capped at 100 or fetch failed): no number in rail, pager shows one Archive cell.
- **Loading:** server-rendered; none.
- **Reduced motion:** fades and hover transitions off.

## Verification (2026-12-11)

- `npx tsc --noEmit -p apps/web`: exit 0. `npx eslint components/newsletter "app/(public)/newsletter"`: exit 0. `next build` not run (shared repo, per task).
- Grep on all C3 files: no hex/rgb/hsl/oklch, no weight above 500, no `any`, no em dashes; only `"use client"` is `IssueArchive.tsx`.
- Real routes still 500 locally (no Supabase env). Rendered through a **temporary** scratch route under the newsletter layout with fake issues, captured with a private headless Chrome (the shared browser pane was being driven by other lanes). **The scratch route is deleted** (`/newsletter/scratch-c3` now falls through to `[id]`, 500 as baseline). States checked: signed-out, signed-in, empty, issue with both neighbors, newest, oldest, orphan issue.
- At 375 / 768 / 1024 / 1440 on every state: no horizontal scroll, smallest text 12px, weights 400/500 only, only Inter and JetBrains Mono, one h1, `data-surface="newsletter"`. 1440 at 200% zoom: reflows to the mobile layout, no overflow. Keyboard Tab to a ledger link: 2px violet ring, 2px offset. Filter click: `aria-pressed` updates, gate recomputes. Teaser list is `inert` + `aria-hidden`.
- Fixed while checking: a `colSpan` wider than the displayed columns added a phantom column at 375 and crushed titles; the month row now mirrors the visible cells.
- **Check on preview deploy:** real Beehiiv HTML in `.prose` (inline email styles, images, tables), signed-in vs signed-out with a real session, `/login` redirect, real issue counts.

## Requests (not mine to edit)

- **C2 (`app/prose.css`):** add `img { height: auto; max-width: 100% }` and `table { display: block; max-width: 100%; overflow-x: auto }` to `.prose`, then I drop the four arbitrary variants in `IssueBody.tsx`. Also consider a non-italic blockquote (the plugin default is italic).
- **design-system.md owner:** section 4 Ledger says `--bg-selected` on hover; the kit `DataTable` and this ledger use `--bg-raised`. Recommend the doc says raised (quieter, one hover across all tables). Add `RailLayout` to the kit if blog (year groups) or arcade need the rail; it is local to newsletter until a third use.
- **Kit:** none required. Candidate: `DataTable` row groups (`groupBy` + rail) if a second surface wants a ledger.

## Needs backend

Nothing blocking. Existing stubs apply: stub 1 (stable issue `number`, pagination past 100, a real `tag` source: the ledger shows both), stub 2 (sanitize issue HTML, strip inline email colors, size images for CLS), stub 3 (static archive with a session island; `IssueArchive` already takes `isLoggedIn` as a prop, so only the page changes). `findNeighbors`/`readingMinutes` live in `components/newsletter/format.ts`; backend may move them to `lib/` with tests.
