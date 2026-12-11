import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate, isoDate } from "./text";

export type IndexEntry = PostMeta & { minutes: number };

// Rows hide themselves when TagFilter sets a different tag on the list
// (group/index data-filter). Static classes per known tag, so Tailwind sees
// them; a tag not listed here is never hidden (it still shows under "All").
const HIDE_WHEN: Record<string, string> = {
  Market: "group-data-[filter=Advice]/index:hidden",
  Advice: "group-data-[filter=Market]/index:hidden",
};

// One article in the /blog hairline index. Narrow: meta line, title,
// description. lg+: date | title + description | tag | minutes, aligned
// columns, figures tabular. The title link covers the whole row.
export default function ArticleRow({ post }: { post: IndexEntry }) {
  return (
    <li
      className={`group relative grid grid-cols-1 gap-y-2 border-b border-line py-(--space-5) transition-[background-color] duration-(--motion-fast) ease-system hover:bg-bg-raised lg:grid-cols-[7rem_minmax(0,1fr)_6rem_5rem] lg:gap-x-6 lg:px-(--space-3) ${HIDE_WHEN[post.tag] ?? ""}`}
    >
      <p className="figures flex gap-4 font-mono text-meta text-fg-muted lg:contents">
        <time dateTime={post.date} className="lg:order-1 lg:pt-1">
          <span className="lg:hidden">{formatDate(post.date)}</span>
          <span className="hidden lg:inline">{isoDate(post.date)}</span>
        </time>
        <span className="lg:order-3 lg:pt-1">{post.tag}</span>
        <span className="lg:order-4 lg:pt-1 lg:text-right">
          {post.minutes} min<span className="lg:hidden"> read</span>
        </span>
      </p>
      <div className="lg:order-2">
        <h2 className="text-title-s text-balance text-fg">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
            <span className="link-underline">{post.title}</span>
          </Link>
        </h2>
        <p className="mt-2 max-w-measure-card text-meta text-pretty text-fg-muted">
          {post.description}
        </p>
      </div>
    </li>
  );
}
