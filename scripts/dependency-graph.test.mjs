import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

function check(reply, status, mode = "") {
  return spawnSync("bash", ["-c", `
    gh() { echo "$REPLY"; return "$STATUS"; }
    set -- base head "$MODE"
    source scripts/check-dependency-graph.sh
  `], {
    encoding: "utf8",
    env: {
      PATH: process.env.PATH,
      DEPENDENCY_GRAPH_ATTEMPTS: "1",
      REPLY: reply,
      STATUS: String(status),
      REPO: "owner/repo",
      MODE: mode,
    },
  });
}

test("only valid paginated dependency evidence enables review", () => {
  assert.equal(check("[[]]", 0).status, 0);
  for (const reply of ["[]", "[[],{}]", "[[{}]]", "invalid"])
    assert.equal(check(reply, 0).status, 1);
});

test("only access refusals can defer the graph check on PRs", () => {
  const denied = "gh: Forbidden (HTTP 403)";
  assert.equal(check(denied, 1).status, 0);
  assert.equal(check('[{"message":"Forbidden"}' + denied + "\n]", 1).status, 0);
  assert.equal(check(denied, 1, "--require").status, 1);
  assert.equal(check("malformed (HTTP 403)", 1).status, 1);
  assert.equal(check("gh: Resource not accessible by integration (HTTP 403)", 1).status, 0);
  assert.equal(check("rate limit (HTTP 403)", 1).status, 1);
  assert.equal(check("gh: unavailable (HTTP 503)", 1).status, 1);
});

test("main distinguishes an access refusal from a graph outage", () => {
  const result = check("gh: Forbidden (HTTP 403)", 1, "--require");
  assert.equal(result.status, 1);
  assert.match(result.stdout, /HTTP 403/);
  assert.match(result.stdout, /Advanced Security/);
  assert.doesNotMatch(result.stdout, /\[debug\]/);
});
