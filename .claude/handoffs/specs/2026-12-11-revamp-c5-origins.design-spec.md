---
id: 2026-12-11-revamp-c5-origins.design-spec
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
surface: origins
---

# Design spec: /origins (lane C5), Single focus

**Intent:** a waitlist page for an app that does not exist yet, and it says so. One claim, one form, one status line. Nothing else.
**Surface and tokens:** `data-surface="origins"` (ochre 80), set by the existing layout. Semantic tokens only: `--bg`, `--fg`, `--fg-muted`, `--line`, `--line-strong`, `--accent` (the one primary button), `--status-ok` (joined), `--status-error` (invalid), `--focus-ring`. No new tokens. Every pair is already proven in `design-system.md` section 6 (origins: fg 17.33, muted 5.99, accent-fg/accent 6.08, line-strong 4.10, status-ok 5.95, status-error 6.28, focus 5.82). `node scripts/contrast.mjs`: 0 failures.
**Template:** Single focus (`design-system.md` section 4).
**URL:** unchanged. `origins.bindergrail.com` renders the same page through the proxy rewrite (checked by Host header); `/api/*` is not rewritten, so the form posts correctly on the subdomain.

## Layout

```
<Band rule=false, flex-1, justify-center>      fills header-to-footer, claim sits in the optical middle
  <Container wide> 12-col grid
    cols 1-12 (<768) | 1-10 (768) | 1-7 (1024+)   the rest is white space on purpose
      OriginsClaim     kicker (mono) / h1 title-l / lead (measure-lead, muted)
      space-7 (space-8 at md+)
      WaitlistForm     label above field; field + button stack <640, one row >=640; opt-in checkbox
      space-7
      OriginsStatusLine  hairline, then "STATUS  In development / Waitlist only / No launch date" in mono caps
```

- 375: claim wraps between fragments only (`Your collection.` / `Every card. One place.`), full-width button, status line wraps with trailing separators.
- 768 and 1024: field and button on one row, max-width `measure-lead`.
- 1440: claim on two lines in 7 columns; generous right-hand white space.

**Removed:** the screenshot rail (`OriginsScreenshotStrip.tsx`, deleted). It did not earn its place: the three PNGs are almanac-styled mockups (Playfair, cream, dark window bezel, traffic-light dots) with invented values (`$2,840`, PSA 10 at `$210`), which contradicts the direction and makes an unbuilt app look live. The old in-page app header ("Origins / a Binder Grail app" + Coming soon badge), the feature bullets and the hex logo comment are gone too. Images in `public/images/origins/` are now unreferenced but kept (asset deletion is a separate call; `/images/` paths may be indexed).

## Components

| File | Kind | Job |
|---|---|---|
| `components/origins/OriginsClaim.tsx` | server | Kicker, the page's only h1 (from a list of fragments that never break inside), lead |
| `components/origins/OriginsStatusLine.tsx` | server | One mono caps status line over a hairline |
| `components/WaitlistForm.tsx` | **client island** (the only one) | Label, field, button, opt-in, inline validation, message region |
| `components/origins/useWaitlistSignup.ts` | hook (no directive; runs inside the island) | Request and status: `idle, loading, joined, invalid, failed`; reads `alreadyOnList` |
| `components/origins/WaitlistJoined.tsx` | rendered by the island | Confirmation that replaces the form; takes focus on mount |

Kit used: `Band`, `Container`, `Kicker`, `Button`, `field.ts`. No kit additions requested.

## States

| State | What the user sees | Accessibility |
|---|---|---|
| idle | label, empty field, primary button, unchecked opt-in | visible label bound to the input |
| invalid (client) | field boundary turns `--status-error`, message under the field | `noValidate`; checked with `validity` on submit, no request sent; `aria-invalid`, `aria-describedby`, focus returns to the field |
| invalid (server 400) | same as above | same |
| loading | button reads the loading slot, disabled; form `aria-busy` | |
| failed (500 or network) | message under the field in `--status-error`, field not marked invalid | message is announced: the region (`aria-live="polite"`) is always in the DOM |
| joined | form replaced by a confirmation: mono caps label in `--status-ok`, one sentence, 2px `--status-ok` left rule | the confirmation takes focus (tabIndex -1), so keyboard and screen reader users are not dropped on `<body>` |
| joined, already on list | same frame, "already" variant strings | API returns `alreadyOnList: true` (after the backend unique index lands) |
| reduced motion | the confirmation's 160ms fade and 4px rise (`@starting-style` via Tailwind `starting:`) is removed by the global reduced-motion block | |

