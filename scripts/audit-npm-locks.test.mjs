import { test } from "node:test";
import assert from "node:assert/strict";
import {
  auditNpmLocks,
  BUNDLED,
  isKnownNpmBundleReport,
  MANUAL_ACTION,
} from "./audit-npm-locks.mjs";

function fixture() {
  const packages = {
    "node_modules/npm": {
      version: "12.2.3",
      integrity: "sha512-ovmNRRe76Jvcp1E6iOePQ6H9Zr4XMOrqgfaeGNhtRvP3XSl2Lo/a9C1N5/jRlLLrsqCem/omgGdZHpZ5a6yn1Q==",
      resolved: "https://registry.npmjs.org/npm/-/npm-12.2.3.tgz",
    },
  };
  const vulnerabilities = {};
  for (const [name, { version, advisories }] of BUNDLED) {
    const path = `node_modules/npm/node_modules/${name}`;
    packages[path] = { version, inBundle: true };
    vulnerabilities[name] = {
      name,
      severity: name === "tar" ? "high" : "moderate",
      nodes: [path],
      via: [...advisories].map(([url, severity]) => ({ name, url, severity })),
    };
  }
  vulnerabilities.npm = {
    name: "npm",
    severity: "high",
    nodes: ["node_modules/npm"],
    via: [...BUNDLED.keys()],
  };
  return {
    lock: { packages },
    report: {
      auditReportVersion: 2,
      vulnerabilities,
      metadata: {
        dependencies: { total: BUNDLED.size + 1 },
        vulnerabilities: { info: 0, low: 0, moderate: BUNDLED.size - 1, high: 2, critical: 0, total: BUNDLED.size + 1 },
      },
    },
  };
}

const clean = {
  auditReportVersion: 2,
  vulnerabilities: {},
  metadata: {
    dependencies: { total: 2 },
    vulnerabilities: { info: 0, low: 0, moderate: 0, high: 0, critical: 0, total: 0 },
  },
};
const response = (report, status = 1) => ({
  status,
  stdout: JSON.stringify(report),
});

function check(eventName, results, lock = fixture().lock) {
  const messages = [];
  let calls = 0;
  const status = auditNpmLocks({
    // Undefined represents an unset event, regardless of the CI test host.
    eventName: eventName ?? "",
    run: () => results[calls++],
    readLock: () => lock,
    log: (text) => messages.push(text),
    summary: "",
  });
  return { status, calls, messages: messages.join("\n") };
}

test("PR deferral is limited to the exact bundled advisory graph", () => {
  const { lock, report } = fixture();
  assert.equal(isKnownNpmBundleReport(report, lock), true);
  const result = check("pull_request", [response(report), response(clean, 0)]);
  assert.equal(result.status, 0);
  assert.equal(result.calls, 2);
  assert.match(result.messages, /UNRESOLVED/);
  assert.ok(result.messages.includes(MANUAL_ACTION));
});

for (const event of [
  "push",
  "schedule",
  "workflow_dispatch",
  "pull_request_target",
  undefined,
]) {
  test(`${event ?? "local"} enforcement fails with the required human action`, () => {
    const result = check(event, [
      response(fixture().report),
      response(clean, 0),
    ]);
    assert.equal(result.status, 1);
    assert.equal(result.calls, 2);
    assert.match(result.messages, /::error::.*npm maintainers must publish/);
  });
}

