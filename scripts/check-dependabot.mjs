// Follow the Python pipeline template's age and repeated-rebase limits.
// A successful updater run can defer all new versions behind a stuck PR.
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

export function stuckPulls(pages, now = Date.now()) {
  if (!Array.isArray(pages) || !pages.length || !pages.every(Array.isArray))
    throw new Error("Invalid pull request pages");
  const stuck = [];
  for (const pull of pages.flat()) {
    if (!pull?.user?.login || !Number.isInteger(pull.number))
      throw new Error("Incomplete pull request");
    if (pull.user.login !== "dependabot[bot]") continue;
    const age = (now - Date.parse(pull.created_at)) / 86400000;
    if (!Number.isFinite(age)) throw new Error("Invalid PR timestamp");
    const banners = (pull.body ?? "").split("Dependabot is rebasing this PR").length - 1;
    if (age > 14 || banners > 2)
      stuck.push({ number: pull.number, days: Math.floor(age), banners });
  }
  return stuck;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const repo = process.env.GITHUB_REPOSITORY;
  const pages = execFileSync("gh", [
    "api", "--paginate", "--slurp", `repos/${repo}/pulls?state=open&per_page=100`,
  ], { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 });
  const stuck = stuckPulls(JSON.parse(pages));
  for (const { number, days, banners } of stuck) {
    console.log(`::error::https://github.com/${repo}/pull/${number} has been open for ${days} days with ${banners} rebase banners. Review and merge the current update or close the superseded PR so Dependabot can proceed.`);
  }
  console.log(`Found ${stuck.length} Dependabot PRs over 14 days old or with more than two rebase banners.`);
  process.exitCode = Number(stuck.length > 0);
}
