import { test, mock } from "node:test";
import assert from "node:assert/strict";
import { subscribeToBeehiiv, unsubscribeFromBeehiiv, BEEHIIV_TIMEOUT_MS } from "./beehiiv.ts";

function stubFetch(response: Response) {
  return mock.method(globalThis, "fetch", async () => response);
}

test("subscribeToBeehiiv returns the subscriber id on success", async () => {
  const f = stubFetch(Response.json({ data: { id: "sub_123" } }, { status: 201 }));
  assert.equal(await subscribeToBeehiiv("a@b.co", "site"), "sub_123");
  f.mock.restore();
});

test("subscribeToBeehiiv throws on a non-2xx response", async () => {
  const f = stubFetch(Response.json({ error: "rate limited" }, { status: 429 }));
  await assert.rejects(() => subscribeToBeehiiv("a@b.co"), /429/);
  f.mock.restore();
});

test("subscribeToBeehiiv sends a timeout signal", async () => {
  const f = stubFetch(Response.json({ data: { id: "x" } }));
  await subscribeToBeehiiv("a@b.co");
  const init = f.mock.calls[0].arguments[1] as RequestInit;
  assert.ok(init.signal instanceof AbortSignal);
  assert.ok(BEEHIIV_TIMEOUT_MS > 0 && BEEHIIV_TIMEOUT_MS <= 10000);
  f.mock.restore();
});

test("unsubscribeFromBeehiiv sends the field Beehiiv reads, and throws if refused", async () => {
  const ok = stubFetch(Response.json({ data: {} }));
  await unsubscribeFromBeehiiv("sub_1");
  const init = ok.mock.calls[0].arguments[1] as RequestInit;
  assert.equal(init.method, "PUT");
  assert.deepEqual(JSON.parse(init.body as string), { unsubscribe: true });
  ok.mock.restore();

  const bad = stubFetch(Response.json({}, { status: 500 }));
  await assert.rejects(() => unsubscribeFromBeehiiv("sub_1"), /500/);
  bad.mock.restore();
});
