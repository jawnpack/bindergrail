> **Superseded in part (2026-12-13):** type, weights, hairlines, mono labels and section numbers were replaced by the Pocket Money v2 look. See house rule 4 and `apps/web/app/globals.css`. Section hues and page templates below still apply, except hub and account: cobalt was replaced by "Grail gold" (cream ground, butter bands, ink buttons); the user dislikes light blue. Origins is retired.

---
id: design-system
kind: design-spec
status: ready
from: frontend-design
to: frontend-design
created: 2026-12-11
inputs: [.claude/handoffs/_shared/house-rules.md, .claude/handoffs/_shared/site-map.md]
surface: all
---

# Design system v2: minimal, techy, light

Canonical source for tokens, templates and contrast proofs. Code lives in `bindergrail.com/apps/web/app/globals.css`, block `DESIGN SYSTEM v2`. If this file and the CSS disagree, fix whichever is wrong and re-run the proof (appendix).

**Status (2026-12-11, phase 2: tokens, shell and kit):** every public route runs on v2 inside its own section layout (`SiteFrame` + `data-surface` + `systemFontClass`); account is fully migrated. Page bodies were moved onto semantic tokens but keep their old structure until the section lanes rebuild them on their templates (lanes and file ownership: `specs/2026-12-11-revamp-shell-and-kit.design-spec.md`). Lane D (games) is rebuilt on the Index table template and `app/legacy.css` is deleted: no almanac or arcade token remains.

## 1. Architecture

