import Link from "next/link";
import type { Issue } from "@/lib/beehiiv";
import { formatIssueNumber, formatShortDate, issueDateTime } from "./format";

// Previous (older) and next (newer) issue, as a collapsed hairline grid of
// two cells. A missing neighbor becomes a link back to the archive, so the
// grid never has a hole. The whole cell is the link's hit area.
type Cell =
  | { kind: "issue"; issue: Issue; label: string; dir: "prev" | "next" }
  | { kind: "archive"; label: string };

function PagerCell({ cell }: { cell: Cell }) {
  const next = cell.kind === "issue" && cell.dir === "next";
  return (
    <li
      className={`relative flex flex-col gap-(--space-2) bg-bg p-(--space-5) transition-[background-color] duration-(--motion-fast) ease-system hover:bg-bg-raised md:p-(--space-6) ${next ? "sm:items-end sm:text-right" : ""}`}
    >
      <span className="font-mono text-caps uppercase text-fg-muted">
        {cell.kind === "issue" && cell.dir === "prev" ? <span aria-hidden="true">← </span> : null}
        {cell.label}
        {next ? <span aria-hidden="true"> →</span> : null}
      </span>
      {cell.kind === "issue" ? (
        <>
          <Link
            href={`/newsletter/${cell.issue.id}`}
            prefetch={false}
            className="text-ui text-pretty text-fg after:absolute after:inset-0 after:content-['']"
          >
            <span className="link-underline">{cell.issue.title}</span>
          </Link>
          <span className="figures font-mono text-meta text-fg-muted">
            No. {formatIssueNumber(cell.issue.number)} ·{" "}
            <time dateTime={issueDateTime(cell.issue.date)}>{formatShortDate(cell.issue.date)}</time>
          </span>
        </>
      ) : (
        <Link
          href="/newsletter"
          className="text-ui text-fg after:absolute after:inset-0 after:content-['']"
        >
          {/* {{pager.archive.title}} max 24 */}
          <span className="link-underline">Every issue, one place</span>
        </Link>
      )}
    </li>
  );
}

export default function IssuePager({ older, newer }: { older?: Issue; newer?: Issue }) {
  // {{pager.prev}} max 16, {{pager.next}} max 16, {{pager.archive}} max 16
  const cells: Cell[] = [
    older
      ? { kind: "issue", issue: older, label: "Previous issue", dir: "prev" }
      : { kind: "archive", label: "Archive" },
    newer
      ? { kind: "issue", issue: newer, label: "Next issue", dir: "next" }
      : { kind: "archive", label: "Archive" },
  ];
  // Two archive cells say the same thing twice: keep one.
  const shown = !older && !newer ? cells.slice(0, 1) : cells;

  return (
    // {{pager.label}} max 20 (aria-label)
    <nav aria-label="More issues" className="max-w-measure">
      <ul
        className={`grid grid-cols-1 gap-px overflow-hidden rounded-2 border border-line bg-line ${shown.length > 1 ? "sm:grid-cols-2" : ""}`}
      >
        {shown.map((cell, i) => (
          <PagerCell key={i} cell={cell} />
        ))}
      </ul>
    </nav>
  );
}
