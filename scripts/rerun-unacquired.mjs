// Adapted from link-foundation/js-ai-driven-development-pipeline-template.
// Only the default branch runs this script. Never execute the triggering ref.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const MAX_ATTEMPTS = 3;
const PASSED = new Set(["success", "skipped", "neutral"]);

function neverStarted(job) {
  return (
    (job?.conclusion === "cancelled" || job?.conclusion === "failure") &&
    job.runner_name === "" &&
    Array.isArray(job.steps) &&
    job.steps.length === 0
  );
}

// Cancellation alone is ambiguous. Only trust GitHub's check-run message.
export function isUnacquired(job) {
  return (
    neverStarted(job) &&
    Array.isArray(job.annotations) &&
    job.annotations.some(
      ({ message }) =>
        typeof message === "string" &&
        /^The job was not acquired by Runner of type hosted even after multiple attempts\.?$/i.test(
          message.trim(),
        ),
    )
  );
}

// The Rust guard deliberately fails when a cancelled test blocks publication.
// A checkout error or any other failed step in that job must still block retries.
function dependentDiagnostic(job) {
  const failed = job.steps?.filter((step) => step.conclusion === "failure");
  if (job.name === "Pipeline Status") {
    return (
      job.conclusion === "failure" &&
      failed?.length === 1 &&
      failed[0].name === "Require successful checks" &&
      job.annotations?.some(({ title }) => title === "Pipeline incomplete")
    );
  }
  return (
    job.name === "Release Pending Check" &&
    job.conclusion === "failure" &&
    failed?.length === 1 &&
    failed[0].name ===
      "Fail with instructions when changelog fragments are unreleased" &&
    job.annotations?.some(({ title }) => title === "Rust release pending")
  );
}

async function confirmAcquisitionFailures(request, repository, jobs) {
  const results = jobs.map((job) => ({ ...job }));
  for (const job of results.filter(
    (j) =>
      neverStarted(j) ||
      (["Release Pending Check", "Pipeline Status"].includes(j.name) &&
        j.conclusion === "failure"),
  )) {
    const id = job.check_run_url?.match(/\/check-runs\/(\d+)$/)?.[1];
    job.annotations = [];
    if (!id) {
      continue;
    }
    for (let page = 1; ; page++) {
      const annotations = await request(
        "GET",
        `/repos/${repository}/check-runs/${id}/annotations?per_page=100&page=${page}`,
      );
      if (!Array.isArray(annotations))
        throw new Error("Invalid check annotations");
      job.annotations.push(...annotations);
      if (
        annotations.length < 100 ||
        isUnacquired(job) ||
        dependentDiagnostic(job)
      ) {
        break;
      }
    }
  }
  return results;
}

/**
 * Split the failed jobs of one attempt.
 * @returns {{unacquired: string[], failed: string[]}} `failed` are the jobs
 *   that block rerunning, including unrelated cancellations.
 */
export function classifyJobs(jobs) {
  const unacquired = [];
  const failed = [];
  for (const job of jobs) {
    if (isUnacquired(job)) {
      unacquired.push(job.name);
    } else if (!PASSED.has(job.conclusion) && !dependentDiagnostic(job)) {
      failed.push(job.name);
    }
  }
  return { unacquired, failed };
}

/** Every job of one run attempt, following pagination. */
export async function listJobs(request, { repository, runId, attempt }) {
  const jobs = [];
  for (let page = 1; ; page++) {
    const body = await request(
      "GET",
      `/repos/${repository}/actions/runs/${runId}/attempts/${attempt}/jobs?per_page=100&page=${page}`,
    );
    const batch = body?.jobs;
    if (!Array.isArray(batch)) throw new Error("Invalid workflow jobs");

    jobs.push(...batch);
    if (batch.length < 100 || jobs.length >= body.total_count) {
      if (jobs.length < body.total_count)
        throw new Error("Incomplete workflow jobs");
      return jobs;
    }
  }
}

/** Why the run must be left alone, or '' when it can be rerun. */
async function reasonToSkip(request, repository, run, maxAttempts) {
  if (run.conclusion !== "failure") {
    return `the run concluded ${run.conclusion}, not failure`;
  }
  if (run.run_attempt >= maxAttempts) {
    return `attempt ${run.run_attempt} reached the limit of ${maxAttempts}`;
  }
  const current = await request(
    "GET",
    `/repos/${repository}/actions/runs/${run.id}`,
  );
  if (current.status !== "completed" || current.run_attempt > run.run_attempt) {
    return `the run was already rerun (attempt ${current.run_attempt}, ${current.status})`;
  }
  if (!run.head_branch || !run.workflow_id) {
    return "";
  }
  const query = new URLSearchParams({
    branch: run.head_branch,
    event: run.event,
    per_page: "1",
  });
  const { workflow_runs: latest = [] } = await request(
    "GET",
    `/repos/${repository}/actions/workflows/${run.workflow_id}/runs?${query}`,
  );
  if (latest[0] && latest[0].id > run.id) {
    return `newer run ${latest[0].id} of ${run.head_branch} supersedes it`;
  }
  return "";
}

/**
 * Decide on and perform the rerun of one completed run.
 * @returns {Promise<{action: 'rerun'|'skip', reason: string, unacquired: string[], failed: string[]}>}
 */
export async function rerunUnacquired({
  request,
  repository,
  run,
  maxAttempts = MAX_ATTEMPTS,
  log = console.log,
}) {
  const label = `${run.name ?? "workflow"} run ${run.id} attempt ${run.run_attempt}`;
  let reason = await reasonToSkip(request, repository, run, maxAttempts);
  let unacquired = [];
  let failed = [];
  if (!reason) {
    const jobs = await listJobs(request, {
      repository,
      runId: run.id,
      attempt: run.run_attempt,
    });
    const checked = await confirmAcquisitionFailures(request, repository, jobs);
    ({ unacquired, failed } = classifyJobs(checked));
    if (unacquired.length === 0) {
      reason = "no confirmed hosted runner acquisition failure";
    } else if (failed.length > 0) {
      reason = `${failed.join(", ")} failed or was cancelled for another reason`;
    }
  }
  if (unacquired.length > 0) {
    log(
      `Hosted runner not acquired. ${label}: ${unacquired.join(", ")}. GitHub could not provide a runner; no code ran.`,
    );
  }
  if (reason) {
    log(`Not rerunning ${label}: ${reason}.`);
    return { action: "skip", reason, unacquired, failed };
  }
  await request(
    "POST",
    `/repos/${repository}/actions/runs/${run.id}/rerun-failed-jobs`,
  );
  log(
    `Reran the failed jobs of ${label} (${unacquired.join(", ")} and their dependents).`,
  );
  return { action: "rerun", reason: "", unacquired, failed };
}

function github(method, path) {
  const body = execFileSync("gh", ["api", "--method", method, path], {
    encoding: "utf8",
    maxBuffer: 8 * 1024 * 1024,
  });
  return body && JSON.parse(body);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
  await rerunUnacquired({
    request: github,
    repository: process.env.GITHUB_REPOSITORY,
    run: event.workflow_run,
  });
}