test("new advisories, severities, bundle versions and nonbundled copies fail closed", () => {
  const mutations = [
    ({ lock }) => {
      delete lock.packages["node_modules/npm"].integrity;
    },
    ({ lock }) => {
      lock.packages["node_modules/npm"].integrity = "sha512-other";
    },
    ({ report }) => {
      report.vulnerabilities.npm.via = ["npm"];
    },
    ({ report }) => {
      report.vulnerabilities.promzard.nodes = ["node_modules/npm"];
    },
    ({ report }) => {
      report.vulnerabilities["postcss-selector-parser"].via = ["npm"];
    },
    ({ report }) => {
      report.vulnerabilities.glob.via[0].url =
        "https://github.com/advisories/GHSA-new";
    },
    ({ report }) => {
      report.vulnerabilities.tar.severity = "critical";
    },
    ({ report }) => {
      report.vulnerabilities.tar.via[0].severity = "critical";
    },
    ({ report }) => {
      report.vulnerabilities.tar.via.pop();
    },
    ({ report }) => {
      report.vulnerabilities.glob.nodes.push("node_modules/glob");
    },
    ({ report }) => {
      report.metadata.vulnerabilities.total = 0;
    },
    ({ report }) => {
      report.error = { code: "E401" };
    },
    ({ lock }) => {
      lock.packages["node_modules/npm"].version = "12.2.2";
    },
    ({ lock }) => {
      lock.packages["node_modules/npm"].resolved =
        "https://example.invalid/npm.tgz";
    },
    ({ lock }) => {
      lock.packages["node_modules/npm/node_modules/glob"].inBundle = false;
    },
    ({ lock }) => {
      lock.packages["node_modules/npm/node_modules/minimatch"].version =
        "10.2.6";
    },
    ({ lock }) => {
      lock.packages["node_modules/npm/node_modules/tar"].version = "7.5.23";
    },
  ];
  for (const mutate of mutations) {
    const data = fixture();
    mutate(data);
    assert.equal(isKnownNpmBundleReport(data.report, data.lock), false);
    assert.equal(
      check(
        "pull_request",
        [response(data.report), response(clean, 0)],
        data.lock,
      ).status,
      1,
    );
  }
});

test("application vulnerabilities fail even when the root bundle qualifies", () => {
  const result = check("pull_request", [
    response(fixture().report),
    response(fixture().report),
  ]);
  assert.equal(result.status, 1);
  assert.equal(result.calls, 2);
});

test("registry, process and malformed-report failures never qualify", () => {
  for (const invalid of [
    { status: 1, stdout: "not JSON" },
    { status: 0, stdout: "{}" },
    {
      status: null,
      error: new Error("ENOENT"),
      stdout: JSON.stringify(fixture().report),
    },
    response(fixture().report, 0),
    response(fixture().report, 2),
    response(clean, 1),
    response({ ...clean, vulnerabilities: [] }, 0),
    response({
      ...fixture().report,
      vulnerabilities: {
        glob: { severity: "moderate", nodes: "invalid", via: [] },
      },
    }),
  ]) {
    const result = check("pull_request", [invalid, response(clean, 0)]);
    assert.equal(result.status, 1);
    assert.equal(result.calls, 2);
  }
});

test("clean audits pass on main and on pull requests", () => {
  for (const event of ["push", "pull_request"])
    assert.equal(
      check(event, [response(clean, 0), response(clean, 0)]).status,
      0,
    );
});

test("an empty scan or inconsistent severity counts cannot certify a lockfile", () => {
  for (const metadata of [
    { vulnerabilities: { total: 0 } },
    { ...clean.metadata, dependencies: { total: 0 } },
    { ...clean.metadata, vulnerabilities: { ...clean.metadata.vulnerabilities, critical: 1 } },
  ]) {
    const result = check("pull_request", [
      response({ ...clean, metadata }, 0),
      response(clean, 0),
    ]);
    assert.equal(result.status, 1);
    assert.equal(result.calls, 2);
  }
});

test("the December tar findings qualify only at their reviewed severity", () => {
  const { report, lock } = fixture();
  const driveRoot = report.vulnerabilities.tar.via.find(
    ({ url }) => url.endsWith("/GHSA-q375-c72j-q2hj"),
  );
  assert.equal(driveRoot?.severity, "low");
  assert.equal(isKnownNpmBundleReport(report, lock), true);
  driveRoot.severity = "moderate";
  assert.equal(isKnownNpmBundleReport(report, lock), false);
});

test("the reviewed glob advisory must be present on the bundled glob copy", () => {
  const { report, lock } = fixture();
  const { via } = report.vulnerabilities.glob;
  const index = via.findIndex(({ url }) => url.endsWith("/GHSA-ph72-6qx5-m2gq"));
  assert.equal(via[index]?.severity, "moderate");
  const [finding] = via.splice(index, 1);
  assert.equal(isKnownNpmBundleReport(report, lock), false);
  report.vulnerabilities.minimatch.via.push(finding);
  assert.equal(isKnownNpmBundleReport(report, lock), false);
});
