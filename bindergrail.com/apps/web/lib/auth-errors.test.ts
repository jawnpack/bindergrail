import { test } from "node:test";
import assert from "node:assert/strict";
import { friendlyMagicLinkError, MAGIC_LINK_ERRORS as E } from "./auth-errors.ts";

test("rate limit", () => {
  assert.equal(friendlyMagicLinkError({ message: "For security purposes, you can only request this after 59 seconds.", status: 429 }), E.rateLimit);
  assert.equal(friendlyMagicLinkError({ message: "email rate limit exceeded" }), E.rateLimit);
});
test("invalid email", () => {
  assert.equal(friendlyMagicLinkError({ message: "Unable to validate email address: invalid format" }), E.invalidEmail);
});
test("network", () => {
  assert.equal(friendlyMagicLinkError({ message: "Failed to fetch" }), E.network);
});
test("unknown never echoes raw text", () => {
  const out = friendlyMagicLinkError({ message: "Database error saving new user" });
  assert.equal(out, E.unknown);
  assert.ok(!out.includes("Database"));
  assert.equal(friendlyMagicLinkError(null), E.unknown);
});
