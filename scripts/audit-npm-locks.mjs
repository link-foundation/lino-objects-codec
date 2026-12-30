#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const UPSTREAM = [
  "https://github.com/npm/cli/issues/10299",
  "https://github.com/npm/cli/issues/10401",
  "https://github.com/npm/cli/issues/10575",
];
const advisory = (id) => `https://github.com/advisories/${id}`;
/**
 * The exact copies bundled inside the official npm 12.2.3 tarball, and every
 * advisory recorded against them. npm 12.2.3 is the latest CLI, and no newer
 * bundle ships patched glob/minimatch (npm/cli#10299) or tar 8 (npm/cli#10401).
 */
export const BUNDLED = new Map([
  [
    "postcss-selector-parser",
    {
      version: "7.1.6",
      advisories: new Map([
        [advisory("GHSA-67xj-gfww-g738"), "moderate"],
      ]),
    },
  ],
  [
    "promzard",
    {
      version: "4.0.0",
      advisories: new Map([
        [advisory("GHSA-fc4x-77cm-c82f"), "high"],
      ]),
    },
  ],
  [
    "glob",
    {
      version: "13.0.6",
      advisories: new Map([
        [advisory("GHSA-3g3m-2fjr-6pw4"), "moderate"],
        [advisory("GHSA-qxr8-q827-836c"), "moderate"],
        [advisory("GHSA-ph72-6qx5-m2gq"), "moderate"],
      ]),
    },
  ],
  [
    "minimatch",
    {
      version: "10.2.5",
      advisories: new Map([
        [advisory("GHSA-g3hv-75wg-m249"), "moderate"],
        [advisory("GHSA-c859-jr93-m5j4"), "moderate"],
      ]),
    },
  ],
  [
    "tar",
    {
      version: "7.5.22",
      advisories: new Map([
        [advisory("GHSA-25mm-r35j-6hgm"), "high"],
        [advisory("GHSA-mhqm-9wj8-w7r4"), "high"],
        [advisory("GHSA-jmj2-9c5q-vw73"), "high"],
        [advisory("GHSA-hqgx-p3r3-2cfg"), "high"],
        [advisory("GHSA-gvrf-jx37-rjv5"), "high"],
        [advisory("GHSA-6wwr-g865-f46r"), "high"],
        [advisory("GHSA-4pf9-5fpx-xmr6"), "high"],
        [advisory("GHSA-3wwj-8j6r-q339"), "high"],
        [advisory("GHSA-98v3-7xjr-fg83"), "high"],
        [advisory("GHSA-wpwg-r92p-fjjh"), "high"],
        [advisory("GHSA-rgjp-p5j7-w36x"), "high"],
        [advisory("GHSA-qv2w-fc3h-pm27"), "high"],
        [advisory("GHSA-p96f-8xj2-g85p"), "moderate"],
        [advisory("GHSA-mpg7-vg3p-wc3m"), "high"],
        [advisory("GHSA-ffhw-4r4q-5cwv"), "high"],
        [advisory("GHSA-7c32-79xj-j3jp"), "high"],
        [advisory("GHSA-72fp-85cc-g945"), "high"],
        [advisory("GHSA-ph3c-p786-j4rp"), "high"],
        [advisory("GHSA-xm6h-2993-3ch9"), "high"],
        [advisory("GHSA-9hmx-4f52-v64x"), "high"],
        [advisory("GHSA-5qxq-cgm8-6j7r"), "high"],
        [advisory("GHSA-343g-5v7x-x325"), "high"],
        [advisory("GHSA-9239-v992-p74f"), "high"],
        [advisory("GHSA-hjrx-998g-jwmr"), "low"],
        [advisory("GHSA-9pfw-68pj-348w"), "low"],
        [advisory("GHSA-2h56-6pjq-xv8m"), "low"],
        [advisory("GHSA-5vw7-xqq4-x9hg"), "moderate"],
        [advisory("GHSA-5mp5-f8vr-fwgg"), "moderate"],
        [advisory("GHSA-qm2x-gh7j-rqqf"), "moderate"],
        [advisory("GHSA-8282-h5g3-523j"), "moderate"],
        [advisory("GHSA-844h-fxvq-x544"), "moderate"],
        [advisory("GHSA-p4w4-63wp-74wq"), "moderate"],
        [advisory("GHSA-fv35-hr65-fh5c"), "moderate"],
        [advisory("GHSA-q375-c72j-q2hj"), "low"],
      ]),
    },
  ],
]);
const ADVISORIES = [...BUNDLED.values()].flatMap((entry) => [
  ...entry.advisories.keys(),
]);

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
      !["moderate", "high"].includes(finding.severity) ||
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
        if (!via || via.name !== name || !via.severity ||
            BUNDLED.get(name)?.advisories.get(via.url) !== via.severity)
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
