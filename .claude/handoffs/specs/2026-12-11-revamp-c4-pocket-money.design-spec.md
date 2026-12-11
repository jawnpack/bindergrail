---
id: 2026-12-11-revamp-c4-pocket-money.design-spec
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
surface: pocket-money
---

# Design spec: `/pocket-money` (revamp lane C4, Spec sheet)

**Intent:** one calm product sheet that says what Pocket Money is, proves it with one real screenshot and a spec table, and sends people to sign up.
**Surface and tokens:** `data-surface="pocket-money"` (emerald 160, set by the existing layout). Semantic tokens only: `bg-bg`, `bg-bg-raised`, `text-fg`, `text-fg-muted`, `border-line`, `bg-accent`/`text-accent-fg` (one primary CTA), `text-accent-text` (FAQ quiet link), `--focus-ring`. No new color tokens, so no new contrast pairs (proof unchanged, emerald pairs 5.44 to 17.37, `design-system.md` section 6).
**Template:** Spec sheet.
**URL, metadata, JSON-LD:** unchanged. `metadata`, `FAQS` and the `<JsonLd>` block are byte-identical to before (diffed). One `<h1>`.

## Layout

App code paths relative to `bindergrail.com/apps/web/`.

| # | Block | Shape |
|---|---|---|
| 0 | Head (`Band rule={false}`, `--section-y-tight` top, `--section-y` bottom, `Container wide`) | lg+: 12-col grid, statement cols 1 to 5 (xl) / 1 to 6 (lg), framed screenshot cols 7 to 12, vertically centered. Below lg: stacked, both left-aligned. Statement = mono kicker, `title-l` h1, `lead` muted, one `primary` button (arrow nudges 2px on hover, transform 120ms), quiet sign-in link, mono caps promise line `FREE FOREVER / NO BANK LINKING / NO ADS` |
| 01 | What it does (`SheetSection`) | Left rail (cols 1 to 4): mono `01`, `title-m` h2. Right (cols 6 to 12 at xl, 5 to 12 at lg): kit `SpecList`, 8 rows |
| 02 | How it works | Same rail. `StepList`: `<ol>`, mono step number, `title-s` h3, one `text-ui` muted line, hairline rows |
| 03 | Questions collectors ask | Same rail with a quiet accent link to sign up in the aside. `FaqList`: hairline `<dl>`, the same `FAQS` array the FAQPage JSON-LD uses (markup and structured data cannot drift) |

Cut: the in-page "Pocket Money / a Binder Grail app" header row and its secondary "Open the app" button (the site header already names the section), the diamond-bullet hero list (now the spec table), the six-card feature grid (three-identical-cards pattern), the horizontal screenshot rail, the second primary button in the FAQ.

**Screenshot.** `pm-mobile-dashboard.png` (600 x 883, intrinsic dims on `next/image`): it is the one image legible at both 320 and 1440 and shows budget, stashes, grail, holds and the log action in one frame. Frame: `rounded-3`, `border-line`, `bg-bg-raised`, 8px inset, image `rounded-2` with its own hairline; max 26rem. LCP: `loading="eager"` + `fetchPriority="high"` (Next 16 deprecates `priority`; docs prefer these over `preload`, `image.md#preload`). `sizes` matches the rendered width (317px at 375, 398px at 768+).

**Motion.** Kit hover color transitions (120ms) and the CTA arrow `translate-x-0.5` (transform, 120ms, `ease-system`). The global `prefers-reduced-motion` block removes both. Nothing on scroll.

## Components (all server, no `"use client"`)

| File | Job |
|---|---|
| `components/pocket-money/content.ts` | Page data: app URLs (existing targets kept: `/signup` primary, `/login` quiet), `PROMISES`, `SPECS`, `STEPS`, each annotated with the app file it was verified against |
| `components/pocket-money/ProductStatement.tsx` | Head text column: kicker, h1, lead, CTA, sign-in, promise line |
| `components/pocket-money/AppFrame.tsx` | One framed screenshot + mono caption |
| `components/pocket-money/SheetSection.tsx` | Numbered section: rail (number, h2, aside) + content column. Used 3x on this page |
| `components/pocket-money/StepList.tsx` | Ordered how-it-works rows |
| `components/pocket-money/FaqList.tsx` | Visible FAQ `<dl>` |
| `app/(public)/pocket-money/page.tsx` | Composition only. Canva brand-note comments with hex removed (house-rules debt) |
| `components/PocketMoneyScreenshotStrip.tsx` | **Deleted** (only importer was this page) |

