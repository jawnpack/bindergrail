import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import BlogIndex from "./BlogIndex";
import CardboardFlipBanner from "@/components/CardboardFlipBanner";
import JsonLd from "@/components/JsonLd";
import { buildBlogIndexJsonLd } from "@/lib/seo/blog-index";

const TITLE = "Pokémon TCG Guides: Collecting, Grading and Sealed Product";
const DESC =
  "Pokémon TCG collecting and investing guides on sealed product, grading, print cycles and market timing. Frameworks and data to help you decide for yourself.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "https://bindergrail.com/blog" },
  openGraph: {
    type: "website",
    siteName: "Binder Grail",
    title: TITLE,
    description: DESC,
    url: "https://bindergrail.com/blog",
    images: [
      {
        url: `/api/og?title=${encodeURIComponent("Pokémon TCG guides and market analysis")}`,
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <>
      <JsonLd
        data={buildBlogIndexJsonLd(posts, { name: TITLE, description: DESC })}
      />
      <BlogIndex posts={posts} banner={<CardboardFlipBanner />} />
    </>
  );
}
