# Handoff ledger

Oldest first: append new rows at the bottom of the table. Append a row when you create an artifact or change its status.

| date | id | kind | from → to | status |
|---|---|---|---|---|
| 2026-12-11 | beehiiv-any-removal | code (apps/web/lib/beehiiv.ts) | backend-developer → main-session | done, tsc + eslint clean, not committed |
| 2026-12-11 | 2026-12-11-technical-seo.audit | audit | seo → main-session | ready |
| 2026-12-11 | 2026-12-11-about.copy-deck | copy-deck | copywriter → seo | ready |
| 2026-12-11 | 2026-12-11-digest | digest | news-researcher → main-session | ready |
| 2026-12-11 | 2026-12-11-is-grading-pokemon-cards-worth-it.brief | brief | news-researcher → blog-writer | ready |
| 2026-12-11 | design-system | design-spec | frontend-design → frontend-design | ready |
| 2026-12-11 | is-grading-pokemon-cards-worth-it | draft | blog-writer → seo | ready |
| 2026-12-11 | 2026-12-11-is-grading-pokemon-cards-worth-it.seo-review | seo-review | seo → blog-writer | ready (REVISE, loop 1) |
| 2026-12-11 | 2026-12-11-pm-user-tags.backend-spec | backend-spec | backend-developer → main-session | ready |
| 2026-12-11 | is-grading-pokemon-cards-worth-it (rev 1) | draft | blog-writer → seo | ready |
| 2026-12-11 | 2026-12-11-newsletter.copy-deck | copy-deck | copywriter → seo | ready |
| 2026-12-11 | 2026-12-11-pass2-digest | digest | news-researcher → main-session | ready |
| 2026-12-11 | 2026-12-11-best-sealed-pokemon-products-to-hold.brief | brief (refresh) | news-researcher → blog-writer | ready |
| 2026-12-11 | 2026-12-11-how-to-tell-if-sealed-pokemon-products-are-resealed.brief | brief | news-researcher → blog-writer | ready |
| 2026-12-11 | 2026-12-11-is-grading-pokemon-cards-worth-it.seo-review.loop2 | seo-review | seo → blog-writer | approved (PASS, loop 2) |
| 2026-12-11 | design-system | design-spec | frontend-design → main-session | ready (pass 2: account slice built) |
| 2026-12-11 | is-grading-pokemon-cards-worth-it | article (content/blog) + 3 inbound links | blog-writer → seo | shipped (build passed, not committed) |
| 2026-12-11 | 2026-12-11-waitlist-signup-hardening.backend-spec | backend-spec | backend-developer → main-session | ready (not applied) |
| 2026-12-11 | 2026-12-11-upgrade-and-auth-sent.copy-deck | copy-deck | copywriter → seo | ready (applied) |
| 2026-12-11 | 2026-12-11-technical-seo.audit (pass 3) | audit + code (lib/seo/blog-index.ts, blog index metadata, llms.txt, keyword-map) | seo → main-session | ready (tsc + build clean, not committed) |
| 2026-12-11 | 2026-12-11-digest-3 | digest (calendar, re-validation, measurement plan) | news-researcher → main-session | ready |
| 2026-12-11 | design-system | design-spec | frontend-design → main-session | ready (pass 3: account settings built, not committed) |
| 2026-12-11 | 2026-12-11-revamp-url-inventory.audit | audit | seo → main-session | ready |
| 2026-12-11 | 2026-12-11-revamp-backend.audit | audit | backend-developer → main-session | ready |
| 2026-12-11 | 2026-12-11-revamp-design-audit.audit | audit | frontend-design → main-session | ready |
| 2026-12-11 | 2026-12-11-revamp-copy-inventory.audit | audit | copywriter → main-session | ready |
| 2026-12-11 | 2026-12-11-pm-web-account-signin.backend-spec | backend-spec | backend-developer → main-session | draft (stub, not built) |
| 2026-12-11 | 2026-12-11-revamp-shell-and-kit.design-spec | design-spec + code (tokens, shell, kit) | frontend-design → main-session | ready (tsc, lint, build, contrast clean; not committed) |
| 2026-12-11 | design-system | design-spec | frontend-design → main-session | ready (phase 2 changelog, 140-pair proof) |
| 2026-12-11 | 2026-12-11-revamp-c5-origins.design-spec | design-spec + code (origins single focus) | frontend-design → copywriter | ready (tsc clean for C5 files, eslint 0, contrast 0 failures; not committed) |
| 2026-12-11 | 2026-12-11-revamp-c4-pocket-money.design-spec | design-spec | frontend-design → copywriter | ready |
| 2026-12-11 | 2026-12-11-revamp-c2-blog.design-spec | design-spec + code (blog Reader template) | frontend-design → copywriter | ready (tsc 0, eslint 0 on C2 files, browser 375/768/1024/1440; no build per lane rules; not committed) |
| 2026-12-11 | 2026-12-11-revamp-c1-hub.design-spec | design-spec + code (hub index: home, about, upgrade) | frontend-design → copywriter | ready (tsc 0, eslint 0 on lane files, 375/768/1024/1440 checked; not committed) |
| 2026-12-11 | 2026-12-11-revamp-c3-newsletter.design-spec | design-spec | frontend-design → copywriter | ready |
| 2026-12-11 | 2026-12-11-revamp-d-games.design-spec | design-spec | frontend-design → main-session | ready |
| 2026-12-11 | 2026-12-11-revamp-copy-a.copy-deck | copy-deck + strings (hub, shell, account, root metadata, llms.txt) | copywriter → seo | ready (check-copy 0 FAIL in page files, 2 llms.txt FAIL are article titles; tsc 0; not committed) |
| 2026-12-11 | 2026-12-11-revamp-copy-b.copy-deck | copy-deck | copywriter → seo | ready |
| 2026-12-11 | 2026-12-11-revamp-copy-c.copy-deck | copy-deck | copywriter → seo | ready |
| 2026-12-11 | design-system (phase 4 cleanup) + 2026-12-11-cardboard-flip-restyle.note | design-spec + note | frontend-design → main-session | ready (contrast 140/0 fail, tsc 0, lint 0 errors; flip checked at 375 and 1440; not committed) |
| 2026-12-11 | 2026-12-11-revamp-seo-pass-1.audit | audit | seo → main-session | ready (build + local curl verified, not committed) |
| 2026-12-11 | 2026-12-11-revamp-review-pass-1.seo-review | seo-review | seo → main-session | REVISE (Cardboard Flip head only; crawl 0 broken, dev server, tsc 0, not committed) |
| 2026-12-11 | 2026-12-11-revamp-review-pass-1.copy-review | copy-review | copywriter → main-session | ready (23 string fixes incl. Cardboard Flip dashes/emoji, check-copy 5 FAIL/9 WARN before and after (known), changed files PASS, not committed) |
| 2026-12-11 | 2026-12-11-revamp-review-pass-1.design-spec | design-spec + code (review pass 1: wordmark, grounds, alignment, games, run-ins) | frontend-design → main-session | ready (tsc 0, lint 0 errors, contrast 140/0 fail; 375/768/1024/1440 swept; not committed) |
| 2026-12-11 | 2026-12-11-revamp-cleanup.notes | draft-notes + 12 article edits (phase 6 blog cleanup) | blog-writer → main-session | ready (check-copy 12 files 0 FAIL, WARN acked or justified; tsc 0; no build; 4 files already in fc4d0a2, 8 uncommitted; not committed by blog-writer) |
| 2026-12-11 | 2026-12-11-retitle-followup.audit | audit | seo → main-session | ready (llms.txt + keyword map + sitemap lastmod override for 12 posts; tsc 0; no build; not committed) |
| 2026-12-11 | 2026-12-11-revamp-review-pass-2.design-spec | design-spec + code (section distinctness: bands, tinted hairlines, marks, per-template heads, footer tint, OG band) | frontend-design → main-session | ready (tsc 0, lint 0 errors, contrast 196/0 fail; 11 pages x 375/768/1024/1440 + 200% zoom on 5; not committed) |
| 2026-12-11 | 2026-12-11-revamp-review-pass-2.copy-review | copy-review | copywriter → main-session | ready (6 string fixes: button rule, Table Talk, coming-soon panel, home weekly echo; check-copy web 3 FAIL/11 WARN all known, articles 0 FAIL/3 WARN with acks, changed files PASS; not committed) |
| 2026-12-11 | 2026-12-11-revamp-seo-review-pass-2.seo-review + lighthouse-pass-2 | seo-review + audit + code (Cardboard Flip head) | seo → main-session | PASS (prod build, 0 broken links, tsc 0, not committed) |
| 2026-12-11 | 2026-12-11-pass-3-blog.notes | draft-notes + 12 article edits (phase 6 pass 3 blog polish) | blog-writer → main-session | ready (check-copy 12 files 0 FAIL, 3 WARN word count justified; tsc 0; no build; 18 H2 ids changed, no internal fragment links; not committed) |
| 2026-12-12 | 2026-12-11-revamp-review-pass-3.design-spec | design-spec + code (routed fixes: Games badge, Updated meta, Table Talk vendors, Gut Check tense, wordmark name, nav labels, Flip h2, Origins h2, mono preload for CLS; sweep: light color-scheme, wrap defaults, TwoTone wraps, art-directed home shot, games table at 375, no-wrap buttons and nav, 320 header, outline source order and cap, print rules) | frontend-design → main-session | ready (tsc 0, lint 0 errors, contrast 196/0 fail; 19 pages x 320/375/768/1024/1440, 12 articles x 375/1440, 200% zoom on 4, keyboard walk home + article; CLS home/PM 0 locally; font preloads 1 → 2 per route; not committed) |
| 2026-12-12 | 2026-12-11-revamp-review-pass-3.copy-review | copy-review | copywriter → main-session | ready (4 string fixes: PM nbsp, About bio p4, 2 article directives; check-copy web 3 FAIL/10 WARN all known, articles 0 FAIL/3 WARN with acks, changed files PASS; not committed) |
| 2026-12-12 | 2026-12-12-revamp-final-gap-pass.audit | audit + code (llms.txt, keyword-map sync) | seo → main-session | PASS (prod build, 0 broken links, Lighthouse CLS 0 all pages, axe 0 violations on site pages, tsc 0; 3 low fixes for frontend; not committed) |
| 2026-12-12 | drafts/shipped/2026-12-11-pass-3-blog.notes | refresh (phase 7 directive rewrites: budget x4 incl. quick reference, best-sealed, print-cycles, modern-vs-vintage, make-money list item, kids opener, collect-2026) | blog-writer → main-session | ready (check-copy 12 PASS / 0 FAIL / 3 known word-count WARN; tsc 0; 2 H2s kept per keep-headings, flagged; not committed) |
| 2026-12-12 | CHANGELOG-revamp + phase 7 final fixes | changelog + code (Flip h1 in main, market th header row in game.js + bundle, resend.ts email on hub tokens, account shell skip link + MinimalFooter; SkipLink/FooterMeta extracted) | frontend-design → main-session | ready (tsc 0, lint 0 errors, contrast 196/0 fail, bundle = concat + node --check, axe 0 on Flip/login/signup at 375 and 1440 via headless Chrome; not committed) |
| 2026-12-14 | 2026-12-14-digest | digest | news-researcher → main-session | ready |
| 2026-12-14 | 2026-12-14-how-to-tell-if-pokemon-cards-are-fake.brief | brief | news-researcher → blog-writer | ready (primary source 403: open before quoting) |
| 2026-12-14 | drafts/how-to-tell-if-pokemon-cards-are-fake (+ .notes) | draft | blog-writer → seo | ready (check-copy PASS, 0 FAIL, 6 WARN return/returns justified as refund language; 1,305 words; TCGplayer and PSA lines cut after 403; not published, not committed) |
| 2026-12-14 | 2026-12-14-how-to-tell-if-pokemon-cards-are-fake.seo-review | seo-review | seo → blog-writer | REVISE loop 1 (4 one-line blockers, incl. eBay chargeback caveat; Pokémon Support 403, unverified by seo; keyword-map row added; not committed) |
| 2026-12-14 | drafts/how-to-tell-if-pokemon-cards-are-fake (revision 1) | draft revision | blog-writer → seo | ready (4 blockers applied verbatim, S1 to S5 taken, S6 deferred; shop appendix row added; check-copy PASS, 1,348 words; not published, not committed) |
| 2026-12-14 | 2026-12-14-how-to-tell-if-pokemon-cards-are-fake.seo-review.loop2 | seo-review | seo → main-session | approved, PASS loop 2 (0 blockers; publish with 2 inbound links + llms.txt line; not published, not committed) |
| 2026-12-14 | content/blog/how-to-tell-if-pokemon-cards-are-fake (+ drafts/shipped notes) | publish (staged) + 2 inbound links + llms.txt line | blog-writer → main-session | shipped (loop 2 PASS; lint 0 errors; build exit 0, route listed; inbound links in built HTML; brief and both reviews set to shipped; not committed) |
