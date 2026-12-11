---
id: YYYY-MM-DD-<slug>.seo-review
kind: seo-review
status: ready
from: seo
to: blog-writer
created: YYYY-MM-DD
inputs: [drafts/<slug>.mdx, briefs/<brief>.md]
verdict: PASS            # PASS | REVISE
loop: 1                  # review round, max 2
---

# SEO review: <slug>

**Verdict:** PASS | REVISE (n blockers, n suggestions)

## Checklist
| Check | Result | Note |
|---|---|---|
| Title: 50 to 60 chars, primary keyword early, no em dash | | |
| Description: 140 to 160 chars, answers the query, has a reason to click | | |
| Slug matches brief, ASCII, no stop-word padding | | |
| One H1 (from title), H2s answer-first, keyword in one or two H2s naturally | | |
| First 100 words answer the reader question | | |
| Internal links: 3+ out to related articles, descriptive anchors | | |
| Inbound links to add on other pages | | |
| Images: alt text, dimensions registered in lib/blog-images.ts | | |
| Structured data fits (Article + Breadcrumb generated; FAQ only if real Q&A) | | |
| Cannibalization check against keyword-map.md | | |
| Voice rules: no em dash, Pokémon accent, no buy directives | | |
| MDX renders on this site (no pipe tables, only `<PullQuote>`, compile with the repo's `@mdx-js/mdx` if unsure) | | |
| Every outbound source link was opened or is flagged unverified | | |
| Facts sourced; no stale-date phrasing | | |

## Commands run
One line per check: command and result. Write N/A with a reason for rows that do not apply.

## Blockers (must fix, mechanical)
1. `drafts/<slug>.mdx` line N: replace "X" with "Y".

## Suggestions (optional)
- ...

## Post-publish tasks for seo
- keyword-map row, sitemap (auto), llms.txt line, inbound link edits.
