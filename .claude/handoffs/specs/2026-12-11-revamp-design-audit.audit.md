---
id: 2026-12-11-revamp-design-audit.audit
kind: audit
status: ready
from: frontend-design
to: main-session
created: 2026-12-11
inputs: [.claude/handoffs/specs/design-system.md, .claude/handoffs/_shared/site-map.md, .claude/handoffs/_shared/house-rules.md]
---

# Revamp design audit: bindergrail.com (phase 1, read-only)

**Verdict:** needs work. The v2 token layer is done and proven (112 pairs pass), but only **account** runs on it. Every other surface still renders almanac (cream/ink/amber, Playfair, weights up to 900) or the arcade (Press Start 2P, CRT, marquee, hard shadows).
**Evidence:** I read the source, scanned every `.ts/.tsx` with grep (counts below), read `.next/server/next-font-manifest.json` from the last build, and browsed 6 reference sites. No site code was edited.
**Needs Jonathan:** (1) whether to restyle the inside of the static Cardboard Flip game (§6), (2) whether Pocket Money's app shares a token file with web (§5, step 8), (3) chrome-per-surface vs. neutral chrome (§5, decision D1).

## 1. Routes: current template and surface

| Route | File | Current template / chrome | v2 surface | Status |
|---|---|---|---|---|
| `/` | `(public)/page.tsx` (348 lines) | Almanac landing: ink hero with Playfair display-xl, Cardboard Flip pixel banner, parchment PM band with Chips, ink featured Card + Playfair numbered list, Origins/Arcade cards, ink newsletter band. 14 `surface=` props, 8 weight-600+ uses | hub / Index | legacy |
| `/about` | `(public)/about/page.tsx` | Almanac bands + SectionHeader + StatusBadge | hub / Index (short) | legacy |
| `/upgrade` | `(public)/upgrade/page.tsx` | Almanac. **Whole page is `"use client"`** (form state) plus `font-semibold` at line 122 | hub / Index + form | legacy, two rule breaks |
| `/blog` | `blog/page.tsx` + `BlogIndex.tsx` (client: FilterGroup) | Almanac Card grid + filter chips + flip banner | journal / Reader index | legacy |
| `/blog/[slug]` | `blog/[slug]/page.tsx` (292) | ArticleHero, `.prose` with Playfair h2/h3 700, PullQuote, SignUpForm, flip banner. `<strong className="font-semibold">` line 71 | journal / Reader | legacy |
| `/newsletter` | `newsletter/page.tsx` + `NewsletterArchive.tsx` (client) | Almanac Card grid + FilterGroup, fade-out teasers | newsletter / Ledger | legacy |
| `/newsletter/[id]` | `newsletter/[id]/page.tsx` | Almanac bands, Kicker, gated issue | newsletter / Reader column | legacy |
| `/pocket-money` | `pocket-money/page.tsx` (275) | Forest bands, PocketMoneyScreenshotStrip rail | pocket-money / Spec sheet | legacy |
| `/origins` (+ `origins.*` host) | `origins/page.tsx` | Almanac hero, OriginsScreenshotStrip, WaitlistForm | origins / Single focus | legacy |
| `/login`, `/signup` | `(auth)/*` | Form template, `data-surface="account"`, Inter/JBM | account / Form | **migrated** |
| `/account`, `/account/delete` | `(dashboard)/*` | Form settings variant, `WordmarkHeader` | account / Form | **migrated** (2 `link-grow` leftovers in `AccountActions`, `delete/page.tsx`) |
| `/arcade` | `arcade/page.tsx` (221) | ink-950 dot grid, Press Start 2P, "INSERT COIN" MarqueeTicker, FeaturedCabinet, DailyTile, SelectGame, token frame tiers with hard shadows. **Double chrome**: layout renders site Nav+Footer AND the page renders its own arcade header+footer | arcade / Index table | legacy arcade |
| `/arcade/gut-check` (+ `/practice`) | `arcade/gut-check/*` | GameShell bezel, CardFrame, ComingSoonScreen | arcade / plain panel | legacy arcade |
| `/arcade/table-talk` | `arcade/table-talk/page.tsx` | GameShell + TableTalkGame (365 lines) | arcade / plain panel | legacy arcade |
| `/arcade/comp-check` | `arcade/comp-check/page.tsx` | GameShell + ComingSoonScreen + PixelSprite | arcade / plain panel | legacy arcade |
| `/games/thecardboardflip` | `public/games/thecardboardflip/index.html` (rewrite) | Standalone static site, Press Start 2P, black and white | arcade (wrapper only) | legacy, product decision |
| 404 | `app/not-found.tsx` + `not-found-fonts.ts` | Ink + paper grain + Playfair numeral (900) via self-hosted woff2 in `public/fonts/not-found/` | hub | legacy |
| OG image | `app/api/og/route.tsx` | 7 hex literals, tag palette, weight 700+ | per-surface via `og-tokens.ts` | legacy (not emitted yet) |

