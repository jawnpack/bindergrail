import { test } from "node:test";
import assert from "node:assert/strict";
import { isTester } from "./tester.ts";

const A = "11111111-1111-1111-1111-111111111111";
const B = "22222222-2222-2222-2222-222222222222";

test("matches a listed id, ignoring case and spaces", () => {
  assert.equal(isTester(A, A), true);
  assert.equal(isTester(B, ` ${A} , ${B.toUpperCase()} `), true);
});

test("fails closed", () => {
  assert.equal(isTester(A, undefined), false);
  assert.equal(isTester(A, ""), false);
  assert.equal(isTester(null, A), false);
  assert.equal(isTester("", ","), false);
  assert.equal(isTester(B, A), false);
});
