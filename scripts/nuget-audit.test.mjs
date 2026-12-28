import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";

const clean = {
  version: 1,
  parameters: "--vulnerable --include-transitive",
  sources: ["https://api.nuget.org/v3/index.json"],
  projects: [{ path: "example.csproj" }],
};
function check(input) {
  return spawnSync("jq", ["-e", "-f", "scripts/check-nuget-audit.jq"], {
    input: JSON.stringify(input),
  }).status;
}

test("NuGet audit requires a complete transitive report even on exit zero", () => {
  assert.equal(check(clean), 0);
  for (const changes of [
    { projects: [] },
    { sources: [] },
    { logs: [{ level: "error" }] },
    { parameters: "--vulnerable" },
  ]) assert.notEqual(check({ ...clean, ...changes }), 0);
  for (const key of ["topLevelPackages", "transitivePackages"]) {
    const report = structuredClone(clean);
    report.projects[0].frameworks = [{ [key]: [{ vulnerabilities: [{ severity: "High" }] }] }];
    assert.notEqual(check(report), 0);
  }
});
