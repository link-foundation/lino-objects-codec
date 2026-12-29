import { test } from "node:test";
import assert from "node:assert/strict";
import { stuckPulls } from "./check-dependabot.mjs";

test("check every page for stalled updates without flagging humans or fresh PRs", () => {
  const now = Date.parse("2026-12-29T00:00:00Z");
  const banner = "Dependabot is rebasing this PR";
  const pr = {
    number: 1,
    created_at: "2026-12-15T00:00:00Z",
    user: { login: "dependabot[bot]" },
    body: banner.repeat(2),
  };
  const old = { ...pr, created_at: "2026-12-01T00:00:00Z", body: null };
  assert.deepEqual(stuckPulls([
    [pr, { ...old, user: { login: "author" } }],
    [old, { ...pr, number: 2, body: banner.repeat(3) }],
  ], now), [
    { number: 1, days: 28, banners: 0 },
    { number: 2, days: 14, banners: 3 },
  ]);
  for (const pages of [[], [{}], [[{}]], [[{ ...pr, created_at: "?" }]]])
    assert.throws(() => stuckPulls(pages, now));
});
