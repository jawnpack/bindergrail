/**
 * The spendable model — single source of truth for "Coming up" and for the
 * money already spoken for this month.
 *
 *   spendable = budget - spent + returns - committed
 *
 * committed = unpaid holds and reserved recurring charges due in that month,
 * funded from the budget. Stash-funded items never touch the budget.
 *
 * Lifecycle of a committed dollar:
 *   committed →(post)→ spent       spendable unchanged
 *   committed →(skip)→ released    spendable goes up
 */
import { addDays, endOfMonth, monthOf, occurrencesBetween } from "./schedule.ts";
import type { Schedule } from "./schedule.ts";

export interface PendingHold {
  id: string;
  name: string;
  amount: number;
  due_date: string;
  bucket_id: string | null;
}

export interface RecurringRule extends Schedule {
  id: string;
  name: string;
  amount: number;
  bucket_id: string | null;
  auto_reserve: boolean;
  paused: boolean;
}

export interface Occurrence {
  recurring_id: string;
  due_date: string;
  status: "reserved" | "posted" | "skipped";
  amount: number;
  bucket_id: string | null;
}

export interface UpcomingItem {
  kind: "hold" | "recurring";
  /** Hold id, or recurring rule id (pair it with dueDate). */
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  bucketId: string | null;
  /** True when the money is set aside (holds always are). */
  reserved: boolean;
  overdue: boolean;
}

export interface UpcomingInput {
  /** The user's own "today": see todayIn(). */
  today: string;
  holds: PendingHold[];
  rules: RecurringRule[];
  occurrences: Occurrence[];
}

/** Everything unpaid that is due on or before `through`, oldest first. */
export function unpaidThrough(
  { today, holds, rules, occurrences }: UpcomingInput,
  through: string
): UpcomingItem[] {
  const items: UpcomingItem[] = holds
    .filter((h) => h.due_date <= through)
    .map((h) => ({
      kind: "hold",
      id: h.id,
      name: h.name,
      amount: Number(h.amount),
      dueDate: h.due_date,
      bucketId: h.bucket_id,
      reserved: true,
      overdue: h.due_date < today,
    }));

  const recorded = new Set(
    occurrences.map((o) => `${o.recurring_id}:${o.due_date}`)
  );
  const names = new Map(rules.map((r) => [r.id, r.name]));
  const recurring = (
    id: string,
    dueDate: string,
    amount: number,
    bucketId: string | null,
    reserved: boolean
  ): UpcomingItem => ({
    kind: "recurring",
    id,
    name: names.get(id) ?? "",
    amount: Number(amount),
    dueDate,
    bucketId,
    reserved,
    overdue: dueDate < today,
  });

  // Reserved by hand (or before a pause): stays until posted or skipped.
  for (const o of occurrences) {
    if (o.status === "reserved" && o.due_date <= through) {
      items.push(
        recurring(o.recurring_id, o.due_date, o.amount, o.bucket_id, true)
      );
    }
  }

  // Scheduled and not yet acted on: calculated, never stored.
  for (const r of rules) {
    if (r.paused) continue;
    for (const date of occurrencesBetween(r, r.active_from, through)) {
      if (recorded.has(`${r.id}:${date}`)) continue;
      items.push(recurring(r.id, date, r.amount, r.bucket_id, r.auto_reserve));
    }
  }

  return items.sort(
    (a, b) => a.dueDate.localeCompare(b.dueDate) || a.name.localeCompare(b.name)
  );
}

/** The dashboard list: overdue items, then the next `days` days. */
export function comingUp(input: UpcomingInput, days = 30): UpcomingItem[] {
  return unpaidThrough(input, addDays(input.today, days));
}

/**
 * The items counted against a month's budget. Overdue items roll into the
 * current month, because posting one spends from this month. Past months are
 * history: nothing is committed there.
 */
export function committedForMonth(
  input: UpcomingInput,
  month: string
): UpcomingItem[] {
  const current = monthOf(input.today);
  if (month < current) return [];
  return unpaidThrough(input, endOfMonth(month)).filter(
    (i) =>
      i.reserved &&
      !i.bucketId &&
      (monthOf(i.dueDate) === month ||
        (month === current && monthOf(i.dueDate) < current))
  );
}

const cents = (n: number) => Math.round(Number(n) * 100);

export function totalOf(items: Array<{ amount: number }>): number {
  return items.reduce((sum, i) => sum + cents(i.amount), 0) / 100;
}

/** What active rules cost in an average month. */
export function monthlyCost(rules: RecurringRule[]): number {
  const perMonth = { weekly: 52 / 12, monthly: 1, yearly: 1 / 12 };
  const total = rules
    .filter((r) => !r.paused)
    .reduce((sum, r) => sum + cents(r.amount) * perMonth[r.cadence], 0);
  return Math.round(total) / 100;
}

export function getSpendable(
  budget: number,
  spent: number,
  inflow: number,
  committed: number
): number {
  return (cents(budget) - cents(spent) + cents(inflow) - cents(committed)) / 100;
}
