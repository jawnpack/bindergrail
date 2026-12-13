import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "./text";

// "Related reading" after the article body: 2 to 3 sibling articles as a
// stack of cards (tag and date, title as the link). Server-rendered,
// so every link is in the HTML. Picks come from related.ts.
export default function RelatedReading({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="related-title" className="mb-(--space-8)">
      <h2 id="related-title" className="mb-(--space-4) scroll-mt-(--space-7) text-title-s text-fg">
        Read next
      </h2>
      <ul className="grid gap-2.5">
        {posts.map((p) => (
          <li key={p.slug} className="card group relative p-5">
            <p className="figures mb-1 flex gap-4 text-meta text-fg-muted">
              <span>{p.tag}</span>
              <time dateTime={p.date}>{formatDate(p.date)}</time>
            </p>
            <Link
              href={`/blog/${p.slug}`}
              className="text-title-s text-balance text-fg after:absolute after:inset-0 after:content-['']"
            >
              <span className="link-underline">{p.title}</span>
              <span
                aria-hidden="true"
                className="ml-2 text-fg-muted transition-[color] duration-(--motion-fast) ease-system group-hover:text-accent-text"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
