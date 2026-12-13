---
id: 2026-12-11-revamp-shell-and-kit.design-spec
kind: design-spec
status: ready
from: frontend-design
to: main-session
created: 2026-12-11
inputs:
  - .claude/handoffs/specs/design-system.md
  - .claude/handoffs/specs/2026-12-11-revamp-design-audit.audit.md
  - .claude/handoffs/seo/2026-12-11-revamp-url-inventory.audit.md
  - .claude/handoffs/specs/2026-12-11-revamp-backend.audit.md
  - .claude/handoffs/copy/2026-12-11-revamp-copy-inventory.audit.md
  - .claude/handoffs/revamp-decisions.md
surface: all
---

# Revamp phase 2: tokens, shell and kit

Built and verified (phase A and B of the audit). Every public route now runs on design system v2 inside its own section layout and palette. Page bodies were moved onto semantic tokens mechanically (no legacy colors, no serif, nothing above 500) but keep their old structure: **rebuilding each page on its template is the job of the five section lanes and the arcade lane below.** No URL changed.

Paths: app code is relative to `bindergrail.com/apps/web/`.

## 1. Section palettes

Hue values are oklch. Every section uses the same semantic names (`--bg`, `--bg-raised`, `--bg-selected`, `--fg`, `--fg-muted`, `--line`, `--line-strong`, `--accent`, `--accent-hover`, `--accent-fg`, `--accent-text`, `--accent-tint`, `--focus-ring`, `--status-*`); only the private `--hue-*` alias changes per block in `app/globals.css`. Full proof: 140 pairs, 0 failures (`node scripts/contrast.mjs`, table in `design-system.md` section 6).

| Section | `data-surface` | Family (hue) | Ground (`--bg` / `--bg-raised`) | Accent (`--accent` / `--accent-text`) | fg / muted / accent-text / accent-fg on accent / focus (ratios on `--bg`) |
|---|---|---|---|---|---|
| Hub (`/`, `/about`, `/upgrade`, 404) | `hub` | cobalt 255 | `--cobalt-50` / `--cobalt-100` | `--cobalt-600` / `--cobalt-700` | 17.34 / 6.00 / 7.85 / 6.08 / 5.83 |
| Blog (journal) | `journal` | graphite ground, vermilion 40 accent | `--neutral-25` / `--neutral-100` | `--vermilion-600` / `--vermilion-700` | 17.49 / 6.05 / 8.31 / 6.42 / 6.21 |
| Newsletter | `newsletter` | violet 315 | `--violet-50` / `--violet-100` | `--violet-600` / `--violet-700` | 17.30 / 5.98 / 8.39 / 6.57 / 6.28 |
| Pocket Money (web page) | `pocket-money` | emerald 160 | `--emerald-50` / `--emerald-100` | `--emerald-600` / `--emerald-700` | 17.37 / 6.01 / 7.41 / 5.67 / 5.44 |
| Origins | `origins` | ochre 80 | `--ochre-50` / `--ochre-100` | `--ochre-600` / `--ochre-700` | 17.33 / 5.99 / 7.85 / 6.08 / 5.82 |
| Games (`/arcade`) | `arcade` | rose 15 | `--rose-50` / `--rose-100` | `--rose-600` / `--rose-700` | 17.30 / 5.98 / 8.36 / 6.54 / 6.25 |
| Account (`/login`, `/signup`, `/account`) | `account` | graphite ground, cobalt accent | `--neutral-50` / `--neutral-100` | `--cobalt-600` / `--cobalt-700` | 16.84 / 5.82 / 7.63 / 6.08 / 5.66 |

**Distinctness.** The five tinted sections (hub, newsletter, Pocket Money, Origins, games) are at least 60 degrees apart, and the script now **fails** the build of the proof if two tinted grounds come closer. Blog and account are the two deliberate exceptions: both sit on an untinted graphite ground, so they cannot be confused with a tinted section, and they differ from each other by accent (vermilion vs cobalt). Seven fully distinct hue families 60 degrees apart do not exist while two reds are wanted (see `design-system.md`, hue note). **Change this pass:** account moved from the hub's tinted cobalt ground to graphite, so identity pages read as "Binder Grail itself" and never as a marketing page.

