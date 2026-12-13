// Date formatting for the hub's latest guides. Dates are frontmatter strings
// (YYYY-MM-DD), read as UTC so a post never shifts a day with the server's
// time zone.

/** "Dec 11, 2026" */
export function formatPostDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
