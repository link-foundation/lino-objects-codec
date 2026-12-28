# Issue 114 investigation and verification

[Issue 114](https://github.com/link-foundation/lino-objects-codec/issues/114) and
[PR 115](https://github.com/link-foundation/lino-objects-codec/pull/115) cover the
four implementations and all their shared workflows. The original request,
the draft, comments, reviews and sub-issue list are the JSON snapshots here.
At intake there were no additional comments, reviews or required sub-issues.

## Evidence and sequence (UTC, December 2026)

Each numeric archive is a GitHub Actions run. Read a range with
`gzip -cd 50027127093.log.gz | sed -n '2010,2026p'`. The numbers below refer to
decompressed lines. The two failed hosted-runner downloads returned “log not
found” for jobs that never started. For those runs the archives concatenate
the available numbered logs from GitHub's run zip. Compare the .jobs manifests,
job JSON and check annotations for the absent jobs. No output was synthesized.
The run list snapshots record observations at query time, including pending jobs.

| Time and evidence | Cause and impact | Solution and verification |
| --- | --- | --- |
| Dec 17, 8f35fe0, JS 50027126794 and Python 50027126731 | Jobs 154215208357 (10:03:37–10:18:47) and 154215351793 (10:03:51–10:19:13) never got macOS 26 runners. GitHub reported arm64 capacity constraints. Both had zero steps and no runner name. Downstream publication was skipped. | Longer step timeouts cannot provide a runner. Use the [Intel macOS 26 pool](https://github.com/actions/runner-images#available-images) on PRs and retries and retain Apple Silicon for first main/manual attempts. The default-branch workflow inspects jobs and check annotations and requests at most two failed-job reruns. See scripts/rerun-unacquired.test.mjs for acquisition, genuine failures, dependent diagnostics and obsolete runs. |
| JS 50027126794 line 14595 | The negative Git-ref test wrote an expected fatal message to the runner. | Pipe child stderr and preserve thrown errors. js/scripts/package-version.test.mjs still asserts failure. |
| C# 50027127093 lines 1600, 2010–2026 and Python 50027126731 lines 7843–7861 | C# produced a GUID-named Cobertura file that discovery missed. Python attempted an unauthorized upload. Both tolerated errors. Unneeded plugin probes and an absent configuration produced warnings. GPG reported a good signature with an uncertified key. | Validate a single nonempty XML report with source lines, retain it as a required artifact, select it explicitly, turn off unrelated plugins, set package flags, and fail authorized upload errors. Keep signature verification. Missing credentials produce a PR notice and an actionable main failure. See workflow-coverage.test.mjs. |
| Rust 50027126683 lines 5994, 6067, 6088, 6124 and 6132 | crates.io returned HTTP 400 for an unregistered trusted publisher. Token fallback successfully published 1.1.4. The later undefined error fields describe successful commands. | Retain the required OIDC-first fallback and registry readback. Surface failed trust setup on main after release in both paths. See check-trusted-publishing.test.mjs. The owner must register link-foundation/lino-objects-codec, rust.yml at crates.io. |
| Links 50027126712, Workflows 50027126772 and Shared CI Scripts 50027126649 | Passed. Git initial-branch hints across checkouts were environmental. Passing individual jobs did not establish complete coverage of the workflow graph. | Set the Git default explicitly, include HTML, lint the workflows, check timeout and recovery coverage and validate every multi-job terminal dependency. |
| Dec 21, 7b3e230, Security 50822695006 lines 5734, 6378, 7434, 11690–11693 | Main intentionally failed on vulnerable npm internals. The glob advisory scope changed later at 16:27. Manual C# extraction requested an incompatible overlay. System Python lacked the expected dynamic module path. | Check advisory snapshots here. Select a full C# database, preserve locked compiler tracing and install Python before extraction. See [CodeQL action 4406](https://github.com/github/codeql-action/issues/4406) and [CodeQL 23293](https://github.com/github/codeql/issues/23293). Check both interpreter logs and SARIF. |
| Dec 21, Freshness 50828457096 lines 418, 460, 468, 476 and 708–750 | New releases after the merge. Report mode correctly signalled drift, but could also hide registry failures and short-circuit a second lock check. | Update all manifests, locks, test and experiment consumers and tool pins. Check both npm trees, all Cargo locks and direct dependencies independently. Gate unavailable evidence in every mode. Actual disposable Cargo lock diffs avoid the standard dry-run warning and language-dependent text matching. |
| Dec 25, Dependabot 51810206992 line 68 | OpenSSL rehash skipped the multi-certificate CA bundle inside the hosted updater. The update completed. | Keep certificate verification. The updater image is external. See [dependabot-core 16738](https://github.com/dependabot/dependabot-core/issues/16738). |
| Dec 28, issue opened 12:34:40, draft 49b776f at 12:37 | Freshness 52296531207 lines 226–279 and 723–724 reproduced the drift. Security 52296531282 lines 2758, 6358, 6388, 6852 and 9680 showed the overlay, new postcss-selector-parser and promzard findings and Python warning. | The npm audit changed since Dec 21. Replay the report against scripts/audit-npm-locks.mjs. Only the exact official npm 12.2.3 tree and known propagation may be reported instead of blocking a PR. Unexpected paths, versions, cycles, severities and malformed evidence must fail. Main still fails. See audit-npm-locks.test.mjs and [npm report 10575](https://github.com/npm/cli/issues/10575). |
| Dec 28, ac9b57c at 12:58 | 52299872184 lines 328–336 counted a nested NuGet lock as C# source. 52299871993 lines 439–463 caught implicit array indices. 52299872109 lines 165, 3617–3618, 4678 and 7176 show graph access refusal, two Rust internal counters, explicit overlay mode and the exact audit notice. | check-language-parity.test.mjs failed before the lock exception and passed after. Source edits still fail alone. Index arrays explicitly. Check graph capability before running dependency review, keeping the four audits independent. Require graph access outside PRs. |
| Dec 28, 13:18 UTC | On ac9b57c the C# and Rust macOS jobs in 52299872100 and 52299872107 remained unassigned for over 17 minutes. Both check annotations cite arm64 capacity. | We cancelled these superseded runs after pushing 6bdf961. These are user cancellations and should never trigger automatic retries. The zip fallback in experiments/issue-114/collect.sh recovered both runs. |
| Dec 28, af8a8ef | Python 52303602251 lines 1328–1340 and 9798–9799. The Codecov path check in detect_code_changes.py:155 wrapped an expression that fits on one line. The terminal job correctly propagated the Ruff failure. | Applied pinned Ruff 0.17.8. Format and lint passed on 36 files, as did the 11 change detection tests. The Intel macOS Python job completed successfully. |

### The Rust diagnostic replay

CodeQL 2.27.7 extracted all 25 files without extraction errors. Its
[AST](https://github.com/github/codeql/blob/main/rust/ql/src/queries/diagnostics/AstConsistencyCounts.ql)
and [data flow](https://github.com/github/codeql/blob/main/rust/ql/src/queries/diagnostics/DataFlowConsistencyCounts.ql)
queries return strings and counts for internal use. Missing SARIF levels
default to warning. Replaying the two exact notifications against the Rust
template produced rust-template-replay.txt. The reduced input and commands
are in [CodeQL 23540](https://github.com/github/codeql/issues/23540) and
[Rust template 358](https://github.com/link-foundation/rust-ai-driven-development-pipeline-template/issues/358).
Log those two locationless counters separately. Preserve blocking explicit
warnings, locations, findings, invalid evidence and failed invocations.
The tests in scripts/test_codeql_results.py exercise these distinctions.

## Requirements and full comparison

1. Inspect every listed main run, including successes. The timeline maps all
   ten to observed effects, remedies, verification and external limits.
2. Check all implementations, workflows, CI helpers and consumers. The
   matrix below records all 1,711 template files. Each .tree begins with the
   Git commit and includes directories. Each .tsv records the file, SHA-256,
   comparable tracked file and line changes from template to codec. A dash
   means there is no direct path counterpart. Zeroes mean identical content.
   Rebuild from the repo root with `python3 experiments/issue-114/compare.py /tmp`
   after extracting each pinned GitHub tarball to /tmp/t-LANGUAGE with its
   top directory stripped. The script checks tree completeness and uses
   language roots, shared paths, workflow aliases and Rust helper equivalents.
3. Reuse applicable safeguards and report shared faults upstream. The
   comparison covers .github, scripts, hooks, manifests, tests, source,
   documentation, examples and archived investigations. Exact counterpart
   counts below measure paths, not semantic equivalence.
4. Apply the linked best practices in this PR. Check release triggers for
   all four packages and keep unrelated product and example features intact.
   Do not publish from a PR. The CI fixes, evidence and regressions are
   delivered together. No dependent issue was listed.

| Template | Files | Mapped | .github and scripts | Findings and disposition |
| --- | ---: | ---: | ---: | --- |
| [JS](https://github.com/link-foundation/js-ai-driven-development-pipeline-template/tree/454b633e495d842b9911106d26b712f3a43e50f6) | 584 | 47 | 108 | Adapt runner recovery, graph preflight, status checks, Husky, npm pack budget and publish verification. Retain Node 22 consumer coverage separate from developer engines. |
| [Python](https://github.com/link-foundation/python-ai-driven-development-pipeline-template/tree/d22a817e26884b15314a2244057d44caa358c09f) | 355 | 37 | 62 | Reuse SARIF and interpreter checks, explicit Python, coverage credential guard, distribution budget and strict artifacts. Preserve hashed installs, wheel smoke and PyPI preflight. |
| [Rust](https://github.com/link-foundation/rust-ai-driven-development-pipeline-template/tree/fd2360a303c49fbc7d665995f39765dbeede90eb) | 396 | 34 | 94 | Use locked builds, warnings as errors, archive budget and full status. Keep the existing JS release scripts and required OIDC-first policy. Reproduced the shared SARIF issue above. |
| [C#](https://github.com/link-foundation/csharp-ai-driven-development-pipeline-template/tree/33dced997cebcdd6b660a4e080ef42f6f9a073af) | 376 | 28 | 93 | Adopt explicit coverage selection, secret checks, required artifacts and status. Preserve manual CodeQL extraction for this .NET 11 graph and real NuGet readback. |

### How the differences apply

The four release workflows replace each template's release.yml. Common
workflow lint, links, audits, secrets, freshness, CodeQL and recovery are
shared once. Template-specific dependency, package and release helpers
correspond to security.yml, dependencies.yml, scripts/release-tools.mjs,
scripts/wait-for-registry.mjs, language version scripts and package smoke
checks here. The codec has four equal implementations. Template scaffolding,
JavaScript-first ports, Pages deployments, desktop bundles, preview apps,
Docker publication, sample products and their generated assets, archives
and historical issue tests have no corresponding release target. Copying
their manifests or lock graphs would replace real package metadata.
The hosted Dependabot updater is separate from repository workflows.
All four templates already have hosted runner recovery. The Python and C#
templates already guard missing Codecov tokens. The Rust counter replay was
the shared failure reproduced from these logs.

### [Hive Mind guidance](https://github.com/link-assistant/hive-mind/blob/a4a44e2ff492089cdc66e0ea5d4e885906d11a1a/docs/CI-CD-BEST-PRACTICES.md)

| Principles | Application and checks |
| --- | --- |
| 1–4 relevant changes, file limits, formatting and lint | Exercise fixtures and shared helper changes in detectors and workflow paths. Keep parity, script tests and security unconditional. ESLint, Prettier, Python format/lint, dotnet format, rustfmt and Clippy check production code. Use 1,500 lines or lower, with a 1,692-line ceiling for the existing Rust library. |
| 5–8 ordering, changesets, fresh merges and hooks | Gate release on tests and package checks. Include four release fragments. Test fresh merges and path detection. Restore the configured JS staged checks alongside Python pre-commit. |
| 9–10 release safety and concurrency | Retain serialized queued writers and registry verification. Poll accepted/staged npm versions without issuing another publish. Cancel superseded PR updates only. Every multi-job workflow checks terminal results, including cancellation. |
| 11–14 secrets, docs, containers and workflows | Gitleaks checks checkout and history. Lychee checks live Markdown and HTML. No container distribution exists. actionlint with ShellCheck and Pyflakes plus zizmor guard workflow changes. |
| 15 dependency audit | Check both npm roots, every Cargo lock, NuGet and Python separately from optional PR graph availability. Limit the upstream exception to exact npm payloads. |
| 16 publish preflight | Isolate credential presence or GitHub identity checks from checkout. Preserve actual registry checks and readback. Measure npm, Python and Rust archives. A successful identity probe alone cannot establish registry write permission. |
| 17 environment drift | Report newer releases on main and schedules. Gate stale declarations on PRs and dispatches. Fail unknown registry results and recover only confirmed runner acquisition errors. |

## Reproduction

On the original revision, inspect the cited lines with gzip and the absent-job
annotations with jq. A live registry query can change after the observation.
For example the current corrected glob range excludes the 13.x copy.
Run the deterministic checks from the repository root with locked tools installed.

```sh
node --test scripts/*.test.mjs
node --test js/scripts/*.test.mjs csharp/scripts/*.test.mjs rust/scripts/*.test.mjs
python3 -m unittest discover -s scripts -p 'test_*.py'
PARITY_BASE_REF=main node scripts/check-language-parity.mjs
node scripts/check-links-notation-parity.mjs
```

The PR checks exercise the actual builds, operating systems, audits and
registry freshness. No local simulation can allocate hosted capacity, install
a workflow_run handler on the default branch or prove production publication.
For uncertain graph responses enable DEPENDENCY_GRAPH_DEBUG=1. Existing
REGISTRY_WAIT_VERBOSE=1 and PYPI_PREFLIGHT_VERBOSE=1 provide opt-in tracing.

## Session archive regression on December 28

The ten runs for d709d45 passed. At 13:49:36 UTC, 6757e7d added a session
archive. In [Security 52308600719](https://github.com/link-foundation/lino-objects-codec/actions/runs/52308600719)
the checkout passed at 13:55:01 (line 10114). History reported 199 findings
at 13:55:08 (line 10125). Pipeline Status propagated the single failing job
at 13:56:41 (line 12272). See 52308600719.jobs and restart-comments.json.
6757e7d-runs.json indexes branch runs up to this restart. Additional numbered
archives use the top-level numbered job files from GitHub's logs endpoint.

Reproduce with Gitleaks 8.30.1 from the workflow, at the repository root.

```sh
git show 6757e7d:.gitleaks.toml > /tmp/114-before.toml
./gitleaks git . --redact --config /tmp/114-before.toml --log-opts='-1 6757e7d'
bash scripts/test-gitleaks.sh
./gitleaks dir . --redact --config .gitleaks.toml
./gitleaks git . --redact --config .gitleaks.toml
```

All 199 findings were from the same rule on 52 lines in the Codex JSONL.
The [pinned rule](https://github.com/gitleaks/gitleaks/blob/v8.30.1/config/gitleaks.toml)
matches bare 40-digit hexadecimal values when a keyword appears elsewhere in
the scanned fragment. The transcript quoted the rule and included tool
metadata hashes, Git revisions, action pins and a public GPG fingerprint.
Chunk boundaries differ between checkout and history scans.
[Upstream issue 1898](https://github.com/gitleaks/gitleaks/issues/1898)
tracks this case. [Proposed change 2443](https://github.com/gitleaks/gitleaks/pull/2443)
uses context for legacy tokens. The four pinned template security workflows
do not use this Gitleaks rule. A fingerprint list would cover only one
commit and leave the next generated session vulnerable to the same failure.

Limit the exception to bare hashes in archived session JSONL and log files.
Keep prefixed token detection and check nearby credential labels for legacy
values. An unlabeled legacy token is indistinguishable from a hash there.
The synthetic regression failed on the original rule, then passed with
positive controls inside and outside the archive. The checkout and all 398
commits through 6757e7d scanned cleanly with the new rules. Both scans and
the regression are mandatory in Security. No manual action is required for
this failure.
