import type { PostMeta } from "@/lib/posts";

const SITE = "https://bindergrail.com";

type JsonLdOrganization = {
  "@type": "Organization";
  name: string;
  url: string;
};

type JsonLdBlogPosting = {
  "@type": "BlogPosting";
  headline: string;
  url: string;
  datePublished: string;
  dateModified: string;
  description: string;
};

export type BlogIndexJsonLd = {
  "@context": "https://schema.org";
  "@type": "CollectionPage";
  name: string;
  url: string;
  description: string;
  isPartOf: { "@type": "WebSite"; name: string; url: string };
  publisher: JsonLdOrganization;
  mainEntity: {
    "@type": "Blog";
    name: string;
    url: string;
    blogPost: JsonLdBlogPosting[];
  };
};

/** CollectionPage wrapping a Blog whose entries mirror the visible post list. */
export function buildBlogIndexJsonLd(
  posts: PostMeta[],
  page: { name: string; description: string },
): BlogIndexJsonLd {
  const url = `${SITE}/blog`;
  const publisher: JsonLdOrganization = {
    "@type": "Organization",
    name: "Binder Grail",
    url: SITE,
  };
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: page.name,
    url,
    description: page.description,
    isPartOf: { "@type": "WebSite", name: "Binder Grail", url: SITE },
    publisher,
    mainEntity: {
      "@type": "Blog",
      name: page.name,
      url,
      blogPost: posts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: post.canonical ?? `${SITE}/blog/${post.slug}`,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        description: post.description,
      })),
    },
  };
}
