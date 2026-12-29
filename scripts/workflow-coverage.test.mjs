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
    for (const job of jobs) {
      const minutes = Number(job.match(/^    timeout-minutes: (\d+)$/m)?.[1]);
      assert.ok(minutes > 0 && minutes <= 30, job.split(":")[0]);
    }
    if (file !== "rerun-unacquired.yml") assert.match(workflow, /ready_for_review/);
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
      language === "csharp" ? /vars\.NUGET_USER/ : /ACTIONS_ID_TOKEN_REQUEST_URL/,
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

test("NuGet checks compatibility against the selected feed before running the consumer", () => {
  const script = read("../../csharp/scripts/check-consumer.sh");
  assert.doesNotMatch(script, /dotnet add package .*--no-restore/);
  assert.match(script, /export NUGET_HTTP_CACHE_PATH="\$consumer\//);
  assert.match(
    script,
    /<packageSourceMapping>[\s\S]*dotnet add package Lino.Objects.Codec --version "\[\$version\]"[\s\S]*cmp [\s\S]*dotnet run --no-restore/,
  );
});

test("both NuGet releases use only the policy-bound OIDC credential", () => {
  const workflow = read("csharp.yml");
  assert.doesNotMatch(workflow, /secrets\.NUGET_API_KEY|--skip-duplicate/);
  const jobs = workflow.split(/^  (?=[\w-]+:$)/m);
  for (const name of ["auto-release", "manual-release"]) {
    const job = jobs.find((item) => item.startsWith(name + ":"));
    assert.match(job, /id-token: write/);
    assert.doesNotMatch(job, /^    environment:/m);
    assert.match(job, /uses: NuGet\/login@[a-f0-9]{40}/);
    assert.match(job, /user: \$\{\{ vars\.NUGET_USER \}\}/);
    assert.match(job, /steps\.login\.outputs\.NUGET_API_KEY/);
    assert.match(job, /prepare_nuget.py[\s\S]*NuGet\/login@[\s\S]*dotnet nuget push[\s\S]*wait-for-registry.mjs[\s\S]*check-consumer.sh[\s\S]*create-github-release.mjs/);
  }
});

for (const language of ["js", "rust", "python", "csharp"]) {
  test(`${language} automatic checks avoid the unacquired ARM pool`, () => {
    assert.match(
      read(language + ".yml"),
      /github.event_name == 'workflow_dispatch' && github.run_attempt == 1 && 'macos-26' \|\| 'macos-26-intel'/,
    );
  });
}

for (const language of ["python", "csharp"]) {
  test(`${language} uses OIDC without a static token only in a trusted upload job`, () => {
    const workflow = read(language + ".yml");
    const job = (name) => workflow.split(/^  (?=[\w-]+:$)/m).find((item) => item.startsWith(name + ":"));
    const upload = job("coverage");
    assert.ok(upload);
    assert.match(upload, /github.ref == 'refs\/heads\/main'/);
    assert.match(upload, /needs.test.result == 'success'/);
    assert.match(upload, /id-token: write/);
    assert.ok(upload.includes("uses: ./.github/actions/download-artifact"));
    assert.match(upload, /use_oidc: \$\{\{ secrets.CODECOV_TOKEN == '' \}\}/);
    assert.match(upload, /fail_ci_if_error: true/);
    assert.doesNotMatch(job("test"), /id-token: write|::error::Set CODECOV_TOKEN/);
    assert.match(job("build"), /needs.coverage.result == 'success'/);
  });
}

test("all coverage and package downloads verify the raw archive before extraction", () => {
  for (const language of ["python", "csharp"]) {
    const workflow = read(language + ".yml");
    assert.equal(workflow.includes("actions/download-artifact@"), false);
    assert.equal(workflow.match(/uses: \.\/\.github\/actions\/download-artifact/g).length, language === "python" ? 4 : 3);
    assert.match(workflow, /cmp .*reports/);
  }
  const action = read("../actions/download-artifact/action.yml");
  assert.match(action, /NODE_OPTIONS: --throw-deprecation/);
  assert.match(action, /skip-decompress: true/);
  assert.match(action, /digest-mismatch: error/);
});

for (const language of ["python", "csharp"]) {
  test(`${language} discovers the public repository before the first Codecov upload`, () => {
    const workflow = read(language + ".yml");
    assert.equal(workflow.match(/run: bash scripts\/prepare-codecov\.sh/g)?.length, 2);
    assert.equal(workflow.match(/slug: \$\{\{ github.repository \}\}/g)?.length, 2);
    assert.match(workflow, /failure\(\).*steps.upload.outcome == 'failure'/);
  });
}

for (const lang of ["js", "python", "rust", "csharp"]) {
  test(`${lang} validates lockfile-only PRs and rejects skipped checks`, () => {
    const workflow = read(lang + ".yml");
    assert.ok(workflow.includes(`- '${lang}/**'`));
    assert.equal(workflow.includes("needs.detect-changes.outputs.workflow-changed"), false);
    const status = workflow.split("\n  pipeline-status:")[1];
    for (const name of ["lint", "test", lang === "js" ? "consumer-install" : "build"])
      assert.ok(status.includes(`needs.${name}.result == 'success'`), name);
    assert.ok(status.includes('[[ "$CHECKS" != true ]]'));
  });
}

for (const lang of ["js", "python", "rust", "csharp"]) {
  test(`${lang} manual checks can run without release credentials or publishing`, () => {
    const workflow = read(lang + ".yml");
    assert.match(workflow, /checks_only:\n[^\n]+\n +type: boolean\n +default: false/);
    const jobs = workflow.split(/^  (?=[\w-]+:$)/m);
    for (const job of jobs) {
      const condition = job.split("    steps:")[0];
      if (/^(release-preflight|coverage|instant-release|changeset-pr|changelog-pr|manual-release|publish-current):/.test(job))
        assert.match(condition, /!inputs\.checks_only/, job.split("\n")[0]);
      if (job.startsWith("build:"))
        assert.match(condition, /inputs\.checks_only \|\| needs\.release-preflight/);
    }
  });
}
