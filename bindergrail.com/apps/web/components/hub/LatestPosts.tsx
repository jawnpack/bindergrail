import Link from "next/link";
import DataTable, { type Column } from "@/components/ui/DataTable";
import type { PostMeta } from "@/lib/posts";
import { formatPostDate } from "./post-stats";

// The hub's latest-posts ledger: date (mono, tabular), title link, tag.
// The tag column drops below sm instead of scrolling. Posts never prefetch
// (12+ article routes from one page).
const COLUMNS: Column<PostMeta>[] = [
  {
    key: "date",
    header: "Date", // {{slot hub.latest.col.date (10)}}
    // Column className also lands on the <th>, so it carries layout only;
    // type styles live in the cell.
    className: "whitespace-nowrap md:w-44 lg:w-1/4", // lg: title column lines up with the section heading
    cell: (p) => (
      <time dateTime={p.date} className="figures font-mono text-meta text-fg-muted">
        {formatPostDate(p.date)}
      </time>
    ),
  },
  {
    key: "title",
    header: "Title", // {{slot hub.latest.col.title (10)}}
    cell: (p) => (
      <Link href={`/blog/${p.slug}`} prefetch={false} className="text-fg hover:text-accent-text">
        <span className="link-underline text-pretty">{p.title}</span>
      </Link>
    ),
  },
  {
    key: "tag",
    header: "Tag", // {{slot hub.latest.col.tag (10)}}
    align: "end",
    hideBelow: "sm",
    className: "whitespace-nowrap",
    cell: (p) => <span className="font-mono text-caps uppercase text-fg-muted">{p.tag}</span>,
  },
];

export default function LatestPosts({ posts, caption }: { posts: PostMeta[]; caption: string }) {
  return (
    <DataTable caption={caption} captionHidden columns={COLUMNS} rows={posts} rowKey={(p) => p.slug} />
  );
}
