import { test } from "node:test";
import assert from "node:assert/strict";
import { rerunUnacquired } from "./rerun-unacquired.mjs";

const missed = {
  conclusion: "cancelled",
  runner_name: "",
  steps: [],
  name: "Test (Python 3.15 on macos-26)",
  check_run_url: "/check-runs/42",
};
const message =
  "The job was not acquired by Runner of type hosted even after multiple attempts";

async function replay({
  jobs = [missed],
  annotation = message,
  attempt = 1,
  latest = 9,
} = {}) {
  const posts = [];
  await rerunUnacquired({
    repository: "owner/repo",
    run: {
      id: 9,
      run_attempt: attempt,
      conclusion: "failure",
      workflow_id: 2,
      head_branch: "main",
      event: "push",
    },
    log() {},
    request(method, path) {
      if (method === "POST") return posts.push(path);
      if (path.includes("/44/annotations"))
        return [{ title: "Pipeline incomplete" }];
      if (path.includes("/43/annotations"))
        return [{ title: "Rust release pending" }];
      if (path.includes("/annotations")) return [{ message: annotation }];
      if (path.includes("/jobs")) return { jobs };
      if (path.includes("/workflows"))
        return { workflow_runs: [{ id: latest }] };
      return { status: "completed", run_attempt: attempt };
    },
  });
  return posts;
}

test("retry confirmed unacquired jobs and their dependents only", async () => {
  assert.deepEqual(
    await replay({ jobs: [missed, { conclusion: "skipped" }] }),
    ["/repos/owner/repo/actions/runs/9/rerun-failed-jobs"],
  );
});

test("never retry real failures, ambiguous cancellations, superseded or exhausted runs", async () => {
  for (const options of [
    { jobs: [missed, { conclusion: "failure", steps: [{}] }] },
    { jobs: [{ ...missed, runner_name: "hosted" }] },
    { annotation: "Cancelled by user" },
    { latest: 10 },
    { attempt: 3 },
  ])
    assert.deepEqual(await replay(options), []);
});

test("the dependent Rust release guard does not prevent infrastructure recovery", async () => {
  const guard = {
    name: "Release Pending Check",
    conclusion: "failure",
    check_run_url: "/check-runs/43",
    steps: [
      {
        name: "Fail with instructions when changelog fragments are unreleased",
        conclusion: "failure",
      },
    ],
  };
  assert.equal((await replay({ jobs: [missed, guard] })).length, 1);
  assert.deepEqual(await replay({ jobs: [guard] }), []);
  guard.steps[0].name = "Checkout";
  assert.deepEqual(await replay({ jobs: [missed, guard] }), []);
});

test("only the expected downstream status failure can accompany a retry", async () => {
  const gate = {
    name: "Pipeline Status",
    conclusion: "failure",
    check_run_url: "/check-runs/44",
    steps: [{ name: "Require successful checks", conclusion: "failure" }],
  };
  assert.equal((await replay({ jobs: [missed, gate] })).length, 1);
  assert.deepEqual(await replay({ jobs: [gate] }), []);
  gate.check_run_url = "/check-runs/55";
  assert.deepEqual(await replay({ jobs: [missed, gate] }), []);
});
