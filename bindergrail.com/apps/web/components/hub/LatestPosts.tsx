import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatPostDate } from "./post-stats";

// The hub's latest guides as a stack of cards: title, then tag and date. The
// title link covers the whole card. Posts never prefetch (many article routes
// from one page).
export default function LatestPosts({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="grid gap-2.5">
      {posts.map((p) => (
        <li
          key={p.slug}
          className="card relative flex flex-col gap-1 p-4 transition-[background-color] duration-(--motion-fast) ease-system hover:bg-bg-raised sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-5"
        >
          <Link
            href={`/blog/${p.slug}`}
            prefetch={false}
            className="text-ui font-bold text-balance text-fg after:absolute after:inset-0 after:content-['']"
          >
            {p.title}
          </Link>
          <p className="figures shrink-0 text-meta text-fg-muted">
            {p.tag} · <time dateTime={p.date}>{formatPostDate(p.date)}</time>
          </p>
        </li>
      ))}
    </ul>
  );
}
