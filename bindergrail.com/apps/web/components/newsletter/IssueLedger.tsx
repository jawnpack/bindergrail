import Link from "next/link";
import type { Issue } from "@/lib/beehiiv";
import { formatShortDate, groupByMonth, issueDateTime } from "./format";

// The archive: one card per issue, grouped by month. The title link covers
// the whole card. Signed in, it opens the article on Common Rare (the on-site
// copy is the fallback); signed out, it asks the reader to log in first.
export default function IssueLedger({
  issues,
  caption,
  empty,
  locked,
}: {
  issues: Issue[];
  caption: string;
  empty: string;
  locked: boolean;
}) {
  const groups = groupByMonth(issues);

  if (groups.length === 0) return <p className="card p-5 text-meta text-fg-muted">{empty}</p>;

  return (
    <section aria-label={caption} className="grid gap-6">
      {groups.map((g) => (
        <div
          key={g.key}
          className="transition-opacity duration-(--motion-base) ease-system starting:opacity-0 motion-reduce:transition-none"
        >
          <h2 className="mb-2.5 text-meta font-extrabold text-fg">
            {g.month} {g.year}
          </h2>
          <ul className="grid gap-2.5">
            {g.issues.map((issue) => (
              <li
                key={issue.id}
                className="card relative flex flex-col gap-1 p-4 transition-[background-color] duration-(--motion-fast) ease-system hover:bg-bg-raised sm:px-5"
              >
                <Link
                  href={
                    locked ? `/login?issue=${issue.id}` : (issue.url ?? `/newsletter/${issue.id}`)
                  }
                  prefetch={false}
                  className="text-ui font-bold text-pretty text-fg after:absolute after:inset-0 after:content-['']"
                >
                  {issue.title}
                </Link>
                {issue.subtitle ? (
                  <p className="line-clamp-2 text-meta text-fg-muted">{issue.subtitle}</p>
                ) : null}
                <p className="figures text-meta text-fg-muted">
                  <span className="font-bold text-accent-text">{issue.tag}</span> ·{" "}
                  <time dateTime={issueDateTime(issue.date)}>{formatShortDate(issue.date)}</time>
                  {locked ? " · Log in to see this article" : null}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
