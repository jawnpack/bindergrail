import Link from "next/link";
import type { Issue } from "@/lib/beehiiv";
import {
  formatIssueNumber,
  formatShortDate,
  groupByMonth,
  issueDateTime,
} from "./format";

// The Ledger: issues as rows of a real <table>, one <tbody> per month.
// Columns: number, title (subtitle from 768px), tag (from 640px), date.
// At 1024px and up the month moves into a left rail cell that spans its
// rows and stays in view while they scroll; below that the month is a
// full-width group row. Only one of the two is displayed at a time, so
// assistive tech reads the month once. The title link stretches over its
// row, so the whole row is the hit area. At lg the month cells are exactly
// the rail's width and paint --bg-band, so they continue ArchiveView's
// RailBand; the rail gap moves into the No. cell's left padding. Rows are
// ruled with the tinted --line, the head with --line-strong.
const head = "py-3 pr-4 font-mono text-caps font-medium uppercase text-fg-muted last:pr-0";

export default function IssueLedger({
  issues,
  caption,
  empty,
}: {
  issues: Issue[];
  caption: string;
  empty: string;
}) {
  const groups = groupByMonth(issues);

  return (
    <table className="w-full table-fixed border-collapse text-ui">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-line-strong">
          <th
            scope="col"
            className={`${head} hidden bg-bg-band text-left lg:table-cell lg:w-(--w-rail) lg:pl-(--space-3)`}
          >
            Month
          </th>
          <th scope="col" className={`${head} w-14 text-left sm:w-18 lg:w-24 lg:pl-(--space-6)`}>
            No.
          </th>
          <th scope="col" className={`${head} text-left`}>
            Title
          </th>
          <th scope="col" className={`${head} hidden w-28 text-left sm:table-cell`}>
            Tag
          </th>
          <th scope="col" className={`${head} w-20 text-right sm:w-24`}>
            Date
          </th>
        </tr>
      </thead>

      {groups.length === 0 ? (
        <tbody>
          <tr>
            <td colSpan={5} className="py-(--space-6) text-meta text-fg-muted">
              {empty}
            </td>
          </tr>
        </tbody>
      ) : (
        groups.map((g) => (
          <tbody
            key={g.key}
            className="transition-opacity duration-(--motion-base) ease-system starting:opacity-0 motion-reduce:transition-none"
          >
            {/* Cells mirror the visible columns (No.+Title, Tag from 640px, Date):
                a colSpan wider than the displayed columns would add a phantom
                column to the fixed layout and crush the title. */}
            <tr className="border-b border-line lg:hidden">
              <th
                scope="rowgroup"
                colSpan={2}
                className="pt-(--space-7) pb-(--space-2) text-left font-mono text-caps font-medium uppercase text-fg-muted"
              >
                {g.month} {g.year}
              </th>
              <td aria-hidden="true" className="hidden sm:table-cell" />
              <td aria-hidden="true" />
            </tr>
            {g.issues.map((issue, i) => (
              <tr
                key={issue.id}
                className="relative border-b border-line transition-[background-color] duration-(--motion-fast) ease-system hover:bg-bg-raised"
              >
                {i === 0 ? (
                  <th
                    scope="rowgroup"
                    rowSpan={g.issues.length}
                    className="hidden bg-bg-band py-(--space-4) pr-(--space-3) pl-(--space-3) text-left align-top font-normal lg:table-cell"
                  >
                    <span className="sticky top-(--space-6) flex flex-col font-mono text-caps font-medium uppercase text-fg-muted">
                      <span className="figures">{g.year}</span>
                      <span>{g.month}</span>
                    </span>
                  </th>
                ) : null}
                <td className="figures py-(--space-4) pr-4 align-baseline font-mono text-meta text-fg-muted lg:pl-(--space-6)">
                  {formatIssueNumber(issue.number)}
                </td>
                <td className="py-(--space-4) pr-4 align-baseline">
                  <Link
                    href={`/newsletter/${issue.id}`}
                    prefetch={false}
                    className="block text-pretty text-fg after:absolute after:inset-0 after:content-['']"
                  >
                    <span className="link-underline">{issue.title}</span>
                  </Link>
                  {issue.subtitle ? (
                    <span className="mt-(--space-1) hidden max-w-measure-card truncate text-meta text-fg-muted md:block">
                      {issue.subtitle}
                    </span>
                  ) : null}
                </td>
                <td className="hidden py-(--space-4) pr-4 align-baseline font-mono text-caps uppercase text-fg-muted sm:table-cell">
                  {issue.tag}
                </td>
                <td className="figures py-(--space-4) text-right align-baseline font-mono text-meta whitespace-nowrap text-fg-muted">
                  <time dateTime={issueDateTime(issue.date)}>{formatShortDate(issue.date)}</time>
                </td>
              </tr>
            ))}
          </tbody>
        ))
      )}
    </table>
  );
}
