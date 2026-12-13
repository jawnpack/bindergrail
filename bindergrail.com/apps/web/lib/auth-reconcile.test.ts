import { test, mock } from "node:test";
import assert from "node:assert/strict";
import {
  canReadIssue,
  isSubscribed,
  newsletterPatchFromLookup,
  shouldSubscribeNewAccount,
} from "./auth-reconcile.ts";
import { lookupBeehiivSubscription } from "./beehiiv.ts";

test("unknown lookup writes nothing", () => {
  assert.equal(newsletterPatchFromLookup({ status: "unknown" }), null);
});

test("not_found clears the link", () => {
  assert.deepEqual(newsletterPatchFromLookup({ status: "not_found" }), {
    beehiiv_subscriber_id: null,
    newsletter_subscribed: false,
  });
});

test("found mirrors id and active flag", () => {
  assert.deepEqual(newsletterPatchFromLookup({ status: "found", id: "s1", active: false }), {
    beehiiv_subscriber_id: "s1",
    newsletter_subscribed: false,
  });
});

function withEnv(fn: () => Promise<void>) {
  return async () => {
    const prev = [process.env.BEEHIIV_API_KEY, process.env.BEEHIIV_PUBLICATION_ID];
    process.env.BEEHIIV_API_KEY = "k";
    process.env.BEEHIIV_PUBLICATION_ID = "p";
    try {
      await fn();
    } finally {
      if (prev[0] === undefined) delete process.env.BEEHIIV_API_KEY; else process.env.BEEHIIV_API_KEY = prev[0];
      if (prev[1] === undefined) delete process.env.BEEHIIV_PUBLICATION_ID; else process.env.BEEHIIV_PUBLICATION_ID = prev[1];
    }
  };
}

test("missing keys yield unknown", async () => {
  const prev = [process.env.BEEHIIV_API_KEY, process.env.BEEHIIV_PUBLICATION_ID];
  delete process.env.BEEHIIV_API_KEY;
  delete process.env.BEEHIIV_PUBLICATION_ID;
  assert.deepEqual(await lookupBeehiivSubscription("a@b.co"), { status: "unknown" });
  if (prev[0] !== undefined) process.env.BEEHIIV_API_KEY = prev[0];
  if (prev[1] !== undefined) process.env.BEEHIIV_PUBLICATION_ID = prev[1];
});

test("429, 500, network error and bad payload are unknown", withEnv(async () => {
  for (const status of [429, 500]) {
    const f = mock.method(globalThis, "fetch", async () => Response.json({}, { status }));
    assert.deepEqual(await lookupBeehiivSubscription("a@b.co"), { status: "unknown" });
    f.mock.restore();
  }
  const f1 = mock.method(globalThis, "fetch", async () => { throw new Error("boom"); });
  assert.deepEqual(await lookupBeehiivSubscription("a@b.co"), { status: "unknown" });
  f1.mock.restore();
  const f2 = mock.method(globalThis, "fetch", async () => Response.json({ data: {} }));
  assert.deepEqual(await lookupBeehiivSubscription("a@b.co"), { status: "unknown" });
  f2.mock.restore();
}));

test("404 is not_found and 200 is found", withEnv(async () => {
  const f = mock.method(globalThis, "fetch", async () => Response.json({}, { status: 404 }));
  assert.deepEqual(await lookupBeehiivSubscription("a@b.co"), { status: "not_found" });
  f.mock.restore();
  const g = mock.method(globalThis, "fetch", async () => Response.json({ data: { id: "s9", status: "active" } }));
  assert.deepEqual(await lookupBeehiivSubscription("a@b.co"), { status: "found", id: "s9", active: true });
  g.mock.restore();
}));

test("only a first sign-in with no Beehiiv record joins the newsletter", () => {
  const now = "2026-12-13T12:00:00Z";
  const fresh = { email_confirmed_at: now, last_sign_in_at: now };
  const old = { email_confirmed_at: "2026-01-01T00:00:00Z", last_sign_in_at: now };
  assert.equal(shouldSubscribeNewAccount({ status: "not_found" }, fresh), true);
  assert.equal(shouldSubscribeNewAccount({ status: "not_found" }, old), false);
  assert.equal(shouldSubscribeNewAccount({ status: "not_found" }, {}), false);
  assert.equal(shouldSubscribeNewAccount({ status: "unknown" }, fresh), false);
  assert.equal(shouldSubscribeNewAccount({ status: "found", id: "s", active: false }, fresh), false);
});

test("subscribers read everything, other accounts only the newest issue", () => {
  assert.equal(canReadIssue(true, "old", "new"), true);
  assert.equal(canReadIssue(false, "new", "new"), true);
  assert.equal(canReadIssue(false, "old", "new"), false);
});

test("Beehiiv decides who is subscribed, the stored flag covers an outage", () => {
  assert.equal(isSubscribed({ status: "found", id: "s", active: false }, true), false);
  assert.equal(isSubscribed({ status: "not_found" }, true), false);
  assert.equal(isSubscribed({ status: "unknown" }, true), true);
});
