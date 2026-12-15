import type { Call, Case, CardCase, PublicCase, Reveal } from "./types";

export const CALLS: Call[] = ["buy", "fake", "scam"];
export const MAX_QUESTIONS = 2;

// Case numbers start at 1 and wrap around the list.
export function caseFor(cases: CardCase[], number: number): CardCase {
  return cases[(number - 1) % cases.length];
}

// Turn a written case and today's market price into what is played.
export function resolve(c: CardCase, marketUsd: number): Case {
  const { priceId, variant, askShare, priceNote, ...rest } = c;
  void priceId; void variant; void priceNote;
  return {
    ...rest,
    price: Math.max(1, Math.round(marketUsd * askShare)),
    recentSales: `$${Math.round(marketUsd)}`,
  };
}

export function toPublic(c: Case, number: number): PublicCase {
  return {
    number,
    card: c.card,
    price: c.price,
    recentSales: c.recentSales,
    seller: c.seller,
    pitch: c.pitch,
    questions: c.questions.map((q) => q.ask),
  };
}

export function judge(c: Case, call: Call): Reveal {
  return { correct: c.answer === call, answer: c.answer, why: c.why, lesson: c.lesson };
}

// Day 1 is case 1, day 2 is case 2, and so on; after `count` days it starts over.
export function dailyId(day: number, count: number): number {
  return ((day - 1) % count) + 1;
}

// Which cases a player may open. Today's daily and the earlier ones, plus every
// bonus case; never a daily that is still to come. Previewing opens everything.
export function allowedIds(o: { day: number; total: number; dailyCount: number; preview: boolean }): number[] {
  const all = Array.from({ length: o.total }, (_, i) => i + 1);
  if (o.preview) return all;
  const dailiesOpen = Math.min(o.day, o.dailyCount);
  return all.filter((id) => id > o.dailyCount || id <= dailiesOpen);
}

// Daily play target: finish this many different cases in a day. It is a nudge,
// not a gate: play stays free and unlimited, and it never touches the streak.
export const DAILY_GOAL = 3;

export type GoalState = { date: string; ids: number[] };

// Cases finished on `date`. A stored entry from another day counts as empty.
export function goalFor(state: GoalState | null, date: string): number[] {
  return state && state.date === date ? state.ids : [];
}

// Record a finished case. Replaying the same case does not count twice.
export function recordGoal(state: GoalState | null, date: string, id: number): GoalState {
  const ids = goalFor(state, date);
  return { date, ids: ids.includes(id) ? ids : [...ids, id] };
}
