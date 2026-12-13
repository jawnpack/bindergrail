# Binder Grail revamp: changelog (branch `revamp/minimal-techy`)

For Jonathan. Written 2026-12-12, at the end of phase 7. Nothing here is committed or deployed yet.

**In one paragraph.** The whole site moved from the cream "almanac" look and the dark pixel arcade to one light, minimal, techy system. Every section shares the same type (Inter for text, JetBrains Mono for labels and numbers, two weights only), the same grid, hairline rules and white space. Each section gets its own accent color and its own page layout, so you can tell where you are at a glance. URLs did not change. The only new redirect is `www.bindergrail.com` to `bindergrail.com`.

How to read the palettes below: each section has a **ground** (page background), a **band** (the stronger tint used for that section's signature block), an **accent** (buttons, focus ring) and **accent text** (links). Values are the `oklch` tokens in `apps/web/app/globals.css`, with the sRGB hex from `apps/web/lib/brand/og-tokens.ts` in brackets. Text is always near-black `--neutral-900` [#14161A] and secondary text `--neutral-600` [#5C6167] on every section. Every color pair is contrast-proven (196 pairs, 0 failures; `node scripts/contrast.mjs`).

---

## Section by section

### Hub: `/`, `/about`, `/upgrade`

- **Palette: Cobalt, hue 255.** Ground `--cobalt-50` 0.985 0.007 255 [#F7FAFF]; band `--cobalt-150` 0.93 0.032 255 [#DAE9FE]; accent `--cobalt-600` 0.5 0.16 255 [#0961BB]; accent text `--cobalt-700` 0.43 0.135 255 [#094E97]. Section mark: a small filled square (the wordmark's "grail slot"); section numbers read `01`.
- **Template: Index.** A 12-column grid of numbered, labeled blocks; one headline per page.
- **What changed.** The home hero now sits on the cobalt band with faint column guides, one large headline, and a strip of figures (guide count with a small sparkline, last published date, newsletter cadence, cost). Below it: an index of every part of the site (Guides, Common Rare, Pocket Money, Origins, Games, About), a table of the five latest guides, a Pocket Money section with a framed screenshot, and the games. `/about` uses the same grid: author facts, the bio, what's here, one subscribe. `/upgrade` shows a clear "Not on sale yet" status line beside the waitlist form, then what's planned. Removed: the Cardboard Flip banner on the home page (the game is still linked), the separate Origins band, the featured-post card and the old serif Common Rare logo image.

### Blog, now called "Guides": `/blog`, `/blog/<slug>`

- **Palette: Graphite with vermilion, hue 40.** Deliberately untinted. Ground `--neutral-25` 0.988 0.002 255 [#FAFBFC]; band `--neutral-150` 0.93 0.005 255 [#E6E8EB]; accent `--vermilion-600` 0.5 0.15 40 [#A63C0C]; accent text `--vermilion-700` 0.43 0.13 40 [#882F07]. Vermilion shows up only in links, the outline marker and the focus ring. Section mark: a thin vertical margin bar; numbers read `§ 01`.
- **Template: Reader.** One column at a comfortable reading width (34.5rem). On wide screens (1280px and up) a sticky outline of the article's sections sits in the left margin and highlights where you are.
- **What changed.** The index has a graphite masthead ("Guides"), then a hairline list: date, title, tag and reading time, with an All / Market / Advice filter that works without reloading. Articles: date, "Updated" date, reading time and tag in mono under the title; quieter pull quotes; a "Related reading" list of 3 sibling guides at the end of every article (every guide now gets at least 2 internal links in); an honest Common Rare signup block. The index list is now server-rendered (all 12 links are in the page HTML). Article bodies were also polished by the blog-writer pass (no em dashes, no buying directives).

### Newsletter (Common Rare archive): `/newsletter`, `/newsletter/<id>`

- **Palette: Violet, hue 315.** Ground `--violet-50` 0.985 0.01 315 [#FDF8FF]; band `--violet-150` 0.93 0.045 315 [#F4DFFD]; accent `--violet-600` 0.5 0.17 315 [#863CA4]; accent text `--violet-700` 0.43 0.15 315 [#6E2E87]. Section mark: a short horizontal ledger rule; numbers read `No. 01`.
- **Template: Ledger.** Issues as dated rows (number, title, tag, date), grouped by month, with a violet rail down the left on wide screens. No cards.
- **What changed.** The archive is a table instead of a card grid. Signed-out readers still see the first 2 issues, then one framed notice inviting sign-up (same rule as before, new look). Issue pages read as a single column with previous and next issue links. The subscribe button is honest: it links to `commonrare.bindergrail.com` and says weekly. Still `noindex` (your call, see the to-do list). Could not be viewed locally (needs Supabase).

### Pocket Money page: `/pocket-money`

- **Palette: Emerald, hue 160.** Ground `--emerald-50` 0.985 0.01 160 [#F5FCF8]; band `--emerald-150` 0.93 0.045 160 [#CFF2DE]; accent `--emerald-600` 0.5 0.11 160 [#0B764D]; accent text `--emerald-700` 0.43 0.095 160 [#065F3D]. Section mark: a small coin (circle); numbers read `S-01`.
- **Template: Spec sheet.** Product statement, one framed app screenshot, a feature spec table, how it works, FAQ, one sign-up button.
- **What changed.** Replaced the six identical feature cards, the screenshot carousel and the duplicate buttons with a spec table (every row checked against the real app code), three numbered steps and a visible FAQ (the same list feeds Google's FAQ data, so they cannot drift apart). Layout shift on load fixed (CLS 0.102 to 0). The Pocket Money app itself (`pocketmoney.bindergrail.com`) was not restyled (see "Not done").

### Origins: `/origins` (and `origins.bindergrail.com`)

- **Palette: Ochre, hue 80.** Ground `--ochre-50` 0.985 0.01 80 [#FEFAF3]; band `--ochre-150` 0.93 0.055 80 [#FCE5BF]; accent `--ochre-600` 0.5 0.1 80 [#815C0A]; accent text `--ochre-700` 0.43 0.085 80 [#684A09]. Section mark: a small diamond.
- **Template: Single focus.** One claim, one email form, one status line ("In development, waitlist only, no launch date"). Nothing else.
- **What changed.** The page fills the screen with the ochre band. The three mockup screenshots were removed: they were in the old style and showed invented values, which made an unbuilt app look live. The form validates inline and confirms in place. The confirmation email was restyled too (see Global).

### Games: `/arcade`, `/arcade/*` (labeled "Games" everywhere)

- **Palette: Rose, hue 15.** Ground `--rose-50` 0.985 0.007 15 [#FFF8F8]; band `--rose-150` 0.93 0.033 15 [#FDE0E1]; accent `--rose-600` 0.5 0.16 15 [#AB2E45]; accent text `--rose-700` 0.43 0.14 15 [#8C2336]. Section mark: a small play triangle; numbers read `#01`.
- **Template: Index table.** Games as rows: name, type, status (Live, New, Coming), today's state, best score, play link.
- **What changed.** The pixel fonts, CRT scanlines, marquee ticker, neon and the dark cabinet look are gone (26 old arcade components deleted). Each game page is a plain light panel with numbered rules and the keyboard keys beside it. Gut Check, Table Talk and Comp Check keep their exact game logic, scores and saved data; only the presentation changed. Comp Check is a "coming soon" preview.

### Account and sign-in: `/login`, `/signup`, `/account`, `/account/delete`

- **Palette: Graphite with the hub's cobalt accent.** Ground `--neutral-50` [#F5F7F9]; desk (band) `--neutral-150` [#E6E8EB]; accent `--cobalt-600` [#0961BB]; accent text `--cobalt-700` [#094E97].
- **Template: Form.** Wordmark over a hairline; one narrow white sheet on a grey desk; labels above fields; errors under their field; one button.
- **What changed.** The sign-in form was split into small parts, the email label is now visible, and weights are capped at 500. Account settings are three ruled blocks (details, newsletter switch, plan). **Phase 7:** `/login`, `/signup` and the account pages now have a "Skip to content" link as the first tab stop and a minimal footer (copyright, one line, the independence disclaimer). Accessibility checker (axe): 0 issues at phone and desktop widths. `/account` could not be viewed locally (needs Supabase).

### The Cardboard Flip game: `/games/thecardboardflip`

- **Palette: the Games rose surface**, generated into the game's own `css/tokens.css` (it is a separate static site and cannot read the main site's CSS).
- **Template:** the game's own layout, restyled light: a thin site header back to Binder Grail and Games, Inter and JetBrains Mono, hairlines, one filled action (Next day).
- **What changed.** The black pixel look and Press Start 2P are gone; the intro cut scene is light with plain fades; game logic untouched. **Phase 7:** the hidden page heading now sits inside the main game area, and the market tables have proper column headers (Box, Price, Actions). Both clear the last accessibility findings on the page (axe: 0 issues at 375 and 1440).
- **Important:** these changes live only in this repo. They must be copied into the separate `tcgscalper` repo, or the next copy from there will undo them. Exact steps: `.claude/handoffs/specs/2026-12-11-cardboard-flip-restyle.note.md` (the phase 7 addendum covers the table headers).

### Shell (header, footer, menu, wordmark)

- **What changed.** A new typeset wordmark (a small 2x2 "binder page" mark with the grail slot in the section's accent) plus the section name beside it. Navigation: Guides, Newsletter, Pocket Money, Origins, Games, About, plus a "Sign up free" button. On phones a Menu button opens a light panel (keyboard friendly: Escape closes it). Every section's header and footer take that section's colors, and every page ends on its section's tinted footer with four numbered link columns. A "Skip to content" link is the first tab stop on every page.

### 404 page

- **Palette:** hub cobalt. Guides and Newsletter have their own 404 in their own colors.
- **What changed.** A plain "Error 404" page inside the normal header and footer, with buttons back to the home page and the guides. It uses the system font on purpose (the root 404 must not load a font file).

---

## Global changes

- **Tokens.** One design system (`DESIGN SYSTEM v2` in `globals.css`): a cool graphite neutral ramp, six hue ramps (cobalt, vermilion, violet, emerald, ochre, rose) with identical lightness steps, three shared status colors (green, amber, red, each readable as text on every ground), an 8-point spacing scale, radii of 2, 4 and 6px, a fixed type scale (12px minimum), and motion of 120 to 200ms that turns off when "reduce motion" is set. Components only use meaning-based names (`bg`, `fg`, `accent`...), and each section remaps them. Colors are written once, in `globals.css`. `scripts/contrast.mjs` proves every pair and generates the hex copies for places that cannot read CSS (social images, the Flip, email).
- **Kit components** (`apps/web/components/ui/`): Band, Container, SectionHeader, Kicker, Mark, Button (primary, secondary, quiet, accent), Card, Chip, StatusBadge, FilterGroup, SiteFrame, Wordmark, WordmarkHeader, SkipLink (phase 7), SmartLink, SectionNumber, IndexGrid, IndexBlock, DataTable, SpecList, MetaRow, Sparkline. Shared outside the kit: Footer, FooterMeta and MinimalFooter (phase 7). No outside component library.
- **Fonts.** Inter and JetBrains Mono, weights 400 and 500 only, self-hosted via `next/font`, loaded per section layout from `app/fonts-system.ts`. Removed: Playfair, DM Sans, Press Start 2P, Pixelify Sans, VT323. 2 font files are preloaded per page (about 77 KB).
- **Performance** (production build, Lighthouse lab, from `seo/2026-12-12-revamp-final-gap-pass.audit.md`): Performance 100 on mobile and desktop for all 11 measured pages. Mobile largest paint 0.9 to 1.6s, desktop 0.2 to 0.4s, layout shift 0 everywhere on mobile (Pocket Money was 0.102, the Flip 0.089). JavaScript 186 to 197 KB gzipped on marketing pages (250 KB on `/login`, which loads the Supabase client), CSS 13 KB. The font preloads added about 30 KB per first visit; they are what removed the layout shift.
- **Accessibility.** Accessibility score 100 on every page measured. axe: 0 violations on every site page, the open mobile menu, and (after phase 7) the Flip and the sign-in pages. One main, header and footer per page; skip link first; labeled navigation areas; visible 2px focus ring in the section's accent; 44px tap targets; no text under 12px; readable at 200% zoom.
- **SEO metadata** (seo agent): titles 50 to 60 characters and descriptions 143 to 160, no em dashes, "Pokémon" always accented; each page canonical to `bindergrail.com` (no www); a 1200x630 share image per page; structured data on every page (WebSite, Organization, Article plus breadcrumbs, FAQ, SoftwareApplication, VideoGame and more); `sitemap.xml` with 21 URLs; `llms.txt` refreshed. Sign-in, account, newsletter and the unlaunched games are `noindex`. 0 broken links.
- **Redirects.** None changed, except one added: `www.bindergrail.com/*` to `bindergrail.com/*`, permanent (308), in `next.config.ts`.
- **Transactional email (phase 7).** The Origins waitlist confirmation email (`lib/resend.ts`) dropped the old Georgia serif and amber colors for the sans stack and the hub cobalt values (taken from the generated token file, since email cannot read CSS). Sending logic is unchanged.
- **Code hygiene.** The main site now has no font weight above 500, no `any` types and no hard-coded colors outside the token files. TypeScript and lint pass.

---

## Deliberately not done

- **The Pocket Money app** (`pocketmoney.bindergrail.com`) still uses its own `--pm-*` palette. Moving it to the emerald surface is the next phase ("phase F").
- **The Cardboard Flip in the tcgscalper repo** is not updated (separate repo; the port is on your list).
- **Flip gameplay details:** keyboard focus is not held inside the game's pop-up sheets. That is game logic, so it belongs in tcgscalper.
- **`/newsletter` stays `noindex`** until you decide (see below).
- **The Tailwind typography plugin** stays for now (about 1 KB of unused CSS; its bold defaults are overridden to 500). Optional cleanup later.
- **No real data checks locally:** `/newsletter`, `/account`, `/api/arcade/me`, the newsletter gate, the account toggle and the form success and error states need the Supabase keys, so they were only reviewed from code.
- **Arcade database tables are not applied live**, so games run on their empty fallbacks (best scores show "None yet"). That is a backend task.

---

## Your to-do list, Jonathan

1. **Check on the Vercel preview** (these fail locally only because the local copy has no Supabase keys): `/newsletter` (and one issue page signed in and signed out), `/account`, `/api/arcade/me` (should not return 500), and that `www.bindergrail.com` redirects to `bindergrail.com`. Before merging, confirm the Vercel domain settings do not redirect apex to www, or the two would loop.
2. **Set the Vercel environment variables for Preview deployments** (Supabase URL and keys, Beehiiv and Resend if you want those to work on previews), so the checks above are possible.
3. **PSA figures in the grading article:** the backlog, Value-tier fee ($39.99), $500 insurance cap and wait times come from CNBC and ICv2 coverage; PSA's own pages blocked our tools. Open PSA's announcement and pricing page in a browser and confirm, or tell us what changed.
4. **About page, bio paragraph 4:** confirm you are happy with "Everything here assumes a real budget and a real life. I show the data and the tradeoffs. You decide."
5. **Port the Cardboard Flip changes to tcgscalper** using `.claude/handoffs/specs/2026-12-11-cardboard-flip-restyle.note.md` (CSS, fonts, `index.html` header, and the phase 7 table header change). Until then, when copying from tcgscalper, copy nothing over this repo's `css/`, `index.html` or `js/game.js`.
6. **Connect Google Search Console** for `bindergrail.com` (and submit `sitemap.xml`), so real-world performance can be pulled 2 and 6 weeks after deploy.
7. **Decide on `/newsletter` indexing:** keep it hidden from search (recommended until there is a public sample issue), or index the landing page only.
8. **Commit and deploy** when happy: nothing on this branch is committed yet.