Layout graph today: `app/layout.tsx` (root, no fonts) → `(public)/layout.tsx` = `SiteFrame` + `siteFontClass` (Playfair, DM Sans) + `flipPixel` (Press Start 2P, unpreloaded) for **all nine** public routes; `arcade/layout.tsx` = three pixel fonts + Nav/Footer in `siteFontClass` + `CrtOverlay`; `(auth)` and `(dashboard)` = v2.

## 2. Components

Legend: **A** = arcade-era (retire), **L** = almanac legacy (rewrite on semantic tokens), **v2** = on the new system, **keep** = no visual debt. Counts from grep (`wt` = weight >500 incl. `text-display-*`/`text-label`/`text-numeral` which carry 600 to 900; `alm` = almanac classes or vars).

### components/ui (the kit)
| Component | State | Debt | Used by |
|---|---|---|---|
| `surface.ts` | L, **retire** | `Surface = cream|parchment|ink|forest` + 5 lookup maps | Band, Card, Chip, Kicker, SectionHeader, StatusBadge, field.ts, SignUpForm, WaitlistForm |
| `Band.tsx` | L | `surface` prop, `data-reveal` | 11 files (every public page) |
| `Button.tsx` | L/v2 mixed | amber variants, `rounded-sm`, `link-grow`, `--dur-fast`; has v2 `accent` variant | 13 files |
| `Card.tsx` | L | raised parchment/ink, `rounded-*` | home, BlogIndex, NewsletterArchive, pocket-money |
| `Chip.tsx` | L | weight 600 label | home, CardboardFlipBanner, 3 arcade files |
| `Kicker.tsx` | L | amber text map, label 600 | 7 files |
| `SectionHeader.tsx` | L | Playfair display | 6 files |
| `StatusBadge.tsx` | L | `--live`/`--soon` almanac colors | home, about, origins |
| `FilterGroup.tsx` | L, client | label 600 | BlogIndex, NewsletterArchive |
| `Container.tsx` | keep | none | 10 files |
| `SiteFrame.tsx` | L | `paper-grain`, `bg-cream`, reveal boot | `(public)/layout` |
| `RevealObserver.tsx` | L, client | 12px rise on scroll: decorative motion, cut it | SiteFrame |
| `field.ts` | mixed | `fieldClass` v2, but legacy surface branch (lines 6 to 22: `rounded-sm`, `hover:border-amber`, cream/ink/forest) still exported | MagicLinkForm, NewsletterToggle, upgrade, SignUpForm, WaitlistForm |
| `link.ts` | v2 | comment still pairs with `.link-grow` | account only |
| `WordmarkHeader.tsx` | v2 | none (`(auth)/layout` duplicates its markup) | `(dashboard)/layout` |

