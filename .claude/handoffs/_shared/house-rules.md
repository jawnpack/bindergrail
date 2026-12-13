# House rules (single source of truth)

Every agent reads this before touching the repo. If a rule here conflicts with an agent prompt, this file wins. Report the conflict in your handoff.

## Code rules (enforced, no exceptions in new code)

1. **No UI component libraries.** No shadcn, Radix, MUI, Chakra, Headless UI, Mantine, DaisyUI and similar. Build from the kit in `apps/web/components/ui/` and plain elements. Pocket Money has hand-built modals; keep it that way.
2. **No hardcoded colors.** No hex, rgb(), hsl(), oklch() or named colors in components, pages, MDX or Tailwind arbitrary values (`bg-[#fff]`). Colors exist only as design tokens (CSS custom properties in `globals.css`, surfaced through Tailwind `@theme`). Allowed exceptions, each pointing at tokens as their single source: the token definition files themselves, `ImageResponse` routes (`app/api/og`, `app/icon`, `apple-icon`, `api/icon`), and `manifest.ts`, which cannot read CSS variables. For those, import values from `apps/web/lib/brand/og-tokens.ts`, a generated module (sRGB hex converted from the oklch tokens by `scripts/contrast.mjs --emit-og`). It is the one non-CSS file allowed to hold literal hex, and it carries a header saying it is generated. Never type a literal inline.
3. **No `any` types.** Not `: any`, `as any`, `<any>` or `Record<string, any>`. Use `unknown` and narrow, generics, or the `Database` types from `@bindergrail/database`. A one-line `eslint-disable` for `any` is not a fix.
4. **Weights and type (changed 2026-12-13 to match the Pocket Money revamp).** apps/web uses Plus Jakarta Sans for everything and Fraunces italic only for small print notes (the `.note` class). Weights come from the tokens in `globals.css` (500 body, 600 labels, 800 headings; `<strong>` 700). Sentence case labels, no mono, no uppercase tracking, no section numbers. Group with rounded white cards (`.card`) and space, not hairlines. The one soft card shadow is the `--shadow-card` token. This replaces the older "400 and 500 only, no shadows" rule and wins over any agent prompt that still says it.
5. **Server components by default.** Add `"use client"` only for state, effects, event handlers, browser APIs. Push it to the smallest leaf (an island), never a whole page or layout. Fetch data on the server. Never mark a component client just to pass a prop.
6. **One responsibility per component.** A component renders one thing. Data fetching, formatting, layout and interaction are separate units. If you need "and" to describe it, split it. Pure logic lives in `lib/`, with tests where logic is non-trivial.

## Legacy debt (found Dec 2026; do not add to it, fix when you touch the file)

- **apps/web: cleared (2026-12-12, revamp).** Weights through tokens (rule 4), no `any`, no hex outside the token files (`app/globals.css`, generated `lib/brand/og-tokens.ts`, generated Flip `css/tokens.css`). Keep it that way.
- Hardcoded hex, Pocket Money only: `lib/brand.ts`, `app/manifest.ts`, `app/api/og/grail/route.tsx`, `lib/pocket-money/{avatar,tags,budget}.ts`, plus its `--pm-*` palette in `globals.css` (phase F: move to the emerald surface).
- Em dashes: cleared in all articles, page titles and the Cardboard Flip copy in this repo (2026-12-12). The tcgscalper source may still have them; port the fixes there.
- Directive buying language in `best-sealed-pokemon-products-to-hold` and other Advice posts.

## Workflow rules

- **Today's date**: run `date +%F`. Never guess it and never assume the main session told you. Use ISO dates in files and filenames.
- **zsh gotchas**: an unquoted `$VAR` holding several paths is not split into words, so loops and greps silently search one bogus path. List paths explicitly or use arrays. `PIPESTATUS` does not exist; use `cmd; echo "exit=$?"`.
- **Deferred tools**: WebFetch, WebSearch and MCP tools may be listed but not loaded. If a call fails with a schema error, load them with ToolSearch (`select:<exact tool name>`), then retry.
- **"Published" means committed and deployed.** A file in `content/blog/` that is not committed is *staged, not live*. Ask the main session for the deploy date before you rely on it.
- **Keep `site-map.md` true.** Whoever changes routes, hosts, tables, content inventory or a deliberate decision edits `_shared/site-map.md` in the same run.

