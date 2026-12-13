import { test } from "node:test";
import assert from "node:assert/strict";
import { occurrencesBetween, todayIn } from "./schedule.ts";
import {
  comingUp,
  committedForMonth,
  getSpendable,
  monthlyCost,
  totalOf,
} from "./spendable.ts";
import type { RecurringRule, UpcomingInput } from "./spendable.ts";

const rule = (over: Partial<RecurringRule> = {}): RecurringRule => ({
  id: "r1",
  name: "Box subscription",
  amount: 25,
  bucket_id: null,
  cadence: "monthly",
  anchor_date: "2026-12-20",
  active_from: "2026-12-13",
  auto_reserve: true,
  paused: false,
  ...over,
});

const input = (over: Partial<UpcomingInput> = {}): UpcomingInput => ({
  today: "2026-12-13",
  holds: [],
  rules: [rule()],
  occurrences: [],
  ...over,
});

const committed = (i: UpcomingInput, month = "2026-12") =>
  totalOf(committedForMonth(i, month));

test("monthly dates clamp to short months without drifting", () => {
  const s = rule({ anchor_date: "2027-01-31", active_from: "2027-01-01" });
  assert.deepEqual(occurrencesBetween(s, "2027-01-01", "2027-04-30"), [
    "2027-01-31",
    "2027-02-28",
    "2027-03-31",
    "2027-04-30",
  ]);
});

test("weekly and yearly cadences, including Feb 29", () => {
  const weekly = rule({ cadence: "weekly", anchor_date: "2026-12-04" });
  assert.deepEqual(occurrencesBetween(weekly, "2026-12-13", "2026-12-31"), [
    "2026-12-18",
    "2026-12-25",
  ]);
  const yearly = rule({
    cadence: "yearly",
    anchor_date: "2028-02-29",
    active_from: "2028-01-01",
  });
  assert.deepEqual(occurrencesBetween(yearly, "2028-01-01", "2029-12-31"), [
    "2028-02-29",
    "2029-02-28",
  ]);
});

test("a rule never back-fills dates before active_from", () => {
  const s = rule({ anchor_date: "2026-01-05", active_from: "2026-12-13" });
  assert.deepEqual(occurrencesBetween(s, "2026-01-01", "2027-01-31"), [
    "2027-01-05",
  ]);
});

test("today follows the user's time zone", () => {
  const lateEvening = new Date("2027-01-01T03:00:00Z");
  assert.equal(todayIn("America/New_York", lateEvening), "2026-12-31");
  assert.equal(todayIn(null, lateEvening), "2027-01-01");
  assert.equal(todayIn("Not/AZone", lateEvening), "2027-01-01");
});

test("posting a committed charge leaves spendable unchanged", () => {
  const before = getSpendable(200, 40, 0, committed(input()));
  const posted = input({
    occurrences: [
      {
        recurring_id: "r1",
        due_date: "2026-12-20",
        status: "posted",
        amount: 25,
        bucket_id: null,
      },
    ],
  });
  const after = getSpendable(200, 40 + 25, 0, committed(posted));
  assert.equal(before, 135);
  assert.equal(after, before);
});

test("skipping releases the money", () => {
  const skipped = input({
    occurrences: [
      {
        recurring_id: "r1",
        due_date: "2026-12-20",
        status: "skipped",
        amount: 25,
        bucket_id: null,
      },
    ],
  });
  assert.equal(committed(skipped), 0);
});

test("without auto reserve, only a hand reservation commits", () => {
  const manual = input({ rules: [rule({ auto_reserve: false })] });
  assert.equal(committed(manual), 0);
  assert.equal(comingUp(manual)[0].reserved, false);

  manual.occurrences = [
    {
      recurring_id: "r1",
      due_date: "2026-12-20",
      status: "reserved",
      amount: 30,
      bucket_id: null,
    },
  ];
  assert.equal(committed(manual), 30);
  assert.equal(comingUp(manual).length, 1, "no duplicate row");
});

test("stash-funded items never touch the budget", () => {
  const i = input({
    rules: [rule({ bucket_id: "stash" })],
    holds: [
      {
        id: "h",
        name: "Preorder",
        amount: 50,
        due_date: "2026-12-15",
        bucket_id: "stash",
      },
    ],
  });
  assert.equal(committed(i), 0);
  assert.equal(comingUp(i).length, 2, "still listed");
});

test("overdue items roll into the current month only", () => {
  const i = input({
    rules: [],
    holds: [
      {
        id: "h",
        name: "Late preorder",
        amount: 60,
        due_date: "2026-11-28",
        bucket_id: null,
      },
    ],
  });
  assert.equal(committed(i), 60);
  assert.equal(committed(i, "2027-01"), 0);
  assert.equal(committed(i, "2026-11"), 0);
  assert.equal(comingUp(i)[0].overdue, true);
});

test("weekly charges all count, and a paused rule counts none", () => {
  const weekly = rule({
    cadence: "weekly",
    anchor_date: "2026-12-18",
    amount: 0.1,
  });
  assert.equal(committed(input({ rules: [weekly] })), 0.2);
  assert.equal(committed(input({ rules: [rule({ paused: true })] })), 0);
});

test("monthly cost averages every cadence and ignores paused rules", () => {
  assert.equal(
    monthlyCost([
      rule({ amount: 12 }),
      rule({ amount: 3, cadence: "weekly" }),
      rule({ amount: 120, cadence: "yearly" }),
      rule({ amount: 99, paused: true }),
    ]),
    35
  );
});