### components/ (site level)
| Component | State | Notes |
|---|---|---|
| `Nav.tsx` | L, **whole header is `"use client"`** | ink header, amber dot, `brightness-0 invert` logo. Split: server header + client `MenuToggle` leaf. Links CR externally, never `/newsletter` |
| `Footer.tsx` | L | ink, label 600 |
| `CardboardFlipBanner.tsx` | **A, retire** | Press Start 2P (`flip-font.ts`), pixel "feed" mock, hover lift. Used on `/`, `/blog`, every post |
| `flip-font.ts` | **A, retire** | Press Start 2P module imported by `(public)/layout`, so its `@font-face` ships in every public stylesheet |
| `ArticleHero.tsx`, `PullQuote.tsx` | L | Playfair, weight 700 |
| `PocketMoneyScreenshotStrip.tsx`, `OriginsScreenshotStrip.tsx` | L | horizontal `.rail` carousels; templates want one framed screenshot (PM) or none (Origins) |
| `SignUpForm.tsx`, `WaitlistForm.tsx` | L, client | `surface` prop into `field.ts` legacy branch |
| `JsonLd.tsx` | keep | seo-owned content |

### components/arcade (all A unless noted)
Retire outright (pure decoration): `PixelSprite` (211 lines, 10 importers), `CrtOverlay` (client), `MarqueeTicker`, `ArcadeButton` (bevel shadows, 9 importers), `CabinetCard`, `FeaturedCabinet`, `FeaturedBest`, `HudPill`, `TextBox` (dialogue box), `CardFrame` (rarity bezels), `ui.ts` (6 shadow recipes, 13 arcade-token uses), `Chip` (arcade copy of ui/Chip), `GameTopBar` (bezel bar).
Rebuild as v2 (logic survives, markup rewritten): `GameShell` (becomes plain `--bg-raised` panel + mono rules), `SelectGame` → index table rows, `DailyTile` → table row state cell, `PlayerHud` / `PlayerStreak` / `StreakStrip` / `TopBarTokens` → mono figures, `ResultTile`, `ComingSoonScreen`, `GameKeys`.
Keep logic, restyle only: `gutcheck/GutCheckGame.tsx` (449 lines, 35 arcade-token uses), `tabletalk/TableTalkGame.tsx` (365, 33). `usePlayer.ts` is logic: keep as is.

### House-rule scan results
- **Hex in components/pages:** none live. Hits in `origins/page.tsx` and `pocket-money/page.tsx` are brand-note comments (lines 3 to 7), `GameShell` `#001` is display text. Real hex: `api/og/route.tsx` (7), `globals.css` almanac + arcade `@theme`, the static game CSS (17 + 37), and Pocket Money's `lib/brand.ts`, `manifest.ts`, `api/og/grail`, `lib/pocket-money/{tags,avatar,budget}.ts`, `--pm-*` (19). The house-rules legacy list overstates web pages; propose correcting it.
- **Weight > 500:** `globals.css` tokens (display 700 to 900, label 600, numeral 900, `.prose h2/h3` 700), `upgrade/page.tsx:122`, `blog/[slug]/page.tsx:71`, OG route. Every `text-display-*`, `text-label`, `text-numeral` use inherits them (counted per file in the scan).
- **`"use client"` on a page:** `upgrade/page.tsx`. On a whole chrome component: `Nav.tsx`.
- **Pixel fonts:** `arcade/layout.tsx` (3 faces), `flip-font.ts`, static game.
- **Hard shadows / CRT / marquee / glow:** `ui.ts`, `ArcadeButton`, `CabinetCard`, `FeaturedCabinet`, `GameShell`, `GutCheckGame`, `TableTalkGame`, `arcade/page.tsx` (5 arbitrary shadows, text-shadow h1), `CrtOverlay`, `MarqueeTicker`, `bgaBlink`/`bgaMarquee` keyframes.

## 3. Fonts and global CSS to remove