**Rules.** One accent use per view region. Inactive nav items are `--fg-muted`; the active one is `--accent-text` on `--accent-tint` (6.82 to 8.39). `--fg-muted` on `--bg-selected` is the tightest pair (4.57 to 4.71): prefer `--fg` text on selected rows. `--line` is decorative; anything a user must perceive as a boundary uses `--line-strong`.

**D1 (decided):** header and footer render inside the section's `data-surface`, so the active nav item, the Sign up button and focus rings take the section's accent.

## 2. Shell

| Piece | File | Kind | Notes |
|---|---|---|---|
| Section frame | `components/ui/SiteFrame.tsx` | server | `<div data-surface={surface}>` + `SiteHeader` + `<main id="main">` + `Footer`. Props: `surface: SurfaceName`, `current?: NavKey`, `className` (the layout passes `systemFontClass`). Never imports a font module. |
| Header | `components/SiteHeader.tsx` | server | Wordmark, skip link, desktop nav (`aria-current` from the `current` prop, no pathname hook), primary Sign up. 72px row (`--header-h`). |
| Menu toggle | `components/MenuToggle.tsx` | **client, the only one in the shell** | Button with visible "Menu"/"Close" (mono caps), `aria-expanded`, `aria-controls`; server-rendered menu passed as children into a `hidden` panel (`--elevation-overlay`, the one shadow). Escape closes and refocuses the button; choosing a link closes it. Verified by keyboard at 375. |
| Nav data | `components/nav-items.ts` | data | `NAV_ITEMS` (Posts, Newsletter `/newsletter`, Pocket Money, Origins, Games `/arcade`, About), `SIGNUP`. Newsletter and Games are `prefetch: false`. |
| Footer | `components/Footer.tsx` | server | Wordmark, tagline, four numbered columns (Read, Tools, Games, About), meta row, disclaimer slot. Has `/newsletter` and the external Common Rare link (`NEWSLETTER_URL` from `lib/site-config.ts`). |
| 404 | `app/not-found.tsx` + `components/NotFoundContent.tsx` | server | Root 404 = hub `SiteFrame` + content, system sans (root segment must not import a font module). `blog/not-found.tsx` and `newsletter/not-found.tsx` render the content inside their own frame (no double header). Status 404 verified. |

### Route groups and layouts (no URL changes)

```
app/(public)/(home)/layout.tsx       hub          (page.tsx moved here; URL /)
app/(public)/about/layout.tsx        hub, current about
app/(public)/upgrade/layout.tsx      hub          (metadata export kept)
app/(public)/blog/layout.tsx         journal, current blog
app/(public)/newsletter/layout.tsx   newsletter, current newsletter
app/(public)/pocket-money/layout.tsx pocket-money, current pocket-money
app/(public)/origins/layout.tsx      origins, current origins
app/(auth)/layout.tsx                account (now uses WordmarkHeader)
app/(dashboard)/layout.tsx           account
app/arcade/layout.tsx                interim: header and footer in data-surface="arcade" blocks
```

`app/(public)/layout.tsx` is deleted. Each section layout is five lines and is owned by its lane.

### Fonts and preloads (measured, `.next/server/next-font-manifest.json`)

| Routes | Before | After |
|---|---|---|
| `/`, `/about`, `/upgrade`, `/blog`, `/blog/[slug]`, `/newsletter`, `/newsletter/[id]`, `/pocket-money`, `/origins` | 3 (Playfair x2, DM Sans) | **1 (Inter)** |
| `/login`, `/signup`, `/account`, `/account/delete` | 1 | 1 |
| `/arcade/*` (5 routes) | 6 | 3 (pixel faces only, until lane D) |

Found while measuring: importing `fonts-system.ts` from the arcade layout made Turbopack merge every font into one shared CSS chunk and preload all four faces on **every** route (4 per route). So the arcade header and footer render in the system sans until lane D removes the pixel faces; then lane D adds `systemFontClass` and must re-measure (target 1). `app/fonts.ts`, `components/flip-font.ts` and `app/not-found-fonts.ts` are deleted. `public/fonts/not-found/*` is unreferenced but kept (seo: `/fonts/` paths never change without a check).

## 3. Templates (one per section; lanes build them)

