#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const UPSTREAM = [
  "https://github.com/npm/cli/issues/10299",
  "https://github.com/npm/cli/issues/10404",
  "https://github.com/npm/cli/issues/10575",
];
const advisory = (id) => `https://github.com/advisories/${id}`;
/**
 * The exact copies bundled inside the official npm 12.2.3 tarball, and every
 * advisory recorded against them. npm 12.2.3 is the latest CLI, and no newer
 * bundle ships patched glob/minimatch (npm/cli#10299) or tar 8 (npm/cli#10404).
 */
export const BUNDLED = new Map([
  [
    "postcss-selector-parser",
    {
      version: "7.1.6",
      advisories: ["GHSA-67xj-gfww-g738"],
    },
  ],
  [
    "promzard",
    {
      version: "4.0.0",
      advisories: ["GHSA-fc4x-77cm-c82f"],
    },
  ],
  [
    "glob",
    {
      version: "13.0.6",
      advisories: ["GHSA-3g3m-2fjr-6pw4", "GHSA-qxr8-q827-836c"],
    },
  ],
  [
    "minimatch",
    {
      version: "10.2.5",
      advisories: ["GHSA-g3hv-75wg-m249", "GHSA-c859-jr93-m5j4"],
    },
  ],
  [
    "tar",
    {
      version: "7.5.22",
      advisories: [
        "GHSA-25mm-r35j-6hgm",
        "GHSA-mhqm-9wj8-w7r4",
        "GHSA-jmj2-9c5q-vw73",
        "GHSA-hqgx-p3r3-2cfg",
        "GHSA-gvrf-jx37-rjv5",
        "GHSA-6wwr-g865-f46r",
        "GHSA-4pf9-5fpx-xmr6",
        "GHSA-3wwj-8j6r-q339",
        "GHSA-98v3-7xjr-fg83",
        "GHSA-wpwg-r92p-fjjh",
        "GHSA-rgjp-p5j7-w36x",
        "GHSA-qv2w-fc3h-pm27",
        "GHSA-p96f-8xj2-g85p",
        "GHSA-mpg7-vg3p-wc3m",
        "GHSA-ffhw-4r4q-5cwv",
        "GHSA-7c32-79xj-j3jp",
        "GHSA-72fp-85cc-g945",
        "GHSA-ph3c-p786-j4rp",
        "GHSA-xm6h-2993-3ch9",
        "GHSA-9hmx-4f52-v64x",
        "GHSA-9239-v992-p74f",
        "GHSA-5qxq-cgm8-6j7r",
        "GHSA-343g-5v7x-x325",
      ],
    },
  ],
]);
for (const entry of BUNDLED.values())
  entry.advisories = new Set(entry.advisories.map(advisory));
const ADVISORIES = [...BUNDLED.values()].flatMap((entry) => [
  ...entry.advisories,
]);
/** npm audit severities the deferral tolerates; critical always fails. */
const DEFERRABLE_SEVERITIES = new Set(["moderate", "high"]);

export const MANUAL_ACTION = `npm maintainers must publish a CLI with patched bundled glob, minimatch, postcss-selector-parser, promzard and tar (${UPSTREAM.join(", ")}). A repository maintainer must then update npm in package.json, js/package.json devEngines (read by js/scripts/npm-version-helpers.mjs) and package-lock.json, remove this temporary deferral, and re-run Security. No repository secret or permission can repair the published bundle.`;

// Both committed locks have dependencies. An empty tree (e.g. dev packages
// omitted) or conflicting severity totals are not evidence of a clean audit.
function completeReport(report) {
  const counts = report.metadata?.vulnerabilities;
  const total = report.metadata?.dependencies?.total;
  const findings = report.vulnerabilities;
  if (
    report.error ||
    report.auditReportVersion !== 2 ||
    !Number.isInteger(total) || total <= 0 ||
    !findings || typeof findings !== "object" || Array.isArray(findings)
  ) return false;
  const expected = { info: 0, low: 0, moderate: 0, high: 0, critical: 0 };
  for (const finding of Object.values(findings)) {
    if (!Object.hasOwn(expected, finding?.severity)) return false;
    expected[finding.severity]++;
  }
  return counts?.total === Object.keys(findings).length &&
    Object.entries(expected).every(([key, value]) => counts[key] === value);
}