1. **Primitives** (`:root`, `@layer base`): neutral ramp, six hue ramps, signal colors, space, radius, type, motion. `oklch()` exists only here.
2. **Semantic tokens** (unlayered, under `[data-surface]`): the only names components use.
3. **Surface scoping:** a layout wrapper sets `data-surface="hub|journal|newsletter|pocket-money|origins|arcade|account"`. Each surface block maps the private alias `--hue-50/100/200/600/700` to its ramp; the semantic layer reads `--hue-*`. Components never name a surface, a ramp or `--hue-*`.
4. **Tailwind `@theme inline`** exposes semantic colors (`bg-bg`, `bg-bg-raised`, `text-fg`, `text-fg-muted`, `border-line`, `border-line-strong`, `bg-accent`, `hover:bg-accent-hover`, `text-accent-fg`, `text-accent-text`, `bg-accent-tint`, `outline-focus-ring`, `text-status-*`), new type sizes (`text-display`, `text-title-l/m/s`), radii (`rounded-1/2/3`) and `ease-system`. `--text-*: initial` stays. No arbitrary color values, ever.
5. Outside any `[data-surface]` the semantic tokens are undefined. Every layout must set one; public sections do it through `SiteFrame surface="..."`.
6. **CSS files.** `app/globals.css` imports, in order: Tailwind, `theme-reset.css` (`--text-*: initial`, must stay first so it only clears Tailwind's defaults), `prose.css` (journal lane). `legacy.css` was deleted by lane D (2026-12-11). The v2 block and every `oklch()` live in `globals.css` only, because `contrast.mjs` parses that file.

## 2. Primitive tokens

### Neutral ramp (cool graphite, h 255)

| token | oklch | role |
|---|---|---|
| `--neutral-0` | 1 0 0 | text on accent fills |
| `--neutral-25` | 0.988 0.002 255 | journal ground |
| `--neutral-50` | 0.975 0.003 255 | |
| `--neutral-100` | 0.955 0.004 255 | journal raised |
| `--neutral-150` | 0.93 0.005 255 | journal masthead and account desk (`--bg-band`) |
| `--neutral-200` | 0.91 0.006 255 | `--line` hairline (decorative, not a boundary) |
| `--neutral-300` | 0.85 0.008 255 | disabled fills |
| `--neutral-400` | 0.72 0.01 255 | decorative only, never text |
| `--neutral-500` | 0.58 0.012 255 | `--line-strong`: input and control borders (>= 4.09:1) |
| `--neutral-600` | 0.49 0.012 255 | `--fg-muted` (>= 5.45:1) |
| `--neutral-700` | 0.39 0.012 255 | |
| `--neutral-800` | 0.29 0.01 255 | |
| `--neutral-900` | 0.2 0.008 255 | `--fg` (>= 15.77:1) |
| `--neutral-950` | 0.15 0.006 255 | |

### Surface hue ramps

Every ramp has the same lightness steps, so one proof shape covers all: `-50` L 0.985 C 0.01 (ground; cobalt, vermilion and rose 0.007, the sRGB edge at that lightness), `-100` L 0.955 C 0.018 (raised, tint, footer), `-150` L 0.93 (band: the section's signature ground; C cobalt 0.032, vermilion 0.035, violet 0.045, emerald 0.045, ochre 0.055, rose 0.033, each inside sRGB with margin), `-200` L 0.9 C 0.04 (selection, tinted hairline), `-300` L 0.82 C 0.06 to 0.07 (hairline drawn on a band), `-600` L 0.5 (accent fill, focus ring), `-700` L 0.43 (accent text, hover fill). Chroma is set just inside sRGB for each hue (script checks gamut).

| ramp | hue | C 600 / 700 | surfaces |
|---|---|---|---|
| cobalt | 255 | 0.16 / 0.135 | hub (tinted ground), account (accent only, graphite ground) |
| vermilion | 40 | 0.15 / 0.13 | journal (accent only; ground is graphite) |
| violet | 315 | 0.17 / 0.15 | newsletter |
| emerald | 160 | 0.11 / 0.095 | pocket-money |
| ochre | 80 | 0.10 / 0.085 | origins |
| rose | 15 | 0.16 / 0.14 | arcade |

Hue separation among the five tinted surfaces (cobalt, violet, rose, ochre, emerald) is at least 60 degrees (min: cobalt-violet 60, violet-rose 60, ochre-rose 65). **Deliberate exception:** journal's vermilion is 25 degrees from rose and 40 from ochre. Six hue families cannot all sit 60 degrees apart while "rose" and "vermilion" are both reds (the only solution is exact 60-degree spacing, which lands cobalt on cyan). Journal's identity is carried by its graphite (untinted) ground and the Reader template; vermilion appears only in links, the outline marker and focus, never as a ground. Revisit if journal ever needs a tinted ground.

### Signal (shared, all surfaces)

`--signal-green` 0.48 0.11 150, `--signal-amber` 0.5 0.11 60, `--signal-red` 0.5 0.17 25. Each >= 5.93:1 on every ground, so status can be text, not just a dot.

### Space, layout, radius, elevation

- `--space-1..11`: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160 px. `--section-y` clamp(64px to 160px), `--section-y-tight` clamp(40px to 80px).
- Grid: `--grid-cols` 12, `--grid-gap` clamp(16px to 24px). Containers and measure reuse `--w-content` (64rem), `--w-wide` (78rem), `--w-rail` (8rem, `max-w-rail`), `--w-frame` (26rem, `max-w-frame`: app-frame screenshots), `--gutter`, `--measure` (34.5rem). Re-check `--measure` against Inter at 17px during the journal migration (target 66 to 72 characters).
- `--round-1/2/3`: 2, 4, 6 px (utilities `rounded-1/2/3`). The almanac `--r-lg` 8px retires.
- `--elevation-overlay`: menus and dialogs only. Nothing else gets a shadow.

### Type

- Families: `--font-family-sans` = Inter (`--font-inter`), `--font-family-mono` = JetBrains Mono (`--font-jetbrains-mono`), both 400 and 500 only, loaded per layout from `app/fonts-system.ts` (`systemFontClass`, set on the same wrapper as `data-surface`). `:root` declares system stacks; `[data-surface]` redeclares them as `var(--font-inter, ui-sans-serif), ...` (a custom property resolves `var()` where it is declared, and the `var()` fallback keeps the stack valid where the next/font variable is absent, such as the root 404). `font-sans` and `font-mono` map to these stacks. DM Sans, Playfair and `app/fonts.ts` are gone. Inter is already Pocket Money's face, so both products share one sans.
- Preloads (measured in `next-font-manifest.json`, phase 2): **1 (Inter) on all 13 public and account routes**; arcade routes 1 since lane D (dev manifest; confirm on the next production build). Pixel faces are gone. Mono is `preload: false` (single-line labels, no layout shift). Two traps: (1) `next/font` preloads every face in a module on every route that imports it, so v2 fonts live in their own module; (2) when the arcade layout imported `fonts-system.ts` next to its pixel faces, Turbopack merged all font CSS into one shared chunk and every route preloaded 4 faces. Do not share a font module with a layout that declares other faces. The root 404 imports no font module (system stack).
- Weights: `--fw-regular` 400, `--fw-medium` 500. Nothing else.
- Scale:

| token | size | lh | tracking | weight | use |
|---|---|---|---|---|---|
| `--fs-display` | clamp(40 to 68px) | 1.08 | -0.025em at 40px to -0.035em at 68px (clamped with the size) | 400 | one per page, hub and product heroes |
| `--fs-title-l` | clamp(32 to 46px) | 1.12 | -0.015em | 400 | page h1 |
| `--fs-title-m` | clamp(24 to 30px) | 1.25 | -0.015em | 500 | section h2 |
| `--fs-title-s` | 20px | 1.35 | 0 | 500 | h3, row titles |
| `--fs-lead` | clamp(18 to 20px) | 1.5 | 0 | 400 | lead paragraph |
| `--fs-body` | 17px | 1.65 | 0 | 400 | long-form |
| `--fs-ui` | 16px | 1.5 | 0 | 400/500 | interface, inputs |
| `--fs-meta` | 14px | 1.45 | 0 | 400 | dates, captions; mono for figures |
| `--fs-label` | 12px | 1.3 | 0.06em caps | 500 mono | labels, tags, section numbers. Floor. Utility: `font-mono text-caps uppercase`. |

Tabular numerals (`.figures`) on every figure. Hierarchy from size, case, mono vs sans and `--fg` vs `--fg-muted`, never weight above 500.

### Motion

`--motion-fast` 120ms (hover, press), `--motion-base` 160ms (disclosure), `--motion-slow` 200ms (overlay in/out), `--ease-standard` cubic-bezier(0.2, 0, 0, 1). Opacity and transform only. The global reduced-motion block stays.

## 3. Semantic tokens

| token | maps to | job |
|---|---|---|
| `--bg` | `--hue-50` | page ground |
| `--bg-raised` | `--hue-100` | raised blocks, table header rows, code |
| `--bg-selected` | `--hue-200` | selected row, text selection |
| `--bg-band` | `--hue-150` | the section's signature ground: hub hero, journal masthead and running head, newsletter rail, Pocket Money product stage, Origins full-bleed ground, games header band, account desk. Text on it is `--fg`/`--fg-muted` (proven); long-form body never sits on it |
| `--fg` | `--neutral-900` | text |
| `--fg-muted` | `--neutral-600` | meta, labels, secondary |
| `--line` | `--hue-line` (ramp `-200`; neutral-200 on journal and account) | hairlines, grid rules (decorative), tinted per section |
| `--line-band` | `--hue-300` | hairline on `--bg-band` (decorative) |
| `--line-strong` | `--neutral-500` | input borders, checkbox edges (3:1 boundary) |
| `--accent` | `--hue-600` | primary button fill, active indicator |
| `--accent-hover` | `--hue-700` | primary hover |
| `--accent-fg` | `--neutral-0` | text on `--accent` |
| `--accent-text` | `--hue-700` | links and accent text |
| `--accent-tint` | `--hue-100` | active nav item, highlighted cell |
| `--focus-ring` | `--hue-600` | 2px outline, 2px offset |
| `--status-ok/warn/error` | signal | status text and marks |

Rule: one accent use per view region. Links, one primary action, active state, one data highlight. The section mark (below) is decorative and does not count.

### Section motifs (review pass 2)

Non-color tokens per `[data-surface]`, read by two classes in `globals.css`; components never name a surface.

| surface | `.mark` (accent, before every eyebrow via `Kicker` / `Mark`) | `.section-num` |
|---|---|---|
| hub, account | 6px square (the wordmark's grail slot) | `01` in a 1px `--line-strong` cell, `--fg` |
| journal | 2x12 margin bar | `§ 01` |
| newsletter | 12x2 ledger rule | `No. 01` |
| pocket-money | 8px coin (circle) | `S-01` |
| origins | 8px diamond | `01` |
| arcade | 7x8 play triangle | `#01` |

Footer: every section ends on its own `--bg-raised` tint. OG cards (`app/api/og`) use `--bg-band` with a `--line-band` foot rule.

## 4. Templates (one per surface)

All share: 12-col grid, hairline rules, mono labels, white space as structure, no cards-with-icons rows, no centered-everything.

| surface | `data-surface` | template | shape |
|---|---|---|---|
| Hub (`/`, `/about`, `/upgrade`) | `hub` | **Index** | Hero on the cobalt band with the twelve column guides visible from lg (`GridLines`), data strip ruled in `--line-band`. One display headline (left aligned, cols 1 to 8). Below, a 12-col grid of labeled blocks separated by hairlines; each block: mono section number (`01`), mono label, title-s, one line of `--fg-muted`, arrow link. One block per surface. `/about` and `/upgrade` are the same grid with fewer blocks. |
| Journal (`/blog`, posts) | `journal` | **Reader** | Single column at `--measure`. At >= 1280px a sticky mono outline (h2 list) in the left margin, active item in `--accent-text`. Date, reading time and tag in mono meta above the title. `/blog` index: graphite masthead band (display "Guides", lead right at lg) closed by a 3px double `--fg` rule, then a hairline list: date (mono), title, tag, reading time. Posts: a graphite running head (back link, tag) and the same double rule under the article head. Graphite ground. |
| Newsletter (`/newsletter`) | `newsletter` | **Ledger** | Issues as dated rows in a table: number (mono), title, tag, date (mono, right aligned, tabular). Hairline between rows, `--bg-raised` on hover. No cards. From lg one violet `RailBand` (`--w-rail`, `--bg-band`) runs from the header to the footer behind the rail labels and month cells (archive and issue page). Gated issue page uses the Reader column. |
| Pocket Money (`/pocket-money`, app) | `pocket-money` | **Spec sheet** | Product statement (title-l), a two-column spec table (mono label, sans value), one app-frame screenshot mounted on an emerald product stage (`--bg-band` panel, `--line-band` frame, mono caption at its head), one primary CTA. In-app: dense, calm, numeric; figures in mono, tabular. Replaces `--pm-*`. |
| Origins (`/origins`) | `origins` | **Single focus** | Full-bleed ochre band between header and footer. One claim (display), one email form (field on `--bg`), one mono status line under it. Nothing else above the fold, no screenshots carousel. |
| Arcade (`/arcade`, games) | `arcade` | **Index table** | Rose header band on the lobby and every game page. Games as rows with a `#01` index column under a raised (`--bg-raised`) table head: name, status (`text-status-*` in mono), today's state, best score (mono, tabular), play link. Game screens are plain `--bg-raised` panels with hairline borders; rules and results in mono. No pixel fonts, sprites, CRT, marquee. |
| Account (`/login`, `/signup`, `/account`) | `account` | **Form** | Wordmark over a `--line` hairline. Auth pages: one plain sheet (`--bg`, `--line-band`, `--round-3`) on the graphite desk (`--bg-band`). One column `max-w-form` (24rem), left-aligned on the `max-w-wide` grid (not centered), `--section-y-tight` above. `title-l` h1, `--fg-muted` intro, mono caps label above a 44px field (`--line-strong`, `--status-error` when `aria-invalid`), error text under its field, one `primary` button, meta footer link in `--accent-text`. Built: `/login`, `/signup`. **Settings variant** (`/account`, `/account/delete`): same shell and wordmark header (`WordmarkHeader`), column widens to `max-w-measure` (34.5rem) because rows pair a label with a value; each block is a `border-t border-line` rule, mono caps h2, `title-s` item name, `--fg-muted` meta; one `primary` button (upgrade) per page; quiet exits (`quietLinkClass`) under a final hairline. No cards. |

## 5. Migration order (next passes)

1. Done: fonts (`fonts-system.ts`), kit without `surface` (retired), shell (route groups, `SiteFrame`, server `SiteHeader` + `MenuToggle` island, `Footer`), 404, legacy split.
2. Section lanes in parallel (C1 hub, C2 blog, C3 newsletter, C4 Pocket Money page, C5 origins) and lane D games: file ownership in `specs/2026-12-11-revamp-shell-and-kit.design-spec.md` section 5.
3. Lane D deletes `legacy.css` and its import, then re-measures preloads (target 1 everywhere).
4. Phase E: emit `og-tokens.ts` (`node scripts/contrast.mjs --emit-og`) in the pass that first imports it; OG route on tokens; delete `public/fonts/not-found/*` only after an seo check (`/fonts/` paths are on the never-change list).
5. Phase F, Pocket Money app (`--pm-*` to the emerald surface): out of scope this round.

## 6. Contrast proof

WCAG 2.x ratios, oklch to sRGB via the CSS Color 4 OKLab matrices, computed by `bindergrail.com/scripts/contrast.mjs` (node 24, no deps). Text >= 4.5, UI boundaries and focus >= 3. **196 pairs (28 per surface x 7) pass** (review pass 2 added 8 band pairs per surface: fg, fg-muted, accent-text, status-ok and status-error on `--bg-band`; accent, focus-ring and line-strong against it); all primitives are inside sRGB; tinted grounds are >= 60 degrees apart (enforced). `--line` (`--neutral-200`) is decorative and not held to 3:1; anything that must be perceived as a boundary uses `--line-strong`. Tightest text pairs: `--fg-muted` on `--bg-selected` (4.57) and `--status-ok` on the violet band (4.98); prefer `--fg` on selected rows. Tightest boundary: `--line-strong` on the violet band (3.43).

### Script output (2026-12-11, review pass 2)

```text
gamut: all primitives inside sRGB

| surface | pair | ratio | min | ok |
|---|---|---|---|---|
| hub | fg / bg | 17.34 | 4.5 | pass |
| hub | fg / bg-raised | 15.89 | 4.5 | pass |
| hub | fg-muted / bg | 6.00 | 4.5 | pass |
| hub | fg-muted / bg-raised | 5.49 | 4.5 | pass |
| hub | line-strong / bg (UI boundary) | 4.10 | 3 | pass |
| hub | accent-text / bg | 7.85 | 4.5 | pass |
| hub | accent-text / bg-raised | 7.20 | 4.5 | pass |
| hub | accent-text / accent-tint | 7.20 | 4.5 | pass |
| hub | accent-fg / accent | 6.08 | 4.5 | pass |
| hub | accent-fg / accent-hover | 8.20 | 4.5 | pass |
| hub | accent / bg (UI boundary) | 5.83 | 3 | pass |
| hub | focus-ring / bg | 5.83 | 3 | pass |
| hub | focus-ring / bg-raised | 5.34 | 3 | pass |
| hub | status-ok / bg | 5.95 | 4.5 | pass |
| hub | status-warn / bg | 5.95 | 4.5 | pass |
| hub | status-error / bg | 6.28 | 4.5 | pass |
| hub | fg / bg-selected | 13.45 | 4.5 | pass |
| hub | fg-muted / bg-selected | 4.65 | 4.5 | pass |
| hub | status-ok / bg-raised | 5.45 | 4.5 | pass |
| hub | line-strong / bg-raised (UI boundary) | 3.76 | 3 | pass |
| hub | fg / bg-band | 14.75 | 4.5 | pass |
| hub | fg-muted / bg-band | 5.10 | 4.5 | pass |
| hub | accent-text / bg-band | 6.68 | 4.5 | pass |
| hub | accent / bg-band (UI boundary) | 4.96 | 3 | pass |
| hub | focus-ring / bg-band | 4.96 | 3 | pass |
| hub | line-strong / bg-band (UI boundary) | 3.49 | 3 | pass |
| hub | status-ok / bg-band | 5.06 | 4.5 | pass |
| hub | status-error / bg-band | 5.34 | 4.5 | pass |
| journal | fg / bg | 17.49 | 4.5 | pass |
| journal | fg / bg-raised | 15.88 | 4.5 | pass |
| journal | fg-muted / bg | 6.05 | 4.5 | pass |
| journal | fg-muted / bg-raised | 5.49 | 4.5 | pass |
| journal | line-strong / bg (UI boundary) | 4.14 | 3 | pass |
| journal | accent-text / bg | 8.31 | 4.5 | pass |
| journal | accent-text / bg-raised | 7.54 | 4.5 | pass |
| journal | accent-text / accent-tint | 7.54 | 4.5 | pass |
| journal | accent-fg / accent | 6.42 | 4.5 | pass |
| journal | accent-fg / accent-hover | 8.60 | 4.5 | pass |
| journal | accent / bg (UI boundary) | 6.21 | 3 | pass |
| journal | focus-ring / bg | 6.21 | 3 | pass |
| journal | focus-ring / bg-raised | 5.64 | 3 | pass |
| journal | status-ok / bg | 6.00 | 4.5 | pass |
| journal | status-warn / bg | 6.00 | 4.5 | pass |
| journal | status-error / bg | 6.33 | 4.5 | pass |
| journal | fg / bg-selected | 13.27 | 4.5 | pass |
| journal | fg-muted / bg-selected | 4.59 | 4.5 | pass |
| journal | status-ok / bg-raised | 5.45 | 4.5 | pass |
| journal | line-strong / bg-raised (UI boundary) | 3.75 | 3 | pass |
| journal | fg / bg-band | 14.73 | 4.5 | pass |
| journal | fg-muted / bg-band | 5.09 | 4.5 | pass |
| journal | accent-text / bg-band | 7.00 | 4.5 | pass |
| journal | accent / bg-band (UI boundary) | 5.23 | 3 | pass |
| journal | focus-ring / bg-band | 5.23 | 3 | pass |
| journal | line-strong / bg-band (UI boundary) | 3.48 | 3 | pass |
| journal | status-ok / bg-band | 5.05 | 4.5 | pass |
| journal | status-error / bg-band | 5.33 | 4.5 | pass |
| newsletter | fg / bg | 17.28 | 4.5 | pass |
| newsletter | fg / bg-raised | 15.79 | 4.5 | pass |
| newsletter | fg-muted / bg | 5.98 | 4.5 | pass |
| newsletter | fg-muted / bg-raised | 5.46 | 4.5 | pass |
| newsletter | line-strong / bg (UI boundary) | 4.09 | 3 | pass |
| newsletter | accent-text / bg | 8.38 | 4.5 | pass |
| newsletter | accent-text / bg-raised | 7.66 | 4.5 | pass |
| newsletter | accent-text / accent-tint | 7.66 | 4.5 | pass |
| newsletter | accent-fg / accent | 6.57 | 4.5 | pass |
| newsletter | accent-fg / accent-hover | 8.78 | 4.5 | pass |
| newsletter | accent / bg (UI boundary) | 6.27 | 3 | pass |
| newsletter | focus-ring / bg | 6.27 | 3 | pass |
| newsletter | focus-ring / bg-raised | 5.73 | 3 | pass |
| newsletter | status-ok / bg | 5.93 | 4.5 | pass |
| newsletter | status-warn / bg | 5.93 | 4.5 | pass |
| newsletter | status-error / bg | 6.26 | 4.5 | pass |
| newsletter | fg / bg-selected | 13.26 | 4.5 | pass |
| newsletter | fg-muted / bg-selected | 4.58 | 4.5 | pass |
| newsletter | status-ok / bg-raised | 5.42 | 4.5 | pass |
| newsletter | line-strong / bg-raised (UI boundary) | 3.73 | 3 | pass |
| newsletter | fg / bg-band | 14.52 | 4.5 | pass |
| newsletter | fg-muted / bg-band | 5.02 | 4.5 | pass |
| newsletter | accent-text / bg-band | 7.04 | 4.5 | pass |
| newsletter | accent / bg-band (UI boundary) | 5.27 | 3 | pass |
| newsletter | focus-ring / bg-band | 5.27 | 3 | pass |
| newsletter | line-strong / bg-band (UI boundary) | 3.43 | 3 | pass |
| newsletter | status-ok / bg-band | 4.98 | 4.5 | pass |
| newsletter | status-error / bg-band | 5.26 | 4.5 | pass |
| pocket-money | fg / bg | 17.40 | 4.5 | pass |
| pocket-money | fg / bg-raised | 15.98 | 4.5 | pass |
| pocket-money | fg-muted / bg | 6.01 | 4.5 | pass |
| pocket-money | fg-muted / bg-raised | 5.52 | 4.5 | pass |
| pocket-money | line-strong / bg (UI boundary) | 4.11 | 3 | pass |
| pocket-money | accent-text / bg | 7.42 | 4.5 | pass |
| pocket-money | accent-text / bg-raised | 6.82 | 4.5 | pass |
| pocket-money | accent-text / accent-tint | 6.82 | 4.5 | pass |
| pocket-money | accent-fg / accent | 5.67 | 4.5 | pass |
| pocket-money | accent-fg / accent-hover | 7.72 | 4.5 | pass |
| pocket-money | accent / bg (UI boundary) | 5.45 | 3 | pass |
| pocket-money | focus-ring / bg | 5.45 | 3 | pass |
| pocket-money | focus-ring / bg-raised | 5.01 | 3 | pass |
| pocket-money | status-ok / bg | 5.97 | 4.5 | pass |
| pocket-money | status-warn / bg | 5.97 | 4.5 | pass |
| pocket-money | status-error / bg | 6.30 | 4.5 | pass |
| pocket-money | fg / bg-selected | 13.63 | 4.5 | pass |
| pocket-money | fg-muted / bg-selected | 4.71 | 4.5 | pass |
| pocket-money | status-ok / bg-raised | 5.48 | 4.5 | pass |
| pocket-money | line-strong / bg-raised (UI boundary) | 3.78 | 3 | pass |
| pocket-money | fg / bg-band | 14.98 | 4.5 | pass |
| pocket-money | fg-muted / bg-band | 5.18 | 4.5 | pass |
| pocket-money | accent-text / bg-band | 6.39 | 4.5 | pass |
| pocket-money | accent / bg-band (UI boundary) | 4.69 | 3 | pass |
| pocket-money | focus-ring / bg-band | 4.69 | 3 | pass |
| pocket-money | line-strong / bg-band (UI boundary) | 3.54 | 3 | pass |
| pocket-money | status-ok / bg-band | 5.14 | 4.5 | pass |
| pocket-money | status-error / bg-band | 5.42 | 4.5 | pass |
| origins | fg / bg | 17.33 | 4.5 | pass |
| origins | fg / bg-raised | 15.86 | 4.5 | pass |
| origins | fg-muted / bg | 5.99 | 4.5 | pass |
| origins | fg-muted / bg-raised | 5.49 | 4.5 | pass |
| origins | line-strong / bg (UI boundary) | 4.10 | 3 | pass |
| origins | accent-text / bg | 7.85 | 4.5 | pass |
| origins | accent-text / bg-raised | 7.19 | 4.5 | pass |
| origins | accent-text / accent-tint | 7.19 | 4.5 | pass |
| origins | accent-fg / accent | 6.08 | 4.5 | pass |
| origins | accent-fg / accent-hover | 8.20 | 4.5 | pass |
| origins | accent / bg (UI boundary) | 5.82 | 3 | pass |
| origins | focus-ring / bg | 5.82 | 3 | pass |
| origins | focus-ring / bg-raised | 5.33 | 3 | pass |
| origins | status-ok / bg | 5.95 | 4.5 | pass |
| origins | status-warn / bg | 5.94 | 4.5 | pass |
| origins | status-error / bg | 6.28 | 4.5 | pass |
| origins | fg / bg-selected | 13.40 | 4.5 | pass |
| origins | fg-muted / bg-selected | 4.63 | 4.5 | pass |
| origins | status-ok / bg-raised | 5.44 | 4.5 | pass |
| origins | line-strong / bg-raised (UI boundary) | 3.75 | 3 | pass |
| origins | fg / bg-band | 14.69 | 4.5 | pass |
| origins | fg-muted / bg-band | 5.08 | 4.5 | pass |
| origins | accent-text / bg-band | 6.65 | 4.5 | pass |
| origins | accent / bg-band (UI boundary) | 4.93 | 3 | pass |
| origins | focus-ring / bg-band | 4.93 | 3 | pass |
| origins | line-strong / bg-band (UI boundary) | 3.47 | 3 | pass |
| origins | status-ok / bg-band | 5.04 | 4.5 | pass |
| origins | status-error / bg-band | 5.32 | 4.5 | pass |
| arcade | fg / bg | 17.29 | 4.5 | pass |
| arcade | fg / bg-raised | 15.77 | 4.5 | pass |
| arcade | fg-muted / bg | 5.98 | 4.5 | pass |
| arcade | fg-muted / bg-raised | 5.45 | 4.5 | pass |
| arcade | line-strong / bg (UI boundary) | 4.09 | 3 | pass |
| arcade | accent-text / bg | 8.35 | 4.5 | pass |
| arcade | accent-text / bg-raised | 7.62 | 4.5 | pass |
| arcade | accent-text / accent-tint | 7.62 | 4.5 | pass |
| arcade | accent-fg / accent | 6.54 | 4.5 | pass |
| arcade | accent-fg / accent-hover | 8.74 | 4.5 | pass |
| arcade | accent / bg (UI boundary) | 6.25 | 3 | pass |
| arcade | focus-ring / bg | 6.25 | 3 | pass |
| arcade | focus-ring / bg-raised | 5.70 | 3 | pass |
| arcade | status-ok / bg | 5.93 | 4.5 | pass |
| arcade | status-warn / bg | 5.93 | 4.5 | pass |
| arcade | status-error / bg | 6.26 | 4.5 | pass |
| arcade | fg / bg-selected | 13.23 | 4.5 | pass |
| arcade | fg-muted / bg-selected | 4.57 | 4.5 | pass |
| arcade | status-ok / bg-raised | 5.41 | 4.5 | pass |
| arcade | line-strong / bg-raised (UI boundary) | 3.73 | 3 | pass |
| arcade | fg / bg-band | 14.55 | 4.5 | pass |
| arcade | fg-muted / bg-band | 5.03 | 4.5 | pass |
| arcade | accent-text / bg-band | 7.03 | 4.5 | pass |
| arcade | accent / bg-band (UI boundary) | 5.26 | 3 | pass |
| arcade | focus-ring / bg-band | 5.26 | 3 | pass |
| arcade | line-strong / bg-band (UI boundary) | 3.44 | 3 | pass |
| arcade | status-ok / bg-band | 4.99 | 4.5 | pass |
| arcade | status-error / bg-band | 5.27 | 4.5 | pass |
| account | fg / bg | 16.84 | 4.5 | pass |
| account | fg / bg-raised | 15.88 | 4.5 | pass |
| account | fg-muted / bg | 5.82 | 4.5 | pass |
| account | fg-muted / bg-raised | 5.49 | 4.5 | pass |
| account | line-strong / bg (UI boundary) | 3.98 | 3 | pass |
| account | accent-text / bg | 7.63 | 4.5 | pass |
| account | accent-text / bg-raised | 7.19 | 4.5 | pass |
| account | accent-text / accent-tint | 7.19 | 4.5 | pass |
| account | accent-fg / accent | 6.08 | 4.5 | pass |
| account | accent-fg / accent-hover | 8.20 | 4.5 | pass |
| account | accent / bg (UI boundary) | 5.66 | 3 | pass |
| account | focus-ring / bg | 5.66 | 3 | pass |
| account | focus-ring / bg-raised | 5.34 | 3 | pass |
| account | status-ok / bg | 5.78 | 4.5 | pass |
| account | status-warn / bg | 5.78 | 4.5 | pass |
| account | status-error / bg | 6.10 | 4.5 | pass |
| account | fg / bg-selected | 13.45 | 4.5 | pass |
| account | fg-muted / bg-selected | 4.65 | 4.5 | pass |
| account | status-ok / bg-raised | 5.45 | 4.5 | pass |
| account | line-strong / bg-raised (UI boundary) | 3.75 | 3 | pass |
| account | fg / bg-band | 14.73 | 4.5 | pass |
| account | fg-muted / bg-band | 5.09 | 4.5 | pass |
| account | accent-text / bg-band | 6.67 | 4.5 | pass |
| account | accent / bg-band (UI boundary) | 4.95 | 3 | pass |
| account | focus-ring / bg-band | 4.95 | 3 | pass |
| account | line-strong / bg-band (UI boundary) | 3.48 | 3 | pass |
| account | status-ok / bg-band | 5.05 | 4.5 | pass |
| account | status-error / bg-band | 5.33 | 4.5 | pass |

hue separation (degrees, oklch h; enforced between tinted grounds):
  cobalt-vermilion: 145
  cobalt-violet: 60
  cobalt-emerald: 95
  cobalt-ochre: 175
  cobalt-rose: 120
  vermilion-violet: 85
  vermilion-emerald: 120
  vermilion-ochre: 40  (<60, untinted exception)
  vermilion-rose: 25  (<60, untinted exception)
  violet-emerald: 155
  violet-ochre: 125
  violet-rose: 60
  emerald-ochre: 80
  emerald-rose: 145
  ochre-rose: 65

failures: 0
```

## Appendix: contrast tool

`bindergrail.com/scripts/contrast.mjs` (committed, owned by frontend-design). It parses the `DESIGN SYSTEM v2` block of `globals.css` directly (primitives, the `[data-surface]` semantic block and every `[data-surface="x"]` remap), so there is no second copy of the values to keep in sync. Run from `bindergrail.com/`:

- `node scripts/contrast.mjs`: gamut check, the 28 pairs above for every surface, hue separation. Exit 1 on any failing pair, any primitive outside sRGB, a missing surface block (all seven are required), two tinted grounds closer than 60 degrees, or a block it cannot parse.
- `node scripts/contrast.mjs --emit-og`: also writes `apps/web/lib/brand/og-tokens.ts` (generated header, hex per primitive and per surface semantic token). `--emit-og=PATH` writes elsewhere.
- `node scripts/contrast.mjs --emit-flip`: also writes `apps/web/public/games/thecardboardflip/css/tokens.css`, the static game's variables resolved on the `arcade` surface (map in `FLIP_MAP`: `--bg` bg, `--ink` fg, `--muted` fg-muted, `--line` line, `--panel` bg-raised, `--accent` accent, `--accent-ink` accent-fg, `--soft` bg-selected, plus line-strong, accent-hover, accent-text, focus-ring, status-ok, status-error) and the two font stacks. Like `og-tokens.ts`, it is a generated token file allowed to hold hex.

Pass 2 run (2026-12-11): 112 pairs, 0 failures, identical ratios to the table above. Failure path tested (fg lightness pushed to 0.8 in a scratch copy: exit 1).

## Changelog

- **2026-12-12, phase 7 (final fixes).** No token value changes; proof re-run, 196 pairs, 0 failures. `og-tokens.ts` re-emitted (header now names HTML email as a consumer; values unchanged). Kit: `components/ui/SkipLink.tsx` (extracted from `SiteHeader`, now also in `WordmarkHeader`), `components/FooterMeta.tsx` (the footer meta row, shared) and `components/MinimalFooter.tsx` (account shell footer: meta row over a hairline). `(auth)` and `(dashboard)` layouts: `<main id="main" tabIndex={-1}>` + `MinimalFooter`, so the Form template now has a skip link and a contentinfo landmark (axe 0 on `/login`, `/signup` at 375 and 1440). Transactional email (`lib/resend.ts`) inlines the hub surface from `og-tokens.ts` with Inter / JetBrains Mono stacks, weights 400 and 500 (house rule 2 exception documented). Cardboard Flip: hidden h1 inside `<main>`, market tables get a `<thead>` with `th scope="col"` (`.mk th` in the mono caps label group, `.vh` helper); port note in `specs/2026-12-11-cardboard-flip-restyle.note.md`.
- **2026-12-12, review pass 3 (fine-toothed comb).** Spec: `specs/2026-12-11-revamp-review-pass-3.design-spec.md`. No palette or token value changes (proof re-run, 0 failures, generated files untouched). Base layer: `color-scheme: light` on `html`, `accent-color: var(--accent)` on `[data-surface]`, default `text-wrap: balance` on headings and `pretty` on running text (zero specificity), `scroll-margin-top` on every `[id]`, a print block (`[data-print="hide"]` on header, footer, article outline and signup; grounds go transparent; article links print their URL). Kit: `Button` labels never wrap; `MetaRow` items take `showLabel` (visible label, announced once); `Wordmark` accessible name now starts with its visible text and takes `sectionClassName`; `GameScreen` takes `coming` (future-tense rules heading, no keyboard list) and an optional `howToPlay`; `TwoTone` binds short words and puts a sentence qualifier on its own line below md, `stacked` stacks at every width. New section component `hub/DashboardShot` (art-directed `<picture>`). Fonts: JetBrains Mono is now preloaded (it caused a font-swap layout shift); 2 font preloads per route, was 1.

- **2026-12-11, review pass 2 (section distinctness).** Spec: `specs/2026-12-11-revamp-review-pass-2.design-spec.md`. Tokens: ramp steps `-150` (band) and `-300` (band hairline) for all six ramps, `--neutral-150`; semantic `--bg-band`, `--line-band` (utilities `bg-bg-band`, `border-line-band`); `--line` now tinted per section (`--hue-line`, ramp `-200`; neutral on journal and account). Motifs: `.mark` and `.section-num` per surface (table in section 4). Kit: `Mark` (new), `Kicker` renders the mark (`markClassName` to hide it where a band already marks the section), `SectionNumber` gains `decorative`, `DataTable` gains `head="raised"` and `rowLink`, `IndexBlock` arrow nudges 4px on hover. Section components: `hub/GridLines`, `newsletter/RailBand`. Footer on `--bg-raised`; OG card on `--bg-band`. Proof 196 pairs, 0 failures; `og-tokens.ts` and the Flip `tokens.css` re-emitted (the Flip's `--line` is now rose-tinted). No font changes, so preloads are unchanged.

- **2026-12-11, review pass 1 (fine-toothed comb).** Findings and fixes: `specs/2026-12-11-revamp-review-pass-1.design-spec.md`. System changes: (1) **Typeset wordmark** `components/ui/Wordmark.tsx` (server): 2x2 hairline "binder page" mark with the grail slot filled in `--accent`, "Binder Grail" in Inter 500 at `text-ui` with title tracking, optional section tag (accent slash + mono caps section name, aria-hidden; link name "Binder Grail home"). Used by `SiteHeader` (section = current nav label, none on hub pages), `Footer` (bare) and `WordmarkHeader` (auth and settings, "Account"). The serif PNG is no longer rendered; `public/images/binder_grail_logo.png` stays because JSON-LD `logo` points at it (seo owns that). (2) **Tinted grounds** `-50` chroma 0.006 to 0.01 (cobalt and rose 0.007, the sRGB edge at L 0.985; vermilion-50 0.007 but unused as a ground): grounds read as a family of distinct papers side by side. Proof re-run, 140 pairs, 0 failures; `og-tokens.ts` and the Flip `tokens.css` re-emitted. (3) `Container` gains `column` (a narrower, left-aligned column inside the wide frame) so newsletter, 404 and game notes share the header's left edge. (4) `DataTable` `hideBelow` accepts `lg`. (5) Mobile menu opens with a 200ms fade + 4px drop via `@starting-style`; closing is instant; reduced motion zeroes it. (6) Run-in heads: the sentence after a label starts its own line, so its first letter is capitalized on screen (`first-letter:uppercase`); a label with no text (above a list) sits 16px from its list.
- **2026-12-11, phase 4 (frontend cleanup).** Kit fixes the lanes queued: `IndexBlock` label row is `min-h-6` and its status wrapper is `flex` (every label row is exactly 24px, titles in a grid row align; the hub's empty `BlockFigure` spacer can go). `IndexGrid` no longer paints `--line` through gaps: the list draws top and left rules, each cell its right and bottom rule, ground is `--bg`, so an unfilled last row shows ground. `DataTable` column gains `cellClassName` (body cells only); `className` is documented as layout-only and still lands on `th` and `td`. Tokens: `--tracking-display` is `clamp(-0.035em, -0.018rem - 0.187vw, -0.025em)` (measured -2.38px at 68px); `--w-frame` 26rem + `max-w-frame`. `.prose`: `img` height auto and max-width 100%, `table` scrolls in its own block, `blockquote` upright with no curly marks; the four arbitrary variants in `IssueBody` are gone. `theme-reset.css` comment no longer names `legacy.css`; root `layout.tsx` drops `suppressHydrationWarning` (nothing writes to `<html>` before hydration since `RevealObserver` went). There was no `.rail` CSS class left to remove; `--w-rail` stays (newsletter `RailLayout`, `IssueLedger`). Cardboard Flip static game restyled on the games palette: `contrast.mjs --emit-flip` writes `public/games/thecardboardflip/css/tokens.css` (generated hex, arcade surface, every pair already in the arcade proof); Inter + JetBrains Mono self-hosted there, Press Start 2P deleted. Note for the tcgscalper port: `specs/2026-12-11-cardboard-flip-restyle.note.md`. No new color tokens; contrast re-run, 140 pairs, 0 failures.
- **2026-12-11, lane D (games).** `app/arcade` on `SiteFrame surface="arcade"` + `systemFontClass`; pixel faces, CRT, marquee, bevels and the in-page chrome removed. Lobby is the Index table (`DataTable` of games, `SpecList` rules); game screens use `components/games/GameScreen` (raised hairline panel + mono rules side column). All of `components/arcade/` deleted; replacements in `components/games/`. `app/legacy.css` and its import deleted. Arcade preloads 3 to 1. No new tokens; contrast unchanged. Spec: `specs/2026-12-11-revamp-d-games.design-spec.md`.
- **2026-12-11, phase 2 (tokens, shell, kit).** Legacy almanac and arcade tokens moved to `app/legacy.css` (weights capped at 500 there); `theme-reset.css` holds `--text-*: initial`; `.prose` rewritten on semantic tokens in `app/prose.css` (weights capped at 500 over the typography plugin). v2 now defines `text-lead/body/ui/meta` at 400 and `text-label` (deprecated alias of `text-caps`) at 500, the layout tokens (`--measure*`, `--w-*`, `--gutter`, `--w-rail`, `--header-h`), `.figures`, `.link-underline`, `.fade-out`, `shadow-overlay`, and the global focus rule. Paper grain, scroll reveal, `.link-grow` and the almanac focus overrides are gone. Account surface moved to a graphite ground with the cobalt accent. `contrast.mjs`: 4 new pairs per surface (selection and hover states), required-surface check, enforced hue separation for tinted grounds. Shell: route groups and section layouts, `SiteFrame` with `data-surface`, server `SiteHeader` + `MenuToggle` island, kit `Footer`, hub 404. Kit: `surface.ts` retired; new `SmartLink`, `SectionNumber`, `IndexGrid`, `IndexBlock`, `DataTable`, `SpecList`, `MetaRow`, `Sparkline`; `Button` variants are `primary|secondary|quiet`. Preloads 1 on every public and account route. Spec: `specs/2026-12-11-revamp-shell-and-kit.design-spec.md`.
- **2026-12-11, pass 3 (account settings).** `(dashboard)` layout drops `SiteFrame` (almanac nav, footer, paper grain) for `data-surface="account"` + `systemFontClass` + `WordmarkHeader`; robots noindex kept. `/account` split by job: `page.tsx` (auth + profile fetch, composition), `AccountSection` (hairline + mono h2 block, used 3x), `AccountDetails`, `NewsletterPreferences`, `PlanSummary`, `AccountActions`, `format.ts` (`formatMemberSince`). `NewsletterToggle` split into `useNewsletterToggle` (request state) and the switch (render only); switch is now square-cornered (`rounded-2` track, `rounded-1` thumb) on proven pairs: off `--line-strong` boundary on `--bg` (4.10) with `--fg-muted` thumb (6.00), on `--accent` track (5.83 vs ground) with `--accent-fg` thumb (6.08); error uses `fieldErrorClass` and is wired with `aria-describedby`. Amber border plan card, serif display, parchment cards and the almanac quiet link are gone; plan h2 is now the "Your plan" label (the "Free" title is a `p`), so all three blocks share one heading shape. Kit, additive: `components/ui/WordmarkHeader.tsx` (same markup as the `(auth)` header, which should switch to it: one-line change, outside this pass's scope), `components/ui/link.ts` (`quietLinkClass`, `inlineLinkClass`; `transition-[color]` only, so the focus ring does not fade in from the text color). No new tokens; contrast re-run, 112 pairs, 0 failures. Checked `/account/delete` at 375, 768, 1440: no horizontal scroll, 14px smallest text, Inter 400 h1, 44px back link, cobalt 2px focus ring. `/account` returns 500 locally (Supabase client needs env keys): layout, toggle states and error line need a preview deploy.
- **2026-12-11, pass 2 (account slice).** `(auth)` layout sets `data-surface="account"` and `systemFontClass`; paper grain and parchment removed. `MagicLinkForm` split: `useMagicLink` (request state), `MagicLinkForm` (field island, header/footer slots), `MagicLinkSent` (confirmation), `AuthIntro` (h1 + intro, server). Weight 600 and almanac colors gone from the form; `<strong>` is 500 under every `[data-surface]`. Email label now visible above the field (was `sr-only`). Kit, additive: `Button` variant `accent`; `field.ts` `fieldClass`, `fieldLabelClass`, `fieldErrorClass` (no surface prop). Tokens, additive: `text-caps`, `font-mono` = JetBrains Mono, `max-w-form` (24rem), font stacks moved under `[data-surface]`, `::selection` uses `--bg-selected`. New `app/fonts-system.ts`. Contrast script committed with `--emit-og`. Checked at 375, 768, 1440: no horizontal scroll, 12px minimum text, 44px field and button, cobalt 2px focus ring visible on keyboard focus. Not checked: the error and sent states (submitting needs Supabase, unavailable locally).
- **2026-12-11, pass 1.** Token layer, surface hues, templates and contrast proof.
