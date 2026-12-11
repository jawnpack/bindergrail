---
id: 2026-12-11-revamp-c1-hub.design-spec
kind: design-spec
status: ready
from: frontend-design
to: copywriter
created: 2026-12-11
inputs:
  - .claude/handoffs/specs/design-system.md
  - .claude/handoffs/specs/2026-12-11-revamp-shell-and-kit.design-spec.md
  - .claude/handoffs/specs/2026-12-11-revamp-design-audit.audit.md
  - .claude/handoffs/copy/2026-12-11-revamp-copy-inventory.audit.md
  - .claude/handoffs/revamp-decisions.md
surface: hub
---

# Design spec: revamp lane C1, hub (`/`, `/about`, `/upgrade`)

**Intent:** the hub reads as one quiet index of Binder Grail. Every page is a stack of numbered sections on a 12-col grid, with figures in mono and nothing decorative.
**Surface and tokens:** `data-surface="hub"` (cobalt 255), set by the existing layouts. Only semantic tokens: `bg`, `bg-raised` (the waitlist panel only), `fg`, `fg-muted`, `line`, `line-strong`, `accent`/`accent-text` (one primary button, links, the sparkline). **No new tokens.** Every pair used is already in the proof (`design-system.md` §6, hub rows: fg/bg 17.34, fg-muted/bg 6.00, fg-muted/bg-raised 5.49, accent-text/bg 7.85, accent-text/bg-raised 7.20, accent-fg/accent 6.08, line-strong/bg-raised 3.76, focus/bg-raised 5.34). No contrast re-run was needed.
**Template:** Index (`design-system.md` §4).
**Paths:** app code is relative to `bindergrail.com/apps/web/`.

## 1. Page shape

Every hub page uses the same two pieces:

- **`HubHero`** (section 00): a mono eyebrow `00 · <kicker>`, the page's one `h1` (cols 1 to 9, or cols 1 to 7 with an aside), then an optional status line, lead (`max-w-measure-lead`) and actions. An optional `aside` takes cols 9 to 12 (bottom-aligned with the lead). An optional `footer` spans 12 cols under the hero. The hero has no top rule, `--section-y-tight` above it and `--section-y` below.
- **`HubSection`** (sections 01+): a `Band` with a hairline top and `--section-y` padding. From lg it is a 12-col row: the **rail** (mono `SectionNumber` + caps label) in cols 1 to 3, and the `h2` (title-l, 400, balanced) plus lead in cols 4 to 12. `children` sit in the heading column. `full` spans all 12 columns below it (grids, tables). Below lg the rail becomes the eyebrow over the heading.

Headings use **two-tone** (`TwoTone`): the claim in `--fg`, the qualifier in `--fg-muted`, inside one heading. On the home `h1` the qualifier drops to its own line from md up (`stacked`).

| Page | Sections |
|---|---|
| `/` | 00 hero (display h1) + **StatStrip** (guides count + 12-month cumulative `Sparkline`, last published date, newsletter cadence, cost) · 01 Index: `IndexGrid` x6 (Posts, Common Rare → `/newsletter`, Pocket Money, Origins, Games, About) · 02 Latest: `DataTable` of 5 posts (date, title, tag) + "All posts" · 03 Pocket Money: lead, 4 promise `Chip`s, primary + quiet action, framed screenshot with mono caption, 6 features as a 3-col `NumberedList` · 04 Free game: The Cardboard Flip, `MetaRow`, secondary "Play free" + quiet "All games" · 05 Common Rare: primary subscribe + mono `Qualifier` |
| `/about` | 00 hero (title-l h1) · 01 Author: `SpecList` (3 facts) then the 4 bio paragraphs at `--measure`, text-body · 02 What's here: `IndexGrid` x4 (Common Rare, Pocket Money, Origins, Games) · 03 Common Rare: one primary subscribe + qualifier |
| `/upgrade` | 00 hero (display h1) with `StatusLine` "Status: Not on sale yet" (a hairline between term and value), lead, and the **WaitlistPanel** aside holding `PremiumWaitlistForm` (stacked field, full-width button) and the account link · 01 What's planned: 3-col `NumberedList` with h3 titles |

