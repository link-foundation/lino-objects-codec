import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

// npm outdated exits 1 for both stale dependencies and registry errors.
// Only a well-formed outdated report qualifies for advisory mode.
export function checkLocks(run, mode, log = console.log) {
  let failed = false;
  for (const directory of [".", "js"]) {
    const result = run(directory);
    let entries;
    try {
      const report = JSON.parse(result.stdout);
      if (report && typeof report === "object" && !Array.isArray(report))
        entries = Object.entries(report);
    } catch {
      // The diagnostic below covers missing and malformed output.
    }
    if (
      result.error ||
      !entries ||
      result.status !== (entries.length ? 1 : 0) ||
      entries.some(([, value]) =>
        [value?.current, value?.wanted, value?.latest].some(
          (version) => typeof version !== "string" || !version.trim(),
        ),
      )
    ) {
      log(
        `::error::Cannot verify ${directory}/package-lock.json with npm outdated`,
      );
      failed = true;
      continue;
    }
    for (const [name, value] of entries) {
      const advisory = mode === "report";
      log(
        `::${advisory ? "warning" : "error"}::${directory}/package-lock.json has stale ${name} (${value.current} to ${value.latest}). Update the manifest and lock.`,
      );
      if (!advisory) failed = true;
    }
  }
  return Number(failed);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  process.exitCode = checkLocks(
    (cwd) =>
      spawnSync("npm", ["outdated", "--json"], {
        cwd,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "inherit"],
      }),
    process.env.FRESHNESS_MODE,
  );
}
