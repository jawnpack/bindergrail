import { etDateString } from "../dailySeed";
import { getCabinet } from "../config";
import { CASES, DAILY_COUNT } from "./cases";
import { allowedIds, dailyId } from "./logic";

// Day 1: the launch day.
const LAUNCH_ET = "2026-12-15";

// Today's number: 1 on launch day, then one more each day.
export function todayCaseNumber(now: Date = new Date()): number {
  const days = (Date.parse(etDateString(now)) - Date.parse(LAUNCH_ET)) / 86_400_000;
  return Math.max(1, Math.round(days) + 1);
}

// The case that is today's daily.
export function todayCaseId(now: Date = new Date()): number {
  return dailyId(todayCaseNumber(now), DAILY_COUNT);
}

function launched(): boolean {
  return !!getCabinet("legit-check")?.launched;
}

// Unlaunched, the game runs only in local development, so visitors can't see
// cases early.
export function isPlayable(): boolean {
  return launched() || process.env.NODE_ENV !== "production";
}

export function openCaseIds(now: Date = new Date()): number[] {
  return allowedIds({
    day: todayCaseNumber(now),
    total: CASES.length,
    dailyCount: DAILY_COUNT,
    preview: !launched(),
  });
}
