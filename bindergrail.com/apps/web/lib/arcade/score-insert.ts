// Pure score write, kept free of app imports so node --test can run it. It never
// throws: a missing arcade_scores table (migration not applied) is { ok: false }.

export type ScoreInsertRow = {
  user_id: string;
  game: string;
  puzzle_number: number | null;
  score: number;
  meta: Record<string, unknown>;
};

type WriteResult = PromiseLike<{ error: unknown }>;

export type ScoreWriter = {
  from(table: string): {
    upsert(row: ScoreInsertRow, opts: { onConflict: string }): WriteResult;
    insert(row: ScoreInsertRow): WriteResult;
  };
};

export async function insertScoreRow(
  client: ScoreWriter,
  row: ScoreInsertRow,
  daily: boolean
): Promise<{ ok: boolean }> {
  try {
    const table = client.from("arcade_scores");
    // Daily games upsert on the unique key so a repeat play updates.
    const { error } = daily
      ? await table.upsert(row, { onConflict: "user_id,game,puzzle_number" })
      : await table.insert(row);
    return { ok: !error };
  } catch {
    return { ok: false };
  }
}
