import { getAllPosts } from "@/lib/posts";
import type { MetadataRoute } from "next";

const SITE = "https://bindergrail.com";

// Per-page constants. Bump a date only when that page's content actually
// changes; never use new Date(), which teaches Google to ignore lastmod.
// Dates are file-modification dates as of the Nov 2026 design overhaul.
const PAGE_MODIFIED = {
  home: "2026-11-19",
  about: "2026-11-19",
  upgrade: "2026-11-19",
  origins: "2026-11-19",
  pocketMoney: "2026-11-19",
  arcade: "2026-11-19",
  gutCheck: "2026-11-19",
  tableTalk: "2026-11-19",
  cardboardFlip: "2026-11-10",
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const postEntries = posts.map((post) => ({
    url: `${SITE}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // The blog index changes when its newest post is published or revised.
  const latestPost = posts.reduce(
    (max, p) => Math.max(max, new Date(p.updated ?? p.date).getTime()),
    0,
  );

  // Not listed on purpose: /newsletter (noindex), /newsletter/[id] (auth-gated),
  // /arcade/comp-check (placeholder), /arcade/gut-check/practice (dynamic),
  // /login, /signup, /account (private).
  return [
    { url: SITE, lastModified: new Date(PAGE_MODIFIED.home), priority: 1.0 },
    { url: `${SITE}/blog`, lastModified: new Date(latestPost), priority: 0.9 },
    { url: `${SITE}/upgrade`, lastModified: new Date(PAGE_MODIFIED.upgrade), priority: 0.8 },
    { url: `${SITE}/origins`, lastModified: new Date(PAGE_MODIFIED.origins), priority: 0.7 },
    { url: `${SITE}/pocket-money`, lastModified: new Date(PAGE_MODIFIED.pocketMoney), priority: 0.7 },
    { url: `${SITE}/arcade`, lastModified: new Date(PAGE_MODIFIED.arcade), priority: 0.7 },
    { url: `${SITE}/arcade/gut-check`, lastModified: new Date(PAGE_MODIFIED.gutCheck), priority: 0.6 },
    { url: `${SITE}/arcade/table-talk`, lastModified: new Date(PAGE_MODIFIED.tableTalk), priority: 0.6 },
    { url: `${SITE}/games/thecardboardflip`, lastModified: new Date(PAGE_MODIFIED.cardboardFlip), priority: 0.6 },
    { url: `${SITE}/about`, lastModified: new Date(PAGE_MODIFIED.about), priority: 0.6 },
    ...postEntries,
  ];
}
