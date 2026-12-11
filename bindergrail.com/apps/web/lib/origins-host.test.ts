import { test } from "node:test";
import assert from "node:assert/strict";
import { shouldRewriteToOrigins } from "./origins-host.ts";

test("origins host rewrites pages", () => {
  assert.equal(shouldRewriteToOrigins("origins.bindergrail.com", "/"), true);
  assert.equal(shouldRewriteToOrigins("origins.bindergrail.com", "/anything"), true);
});

test("origins host never rewrites api or auth routes (risk R2)", () => {
  assert.equal(shouldRewriteToOrigins("origins.bindergrail.com", "/api/waitlist"), false);
  assert.equal(shouldRewriteToOrigins("origins.bindergrail.com", "/api"), false);
  assert.equal(shouldRewriteToOrigins("origins.bindergrail.com", "/auth/callback"), false);
});

test("other hosts are untouched", () => {
  assert.equal(shouldRewriteToOrigins("bindergrail.com", "/"), false);
  assert.equal(shouldRewriteToOrigins("localhost:3000", "/api/x"), false);
});

test("matcher keeps /api/waitlist inside the proxy and skips static assets", () => {
  const m = "/((?!_next/static|_next/image|favicon.ico|games/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)";
  const re = new RegExp(`^${m}$`);
  assert.ok(re.test("/api/waitlist"));
  assert.ok(re.test("/"));
  assert.ok(!re.test("/_next/static/a.js"));
  assert.ok(!re.test("/logo.png"));
  assert.ok(!re.test("/games/thecardboardflip/index.html"));
});