/** Only the recorded advisories in the exact official npm bundle qualify. */
export function isKnownNpmBundleReport(report, lock) {
  const npm = lock?.packages?.["node_modules/npm"];
  if (
    npm?.version !== "12.2.3" ||
    npm.integrity !== "sha512-ovmNRRe76Jvcp1E6iOePQ6H9Zr4XMOrqgfaeGNhtRvP3XSl2Lo/a9C1N5/jRlLLrsqCem/omgGdZHpZ5a6yn1Q==" ||
    npm.resolved !== "https://registry.npmjs.org/npm/-/npm-12.2.3.tgz"
  )
    return false;
  for (const [name, { version }] of BUNDLED) {
    const entry = lock.packages[`node_modules/npm/node_modules/${name}`];
    if (entry?.version !== version || entry.inBundle !== true) return false;
  }
  if (!completeReport(report)) return false;
  const findings = Object.values(report.vulnerabilities);
  const seen = new Set();
  for (const [name, finding] of Object.entries(report.vulnerabilities)) {
    if (
      !finding ||
      finding.name !== name ||
      !DEFERRABLE_SEVERITIES.has(finding.severity) ||
      !Array.isArray(finding.nodes) ||
      !Array.isArray(finding.via) ||
      !finding.nodes?.length ||
      !finding.via?.length
    )
      return false;
    if (
      !finding.nodes.every(
        (path) =>
          typeof path === "string" &&
          (name === "npm"
            ? path === "node_modules/npm"
            : path.startsWith("node_modules/npm/node_modules/") &&
              path.endsWith(`/node_modules/${name}`) &&
              lock.packages[path]?.inBundle === true) &&
          lock.packages[path],
      )
    )
      return false;
    for (const via of finding.via) {
      if (typeof via === "string") {
        if (!Object.hasOwn(report.vulnerabilities, via)) return false;
      } else {
        if (!via || !DEFERRABLE_SEVERITIES.has(via.severity) ||
            !BUNDLED.get(via.name)?.advisories.has(via.url))
          return false;
        const expected = `node_modules/npm/node_modules/${via.name}`;
        if (!finding.nodes.every((path) => path === expected)) return false;
        seen.add(via.url);
      }
    }
  }
  // Every propagated finding must lead to an actual advisory. A cycle of
  // references alone is malformed evidence, even inside the official bundle.
  const proven = new Set();
  let previous;
  do {
    previous = proven.size;
    for (const { name, via } of findings) {
      if (via.some((entry) => typeof entry !== "string" || proven.has(entry)))
        proven.add(name);
    }
  } while (proven.size > previous);
  return proven.size === findings.length && seen.size === ADVISORIES.length;
}

/** Audit both trees even if one fails. Registry/CLI errors always fail closed. */
export function auditNpmLocks({
  eventName = process.env.GITHUB_EVENT_NAME,
  root = ROOT,
  run = (cwd) =>
    spawnSync(
      process.execPath,
      [
        join(ROOT, "node_modules/npm/bin/npm-cli.js"),
        "audit",
        "--audit-level=low",
        "--package-lock-only",
        "--include=dev",
        "--json",
      ],
      { cwd, encoding: "utf8" },
    ),
  readLock = (path) => JSON.parse(readFileSync(path, "utf8")),
  log = console.log,
  summary = process.env.GITHUB_STEP_SUMMARY,
} = {}) {
  let failed = false;
  for (const relative of ["package-lock.json", "js/package-lock.json"]) {
    const lockPath = join(root, relative);
    const result = run(dirname(lockPath));
    log(`Audit ${relative}`);
    if (result.stdout) log(result.stdout);
    if (result.stderr) log(result.stderr);
    let report;
    try {
      report = JSON.parse(result.stdout);
      if (!completeReport(report))
        throw new Error("Incomplete npm audit report");
    } catch {
      log(
        `::error::${relative}: npm audit did not return a complete advisory report.`,
      );
      failed = true;
      continue;
    }
    if (
      !result.error &&
      result.status === 0 &&
      report.metadata.vulnerabilities.total === 0 &&
      Object.keys(report.vulnerabilities).length === 0
    )
      continue;
    let knownBundle = false;
    try {
      knownBundle =
        !result.error &&
        result.status === 1 &&
        relative === "package-lock.json" &&
        isKnownNpmBundleReport(report, readLock(lockPath));
    } catch {
      // An unreadable/malformed lock cannot qualify; still audit the next tree.
    }
    if (knownBundle && eventName === "pull_request") {
      const message = `PR-only deferral: npm 12.2.3's bundled ${[...BUNDLED.keys()].join(", ")} advisories remain UNRESOLVED. Skipping enforcement only for these ${ADVISORIES.length} recorded upstream advisories and their npm-internal propagation. ${MANUAL_ACTION}`;
      log(`::notice::${message}`);
      if (summary)
        appendFileSync(summary, `\n${message}\n\n${ADVISORIES.join("\n\n")}\n`);
    } else {
      log(
        `::error::${relative}: ${knownBundle ? MANUAL_ACTION : "Resolve every advisory or audit error. Only the recorded npm 12.2.3 bundle advisories may be deferred on pull_request events."}`,
      );
      failed = true;
    }
  }
  return failed ? 1 : 0;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  process.exitCode = auditNpmLocks();
}