**Alignment details.** The Latest table's date column is `lg:w-1/4`, so titles line up with the section heading column. Index block labels are one short category word (Read, Tool, Play, About) matching the footer columns, so no label wraps beside a status badge at 1024. Grids are sized so every row fills (6 in 3 cols, 4 in 4 cols, 3 in 3 cols, 6 in 3 cols): an empty collapsed-grid cell would show the `--line` ground.

**Breakpoints.** 375: single column, rail as eyebrow, stat strip 2x2 with 16px figures, table drops the tag column and the date column sizes to its content, waitlist panel full width. 768: index grid 2 cols, numbered lists 2 or 3 cols, hero aside capped at `max-w-measure`. 1024: rail layout, index 3 cols (about 4 cols). 1440: as 1024 inside `max-w-wide`.

**Motion.** Only the kit's state transitions (120ms color/background on hover for blocks, rows, links). No entrance or scroll motion. The global reduced-motion block covers them.

**Removed from the home page (deliberately):** the `CardboardFlipBanner` usage (lane D owns the file; its link lives on in section 04), the separate Origins "Tools" band (Origins is an index block), the featured-post card (one table instead), the Common Rare logo image (serif wordmark with an amber accent: off-system; the name carries it as text). `/about` loses its second identical subscribe button (one primary per page region).

**Links kept:** every URL that was on these pages is still there (`/blog`, `/blog/<slug>`, `NEWSLETTER_URL`, `/pocket-money`, `pocketmoney.bindergrail.com/signup`, `/arcade`, `/origins`, `/account`). Added: `/newsletter`, `/about`, `/games/thecardboardflip` on the home page. Prefetch off for `/newsletter`, `/arcade`, `/origins`, posts, and `/account`.

## 2. Components (`components/hub/*`, all server)

| Component | Props | Job |
|---|---|---|
| `HubHero` | `kicker`, `title`, `size?: display\|title-l`, `lead?`, `status?`, `actions?`, `aside?`, `footer?` | Section 00 with the page's h1 |
| `HubSection` | `n`, `label`, `titleId`, `title`, `lead?`, `children?`, `full?` | Numbered section: rail + h2 + body |
| `TwoTone` | `claim`, `rest?`, `stacked?` | Claim/qualifier spans inside a heading |
| `StatStrip` | `items: {term, value, visual?}[]`, `label` | Figures as a `dl` on the hairline grid |
| `LatestPosts` | `posts`, `caption` | `DataTable` columns for posts |
| `NumberedList` | `items: {title?, body}[]`, `cols?: 1\|2\|3`, `label?` | Ordered list on the hairline grid, non-link cells |
| `WaitlistPanel` | `label`, `intro`, `footer?`, `children` | Framed `bg-raised` panel around one form island |
| `StatusLine` | `term`, `value` | Mono status text: term, hairline, value |
| `Qualifier` | `children`, `className?` | Mono muted line under a primary action |
| `BlockFigure` | `children?` | Mono figure for `IndexBlock`'s status slot ("12 posts"); empty = 24px spacer |
| `post-stats.ts` | `formatPostDate(date)`, `cumulativeByMonth(dates, months)` | Pure: UTC date label; cumulative count per month, anchored to the newest post (static output) |

`PremiumWaitlistForm` (the only client island on these pages) changed layout only: stacked field and full-width button. Request body and states unchanged.

## 3. Kit requests (queue for the main session; I did not edit `components/ui`)

