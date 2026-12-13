import Link from "next/link";
import type { Issue } from "@/lib/beehiiv";
import { canReadIssue } from "@/lib/auth-reconcile";
import type { Access } from "./IssueArchive";
import { formatShortDate, groupByMonth, issueDateTime } from "./format";

// The archive: one card per issue, grouped by month. The title link covers
// the whole card. An open issue goes to the article on Common Rare (the
// on-site copy is the fallback). Otherwise the card says what it takes: log
// in, or subscribe (the issue page asks).
export default function IssueLedger({
  issues,
  caption,
  empty,
  access,
  newestId,
}: {
  issues: Issue[];
  caption: string;
  empty: string;
  access: Access;
  newestId?: string;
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
            {g.issues.map((issue) => {
              const lock =
                access === "guest"
                  ? { href: `/login?issue=${issue.id}`, note: "Log in to see this article" }
                  : canReadIssue(access === "subscriber", issue.id, newestId)
                    ? null
                    : {
                        href: `/newsletter/${issue.id}`,
                        note: "Subscribe to the newsletter to see this",
                      };

              return (
                <li
                  key={issue.id}
                  className="card relative flex flex-col gap-1 p-4 transition-[background-color] duration-(--motion-fast) ease-system hover:bg-bg-raised sm:px-5"
                >
                  <Link
                    href={lock?.href ?? issue.url ?? `/newsletter/${issue.id}`}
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
                    {lock ? ` · ${lock.note}` : null}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}
