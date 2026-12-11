import type { Metadata } from "next";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import BlogIndex from "./BlogIndex";
import JsonLd from "@/components/JsonLd";
import { readingMinutes } from "@/components/journal/text";
import { pageMetadata } from "@/lib/seo/metadata";
import { buildBlogIndexJsonLd } from "@/lib/seo/blog-index";

const TITLE = "Pokémon TCG guides: collecting, grading, and sealed product";
const DESC =
  "Pokémon TCG guides on sealed product, grading, print cycles, and set releases. Frameworks, data, and tradeoffs, so you can make each call yourself.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESC,
  path: "/blog",
  og: { variant: "journal", title: "Pokémon TCG guides and market analysis" },
});

export default function BlogPage() {
  const posts = getAllPosts();
  const entries = posts.map((p) => ({
    ...p,
    minutes: readingMinutes(getPostBySlug(p.slug)?.content ?? ""),
  }));
  return (
    <>
      <JsonLd
        data={buildBlogIndexJsonLd(posts, { name: TITLE, description: DESC })}
      />
      <BlogIndex entries={entries} />
    </>
  );
}