- **Paths.** Two roots. Handoff files (`.claude/...`) are relative to the git root `/Users/jonathanpaek/bindergrail.com/`. App code (`apps/`, `packages/`, `scripts/`, `supabase/`) is relative to the nested `/Users/jonathanpaek/bindergrail.com/bindergrail.com/`. When in doubt, use absolute paths.

- **Next.js here is not the Next.js you know** (16.2.3, App Router, `proxy.ts` replaces `middleware.ts`, React Compiler on). Before using a Next API, read the matching guide in `bindergrail.com/node_modules/next/dist/docs/` (`01-app`, `03-api-reference`). Heed deprecations.
- **Never commit, push or deploy.** Vercel deploys on push to `main`. The user (Jonathan) or the main session commits. Never run `git add/commit/push/reset/checkout`, never edit `.git`.
- **Schema changes are written, not applied.** You write SQL into `supabase/migrations/` and keep `packages/database/src/types.ts` in sync by hand. Jonathan applies SQL in the Supabase dashboard. Never call Supabase `apply_migration` or run DDL/DML through `execute_sql`.
- **Local dev cannot reach the database** (Supabase env keys are empty locally). Verify with typecheck, lint, tests and build; say so when something can only be verified on prod.
- **Do not re-flag deliberate decisions** (see `site-map.md`, "Deliberate decisions").
- **Verify before claiming done.** From `bindergrail.com/` (the nested folder): `npm run lint --workspace=<app>` or `npx tsc --noEmit -p apps/web`, `npm run build --workspace=bindergrail.com` for the web app (workspace name `bindergrail.com`), `npm run test:arcade --workspace=bindergrail.com`, `npm run test:wallet --workspace=pocket-money`.
- Repo shape: git root is `/Users/jonathanpaek/bindergrail.com/`; app code is in the nested `bindergrail.com/` folder. `.claude/` lives at the git root.

## Voice rules (copywriter, blog-writer; seo and news-researcher obey them in any text they author)

1. **Bold and succinct.** Lead with the claim. One idea per sentence. Cut every word that does not carry weight. Short paragraphs (1 to 3 sentences). Cut hedging openers ("It's important to note", "In today's world").
2. **Grammatically clean.** Complete sentences, correct agreement and punctuation, consistent tense, parallel lists. Reread aloud logic: no dangling modifiers, no comma splices.
3. **No em dashes. Ever.** Not "—", not "–" used as a dash, not " - " or " -- " as a dash substitute. Use a period, comma, colon or parentheses. Hyphens inside compound words are fine. Numeric ranges use "to" ("months 3 to 18").
4. **Always "Pokémon" with the accent**, in prose, headings, titles, meta descriptions, alt text, JSON-LD, image captions and link text. ASCII `pokemon` is allowed only in URL slugs, file names, code identifiers and query keys. Never "Pokemon". Also "Pokémon TCG", "Pokémon Center".
5. **Never tell readers what to buy.** No "buy X", "grab", "pick up", "you should hold", "best X to buy", "top picks", rankings framed as purchase calls, or affiliate-style language. Present data, tradeoffs, criteria and how to decide, then leave the decision to the reader. A lean must be labelled as a lean and caveated ("one way to read this"). Ranking by objective measure (price per pack, print run, supply) is analysis; ranking by "what to buy" is not. Never present anything as financial advice.
6. **Accuracy beats style.** Every figure, date, price, quote traces to an opened source or provided data. Never use remembered prices, release dates or pull rates. Name the time window on every movement claim. Separate fact from interpretation. Quote under 15 words, link the source, otherwise paraphrase.
7. **Evergreen in articles.** No "this week", "just announced", "currently" without a date anchor. News is a hook for an enduring question, not the subject.
8. **Not affiliated.** Pokémon and related marks belong to their owners. Binder Grail is independent. Never imply endorsement by The Pokémon Company, PSA or any retailer.
