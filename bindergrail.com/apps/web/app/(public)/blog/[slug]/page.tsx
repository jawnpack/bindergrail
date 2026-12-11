import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import ArticleHero from "@/components/ArticleHero";
import JsonLd from "@/components/JsonLd";
import { quietLinkClass } from "@/components/ui/link";
import Outline from "@/components/journal/Outline";
import RelatedReading from "@/components/journal/RelatedReading";
import NewsletterSignup from "@/components/journal/NewsletterSignup";
import { mdxComponents } from "@/components/journal/mdx-components";
import { relatedPosts } from "@/components/journal/related";
import { extractOutline, formatDate, readingMinutes } from "@/components/journal/text";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const { meta } = post;
  const ogImage = `/api/og?title=${encodeURIComponent(meta.title)}&tag=${encodeURIComponent(meta.tag)}`;
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: meta.canonical ?? `https://bindergrail.com/blog/${slug}`,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "article",
      publishedTime: meta.date,
      modifiedTime: meta.updated ?? meta.date,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", images: [ogImage] },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { meta, content } = post;

  const postUrl = `https://bindergrail.com/blog/${slug}`;
  const firstBodyImage = content.match(/\/images\/blog\/[\w.-]+/)?.[0];
  const articleImage = meta.image ?? firstBodyImage;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: meta.title,
      description: meta.description,
      datePublished: meta.date,
      dateModified: meta.updated ?? meta.date,
      author: { "@type": "Organization", name: "Binder Grail", url: "https://bindergrail.com" },
      publisher: {
        "@type": "Organization",
        name: "Binder Grail",
        url: "https://bindergrail.com",
        logo: {
          "@type": "ImageObject",
          url: "https://bindergrail.com/images/binder_grail_logo.png",
        },
      },
      ...(articleImage
        ? { image: `https://bindergrail.com${articleImage}` }
        : {}),
      mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
      url: postUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://bindergrail.com" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://bindergrail.com/blog" },
        { "@type": "ListItem", position: 3, name: meta.title, item: postUrl },
      ],
    },
  ];

  const outline = extractOutline(content);
  const related = relatedPosts(getAllPosts(), slug);
  const updatedLabel = meta.updated
    ? new Date(`${meta.updated}T00:00:00Z`).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })
    : null;

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="flex-1 px-(--gutter) pt-(--space-6) pb-(--section-y) md:pt-(--space-7)">
        {/* Reader grid: one column at the measure; at 1280px+ the outline
            takes the left margin and the column stays centred. */}
        <div className="mx-auto max-w-measure xl:grid xl:max-w-wide xl:grid-cols-[minmax(0,1fr)_minmax(0,var(--measure))_minmax(0,1fr)] xl:gap-x-(--space-8)">
          <div className="xl:col-start-2">
            <Link href="/blog" className={`${quietLinkClass} mb-(--space-6) font-mono`}>
              <span aria-hidden="true">←</span>
              {/* {{article.backLink}} max 16 */}
              <span className="link-underline">All guides</span>
            </Link>

            <ArticleHero
              title={meta.title}
              lede={meta.description}
              image={meta.image ? { src: meta.image, alt: meta.title } : undefined}
              meta={[
                { label: "Published", value: formatDate(meta.date), dateTime: meta.date },
                ...(meta.updated && updatedLabel
                  ? [{ label: "Updated", value: `Updated ${updatedLabel}`, dateTime: meta.updated }]
                  : []),
                { label: "Reading time", value: `${readingMinutes(content)} min read` },
                { label: "Tag", value: meta.tag },
              ]}
            />

            <article className="[&>h2:first-child]:mt-0">
              <MDXRemote source={content} components={mdxComponents} />
            </article>

            <div className="mt-(--space-9)">
              <RelatedReading posts={related} />
              <NewsletterSignup />
            </div>
          </div>

          {outline.length > 1 ? (
            <aside className="hidden xl:col-start-1 xl:row-start-1 xl:block xl:justify-self-end">
              <div className="sticky top-(--space-8) mt-(--space-10) w-60">
                {/* {{article.outline.label}} max 20 */}
                <Outline items={outline} label="On this page" />
              </div>
            </aside>
          ) : null}
        </div>
      </div>
    </>
  );
}
