# Dependency update verification

Registry snapshot taken on December 13, 2026. The [dependency inventory](dependencies.md) compares the issue's base `1a7f787` and the regenerated graphs. Generate a fresh snapshot with `python3 experiments/issue-104/dependency_inventory.py 1a7f787`. `--json` emits the same inventory for tooling. Set `GH_TOKEN` when GitHub's anonymous limit is insufficient.

## Requirements and evidence

| Requirement | Implementation and evidence |
| --- | --- |
| Refresh and align direct dependencies and tools across the six ecosystems | Update both npm projects, the Python project and pre-commit hooks, all six Cargo manifests and locks, .NET projects and SDK, and ten Actions workflows. Links Notation resolves to 0.33.0 in all four implementations, all parser experiments, the root JavaScript release tools and mypy's hook environment. The inventory includes registry and lock versions. |
| Lockfile freshness and Dependabot coverage | Regenerate both npm, six Cargo, four NuGet and one universal Python lock. The direct and compatible lock checks run in [Dependency Freshness](https://github.com/link-foundation/lino-objects-codec/actions/runs/49171518106). The `directories` entries in `.github/dependabot.yml` still cover both npm manifests, all six Rust project directories, all five .NET directories, Python and pre-commit, GitHub Actions, Rust and .NET toolchain pins. The repository has no Terraform, Helm, Git submodule or project base image manifests. |
| Update every default-branch failure associated with Dependabot #102 | Reproduce and inspect the [Dependabot freshness](https://github.com/link-foundation/lino-objects-codec/actions/runs/47370011026), [Dependabot npm audit](https://github.com/link-foundation/lino-objects-codec/actions/runs/47370010988), [post-merge main Security](https://github.com/link-foundation/lino-objects-codec/actions/runs/48408889670) and [PR baseline](https://github.com/link-foundation/lino-objects-codec/actions/runs/48410241773) logs. See the failure details below. The parser advances to 0.33.0. Default-branch green remains blocked by the npm bundle. |
| Supersede open Dependabot changes | [#92](https://github.com/link-foundation/lino-objects-codec/pull/92) requested the interop codec 1.0.1. The experiment now uses the local codec with an explicit 1.1.1 requirement and refreshed lock. [#106](https://github.com/link-foundation/lino-objects-codec/pull/106) requested .NET SDK 11.0.101, which is pinned here. Main already contains the Rust 1.100.1 update from [#103](https://github.com/link-foundation/lino-objects-codec/pull/103). |
| Use upstream behavior and preserve compatibility | Call the new reference quote helpers in all four codecs. Add native control-character coverage to each parser-safety suite. Existing fixtures still cover quoted colons, comments, literals, verbatim input and older empty quote pairs. [Links Notation 0.33 grammar migration](https://github.com/link-foundation/links-notation/pull/456). |
| Build, lint and run regression tests after upgrading | Local JavaScript, Python, C# and Rust results are below. CI runs all operating-system and runtime legs through [PR #105](https://github.com/link-foundation/lino-objects-codec/pull/105/checks). |
| Report downstream workarounds upstream | See the reports below. The original automated draft stopped at `oauth_org_not_allowed` in hive-mind 2.52.0. The evidence and recovery are attached to the existing [hive-mind report](https://github.com/link-assistant/hive-mind/issues/4213#issuecomment-7681321994). |

## Failing checks reproduced from the logs

- The baseline PR's [Dependency Freshness logs](https://github.com/link-foundation/lino-objects-codec/actions/runs/48410241896) identify `command-stream@3.0.1` at lines 430–433 and stale direct declarations before line 738. Both direct and compatible lock checks pass on the refreshed graph. After #102, main [ran the same check in reporting mode](https://github.com/link-foundation/lino-objects-codec/actions/runs/48408889550).
- The baseline [Security log](https://github.com/link-foundation/lino-objects-codec/actions/runs/48410241773) identifies `serde_json` advisories and yanked Serde packages at lines 1012–1051, `filelock` 4.2.10 advisories from line 1743, and npm bundle findings around lines 4343–4437. The main security run immediately after #102 shows the same affected Rust, Python and npm graphs. Python and npm audit failures were already visible on [the preceding main run](https://github.com/link-foundation/lino-objects-codec/actions/runs/48408266414). The post-update Python and Cargo audits pass with `filelock` 4.5.3, `serde_json` 1.0.157 and Serde 1.0.230.
- Both npm locks failed on the #102 Dependabot run. The current JS lock audit reports zero advisories. The root lock still records 28 distinct advisories for glob 13.0.6, minimatch 10.2.5 and tar 7.5.22 shipped inside npm 12.2.3. Standalone releases are glob 15.0.3, minimatch 11.0.13 and tar 8.1.8. The npm registry still serves 12.2.3 as the latest CLI. Its official bundled copies require an upstream release. Reproduction and follow-ups are in the [tar report](https://github.com/npm/cli/issues/10404#issuecomment-7681380192) and the [glob and minimatch report](https://github.com/npm/cli/issues/10299#issuecomment-7681516236).
- An isolated manifest depending on `npm` 12.2.3 with overrides for its glob, minimatch and tar dependencies still resolves the three embedded versions as `inBundle: true` after `npm install --ignore-scripts --package-lock-only --no-audit --allow-remote=all`.
- Run `node --test scripts/audit-npm-locks.test.mjs` for enforcement coverage. `GITHUB_EVENT_NAME=pull_request node scripts/audit-npm-locks.mjs` audits both locks, permits the exact recorded npm bundle with warnings, and rejects new, unknown, application-level or critical findings. `GITHUB_EVENT_NAME=push node scripts/audit-npm-locks.mjs` exits 1 with the explicit upstream and repository maintainer actions. The default-branch security requirement is unfinished until npm publishes a patched stable CLI and this repository pins and verifies it.
- The first runner-image update exposed an actionlint 1.7.12 false positive for `ubuntu-26.04` at line 184 of the [workflow log](https://github.com/link-foundation/lino-objects-codec/actions/runs/49171517949). `.github/actionlint.yaml` adds just the official label pending a release. [GitHub-hosted images](https://github.com/actions/runner-images#available-images) and [upstream report](https://github.com/rhysd/actionlint/issues/682#issuecomment-7681539325).
- Running pre-commit across all Python files exposed five mypy diagnostics in the Links Notation and base64 experiments and the distribution-metadata test. The experiments now use typed child links and check the parsed ID before decoding. The metadata test checks that classifiers exist before inspecting them. Both experiments and `pre-commit run -c python/.pre-commit-config.yaml --all-files` pass.

## Migration review

- Links Notation 0.33 separates colon tokens, requires spaces for indentation, and rejects ambiguous inline/indented combinations. Encoder output now delegates ordinary reference quoting to Links Notation, including versioned literals for controls. The codec's public helper still uses its existing spelling for verbatim newlines/tabs and doubled quote escapes. Explicit quote spelling also distinguishes string values from boolean and numeric primitives. The upstream graph formatter can represent links, while this codec stores object identity, type and insertion order in its schema. The duplet option changes the schema's link arity. [Grammar migration](https://github.com/link-foundation/links-notation/blob/js_0.33.0/changelog.d/455.md), [duplet documentation](https://github.com/link-foundation/links-notation/blob/main/docs/duplet-format.md) and [quoting API request](https://github.com/link-foundation/links-notation/issues/480).
- The JavaScript, Python and .NET text APIs preserve lone surrogates in memory. Regression tests reproduced the canonical formatter's Unicode validation errors, then passed with the codec using a well-formed copy for delimiter classification and emitting the original reference. [Links Notation follow-up](https://github.com/link-foundation/links-notation/issues/480#issuecomment-7681680631).
- `cryptography` 50.0.2 → 51.0.1 enters the Python dev graph through `twine` → `keyring` → `SecretStorage` on Linux. Reviewed the OpenSSL wheel change, PyPy wheel migration, CFFI requirement on Python 3.15 and deprecated DSA APIs. The codec imports no cryptography APIs. The lock selects current CFFI, and package validation and the lifecycle audit exercise the tooling. [Cryptography 51 changelog](https://cryptography.io/en/latest/changelog/#v51-0-0).
- `r-efi` 6.0.0 → 7.2.0 enters through `getrandom` 0.4.4 for UEFI. The 7.0 change replaces the reserved `MemoryAttributesTable` field with flags. The codec has no UEFI API calls, and `getrandom` selects the matching version for its own UEFI backend. [r-efi 7.0 release](https://github.com/r-efi/r-efi/releases/tag/v7.0.0).
- The runtime upgrades use Ubuntu 26.04, macOS 26 and Windows Server 2025 x64 on GitHub Actions. The Linux and macOS matrix selection still covers the same architectures. Python's maintained tooling uses 3.15.3 and cross-platform tests use the latest patch of 3.15. The wheel is also tested on the 3.11 support floor. JavaScript still explicitly tests the Node 22.0.0 package floor and the latest patches of its supported CI lines. Rust uses Edition 2024, Rust 1.100.1 for CI and 1.100 as the published MSRV, and .NET stays on `net11.0` with SDK 11.0.101. [Runner support matrix](https://github.com/actions/runner-images#available-images).
- The root npm overrides align the grammar and compatible Peggy dependencies for the private release-tool graph. The distributed JS package keeps its normal Links Notation dependency. The release-script tests exercise real command execution and CLI configuration. [Meta Language](https://github.com/link-foundation/meta-language/issues/197#issuecomment-7681515281), [lino-arguments](https://github.com/link-foundation/lino-arguments/issues/46#issuecomment-7681515587) and [lino-env](https://github.com/link-foundation/lino-env/issues/33#issuecomment-7681515893).

## GitHub-hosted runner images

| Hosted runner | Baseline label | Current label | Latest official image |
| --- | --- | --- | --- |
| Linux x64 | `ubuntu-24.04` | `ubuntu-26.04` | Ubuntu 26.04 |
| macOS Arm64 | `macos-15` | `macos-26` | macOS 26 |
| Windows x64 | `windows-2025` | `windows-2025` | Windows Server 2025 with VS 2026 |

GitHub publishes and updates the images behind these labels. [GitHub-hosted image catalog](https://github.com/actions/runner-images#available-images).

## Registry differences retained by the resolvers

Every `bundled` discrepancy in the inventory comes from the official npm 12.2.3 tarball. Its nested packages are installed as part of that artifact and share its upstream release constraint. When a row has `lock` and `bundled` values, the independently resolved copies are governed by the parent requirements below. The direct ecosystem version gates pass. Respecting the upstream ranges avoids forcing unsupported API majors into other packages.

| Non-bundled npm dependency with an older copy | Parent requirements that exclude registry latest |
| --- | --- |
| `@humanfs/core`, `@humanfs/node`, `@humanfs/types` | `@humanfs/node` requires core `^0.19.2` and types `^0.15.0`. `@humanfs/core` also requires types `^0.15.0`. `eslint` requires node `^0.16.8`. |
| `@keyv/bigmap`, `keyv` | `@cacheable/memory` requires `^1.3.1` and `^5.6.0` respectively. `@cacheable/utils` and `cacheable` also require keyv `^5.6.0`. |
| `@pnpm/deps.graph-sequencer` | `@changesets/cli` requires `^1100.0.1`. |
| `@sec-ant/readable-stream` | `get-stream` requires `^0.4.1`. |
| `ajv`, `escape-string-regexp`, `find-up`, `glob-parent`, `ignore` | `eslint` requires `^6.14.0`, `^4.0.0`, `^5.0.0`, `^6.0.2`, and `^5.2.0` respectively. |
| `ansi-styles`, `wrap-ansi` | `wrap-ansi` requires ansi-styles `^6.2.1`. `cliui` requires wrap-ansi `^9.0.1`. |
| `balanced-match` | `brace-expansion` requires `^4.0.2`. |
| `commander` | `peggy` requires `^14.0.3`. |
| `cross-spawn`, `isexe`, `path-key`, `shebang-regex`, `which` | `command-stream` and `eslint` require cross-spawn 7. `cross-spawn` requires path-key `^3.1.0` and which `^2.0.1`. `which` requires isexe `^2.0.0`. `shebang-command` requires shebang-regex `^3.0.0`. |
| `emoji-regex`, `string-width` | `string-width` 7 requires emoji-regex `^10.3.0`. `cliui` and `wrap-ansi` require string-width 7 and `yargs` requires `^8.2.1`. |
| `eslint-visitor-keys` | `@eslint-community/eslint-utils` requires `^3.4.3`. ESLint and Espree already resolve version 5. |
| `fast-levenshtein` | `optionator` requires `^2.0.6`. |
| `hashery`, `hookified`, `qified` | The cacheable graph requires hashery `^1.5.1`, hookified `^1.15.0` or `^1.15.1` and qified `^0.10.1`. `qified` requires its own hookified `^2.1.1`. |
| `json-schema-traverse` | `ajv` 6 requires `^0.4.1`. |
| `locate-path`, `p-limit`, `p-locate`, `path-exists`, `yocto-queue` | `find-up` requires locate-path `^6.0.0` and path-exists `^4.0.0`. `locate-path` requires p-locate `^5.0.0`, which requires p-limit `^3.0.2`, which requires yocto-queue `^0.1.0`. |
| `node-addon-api` | `node-pty` requires `^7.1.0`. |
| `parse-ms`, `pretty-ms`, `unicorn-magic` | `execa` requires pretty-ms `^9.3.1`, which requires parse-ms `^4.0.0`. `npm-run-path` requires unicorn-magic `^0.3.0`. |

## Local verification

- JavaScript. `npm test` passed 724 tests. Lint, formatting, file size, duplication and package dry run passed. The root CI script suites and release-tool smoke tests passed. The control case `escapeReference({ value: 'a\u0000b' })` emits `~1{610062}` through the new upstream formatter. The previous codec emitted a raw NUL.
- Python. Ruff, strict mypy and pre-commit, 639 tests on CPython 3.15.2, wheel and sdist build, Twine validation and the locked-tree security audit passed. The 3.15.3 toolchain and consumer floors run in GitHub Actions.
- Rust. Formatting, Clippy, 125 tests with all features, 121 tests without default features and 9 doctests per run passed. The Release build and package file listing passed. All six locks passed `cargo audit --file <lock> --deny warnings`.
- .NET. Format verification, a warning-as-error Release build, 564 tests and `dotnet pack` passed on SDK 11.0.101. The solution, example and interop projects reported no direct or transitive NuGet advisories.
- Cross-language interoperability. `experiments/issue-47/run.sh` passed all 16 author/reader combinations with Links Notation 0.33.0 and the updated interop projects.
