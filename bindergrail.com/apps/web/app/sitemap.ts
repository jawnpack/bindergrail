import { getAllPosts } from "@/lib/posts";
import { CABINETS } from "@/lib/arcade/config";
import { SITE_ORIGIN } from "@/lib/site-config";
import type { MetadataRoute } from "next";

const SITE = SITE_ORIGIN;

// Per-page constants. Bump a date only when that page's content actually
// changes; never use new Date(), which teaches Google to ignore lastmod.
// 2026-12-11 is the revamp (new copy, templates, structured data) for every
// page the revamp rewrote. The Cardboard Flip keeps its own date until its
// token restyle lands (approximate: ask the main session when it ships).
const REVAMP = "2026-12-11";
// Phase 6 copy cleanup (retitles, redescriptions, rewritten directives, some
// reworded headings, new internal links). Visible page changes, but no new
// facts, so the posts' `updated` frontmatter (and Article dateModified) stays
// untouched; only the sitemap lastmod moves. Remove an entry once the post's
// own date or `updated` is later.
const BLOG_REFRESHED = "2026-12-11";
const BLOG_REFRESHED_SLUGS = new Set([
  "best-sealed-pokemon-products-to-hold",
  "how-to-build-a-pokemon-collection-on-a-budget",
  "how-to-buy-pokemon-cards-for-kids",
  "how-to-buy-pokemon-cards-like-a-sneakerhead",
  "how-to-collect-pokemon-cards-in-2026",
  "how-to-evaluate-a-new-pokemon-set",
  "how-to-make-money-with-pokemon-cards",
  "is-grading-pokemon-cards-worth-it",
  "modern-vs-vintage-pokemon-investing",
  "three-things-to-beat-pokemon-tcg-scalpers",
  "understanding-pokemon-print-cycles",
  "where-to-find-good-pokemon-card-deals",
]);

function postModified(post: { slug: string; date: string; updated?: string }): Date {
  const own = new Date(post.updated ?? post.date).getTime();
  const refreshed = BLOG_REFRESHED_SLUGS.has(post.slug) ? new Date(BLOG_REFRESHED).getTime() : 0;
  return new Date(Math.max(own, refreshed));
}

const PAGE_MODIFIED = {
  home: REVAMP,
  about: REVAMP,
  upgrade: REVAMP,
  origins: REVAMP,
  pocketMoney: REVAMP,
  arcade: REVAMP,
  tableTalk: REVAMP,
  cardboardFlip: "2026-11-10",
} as const;

// Launched games come from CABINETS (`launched: true`), so an unlaunched game
// can never appear here. Unlaunched games are noindex (see each page).
const GAME_MODIFIED: Record<string, string> = {
  "cardboard-flip": PAGE_MODIFIED.cardboardFlip,
  "table-talk": PAGE_MODIFIED.tableTalk,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const postEntries = posts.map((post) => ({
    url: `${SITE}/blog/${post.slug}`,
    lastModified: postModified(post),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // The blog index changes when its newest post is published or revised.
  const latestPost = posts.reduce(
    (max, p) => Math.max(max, postModified(p).getTime()),
    0,
  );

  const gameEntries = CABINETS.filter((c) => c.launched && GAME_MODIFIED[c.id]).map((c) => ({
    url: `${SITE}${c.href}`,
    lastModified: new Date(GAME_MODIFIED[c.id]),
    priority: 0.6,
  }));

  // Not listed on purpose: /newsletter (noindex), /newsletter/[id] (auth-gated),
  // unlaunched games (/arcade/gut-check, its /practice, /arcade/comp-check:
  // noindex until launch), /login, /signup, /account (private).
  return [
    { url: SITE, lastModified: new Date(PAGE_MODIFIED.home), priority: 1.0 },
    { url: `${SITE}/blog`, lastModified: new Date(latestPost), priority: 0.9 },
    { url: `${SITE}/pocket-money`, lastModified: new Date(PAGE_MODIFIED.pocketMoney), priority: 0.7 },
    { url: `${SITE}/origins`, lastModified: new Date(PAGE_MODIFIED.origins), priority: 0.6 },
    { url: `${SITE}/upgrade`, lastModified: new Date(PAGE_MODIFIED.upgrade), priority: 0.5 },
    { url: `${SITE}/arcade`, lastModified: new Date(PAGE_MODIFIED.arcade), priority: 0.7 },
    ...gameEntries,
    { url: `${SITE}/about`, lastModified: new Date(PAGE_MODIFIED.about), priority: 0.6 },
    ...postEntries,
  ];
}