**Fonts.** Remove: Playfair Display (normal + italic) and DM Sans (`app/fonts.ts`, plus `public/fonts/not-found/*.woff2` and `not-found-fonts.ts`), Press Start 2P (`flip-font.ts`, `arcade/layout.tsx`, `public/games/.../css/fonts/`), Pixelify Sans and VT323 (`arcade/layout.tsx`). Keep: Inter 400/500 + JetBrains Mono 400/500 (`fonts-system.ts`).
Preload counts today (manifest from the last build): account routes 1, all `(public)` routes 3, all arcade routes 6. Target after the revamp: **1 everywhere** (Inter; mono not preloaded). The 404 becomes a `data-surface="hub"` page; it lives in the root segment, so it must not import `fonts-system.ts` (that would preload Inter site-wide, including where it already is, harmless, but it also leaks into any future non-v2 route). Keep the inline-`<style>` trick from `not-found-fonts.ts` but point it at Inter, or accept the system stack on 404. Measure both.

**`globals.css` blocks to delete** (lines as of today):
| Lines | Block | Delete when |
|---|---|---|
| 4 to 90 | Almanac `:root` tokens (`--ink`, `--cream`, `--amber*`, `--forest*`, `--t-*`, `--s-*`, `--r-*`, `--dur*`, `--band-y*`). Keep `--measure`, `--w-content`, `--w-wide`, `--gutter` (v2 reuses them; move into the v2 block) | last public surface migrated |
| 93 to 175 | Almanac `@theme inline` (display 700 to 900, label 600, numeral 900, `--text-pixel*`, all `--color-ink/cream/amber/forest/on-*`, `--radius-sm/md/lg`, `--ease-almanac`). Then v2 `--text-label/meta/ui/body` need their own definitions at 400/500 | same |
| 177 to 207 | Arcade `@theme` palette and `--text-arc-*` | arcade migrated |
| 210 to 218 | `--font-serif`, `--font-sans` (DM Sans), `--font-display/body/num` (pixel) | last layout migrated; point `--font-sans` at `--font-family-sans` |
| 221 to 239 | `html`/`body` cream + DM Sans, `.site-fonts` | shell pass (body gets the neutral ground) |
| 251 to 270 | Almanac focus ring + `.bg-ink *` override | shell pass (v2 `--focus-ring` already per surface) |
| 273 to 286 | `.link-grow` (gradient underline) | kit pass (replace with `text-decoration` + `text-underline-offset` utilities in `link.ts`) |
| 290 to 292 | `.fade-out` mask: keep, it is functional (gated teasers) | n/a |
| 297 to 299 | `.rail` | when both screenshot strips are gone |
| 305 to 315 | `.paper-grain` | shell pass |
| 321 to 329, 630 to 633 | `data-reveal` entrance motion | shell pass (decorative scroll motion; the direction allows state-change motion only) |
| 332 to 376 | `.prose` almanac colors + Playfair 700 h2/h3 | journal pass (rewrite on semantic tokens, Inter 500) |
| 379 to 385 | `bgaBlink`, `bgaMarquee` | arcade pass |

## 4. Per section: v2 state

| Section | Surface set? | Fonts | Kit on v2? | Template built? | Legacy left |
|---|---|---|---|---|---|
| Account (auth + dashboard) | yes | v2 | own leaves yes | Form, yes | 2 `link-grow` spans; `(auth)/layout` should use `WordmarkHeader` |
| Hub (`/`, about, upgrade, 404) | no | almanac | no | no | everything; upgrade client page |
| Journal | no | almanac | no | no | ArticleHero, PullQuote, `.prose`, BlogIndex cards, flip banner |
| Newsletter | no | almanac | no | no | card grid, FilterGroup, issue page |
| Pocket Money (web page) | no | almanac | no | no | forest bands, screenshot rail |
| Pocket Money (app) | separate app; `--pm-*` palette, Inter 400/500 already | Inter | n/a | no | hex in brand/tags/avatar/budget, manifest, OG |
| Origins | no | almanac | no | no | screenshot rail, WaitlistForm legacy field branch |
| Arcade | no | pixel x3 | no | no | 26 arcade components, double chrome, CRT |
| Cardboard Flip | n/a (static) | Press Start 2P | n/a | n/a | full product, see §6 |

## 5. Migration order and parallel lanes

