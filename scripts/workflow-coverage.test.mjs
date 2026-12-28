import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const directory = new URL("../.github/workflows/", import.meta.url);
const read = (file) => readFileSync(new URL(file, directory), "utf8");
const retry = read("rerun-unacquired.yml");

for (const file of readdirSync(directory).filter((name) =>
  name.endsWith(".yml"),
)) {
  const workflow = read(file);
  const name = workflow.match(/^name: (.+)$/m)[1];
  test(`${name} has bounded jobs, recovery and complete status coverage`, () => {
    const jobs = workflow
      .split(/^jobs:$/m)[1]
      .split(/^  (?=[\w-]+:$)/m)
      .slice(1);
    assert.ok(jobs.length);
    for (const job of jobs) assert.match(job, /^    timeout-minutes: \d+$/m);
    assert.match(workflow, /GIT_CONFIG_KEY_0: init.defaultBranch/);
    assert.equal(
      retry.includes(`- "${name}"`),
      file !== "rerun-unacquired.yml",
    );
    if (jobs.length === 1) return;
    const status = jobs.pop();
    assert.match(status, /^pipeline-status:/);
    const needs = status.match(/^    needs: \[(.+)\]$/m)[1].split(", ");
    assert.deepEqual(needs.sort(), jobs.map((job) => job.split(":")[0]).sort());
    assert.match(status, /toJSON\(needs\.\*\.result\)/);
    assert.match(status, /if: \$\{\{ !cancelled\(\) \}\}/);
  });
}

for (const language of ["csharp", "python"]) {
  test(`${language} retains validated coverage and requires authorized uploads to succeed`, () => {
    const workflow = read(`${language}.yml`);
    assert.ok(
      workflow.includes(
        language === "csharp"
          ? "csharp/TestResults/*.cobertura.xml"
          : "python/coverage.xml",
      ),
    );
    assert.match(workflow, /find\("\.\/\/line"\)/);
    assert.match(workflow, /if: steps.coverage.outputs.authorized == 'true'/);
    assert.match(workflow, /fail_ci_if_error: true/);
    assert.match(workflow, /disable_search: true/);
    assert.equal(workflow.match(/if-no-files-found: error/g)?.length, 2);
  });
}

for (const language of ["js", "rust", "python", "csharp"]) {
  test(`${language} release jobs require credential preflight without checking out PR code`, () => {
    const workflow = read(`${language}.yml`);
    const jobs = workflow.split(/^  (?=[\w-]+:$)/m);
    const check = jobs.find((job) => job.startsWith("release-preflight:"));
    assert.doesNotMatch(check, /uses: .*checkout|pull_request/);
    assert.match(
      check,
      language === "csharp" ? /NUGET_API_KEY/ : /ACTIONS_ID_TOKEN_REQUEST_URL/,
    );
    const writers = jobs.filter((job) =>
      /^(?:instant-release|release|auto-release|manual-release|publish-current):/.test(
        job,
      ),
    );
    assert.ok(writers.length >= 2);
    for (const job of writers) {
      assert.match(job, /needs: \[release-preflight,/);
      assert.match(job, /needs.release-preflight.result == 'success'/);
    }
  });
}