| Section | Template | Shape (summary; detail in `design-system.md` section 4) |
|---|---|---|
| Hub | **Index** | One display headline (cols 1 to 8, left), then `IndexGrid` of `IndexBlock`s, one per section, mono section numbers. `/about`, `/upgrade` are the same grid with fewer blocks plus `SpecList`. |
| Blog | **Reader** | One column at `--measure`, `MetaRow` under the h1, sticky mono outline in the margin at 1280px+ (client leaf, IntersectionObserver only). `/blog` index is a `DataTable` or hairline list: date, title, tag, reading time. |
| Newsletter | **Ledger** | Issues as `DataTable` rows: number, title, tag, date (mono, right aligned). Date rail (`max-w-rail`) on wide screens. Gate as one framed `Card`. Issue page uses the Reader column and `.prose`. |
| Pocket Money | **Spec sheet** | Statement (title-l), `SpecList`, one framed app screenshot (`rounded-3`, hairline), one primary CTA, mono qualifier line under it ("free forever, no bank linking, no ads"). |
| Origins | **Single focus** | One claim, one email form, one mono status line. No screenshot rail. |
| Games | **Index table** | `DataTable` of games: name, status (`StatusBadge`), today, best (mono, tabular), play link. Game screens are plain `--bg-raised` panels with hairlines; rules and results in mono. |
| Account | **Form** | Built (passes 2 and 3). |

## 4. Kit API (`components/ui/`, all server unless noted)

No component takes a surface or a color. Palette comes from the nearest `[data-surface]`.

| Component | Props | Job |
|---|---|---|
| `SiteFrame` | `surface`, `current?`, `className?`, `children` | Section shell (above) |
| `Band` | `rhythm?: default\|tight\|none`, `rule?`, `tone?: base\|raised`, `id?`, `labelledBy?`, `className?` | Full-width section, hairline top, `--section-y` padding |
| `Container` | `width?: measure\|prose\|content\|wide`, `className?` | Centered column with gutters |
| `SectionHeader` | `kicker?`, `title`, `lead?`, `as?: h1\|h2`, `size?: display\|l\|m`, `id?` | Kicker, heading, lead |
| `Kicker` | `as?`, `className?` | Mono caps eyebrow, muted |
| `SectionNumber` | `n`, `className?` | Mono `01`, `aria-hidden` |
| `IndexGrid` | `cols?: 2\|3\|4`, `label?` | Collapsed hairline grid (`<ul>`, `gap-px` on `bg-line`) |
| `IndexBlock` | `n`, `label`, `title`, `description`, `href`, `prefetch?`, `status?`, `headingLevel?` | One grid cell (`<li>`), whole cell is the link's hit area |
| `DataTable<Row>` | `caption`, `captionHidden?`, `columns: Column<Row>[]` (`key`, `header`, `cell(row)`, `align?`, `numeric?`, `hideBelow?: sm\|md`), `rows`, `rowKey`, `empty?` | Real `<table>`, mono caps headers, tabular figures, hover raise, drops columns instead of scrolling |
| `SpecList` | `items: {term, detail}[]` | `<dl>`, mono term, sans detail, hairline rows |
| `MetaRow` | `items: {value, dateTime?, label?}[]` | One mono meta line, `<time>` where dated |
| `Sparkline` | `values`, `label`, `width?`, `height?` | Inline SVG polyline in `currentColor`, `role="img"`; the figure must also be text nearby |
| `Button` | `href?`, `variant?: primary\|secondary\|quiet`, `arrow?`, `prefetch?`, `type?`, `onClick?`, `disabled?` | 44px. `primary` once per region. `quiet` inherits color: set it via `className`. Old `primary-light` and `accent` variants are gone (all call sites moved to `primary`). |
| `Card` | `href?`, `prefetch?`, `className?` | Hairline frame; boundary darkens on hover. Use rows first. |
| `Chip` | `children` | Mono caps tag on a hairline |
| `StatusBadge` | `status: live\|soon\|new`, `label?` | Mono caps; live `--status-ok` with dot, soon muted, new accent |
| `FilterGroup` (client) | `options`, `value`, `onChange`, `label` | Toggle buttons, `aria-pressed` |
| `SmartLink` | `href`, `prefetch?`, `className?`, `ariaCurrent?`, `ariaLabel?` | next/link or plain `<a>` (external, mailto, `/games/*`) |
| `href.ts` | `isNativeHref(href)` | The rule SmartLink uses |
| `field.ts` | `fieldClass`, `fieldLabelClass`, `fieldErrorClass`, `fieldNoteClass`, `fieldSuccessClass` | Form classes; label is visible above every field now |
| `link.ts` | `quietLinkClass`, `inlineLinkClass` | Link classes; `.link-underline` (CSS) replaces `.link-grow` |
| `WordmarkHeader` | none | Form-template header (account) |

