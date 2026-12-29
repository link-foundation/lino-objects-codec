import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

function discover(t, body, visibility = "public") {
  const dir = mkdtempSync(join(tmpdir(), "codecov-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const result = spawnSync("bash", ["-c", `
    curl() {
      echo "$*" >&2
      while [[ "$1" != --output ]]; do shift; done
      echo "$BODY" > "$2"
      echo 200
    }
    gpg() { grep -q '^27034E7FDB850E0BBC2C62FF806BB28AED779869:6:$'; }
    source scripts/prepare-codecov.sh
  `], {
    encoding: "utf8",
    env: {
      PATH: process.env.PATH,
      HOME: dir,
      BODY: body,
      GITHUB_REPOSITORY: "org/project",
      VISIBILITY: visibility,
      RUNNER_TEMP: dir,
      GITHUB_OUTPUT: join(dir, "outputs"),
    },
  });
  assert.equal(result.status, 0, result.stderr);
  assert.ok(readFileSync(join(dir, "outputs"), "utf8").startsWith("home=" + dir));
  return result;
}

test("discover inactive public repositories without assuming an upload succeeded", (t) => {
  const repo = '{"name":"project","author":{"service":"github","username":"org"},"active":false}';
  const result = discover(t, repo);
  assert.match(result.stderr, /api\/v2\/github\/org\/repos\/project\//);
  assert.match(result.stdout, /recognizes org\/project/);
  assert.doesNotMatch(result.stdout, /HTTP|DEBUG/);
  assert.match(discover(t, repo.replace("project", "other")).stdout, /::notice/);
  assert.match(discover(t, "unavailable").stdout, /::notice/);
  assert.doesNotMatch(discover(t, "", "private").stderr, /api\.codecov\.io/);
});
