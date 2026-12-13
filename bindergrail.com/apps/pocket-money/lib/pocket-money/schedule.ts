/**
 * Calendar math for recurring charges. Dates are "YYYY-MM-DD" strings in the
 * user's own calendar; Date is used only as a UTC day counter, so server and
 * browser time zones can never shift a day.
 */

export type Cadence = "weekly" | "monthly" | "yearly";

export interface Schedule {
  cadence: Cadence;
  /** First occurrence. */
  anchor_date: string;
  /** Occurrences before this date are ignored. */
  active_from: string;
}

const DAY_MS = 86_400_000;

const toUtc = (date: string) => Date.parse(`${date}T00:00:00Z`);
const fromUtc = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export const addDays = (date: string, days: number) =>
  fromUtc(toUtc(date) + days * DAY_MS);

/** "YYYY-MM" */
export const monthOf = (date: string) => date.slice(0, 7);

export function endOfMonth(month: string): string {
  const [y, m] = month.split("-").map(Number);
  return fromUtc(Date.UTC(y, m, 0));
}

/** Anchor plus n months, clamped to the last day (Jan 31 → Feb 28). */
function addMonths(anchor: string, n: number): string {
  const [y, m, d] = anchor.split("-").map(Number);
  const lastDay = new Date(Date.UTC(y, m - 1 + n + 1, 0)).getUTCDate();
  return fromUtc(Date.UTC(y, m - 1 + n, Math.min(d, lastDay)));
}

/** The nth occurrence, 0 being the anchor. Clamping never drifts. */
function nthDate(s: Schedule, n: number): string {
  if (s.cadence === "weekly") return addDays(s.anchor_date, n * 7);
  return addMonths(s.anchor_date, s.cadence === "monthly" ? n : n * 12);
}

/** Scheduled dates within [from, to], both inclusive. */
export function occurrencesBetween(
  s: Schedule,
  from: string,
  to: string
): string[] {
  let start = from > s.active_from ? from : s.active_from;
  if (s.anchor_date > start) start = s.anchor_date;

  const out: string[] = [];
  for (let n = 0; ; n++) {
    const date = nthDate(s, n);
    if (date > to) return out;
    if (date >= start) out.push(date);
  }
}

/** Today's date where the user is. Falls back to UTC for an unknown zone. */
export function todayIn(
  timeZone: string | null | undefined,
  now: Date = new Date()
): string {
  const format = (zone: string) =>
    new Intl.DateTimeFormat("en-CA", {
      timeZone: zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(now);
  try {
    return format(timeZone || "UTC");
  } catch {
    return format("UTC");
  }
}

/** "Dec 20". Formats the calendar date itself, in no particular time zone. */
export const formatDay = (date: string) =>
  new Date(toUtc(date)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