1. **`IndexBlock` label row `min-h-6`.** Blocks with a `StatusBadge` have a 24px label row and blocks without one have about 16px, so titles in one grid row sit at different heights. Workaround: `BlockFigure` with no children as a spacer (home "About" block). After the fix, delete that one prop.
2. **`IndexGrid` orphan cells.** With a count that does not fill the last row, the empty cell paints `--line`. Either add `cols={1|2}` variants without a step-up at `lg`, or paint the `ul` `bg-bg` and draw rules with cell borders. Not blocking (counts are chosen to fill).
3. **`DataTable` column className lands on `<th>` and `<td>`.** Type classes there fight the header's `text-caps`. Add `cellClassName` (td only) or document "layout classes only". `LatestPosts` puts type styles inside the cell for now.
4. **`--tracking-display` at -0.035em at the top of the clamp** (audit §7 item 1): not applied (globals is off limits to lanes). Inter at 68px reads slightly loose; worth testing in phase E.
5. Promote `Qualifier` and `StatusLine` to the kit once a second section uses them (C4 Pocket Money spec calls for the same mono qualifier under its CTA).

## 4. Copy slots (copywriter)

Slots are marked in code as `{{slot name (max)}}` comments next to the string. Current strings are placeholders: kept from the page where they existed; the copy inventory's proposed fix where the old string broke a rule (em dash, "Daily" games, "Track every card ... worth"); neutral filler where the slot is new (marked **new**).

**Home (`app/(public)/(home)/page.tsx`)**
| Slot | Max | Placeholder |
|---|---|---|
| `hub.hero.kicker` | 40 | Pokémon TCG · For frugal collectors |
| `hub.hero.h1` (claim + qualifier) | 48 total, claim ≤ 20 | Collect smarter. / Spend less. Chase your grail. (inventory: replace the three-beat slogan) |
| `hub.hero.lead` | 160 | inventory line, cadence from `NEWSLETTER_CADENCE` |
| `hub.hero.primaryButton` / `secondaryButton` | 24 / 24 | Explore Binder Grail (inventory: "Read the guides") / Read Common Rare |
| `hub.stats.label` (sr) | 40 | Binder Grail at a glance (**new**) |
| `hub.stats.term` x4 | 16 | Guides, Last published, Newsletter, Cost (**new**; values are data or constants) |
| `hub.stats.cost` | 8 | $0 (**new**; must stay true: everything live is free) |
| `hub.index.label` / `h2` | 16 / 48 | Index / Everything on Binder Grail. Six doors, one budget. (**new**) |
| `hub.index.block` x6 label / title / description | 12 / 20 / 90 | current titles; descriptions from current strings or the inventory |
| `hub.latest.label` / `h2` / `all` | 16 / 48 / 20 | Latest / Latest posts. Frameworks, not shopping lists. (**new**) / All posts |
| `hub.latest.col.*` x3 | 10 | Date, Title, Tag |
| `hub.pm.label` / `h2` / `lead` | 16 / 48 / 160 | Pocket Money / A Pokémon budget tracker that's actually free. / inventory lead |
| `promise.chip` x4 | 22 | the four fixed promises |
| `hub.pm.primaryButton` / `secondaryButton` | 24 / 24 | Start tracking free / See how it works |
| `hub.pm.caption` | 70 | Pocket Money, dashboard view (**new**) |
| `hub.pm.feature` x6 | 90 | current list ("actually" cut per inventory) |
| `hub.game.label` / `h2` / `lead` | 16 / 48 / 160 | Free game / The Cardboard Flip. A card shop sim in your browser. (**new**) / trimmed banner copy |
| `hub.game.meta` x3 | 22 | Plays in your browser, No sign-up, About 10 min a run |
| `hub.game.primaryButton` / `secondaryButton` | 20 / 20 | Play free / All games |
| `hub.cr.label` / `h2` / `lead` / `button` / `qualifier` | 16 / 48 / 160 / 24 / 60 | Common Rare / The weekly read for frugal collectors. / inventory lead / Subscribe to Common Rare / Free. Unsubscribe anytime. |

