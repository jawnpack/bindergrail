import { test } from "node:test";
import assert from "node:assert/strict";
import { insertScoreRow, type ScoreWriter, type ScoreInsertRow } from "./score-insert.ts";

const row: ScoreInsertRow = { user_id: "u", game: "table-talk", puzzle_number: null, score: 5, meta: {} };

function writer(result: () => Promise<{ error: unknown }>): ScoreWriter {
  return { from: () => ({ upsert: result, insert: result }) };
}

test("ok when the table accepts the row", async () => {
  assert.deepEqual(await insertScoreRow(writer(async () => ({ error: null })), row, false), { ok: true });
});

test("missing table (error result) degrades to ok:false", async () => {
  const w = writer(async () => ({ error: { code: "42P01" } }));
  assert.deepEqual(await insertScoreRow(w, row, false), { ok: false });
  assert.deepEqual(await insertScoreRow(w, row, true), { ok: false });
});

test("a thrown error degrades to ok:false", async () => {
  const w = writer(async () => { throw new Error("network"); });
  assert.deepEqual(await insertScoreRow(w, row, false), { ok: false });
});