**Shared files (collision points), each with one owner per phase:**
`app/globals.css`, `app/fonts.ts`, `app/fonts-system.ts`, `app/layout.tsx`, `app/(public)/layout.tsx`, `components/ui/*` (incl. `surface.ts`, `field.ts`, `link.ts`), `components/Nav.tsx`, `components/Footer.tsx`, `components/ui/SiteFrame.tsx`, `components/ui/RevealObserver.tsx`, `app/not-found.tsx`, `scripts/contrast.mjs`, `lib/brand/og-tokens.ts` (generated), `next.config.ts` (seo/backend own it; the games rewrite lives there), `app/sitemap.ts` (seo).

**Key structural fix.** All nine public routes share one layout, so today one `data-surface` cannot vary by section. Move them into route groups, which does not change URLs: `(public)/(hub)/{page,about,upgrade}`, `(public)/blog`, `(public)/newsletter`, `(public)/pocket-money`, `(public)/origins`, each with a 5-line `layout.tsx` that sets its `data-surface`. Nested `[data-surface]` works because the semantic block re-resolves `--hue-*` on each element that carries the attribute. After that, a surface lane only touches its own folder.

**Decision D1 (for Jonathan or the main session):** chrome (Nav/Footer) either takes the page's surface accent (it sits inside the surface wrapper; the active nav item is then emerald on PM, violet on newsletter), or always reads as hub cobalt. My recommendation is to follow the page: it is the cheapest "unmistakable at a glance" cue and costs nothing extra.

**Order:**
| Phase | Lane | Scope | Parallel? |
|---|---|---|---|
| A | tokens | `globals.css`: move legacy blocks into an `@import "./legacy.css"` partial so deletion is one line later; add `--text-label/meta/ui/body` v2 definitions at 400/500 (names unchanged, so call sites keep working and **all weights above 500 vanish site-wide at once**); body ground neutral; remove paper grain, reveal, almanac focus. `contrast.mjs` keeps parsing the v2 block in `globals.css` | serial, first |
| B | shell + kit | route-group split + surface layouts; `fonts-system.ts` on every public layout, `fonts.ts`/`flip-font.ts` imports dropped (the branch is not merged until done, so interim visual mixing on preview is acceptable); Nav (server + `MenuToggle` island), Footer, SiteFrame on semantic tokens; kit rewrite without `surface` prop and delete `surface.ts`, removing every `surface="..."` call site (44 across 11 files) in the same pass; `(auth)/layout` → `WordmarkHeader`; 404 | serial, one agent; every later lane depends on it |
| C | surfaces | **C1 hub** (`(hub)/*`, IndexBlock), **C2 journal** (`blog/*`, ArticleHero, PullQuote, `.prose` partial, Outline island), **C3 newsletter** (`newsletter/*`), **C4 pocket-money page**, **C5 origins** | **parallel**. Each lane owns only its folder and its own `components/<surface>/` files. Kit additions go through a queue: a lane that needs a new kit piece writes it in its spec; the main session merges kit additions one at a time |
| D | arcade | `arcade/layout` to v2, drop 3 pixel fonts and CrtOverlay, kill the in-page header/footer (double chrome), lobby as index table, GameShell as panel, restyle GutCheck and TableTalk, delete A components, delete arcade `@theme` and keyframes; Cardboard Flip wrappers and banner replacement | parallel with C (own folder, own components), but it is the biggest lane: give it its own agent |
| E | cleanup | delete `legacy.css`, `fonts.ts`, `not-found-fonts.ts`, `public/fonts/not-found/`, `.rail`; emit `og-tokens.ts`; OG route on Inter + tokens; re-measure preloads (target 1) | serial, last |
| F | Pocket Money app | `--pm-*` → emerald surface; hex in `lib/` moves to tokens or a generated module | after E; separate app, separate verification. **Decision:** copy the v2 block into PM's `globals.css` (two copies, `contrast.mjs` taught to check both) or extract a `packages/tokens/v2.css` imported by both apps (one source; CSS only, not a component library). I recommend the package |
| G | Cardboard Flip interior | only if approved (§6) | anytime after A |

**C lanes cannot collide if:** they never edit `globals.css` (the `.prose` block moves to a partial owned by journal during A), never edit `components/ui/*` directly, and never edit Nav/Footer. Arcade (D) never touches `(public)`.

