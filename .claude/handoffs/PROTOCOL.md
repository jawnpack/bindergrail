# Handoff protocol

Subagents cannot call each other. Every handoff is a **written artifact** in this folder. The agent that finishes writes the file and ends its reply with a `HANDOFF` block. The **main session** (or Jonathan) reads the block and delegates the next step, passing the artifact path.

## Folder layout

```
.claude/handoffs/
  PROTOCOL.md            this file
  LEDGER.md              one row per artifact, newest first; every agent appends
  _shared/               house-rules.md, site-map.md (read first, every time)
  _templates/            copy a template, never invent a format
  research/              news-researcher digests and performance pulls
    performance/         output of scripts/search-performance.mjs
  briefs/                article briefs (news-researcher or seo to blog-writer)
  drafts/                article drafts (.mdx), NOT live. blog-writer writes here
  reviews/               seo-review notes, one per draft or page
  specs/                 design specs (frontend-design), backend specs (backend-developer)
  copy/                  copy decks (copywriter)
  seo/                   keyword-map.md (living), audits, ANALYTICS-SETUP.md
```

## File naming

`YYYY-MM-DD-<slug>.<kind>.md`, kinds: `digest`, `brief`, `draft-notes`, `draft` (`.mdx`), `seo-review`, `design-spec`, `backend-spec`, `copy-deck`, `audit`, `perf`. Use ISO dates from the system, never guess. `slug` is ASCII, matches the article or page slug.

Review rounds: loop 1 is `<date>-<slug>.seo-review.md`, loop 2 is `<date>-<slug>.seo-review.loop2.md`. A draft has no frontmatter, so its approval lives in the latest review (`verdict: PASS`, `status: approved`) and is mirrored in `drafts/<slug>.notes.md` `status: approved`. Publish mode requires both.

Exceptions: `specs/design-system.md` and `seo/keyword-map.md` are living files with fixed names. `drafts/<slug>.mdx` has no date prefix, because it becomes `content/blog/<slug>.mdx` unchanged.

## Required frontmatter on every artifact

```yaml
---
id: 2026-12-11-print-cycle-timing.brief   # filename without extension
kind: brief
status: ready            # draft | ready | in-progress | needs-revision | approved | shipped | rejected
from: news-researcher
to: blog-writer
created: 2026-12-11
inputs: []               # paths of artifacts this one consumes
---
```

Status moves only forward, except `needs-revision`. The agent that **consumes** an artifact sets it `in-progress`; the agent that **reviews** it sets `approved` or `needs-revision`. Nobody edits another agent's artifact body, only its `status:` line (and only the consumer or reviewer may): write a new artifact (a review, a revision request) that points at it.

## The HANDOFF block (last thing every agent prints)

```
HANDOFF
artifact: .claude/handoffs/briefs/2026-12-11-print-cycle-timing.brief.md
status: ready
next: blog-writer
ask: Write the article from this brief. Save the draft to .claude/handoffs/drafts/<slug>.mdx.
blockers: none | <what Jonathan or the main session must supply>
```

If an agent changed repo code, it also prints `changed:` with file paths and `verified:` with the commands it ran and their results. If it could not verify, it says so.

## Flows

**Content loop (the core loop)**
1. `news-researcher` writes `research/…digest.md` (news + trends + performance of existing pages) and one or more `briefs/…brief.md`.
2. `blog-writer` consumes a brief, writes `drafts/<slug>.mdx` plus a short `drafts/<slug>.notes.md` (sources, data appendix, open questions).
3. `seo` reviews the draft against the brief: writes `reviews/…seo-review.md` with verdict `PASS` or `REVISE` and numbered, mechanical fixes.
4. If `REVISE`: `blog-writer` applies the fixes in the draft and notes what changed. Back to step 3. Maximum two loops; a third means the brief was wrong, so send it back to `news-researcher`.
5. On `PASS`: `blog-writer` in publish mode moves the draft to `apps/web/content/blog/<slug>.mdx`, registers any image dimensions, runs lint and build. `seo` then updates `seo/keyword-map.md`, `sitemap.ts` if needed, and `public/llms.txt`. Jonathan commits.
6. Two to six weeks after publish: `news-researcher` runs the performance pull, and the winners and losers feed the next digest. This closes the loop.

**Page and UI loop**
`frontend-design` writes `specs/…design-spec.md` and builds it (it owns markup, tokens and layout). `copywriter` writes `copy/…copy-deck.md` for the strings the spec reserves slots for, then applies them to page files without changing structure. `seo` reviews metadata and structured data for the page. `backend-developer` is pulled in when a spec needs data, routes or schema: it writes `specs/…backend-spec.md` and the SQL.

**Data loop**
`backend-developer` writes the migration and types and flags what Jonathan must apply. `seo` and `news-researcher` never touch the schema.

## Ownership (who may edit what)

| Area | Owner | Others may |
|---|---|---|
| `globals.css` tokens, `components/ui/`, layouts, page markup | frontend-design | read |
| String content inside pages and components | copywriter | frontend-design inserts placeholders only |
| `content/blog/*.mdx`, `drafts/` | blog-writer | seo proposes fixes in a review, never edits the draft |
| `generateMetadata`, `metadata` exports, JSON-LD, `sitemap.ts`, `robots.ts`, `llms.txt`, `seo/` | seo | copywriter supplies the title and description strings |
| `app/api/`, `lib/`, `proxy.ts`, `supabase/`, `packages/database/` | backend-developer | read |
| `research/`, `briefs/` | news-researcher | seo may write a brief when an audit finds a keyword gap |
| `app/api/og`, `icon`, `apple-icon` routes (visuals) | frontend-design | seo supplies title/description fields, backend-developer owns route plumbing |
| `lib/posts.ts`, `lib/blog-images.ts`, `lib/beehiiv.ts`, `lib/resend.ts`, `lib/stripe.ts` | backend-developer | blog-writer may add one `lib/blog-images.ts` dimensions entry per image |
| `public/images/`, `public/llms.txt` | images: frontend-design (blog-writer registers them); `llms.txt`: seo | n/a |
| `scripts/contrast.mjs` | frontend-design | everyone runs it |
| `scripts/check-copy.mjs`, `scripts/search-performance.mjs`, `scripts/user-stats.mjs` | backend-developer | writers and seo run them; propose changes in a handoff |
| `_shared/site-map.md`, `_shared/house-rules.md`, `PROTOCOL.md` | the main session (agents propose edits in their HANDOFF; site-map facts may be corrected by whoever changed them) | read |

## Rules

- Read `_shared/house-rules.md` and `_shared/site-map.md` before acting.
- Append one line to `LEDGER.md` when you create an artifact or change its status, exactly: `| 2026-12-11 | <id> | <kind> | <from> → <to> | <status> |` (the table header is in the file). Pure code edits with no artifact are reported in the HANDOFF block only.
- Never commit, push or publish. Never write drafts into `content/blog/`.
- If an artifact you consume is missing a required field, write a `needs-revision` note and stop. Do not guess.
- Keep artifacts short enough to read in two minutes. Link, do not paste.
