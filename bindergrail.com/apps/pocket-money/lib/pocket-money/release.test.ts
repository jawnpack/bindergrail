import { test } from "node:test";
import assert from "node:assert/strict";
import { usesRevamp } from "./release.ts";

test("an older account keeps the classic screens", () => {
  assert.equal(usesRevamp("2026-11-03T10:00:00Z", null), false);
});

test("an older account that finished setup gets the new ones", () => {
  assert.equal(usesRevamp("2026-04-13T10:00:00Z", "2026-12-13T12:00:00Z"), true);
});

test("an account made from the release on gets the new ones", () => {
  assert.equal(usesRevamp("2026-12-13T00:00:00Z", null), true);
  assert.equal(usesRevamp("2027-01-02T00:00:00.123456+00:00", null), true);
});

test("no creation date means classic", () => {
  assert.equal(usesRevamp(undefined, null), false);
});