**Feature truth table (checked in `apps/pocket-money`, 2026-12-11):** month nav (`BudgetHeader` prev/next), pocket + stashes (`lib/pocket-money/wallet.ts`), pending holds (`AddHoldForm`, `pm_holds` status pending), spend/return/sale (`AddTransactionForm`), up to 3 tags (`TagPicker` max 3), 10 custom tags (`tags.ts` `MAX_CUSTOM_TAGS`), edit any entry (`EditTransactionForm`), sale to pocket, a stash or reserved for a wishlist item (`AddTransactionForm` destinations), one active grail (`WishlistClient` `is_grail`), 7 currencies and budget at signup (`signup/page.tsx` steps 1 and 2). Promise line: no bank or aggregator code anywhere in the app, no ad code. "Free forever" is the site-wide promise (site-map, Deliberate decisions).

## Kit requests (queue; none blocking)

1. **Token `--w-frame` (26rem) + `max-w-frame`.** `AppFrame` uses `max-w-[26rem]` (an arbitrary length, not a color). Origins or hub may want the same frame; promote then.
2. **`SheetSection` to the kit** if a second surface needs a numbered rail section (about and upgrade look likely). It is lane-local until then.
3. **`Button` arrow nudge.** The hover nudge is a className on this call site. If wanted everywhere, move it into `Button` for `arrow` variants.

## Copy slots (copywriter; `{{slot:…}}` comments mark each in code)

| Slot id | File | Max chars | Placeholder now | Job |
|---|---|---|---|---|
| pm.hero.kicker | ProductStatement | 40 | Pokémon TCG · Budget tracker | Category |
| pm.hero.h1 | ProductStatement | 48 (8 words) | Collect on a budget. Not a prayer. | The statement (inventory: keep) |
| pm.hero.lead | ProductStatement | 160 | Set your monthly limit. Log every purchase. Know where you stand before you swipe. | What you do in it |
| pm.hero.primaryButton | ProductStatement | 24 | Create your free account | The one CTA |
| pm.hero.signin | ProductStatement | 24 | Already tracking? Sign in | Exit for existing users |
| pm.qualifier x3 | content.ts `PROMISES` | 22 each | Free forever / No bank linking / No ads | Promise line, must stay true |
| pm.screenshot.alt | page.tsx | 140 | current alt | Describe the frame |
| pm.screenshot.caption | page.tsx | 70 (mono caps, keep under 40 to stay one line at 375) | The dashboard, on a phone | |
| pm.specs.h2 / pm.steps.h2 / pm.faq.h2 | page.tsx | 48 | What it does / How it works / Questions collectors ask | |
| pm.spec.term x8 | content.ts `SPECS` | 18 | current | Mono caps term |
| pm.spec.detail x8 | content.ts `SPECS` | 140 | current | One fact, no adjectives |
| pm.step.title x4 | content.ts `STEPS` | 24 | current | |
| pm.step.body x4 | content.ts `STEPS` | 110 | current | |
| pm.faq.cta | page.tsx | 24 | Start budgeting free | Quiet link |
| faq.q / faq.a x7 | page.tsx `FAQS` | 60 / 280 | unchanged | **Also feeds FAQPage JSON-LD**: coordinate with seo |

Copy notes: (1) FAQ 1 still says "your login works across every Binder Grail tool" (inventory W12, unverified; the web signs in by magic link, Pocket Money by password). Step 1 now says "Pocket Money signs in with a password", which is true. Copywriter + seo should fix FAQ 1 in the same change, since it is JSON-LD text. (2) `check-copy` WARNs "returns" in `SPECS`/`STEPS`: product returns (refunds logged), keep.

## States

No data, no loading or error states (static page). Image missing: the page would show an empty frame; the file is in `public/images/pocket-money/` and committed. Reduced motion: no motion remains.

## Verification (2026-12-11)

- `npx tsc --noEmit -p apps/web`: exit 2, one error, in `app/(public)/blog/[slug]/page.tsx:241` (lane C2, in progress); 0 errors in any Pocket Money file.
- `npx eslint "app/(public)/pocket-money" components/pocket-money` (from `apps/web`): exit 0.
- Rule grep on all changed files (hex, rgb, hsl, oklch, weight 600+, `any`, `"use client"`): none.
- `node scripts/check-copy.mjs` on the new files: PASS (2 WARN, product "returns", keep).
- No `next build` (shared repo, per instruction); `next-font-manifest` not re-measured; fonts untouched (layout unchanged).
- Browser, shared dev server `localhost:3000`: screenshots at 1440, 1024 and 375; measured in sized iframes at 320, 375, 720 (= 1440 at 200% zoom), 768, 1024, 1440: `scrollWidth` equals viewport at every width, smallest text 12px, computed weights 400 and 500 only, one h1, image `fetchpriority=high`, `loading=eager`. At 320 the promise line wraps to two lines (acceptable). Focus ring: global `:focus-visible` rule, 2px emerald (5.44:1); keyboard Tab not exercised because another lane was driving the shared tab.
- Not seen: nothing data-dependent on this page.

## Needs backend

None. Phase E: `.rail` in `globals.css` now has no user on this page (Origins strip may still use it).
