import { test } from "node:test";
import assert from "node:assert/strict";
import {
  normalizeEmail,
  normalizeTag,
  readJsonObject,
  MAX_BODY_BYTES,
} from "./signup-input.ts";

test("normalizeEmail trims and lowercases", () => {
  assert.equal(normalizeEmail("  Jon@Example.COM "), "jon@example.com");
});

test("normalizeEmail rejects bad input", () => {
  for (const v of ["", "a@b", "a b@c.com", "@x.com", 5, null, undefined, {}]) {
    assert.equal(normalizeEmail(v), null);
  }
  assert.equal(normalizeEmail(`${"a".repeat(250)}@x.com`), null);
});

test("normalizeTag falls back, accepts known tags, rejects junk", () => {
  assert.equal(normalizeTag(undefined, "site"), "site");
  assert.equal(normalizeTag("", "site"), "site");
  assert.equal(normalizeTag("premium-waitlist", "site"), "premium-waitlist");
  assert.equal(normalizeTag("pocketmoney-signup", "site"), "pocketmoney-signup");
  assert.equal(normalizeTag("origins", "x"), "origins");
  assert.equal(normalizeTag("bad tag!", "site"), null);
  assert.equal(normalizeTag(7, "site"), null);
  assert.equal(normalizeTag("a".repeat(80), "site"), null);
});

const req = (body: string) =>
  new Request("http://x.test/", { method: "POST", body });

test("readJsonObject accepts objects only", async () => {
  assert.deepEqual(await readJsonObject(req('{"a":1}')), { a: 1 });
  assert.equal(await readJsonObject(req("[1]")), null);
  assert.equal(await readJsonObject(req("null")), null);
  assert.equal(await readJsonObject(req("nope")), null);
});

test("readJsonObject rejects oversized bodies", async () => {
  const big = JSON.stringify({ email: "a".repeat(MAX_BODY_BYTES + 1) });
  assert.equal(await readJsonObject(req(big)), null);
});