## 6. `public/games`

One game: `thecardboardflip/` (185 KB: `index.html`, `css/gamestyle.css` 12 KB, `css/intro.css` 5 KB, `js/game.bundle.js` 82 KB built by `npm run build:flip` from 5 source files, one self-hosted Press Start 2P woff2). Copied from the `jawnpack/tcgscalper` repo (README says how to resync). Served by a rewrite in `next.config.ts`; it shares GTM but no CSS, fonts or tokens with the site.

How it is styled: black and white, everything in Press Start 2P at **10px body / 11px topbar** (below the 12px floor), hard offset shadows (`6px 6px 0`), `box-shadow: 0 0 0 9999px` modal scrim, `steps()` blink animations, **no `prefers-reduced-motion`**, `theme-color #000`. It is already well-themed: every color is a `:root` variable (`--bg --ink --muted --line --panel --accent --accent-ink --soft --font`) with optional per-place palettes behind `body.color`. JS touches classes and `innerHTML`, not inline colors (intro.js 20, game.js 14 hits of class/style manipulation, to audit in the spec).

How to bring it into the new look (proposal, needs a product yes):
1. Generate a `tokens.css` for the game from `contrast.mjs` (arcade surface, sRGB hex, like `og-tokens.ts`) and map its 9 variables onto it. One generated file, no hand hex.
2. Swap `--font` to JetBrains Mono for figures and labels plus Inter for prose, both self-hosted woff2 copied once (400/500), and raise sizes to the 12px floor (topbar 12, body 14, figures 16 tabular).
3. Delete hard shadows (hairline borders instead), keep the scrim as an `oklch`-derived token, add a reduced-motion block, remove blink.
4. Add a thin site header (wordmark + "Arcade" back link in mono) so it reads as a page of the arcade surface.
Wrapper work that does not need the yes (phase D): replace `CardboardFlipBanner` with a plain arcade index row / journal footnote link, restyle Footer and arcade lobby links, new OG card. Because the game is a resync target from another repo, any interior restyle must also land in that repo, or the next resync wipes it: flag to Jonathan.

## 7. Reference-site study (browsed 2026-12-11, computed styles read with the browser tools)

