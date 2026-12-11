import type { Issue } from "@/lib/beehiiv";

// Pure formatting for the newsletter surface. Every date formats in UTC so
// the server render and the client island (IssueArchive) always agree; a
// local time zone would shift issues published near midnight and break
// hydration.

const UTC = "UTC";

/** "012": issue numbers line up in the mono column. */
export function formatIssueNumber(n: number): string {
  return String(n).padStart(3, "0");
}

/** "Dec 04": the ledger's date cell (the month group carries the year). */
export function formatShortDate(unix: number): string {
  const d = new Date(unix * 1000);
  const month = d.toLocaleDateString("en-US", { month: "short", timeZone: UTC });
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${month} ${day}`;
}

/** "December 4, 2026": issue pages and the archive meta line. */
export function formatLongDate(unix: number): string {
  return new Date(unix * 1000).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: UTC,
  });
}

/** "2026-12-04": the machine-readable value for <time dateTime>. */
export function issueDateTime(unix: number): string {
  return new Date(unix * 1000).toISOString().slice(0, 10);
}

export type MonthGroup = { key: string; year: string; month: string; issues: Issue[] };

/** Consecutive issues grouped by UTC month, order preserved (newest first). */
export function groupByMonth(issues: Issue[]): MonthGroup[] {
  const groups: MonthGroup[] = [];
  for (const issue of issues) {
    const d = new Date(issue.date * 1000);
    const key = `${d.getUTCFullYear()}-${d.getUTCMonth()}`;
    const last = groups[groups.length - 1];
    if (last && last.key === key) {
      last.issues.push(issue);
    } else {
      groups.push({
        key,
        year: String(d.getUTCFullYear()),
        month: d.toLocaleDateString("en-US", { month: "long", timeZone: UTC }),
        issues: [issue],
      });
    }
  }
  return groups;
}

const WORDS_PER_MINUTE = 230;

/** Reading time in whole minutes from issue HTML (tags and entities ignored). */
export function readingMinutes(html: string): number {
  const text = html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export type Neighbors = { entry?: Issue; older?: Issue; newer?: Issue };

/** The issue's own list entry and its neighbors in a newest-first list. */
export function findNeighbors(issues: Issue[], id: string): Neighbors {
  const i = issues.findIndex((issue) => issue.id === id);
  if (i < 0) return {};
  return { entry: issues[i], older: issues[i + 1], newer: i > 0 ? issues[i - 1] : undefined };
}