Retired: `surface.ts` (all 44 `surface=` uses removed), `RevealObserver`, `Nav.tsx`, legacy `inputClass/noteClass/successClass/errorClass`.

CSS utilities (globals, v2): `.figures`, `.link-underline`, `.fade-out`, `font-mono text-caps uppercase` (label), `text-display`, `text-title-l/m/s`, `text-lead/body/ui/meta` (400), `max-w-measure|measure-lead|measure-card|prose|content|wide|form|rail`, `rounded-1/2/3`, `ease-system`, `shadow-overlay`, `h-(--header-h)`.

## 5. Lanes: who may touch what (parallel without collisions)

Every lane: never edit `app/globals.css`, `app/theme-reset.css`, `app/legacy.css`, `app/fonts-system.ts`, `app/layout.tsx`, `app/not-found.tsx`, `components/ui/*`, `components/SiteHeader.tsx`, `components/MenuToggle.tsx`, `components/Footer.tsx`, `components/nav-items.ts`, `components/NotFoundContent.tsx`, `scripts/contrast.mjs`, `next.config.ts`, `sitemap.ts`, `robots.ts`. **Kit additions go through the queue:** write the component spec in your lane's design spec, the main session merges kit changes one at a time (or reruns this agent). Metadata exports and JSON-LD stay exactly as they are (seo owns them); keep `<h1>` count at 1.

| Lane | May edit | May create | Reads, never edits |
|---|---|---|---|
| **C1 hub** | `app/(public)/(home)/*`, `app/(public)/about/*`, `app/(public)/upgrade/*` | `components/hub/*` | `CardboardFlipBanner.tsx` (shared, see below) |
| **C2 blog** | `app/(public)/blog/*` (incl. `BlogIndex.tsx`, `[slug]/page.tsx`, `not-found.tsx`), `components/ArticleHero.tsx`, `components/PullQuote.tsx`, `components/SignUpForm.tsx`, `app/prose.css` | `components/journal/*` (Outline client leaf) | `content/blog/*` (blog-writer), `lib/posts.ts` |
| **C3 newsletter** | `app/(public)/newsletter/*` (incl. `NewsletterArchive.tsx`, `[id]/page.tsx`, `not-found.tsx`) | `components/newsletter/*` | `app/prose.css` (ask C2 for changes), `lib/beehiiv.ts` |
| **C4 Pocket Money page** | `app/(public)/pocket-money/*`, `components/PocketMoneyScreenshotStrip.tsx` | `components/pocket-money/*` | `apps/pocket-money/*` (out of scope this round) |
| **C5 origins** | `app/(public)/origins/*`, `components/OriginsScreenshotStrip.tsx`, `components/WaitlistForm.tsx` | `components/origins/*` | `lib/origins-host.ts`, `proxy.ts` |
| **D games (arcade)** | `app/arcade/**`, `components/arcade/**`, `components/CardboardFlipBanner.tsx` | `components/games/*` | the static game `public/games/thecardboardflip/*` (later pass) |

Shared file rule: `CardboardFlipBanner.tsx` is used by hub and blog pages but owned by lane D (pixel face already removed here). Hub and blog may delete their **usage** of it; only D edits the file. `SignUpForm` is used on blog posts only, so C2 owns it; `WaitlistForm` is Origins only today, so C5 owns it.

Lane D, in addition: drop `Press_Start_2P`, `Pixelify_Sans`, `VT323` and `CrtOverlay` from `app/arcade/layout.tsx`, set `data-surface="arcade"` + `systemFontClass` on the arcade wrapper (header and footer then sit inside it; delete the two inner wrappers), remove the in-page arcade header/footer (double chrome), then **delete `app/legacy.css` and its `@import` line in `globals.css`** (the only `globals.css` edit any lane may make, and only lane D). Re-measure preloads (target 1 per arcade route).

## 6. Copy slots (copywriter)

Current strings in the shell are neutral placeholders kept from the old components, except where a coordinator decision fixed them. Character limits follow the copy inventory, section 7.