Request body unchanged: `{ email, source: "origins", optedIntoNewsletter }` to `/api/waitlist`.

## Copy slots (copywriter; `{{slot}}` comments sit next to each string)

Placeholders are neutral and pre-launch honest (decision 3). Do not promise "one email at launch only": the route also sends a confirmation email (Resend, best-effort).

| Slot | File | Max | Placeholder now |
|---|---|---|---|
| `origins.kicker` | `origins/page.tsx` | 40 | Origins · Pokémon TCG collection tracker |
| `origins.h1` | `origins/page.tsx` | 1 to 3 fragments, 18 each, 48 total | Your collection. / Every card. / One place. |
| `origins.lead` | `origins/page.tsx` | 160 | A collection tracker for every card you own: condition, price paid and grading status. It is in development. Join the waitlist for launch. |
| `origins.form.label` | `WaitlistForm.tsx` | 24 | Email address |
| `origins.form.button` / `.loading` | `WaitlistForm.tsx` | 18 / 18 | Join the waitlist / Joining… |
| `origins.form.optin` | `WaitlistForm.tsx` | 110 | Also send me {NEWSLETTER_NAME}, the free {NEWSLETTER_CADENCE} Pokémon TCG newsletter. Optional. (keep the two constants) |
| `origins.form.error.invalid` | `WaitlistForm.tsx` | 60 | Enter a full email address, like name@example.com. |
| `origins.form.error.failed` | `WaitlistForm.tsx` | 60 | That did not go through. Try again in a minute. |
| `origins.form.success.label` | `origins/WaitlistJoined.tsx` | 24 | On the list / Already on the list |
| `origins.form.success.body` / `.repeat` | `origins/WaitlistJoined.tsx` | 90 / 90 | We will email you when Origins opens. / This email was already on the Origins waitlist. Nothing else to do. |
| `origins.status.label` | `origins/page.tsx` | 12 | Status |
| `origins.status.facts` | `origins/page.tsx` | 3 items, 24 each, 60 total | In development / Waitlist only / No launch date |

## Verification (2026-12-11)

- `npx tsc --noEmit -p apps/web`: exit 2, one error, in `blog/[slug]/page.tsx:241` (lane C2, in flight). Zero errors in any C5 file. `next build` not run (shared repo, per instructions).
- `npx eslint` on the C5 files (from `apps/web`): exit 0.
- Greps on the C5 files: no hex, rgb, hsl, oklch, weight above 500, `any`. Em dashes only in the untouched metadata (seo). `"use client"` only on `WaitlistForm.tsx`.
- `node scripts/contrast.mjs`: 0 failures (no new pairs).
- Shared dev server, `/origins`: 375, 768, 1024, 1440 screenshots; `scrollWidth == innerWidth` at each; one h1; smallest text 12px; max computed weight 500; no images. Client validation state exercised (empty submit: `aria-invalid`, focus on field, message in the live region, error boundary). Host-header check: `origins.localhost:3000` and `origins.bindergrail.com` serve the same page.
- **Check on preview deploy:** joined, already-on-list and failed states (need a live submit and Supabase); the confirmation fade; Resend confirmation email copy matches the success line.

## Needs others

- **seo:** JSON-LD declares `SoftwareApplication` with a `$0` `Offer` for an app that does not exist; remove the Offer (or the type) until launch. Title and OG strings still carry em dashes and no "Coming soon" (copy inventory W11). Metadata and JSON-LD untouched here.
- **backend-developer:** `alreadyOnList` is only true once the `waitlist_email_lower_key` unique index is applied (waitlist hardening spec); the UI already handles it.
- **main session:** `public/images/origins/*.png` are unreferenced; decide keep or delete. House-rules legacy-debt list can drop `(public)/origins/page.tsx` (hex comment removed). The header wordmark is still the serif two-tone "BINDER GRAIL" image (shell, not C5).
