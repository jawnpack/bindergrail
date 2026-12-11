"use client";

import { useSyncExternalStore } from "react";
import { GUT_CHECK_STREAK_KEY } from "./storage";

// Lobby "Today" cell for a launched daily: "Played" once this browser has
// finished today's puzzle (the local streak record written by the Gut Check
// game), otherwise the open label. Reads localStorage only, no network.
function readPlayedDate(): string | null {
  try {
    const raw = localStorage.getItem(GUT_CHECK_STREAK_KEY);
    return raw ? ((JSON.parse(raw) as { date?: string }).date ?? null) : null;
  } catch {
    return null;
  }
}

const noop = () => () => {};

export default function DailyPlayed({
  dateET,
  openLabel,
  playedLabel,
}: {
  dateET: string;
  openLabel: string;
  playedLabel: string;
}) {
  const playedDate = useSyncExternalStore(noop, readPlayedDate, () => null);
  return playedDate === dateET ? (
    <span className="text-status-ok">{playedLabel}</span>
  ) : (
    <span className="text-fg">{openLabel}</span>
  );
}