| Slot | Where | Max | Placeholder now |
|---|---|---|---|
| `nav.item` x6 | `components/nav-items.ts` | 14 | Posts, Newsletter, Pocket Money, Origins, Games, About |
| `nav.cta` | `nav-items.ts` `SIGNUP.label` | 16 | Sign up |
| `nav.menu.open` / `close` | `MenuToggle.tsx` | 8 / 8 | Menu / Close |
| `nav.skip` | `SiteHeader.tsx` | 24 | Skip to content |
| `footer.column.head` x4 | `Footer.tsx` | 12 | Read, Tools, Games, About |
| `footer.link` x11 | `Footer.tsx` | 22 | current labels |
| `footer.tagline` | `Footer.tsx` | 60 | Collect smarter. Spend less. Chase your grail. |
| `footer.meta` | `Footer.tsx` | 70 | Pokémon TCG tools and market analysis for frugal collectors. |
| `footer.disclaimer` (new) | `Footer.tsx` | 110 | the copy inventory's proposed line |
| `404.kicker` / `headline` / `lead` / `buttons` | `NotFoundContent.tsx` | 28 / 40 / 90 / 20 | Error 404 · Not found; current strings |
| `flip.kicker` / `title` / `body` / `meta` x3 / `cta` / `strip.line` | `CardboardFlipBanner.tsx` | 28 / 20 / 160 / 22 / 18 / 110 | current strings (lane D rewrites) |
| `form.label` | `SignUpForm`, `WaitlistForm`, `PremiumWaitlistForm` | 24 | Email address (now visible) |

## 7. Applied fixes

- Root `package.json` `dev:web` now filters `bindergrail.com`.
- Weights: every `text-*` utility is 400 or 500; legacy display tokens capped at 500 in `legacy.css`; `.prose` headings and `strong` capped at 500 (plugin defaults were 600/700); `font-semibold` removed from `/upgrade` and the article `Strong`.
- `/upgrade` is a server page; `PremiumWaitlistForm.tsx` is the only client island (same `/api/subscribe` body).
- Paper grain and scroll reveal (`data-reveal`, `RevealObserver`, the pre-paint script) removed (`app/layout.tsx` still carries `suppressHydrationWarning` with a stale comment about the reveal script: harmless, drop it in phase E); `.link-grow` replaced by `.link-underline`.
- Forms: labels visible, `aria-invalid` and `aria-describedby` on error, request bodies unchanged.

## 8. Verification (2026-12-11)

From `bindergrail.com/`: `npx tsc --noEmit -p apps/web` exit 0 (after deleting a stale `.next/dev` type cache from an old dev run); `npm run lint --workspace=bindergrail.com` exit 0, 0 errors (62 warnings, all in `public/games`); `npm run build --workspace=bindergrail.com` exit 0, 45 pages, same static/dynamic modes as the baseline; `node scripts/contrast.mjs` exit 0, 140 pairs, failure paths tested (two tinted hues at 45 degrees: exit 1; a missing surface block: exit 1).

Local production server (`next start`), curl: every section 2.2 URL returned its baseline status (`/zzz` and `/blog/nope` 404, `/games` 308 to `/arcade`, `/api/og` both variants 200); canonicals, robots and JSON-LD types identical to the seo baseline; 12 blog links in raw HTML; one `<h1>` per page. Browser at 1440 and 375 on `/`, `/blog`, an article, `/newsletter`, `/pocket-money`, `/origins`, `/about`, `/upgrade`, `/login`, 404: no horizontal scroll, smallest text 12px, max computed weight 500, only Inter and JetBrains Mono rendered (404: system stacks by design), correct `data-surface` and active nav item per section, 2px accent focus ring, mobile menu by keyboard (Enter opens, Tab enters, Escape closes and refocuses).

**Not seen locally (check on the preview deploy):** `/newsletter` and `/newsletter/[id]` (500 without Supabase env, same as baseline), `/account`, form success and error states (need a live submit), the arcade pages' interim look beyond the header.

## Needs backend / seo / others

- seo: no metadata touched. Titles with em dashes remain (copywriter + seo). The old `/upgrade` "use client" page carried no metadata; the layout's export is unchanged.
- Main session: house-rules legacy-debt list can drop `(public)/upgrade/page.tsx` and `blog/[slug]/page.tsx` (fixed). `site-map.md` routes line updated in this run.
