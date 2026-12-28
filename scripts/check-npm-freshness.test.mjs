import { test } from "node:test";
import assert from "node:assert/strict";
import { checkLocks } from "./check-npm-freshness.mjs";

test("both trees report drift even when the first is stale", () => {
  for (const mode of ["gate", "report"]) {
    const logs = [];
    const status = checkLocks(
      () => ({
        status: 1,
        stdout: JSON.stringify({
          tool: { current: "1", wanted: "1", latest: "2" },
        }),
      }),
      mode,
      (message) => logs.push(message),
    );
    assert.equal(status, mode === "gate" ? 1 : 0);
    assert.equal(logs.length, 2);
    assert.match(logs[1], /js\/package-lock.json/);
  }
});

test("unavailable or malformed evidence fails even in report mode", () => {
  for (const stdout of [
    "",
    "{}",
    "[]",
    '{"tool":{"latest":true,"wanted":"1"}}',
    '{"error":{"code":"E401"}}',
  ]) {
    assert.equal(
      checkLocks(
        () => ({ status: 1, stdout }),
        "report",
        () => {},
      ),
      1,
    );
  }
  assert.equal(
    checkLocks(() => ({ status: 0, stdout: "{}" }), "gate"),
    0,
  );
});
