import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "./text";

export type IndexEntry = PostMeta & { minutes: number };

// Rows hide themselves when TagFilter sets a different tag on the list
// (group/index data-filter). Static classes per known tag, so Tailwind sees
// them; a tag not listed here is never hidden (it still shows under "All").
const HIDE_WHEN: Record<string, string> = {
  Market: "group-data-[filter=Advice]/index:hidden",
  Advice: "group-data-[filter=Market]/index:hidden",
};

// One guide as a card: tag, date and reading time, title, description. The
// title link covers the whole card.
export default function ArticleRow({ post }: { post: IndexEntry }) {
  return (
    <li
      className={`card group relative flex flex-col gap-2 p-5 transition-[background-color] duration-(--motion-fast) ease-system hover:bg-bg-raised md:p-6 ${HIDE_WHEN[post.tag] ?? ""}`}
    >
      <p className="figures text-meta text-fg-muted">
        <span className="font-bold text-accent-text">{post.tag}</span> ·{" "}
        <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read
      </p>
      <h2 className="text-title-s text-balance text-fg">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
          <span className="link-underline">{post.title}</span>
        </Link>
      </h2>
      <p className="max-w-measure-card text-meta text-pretty text-fg-muted">{post.description}</p>
    </li>
  );
}