**About (`app/(public)/about/page.tsx`)**
| Slot | Max | Placeholder |
|---|---|---|
| `about.hero.kicker` / `h1` / `lead` | 40 / 48 / 160 | About / About Binder Grail / current lead |
| `about.author.label` / `h2` | 16 / 48 | Author / Jon Paek. Supply chain, applied to cardboard. (**new** qualifier) |
| `about.facts` x3 term / detail | 16 / 90 | Background, Publishes, Never (**new**; restate the bio, no new claims) |
| `about.bio` x4 | 420 each | current paragraphs; paragraph 1 last sentence uses the inventory fix "Reading the market is applied logistics." |
| `about.here.label` / `h2` | 16 / 48 | What's here / What's here. Free, and honest about status. (**new** qualifier) |
| `about.here.block` x4 label / title / description | 12 / 20 / 90 | current bodies; Games block is **new** (inventory line) |
| `about.cr.label` / `h2` / `button` / `qualifier` | 16 / 48 / 24 / 60 | Common Rare / The weekly read for frugal collectors. / Subscribe to Common Rare / Free. Unsubscribe anytime. |

**Upgrade (`app/(public)/upgrade/page.tsx`, `PremiumWaitlistForm.tsx`)**
| Slot | Max | Placeholder |
|---|---|---|
| `upgrade.hero.kicker` / `h1` / `lead` | 40 / 48 / 160 | current |
| `status.line` | 60 | Not on sale yet (term "Status") |
| `upgrade.panel.label` / `intro` / `account` | 16 / 120 / 60 | Waitlist (**new**) / current helper / current account line |
| `form.label` / `field.placeholder` / `form.button` idle/busy / `form.success` / `form.error` | 24 / 24 / 20/16 / 90 / 90 | current |
| `upgrade.planned.label` / `h2` | 16 / 48 | Planned (**new**) / What's planned |
| `upgrade.planned` x3 title / body | 28 / 140 | current |

Voice: hub register from the inventory §6 (spare, dry, no "explore"). Cadence words must come from `NEWSLETTER_CADENCE` (the home lead and both "Weekly" badges already do).

## 5. States

- **Empty:** no posts → StatStrip shows 0 and "None", no sparkline (fewer than 2 values), the table renders no rows (static content, cannot happen in prod).
- **Form:** idle, loading ("Joining…", button disabled), success (`role="status"`, replaces the form inside the panel), error (`role="alert"`, `aria-invalid` + `aria-describedby`). Unchanged logic.
- **Reduced motion:** only color transitions exist; the global block shortens them.

## 6. Verification (2026-12-11)

- `npx tsc --noEmit -p apps/web` exit 0. `npx eslint` on the three route folders and `components/hub` exit 0. No `next build` (shared repo, per instructions).
- Grep on lane files: no hex, `rgb(`, `hsl(`, `oklch(`, arbitrary colors, `font-semibold|bold`, weight 6-900, `any`, em dashes. Only `"use client"`: the existing `PremiumWaitlistForm` island.
- Metadata exports (home, about; upgrade layout untouched) and the home JSON-LD are byte-identical to HEAD (diffed). One `h1` per page.
- Shared dev server, built-in browser: `/` at 375, 768-ish pane, 1440; `/about` at 375 and 1024; `/upgrade` at 375, 768, 1440. `scrollWidth == innerWidth` at 375 on all three; no text under 12px; computed weights {400, 500}; only Inter and JetBrains Mono; keyboard Tab shows the 2px focus ring. Fixed during the pass: home h1 wrap, h2 measure (3 lines to 2), stat date wrapping at 375, label wrap at 1024, table date column width at 375, panel width at 768.
- The pane is shared with other lanes (it navigated and resized mid-check), so some views were captured in short bursts; 200% zoom was approximated by the 768 checks, not tested with browser zoom.

**Check on the preview deploy:** waitlist success and error states (need a live `/api/subscribe`), 200% browser zoom, and `/about` and `/upgrade` at 1440 below the fold (seen at 1024).

## Needs backend

None. `NEWSLETTER_CADENCE`, `NEWSLETTER_URL` and `getAllPosts` are read as-is.

## Needs seo / main session

- seo: no metadata touched. Upgrade layout description still lacks the Oxford comma (inventory). JSON-LD for `/about` and `/upgrade` is still missing (README known gap).
- main session: kit requests §3 (1 to 3), one at a time.
