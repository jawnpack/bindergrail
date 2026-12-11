// Pure helpers for the hub's data strip. Dates are frontmatter strings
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

/**
 * Cumulative post count at the end of each of the last `months` months,
 * ending with the month of the newest date. Anchored to the data, not to
 * "now", so a static build renders the same line every time.
 */
export function cumulativeByMonth(dates: string[], months: number): number[] {
  if (dates.length === 0 || months < 1) return [];
  const times = dates.map((d) => new Date(d).getTime()).filter((t) => !Number.isNaN(t));
  if (times.length === 0) return [];
  const newest = new Date(Math.max(...times));
  const series: number[] = [];
  for (let i = months - 1; i >= 0; i--) {
    // First instant of the month after the one being counted.
    const end = Date.UTC(newest.getUTCFullYear(), newest.getUTCMonth() - i + 1, 1);
    series.push(times.filter((t) => t < end).length);
  }
  return series;
}