| Site | What I measured | Borrow |
|---|---|---|
| vercel.com | Off-white ground (lightness ~98%), Geist h1 64px **weight 400**, tracking -0.06em; h2 56px weight 450; mono eyebrows 12px uppercase 500; logo strip in hairline cells | Display at 400 with tight negative tracking is enough hierarchy; our `--tracking-display` -0.025em can go to about -0.035em at the top of the clamp (test against Inter's spacing). Mono uppercase 12px/500 eyebrow above every section heading matches `text-caps` |
| linear.app | Inter, h1 44px, two-sentence section heads where the second sentence is muted ("Build on a shared foundation." + grey sub-clause) in one `h2`; product UI as the hero image; mono (Berkeley Mono) only inside product UI | **Two-tone heading**: `fg` claim + `fg-muted` qualifier in the same h2, no subhead element. Use on hub blocks and PM. Product frame as the one image (PM spec sheet) |
| docs.stripe.com | h1 32px, then a **24px weight-400 lead acting as subtitle**; breadcrumb row; a page-actions row (copy, view as markdown) in small meta; sidebar with uppercase section labels; body 16/26; blue-grey text instead of pure grey | Journal post head: breadcrumb (mono), h1, lead, then one mono meta row (date, reading time, tag, "copy link"). Uppercase mono labels for the outline groups |
| resend.com/changelog | Dates in a left rail column (14px, x 24) with a vertical hairline and a dot per entry; entry titles 36px/400 with tight tracking in the main column | **Newsletter Ledger** on wide screens: issue number and date in a left rail on a vertical hairline, title column right. Collapses to the row table on mobile |
| planetscale.com | Logo grid as a collapsed-border table (1px shared rules, no gaps), links in accent without underline in mono body, pipe-separated nav, small accent tick on h1 | **Collapsed-border grid** (`gap-px` on a `bg-line` parent, cells `bg-bg`) for the Hub Index blocks and the arcade table. Avoid their all-mono body: mono only for labels and figures |
| cal.com/pricing | Big "Free" / "$12" figure, small qualifier under the CTA ("Free forever"), "see feature breakdown" comparison table; also heavy weights and shadowed cards (avoid) | `/upgrade` and PM: price or "Free" as a mono figure, one-line mono qualifier under the CTA (PM's "free forever, no bank linking, no ads" promise), features as a comparison table, not cards |

**Short list to adopt:** (1) display at 400 with tighter tracking, (2) two-tone headings, (3) mono caps eyebrow + section number on every section, (4) collapsed hairline grids instead of cards, (5) left date rail for ledgers, (6) one mono meta row under every page title, (7) qualifier line in mono under the one CTA.

## Prioritized build plan

1. **Phase A tokens** (frontend-design, 1 pass): legacy partial, 400/500 redefinition of label/meta/ui/body, neutral body, drop grain/reveal/almanac focus. Re-run `contrast.mjs`.
2. **Phase B shell + kit** (frontend-design, 1 pass, serial): route groups and surface layouts, Nav split, Footer, kit without `surface`, `(auth)` on `WordmarkHeader`, 404. Record preload counts.
3. **Phase C lanes in parallel** (5 frontend-design runs, each with a per-page design spec and copy slots → copywriter → seo for metadata): hub, journal, newsletter, PM page, origins. Order of value if not parallel: hub, journal, PM, newsletter, origins.
4. **Phase D arcade** (own agent, parallel with C): highest debt, 26 components. Needs backend-developer only if the index table shows live daily state (the arcade tables are not live; render the defensive empty state).
5. **Phase E cleanup + OG** (frontend-design): delete legacy, emit `og-tokens.ts`, OG route with Inter TTF (fetched from the build's font files or a committed static TTF; `ImageResponse` cannot use woff2), preloads to 1.
6. **Phase F Pocket Money app**, **G Cardboard Flip interior**: after decisions.

**Kit additions worth building (each appears 3+ times; plain components, no library):**
- `DataTable` (server; caption, mono header cells, tabular figures, hairline rows, optional row link): newsletter ledger, arcade index, blog index, PM spec table.
- `SpecList` (`dl` with mono `dt`, sans `dd`): PM, origins status, upgrade, about.
- `IndexBlock` + `SectionNumber` (mono `01`, caps label, title-s, muted line, arrow link): hub, about, upgrade, footer columns.
- `Sparkline` (server SVG, `currentColor`, `role="img"` + text figure): hub data block, PM, arcade best scores.
- `MetaRow` (mono date / reading time / tag, `<time>`): journal, newsletter, arcade.
- `Outline` (client leaf: IntersectionObserver for the active h2 only): journal.

**Utilities worth adding (`@theme`/CSS, no new fonts):** `figures` as a Tailwind utility (it exists as a class; add `tabular-nums` usage rule), `text-caps` already exists, a `--tracking-display-tight` step, `--container-rail` for the date column, `--elevation-overlay` utility for the one menu. **Fonts:** none new. Optionally test Inter's variable file with the `opsz` axis for display sizes; it costs the full variable woff2 instead of two static weights, so adopt only if measured transfer and preload stay flat. Enable Inter `cv11` (single-storey a) and `ss01` only if the copy reads better; `tnum` is already handled by `.figures`.

**Also found (route to owners):** root `dev:web` uses `--filter=web` but the package is `bindergrail.com` (main session); Nav links the newsletter externally and never to `/newsletter` (copywriter/seo decision); arcade layout metadata contains em dashes (copywriter); house-rules hex list is stale for web pages (main session).

## Applied this run
Nothing in site code. This file and one LEDGER row.

## Not applied (needs another agent or Jonathan)
Decisions D1 (chrome accent), PM token sharing, Cardboard Flip interior restyle, house-rules hex list correction, `dev:web` filter.
