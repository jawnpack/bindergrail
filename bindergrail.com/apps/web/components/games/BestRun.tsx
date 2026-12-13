"use client";

import { usePlayer } from "./usePlayer";

// Lobby "Best" cell for The Cardboard Flip: the signed-in player's best run
// from /api/arcade/me. Static HTML and signed-out visitors see the empty
// label, so the cell never shifts width meaningfully when data arrives.
export default function BestRun({ emptyLabel }: { emptyLabel: string }) {
  const player = usePlayer();
  const best = player && player.signedIn ? player.flipBest : null;
  return best != null ? (
    <span className="text-fg">{best.toLocaleString("en-US")}</span>
  ) : (
    <span className="text-fg-muted">{emptyLabel}</span>
  );
}
