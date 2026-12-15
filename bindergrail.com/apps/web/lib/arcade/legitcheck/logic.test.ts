import { test } from "node:test";
import assert from "node:assert/strict";
import { CASES, DAILY_COUNT } from "./cases.ts";
import { DAILY_GOAL, allowedIds, caseFor, dailyId, goalFor, judge, recordGoal, resolve, toPublic } from "./logic.ts";

test("every case has four distinct questions", () => {
  for (const c of CASES) assert.equal(new Set(c.questions.map((q) => q.ask)).size, 4);
});

test("the public case carries no replies or answer", () => {
  const c = CASES[0];
  const json = JSON.stringify(toPublic(resolve(c, 100), 1));
  for (const secret of [c.why, c.lesson, c.questions[0].reply, '"answer"', c.priceId]) {
    assert.ok(!json.includes(secret), secret);
  }
});

test("a price is a share of the market price, never below $1", () => {
  const c = { ...CASES[0], askShare: 0.5 };
  assert.equal(resolve(c, 200).price, 100);
  assert.equal(resolve(c, 200).recentSales, "$200");
  assert.equal(resolve(c, 0.4).price, 1);
});

test("case numbers wrap around the list", () => {
  assert.equal(caseFor(CASES, 1), CASES[0]);
  assert.equal(caseFor(CASES, CASES.length + 1), CASES[0]);
});

test("judge marks a call right or wrong", () => {
  const fake = CASES.find((c) => c.answer === "fake")!;
  assert.equal(judge(resolve(fake, 50), "fake").correct, true);
  assert.equal(judge(resolve(fake, 50), "buy").correct, false);
});

test("daily and bonus cases are each split evenly, and none repeat", () => {
  assert.equal(CASES.length, 60);
  const sets = { daily: CASES.slice(0, DAILY_COUNT), bonus: CASES.slice(DAILY_COUNT) };
  for (const [name, set] of Object.entries(sets)) {
    for (const answer of ["buy", "fake", "scam"]) {
      assert.equal(set.filter((c) => c.answer === answer).length, 10, `${name} ${answer}`);
    }
  }
  const keys = CASES.map((c) => `${c.priceId}|${c.variant}|${c.answer}`);
  assert.equal(new Set(keys).size, CASES.length);
  for (const c of CASES) assert.ok(c.askShare > 0 && c.askShare < 3, c.card);
});

test("no three answers in a row are the same", () => {
  for (let i = 2; i < CASES.length; i++) {
    const [a, b, c] = [CASES[i - 2].answer, CASES[i - 1].answer, CASES[i].answer];
    assert.ok(!(a === b && b === c), `cases ${i - 1} to ${i + 1}`);
  }
});

test("the daily case follows the day and starts over after the schedule", () => {
  assert.equal(dailyId(1, 30), 1);
  assert.equal(dailyId(30, 30), 30);
  assert.equal(dailyId(31, 30), 1);
});

test("players can open earlier and bonus cases, never a daily still to come", () => {
  const base = { total: 60, dailyCount: 30, preview: false };
  const day3 = allowedIds({ ...base, day: 3 });
  assert.deepEqual(day3.slice(0, 4), [1, 2, 3, 31]);
  assert.ok(!day3.includes(4) && !day3.includes(30));
  assert.equal(allowedIds({ ...base, day: 45 }).length, 60);
  assert.equal(allowedIds({ ...base, day: 1, preview: true }).length, 60);
});

test("daily goal counts different cases per day and resets on a new day", () => {
  assert.equal(DAILY_GOAL, 3);
  let s = recordGoal(null, "2026-12-15", 2);
  s = recordGoal(s, "2026-12-15", 40);
  s = recordGoal(s, "2026-12-15", 40); // replay does not count twice
  assert.deepEqual(goalFor(s, "2026-12-15"), [2, 40]);
  assert.deepEqual(goalFor(s, "2026-12-16"), []);
  assert.deepEqual(goalFor(null, "2026-12-15"), []);
  s = recordGoal(s, "2026-12-16", 3);
  assert.deepEqual(goalFor(s, "2026-12-16"), [3]);
});
