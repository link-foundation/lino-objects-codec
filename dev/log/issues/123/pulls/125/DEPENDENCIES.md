# Dependency comparison

Compiled 2026-12-30 UTC. The base is `e5d1339`. Each row groups identical declarations within one file. A dash means absent. Manifest versions are floors, lock versions are resolutions. Parent requirements explain retained versions outside the current release line. The npm bundle contains fixed copies. See [analysis](README.md) for the security impact.

## cargo

| Package | Base | Latest stable | PR | File | Reason for older PR version |
| --- | --- | --- | --- | --- | --- |
| autocfg | 1.5.2 | 1.5.2 | 1.5.2 | rust/Cargo.lock |  |
| base64 | 0.23.1 | 0.23.1 | 0.23.1 | experiments/issue-47/rust-interop/Cargo.lock |  |
| base64 | 0.23.1 | 0.23.1 | 0.23.1 | experiments/issue-65/consumer/Cargo.lock |  |
| base64 | 0.23.1 | 0.23.1 | 0.23.1 | rust/Cargo.lock |  |
| base64 | 0.23.1 | 0.23.1 | 0.23.1 | rust/Cargo.toml |  |
| bitflags | 2.13.3 | 2.13.3 | 2.13.3 | rust/Cargo.lock |  |
| cargo-audit | 0.23.0 | 0.23.0 | 0.23.0 | .github/workflows/security.yml |  |
| cfg-if | 1.0.5 | 1.0.5 | 1.0.5 | rust/Cargo.lock |  |
| chacha20 | 0.10.2 | 0.10.2 | 0.10.2 | rust/Cargo.lock |  |
| core_detect | 1.0.0 | 1.0.0 | 1.0.0 | rust/Cargo.lock |  |
| cpufeatures | 0.3.2 | 0.3.2 | 0.3.2 | rust/Cargo.lock |  |
| equivalent | 1.0.3 | 1.0.3 | 1.0.3 | experiments/issue-65/consumer/Cargo.lock |  |
| equivalent | 1.0.3 | 1.0.3 | 1.0.3 | rust/Cargo.lock |  |
| foldhash | 0.2.0 | 0.2.0 | 0.2.0 | experiments/issue-65/consumer/Cargo.lock |  |
| foldhash | 0.2.0 | 0.2.0 | 0.2.0 | rust/Cargo.lock |  |
| getrandom | 0.4.4 | 0.4.4 | 0.4.4 | rust/Cargo.lock |  |
| hashbrown | 0.17.2 | 0.17.2 | 0.17.2 | experiments/issue-65/consumer/Cargo.lock |  |
| hashbrown | 0.17.2 | 0.17.2 | 0.17.2 | rust/Cargo.lock |  |
| indexmap | 2.15.0 | 2.15.0 | 2.15.0 | experiments/issue-65/consumer/Cargo.lock |  |
| indexmap | 2.15.0 | 2.15.0 | 2.15.0 | rust/Cargo.lock |  |
| itoa | 1.0.19 | 1.0.19 | 1.0.19 | experiments/issue-65/consumer/Cargo.lock |  |
| itoa | 1.0.19 | 1.0.19 | 1.0.19 | rust/Cargo.lock |  |
| libc | 0.2.192 | 0.2.192 | 0.2.192 | rust/Cargo.lock |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | experiments/issue-37/parenthesis-indentation/Cargo.lock |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | experiments/issue-37/parenthesis-indentation/Cargo.toml |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | experiments/issue-43/line-format-probe/Cargo.lock |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | experiments/issue-43/line-format-probe/Cargo.toml |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | experiments/issue-45/quote-probe/Cargo.lock |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | experiments/issue-45/quote-probe/Cargo.toml |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | experiments/issue-47/rust-interop/Cargo.lock |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | experiments/issue-65/consumer/Cargo.lock |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | experiments/issue-65/consumer/Cargo.toml |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | rust/Cargo.lock |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | rust/Cargo.toml |  |
| links-notation-macro | 0.1.2 | 0.1.2 | 0.1.2 | experiments/issue-37/parenthesis-indentation/Cargo.lock |  |
| links-notation-macro | 0.1.2 | 0.1.2 | 0.1.2 | experiments/issue-43/line-format-probe/Cargo.lock |  |
| links-notation-macro | 0.1.2 | 0.1.2 | 0.1.2 | experiments/issue-45/quote-probe/Cargo.lock |  |
| links-notation-macro | 0.1.2 | 0.1.2 | 0.1.2 | experiments/issue-47/rust-interop/Cargo.lock |  |
| links-notation-macro | 0.1.2 | 0.1.2 | 0.1.2 | experiments/issue-65/consumer/Cargo.lock |  |
| links-notation-macro | 0.1.2 | 0.1.2 | 0.1.2 | rust/Cargo.lock |  |
| memchr | 2.8.4 | 2.8.4 | 2.8.4 | experiments/issue-37/parenthesis-indentation/Cargo.lock |  |
| memchr | 2.8.4 | 2.8.4 | 2.8.4 | experiments/issue-43/line-format-probe/Cargo.lock |  |
| memchr | 2.8.4 | 2.8.4 | 2.8.4 | experiments/issue-45/quote-probe/Cargo.lock |  |
| memchr | 2.8.4 | 2.8.4 | 2.8.4 | experiments/issue-47/rust-interop/Cargo.lock |  |
| memchr | 2.8.4 | 2.8.4 | 2.8.4 | experiments/issue-65/consumer/Cargo.lock |  |
| memchr | 2.8.4 | 2.8.4 | 2.8.4 | rust/Cargo.lock |  |
| nom | 8.0.0 | 8.0.0 | 8.0.0 | experiments/issue-37/parenthesis-indentation/Cargo.lock |  |
| nom | 8.0.0 | 8.0.0 | 8.0.0 | experiments/issue-43/line-format-probe/Cargo.lock |  |
| nom | 8.0.0 | 8.0.0 | 8.0.0 | experiments/issue-45/quote-probe/Cargo.lock |  |
| nom | 8.0.0 | 8.0.0 | 8.0.0 | experiments/issue-47/rust-interop/Cargo.lock |  |
| nom | 8.0.0 | 8.0.0 | 8.0.0 | experiments/issue-65/consumer/Cargo.lock |  |
| nom | 8.0.0 | 8.0.0 | 8.0.0 | rust/Cargo.lock |  |
| num-traits | 0.2.19 | 0.2.19 | 0.2.19 | rust/Cargo.lock |  |
| proc-macro2 | 1.0.113 | 1.0.113 | 1.0.113 | experiments/issue-37/parenthesis-indentation/Cargo.lock |  |
| proc-macro2 | 1.0.113 | 1.0.113 | 1.0.113 | experiments/issue-43/line-format-probe/Cargo.lock |  |
| proc-macro2 | 1.0.113 | 1.0.113 | 1.0.113 | experiments/issue-45/quote-probe/Cargo.lock |  |
| proc-macro2 | 1.0.113 | 1.0.113 | 1.0.113 | experiments/issue-47/rust-interop/Cargo.lock |  |
| proc-macro2 | 1.0.113 | 1.0.113 | 1.0.113 | experiments/issue-65/consumer/Cargo.lock |  |
| proc-macro2 | 1.0.113 | 1.0.113 | 1.0.113 | rust/Cargo.lock |  |
| proptest | 1.12.0 | 1.12.0 | 1.12.0 | rust/Cargo.lock |  |
| proptest | 1.12.0 | 1.12.0 | 1.12.0 | rust/Cargo.toml |  |
| quote | 1.0.47 | 1.0.47 | 1.0.47 | experiments/issue-37/parenthesis-indentation/Cargo.lock |  |
| quote | 1.0.47 | 1.0.47 | 1.0.47 | experiments/issue-43/line-format-probe/Cargo.lock |  |
| quote | 1.0.47 | 1.0.47 | 1.0.47 | experiments/issue-45/quote-probe/Cargo.lock |  |
| quote | 1.0.47 | 1.0.47 | 1.0.47 | experiments/issue-47/rust-interop/Cargo.lock |  |
| quote | 1.0.47 | 1.0.47 | 1.0.47 | experiments/issue-65/consumer/Cargo.lock |  |
| quote | 1.0.47 | 1.0.47 | 1.0.47 | rust/Cargo.lock |  |
| r-efi | 7.2.0 | 7.2.0 | 7.2.0 | rust/Cargo.lock |  |
| rand | 0.10.5 | 0.10.5 | 0.10.5 | rust/Cargo.lock |  |
| rand_core | 0.10.1 | 0.10.1 | 0.10.1 | rust/Cargo.lock |  |
| rand_xorshift | 0.5.0 | 0.5.0 | 0.5.0 | rust/Cargo.lock |  |
| regex-syntax | 0.8.12 | 0.8.12 | 0.8.12 | rust/Cargo.lock |  |
| serde | 1.0.230 | 1.0.230 | 1.0.230 | experiments/issue-65/consumer/Cargo.lock |  |
| serde | 1.0.230 | 1.0.230 | 1.0.230 | rust/Cargo.lock |  |
| serde_core | 1.0.230 | 1.0.230 | 1.0.230 | experiments/issue-65/consumer/Cargo.lock |  |
| serde_core | 1.0.230 | 1.0.230 | 1.0.230 | rust/Cargo.lock |  |
| serde_derive | 1.0.230 | 1.0.230 | 1.0.230 | experiments/issue-65/consumer/Cargo.lock |  |
| serde_derive | 1.0.230 | 1.0.230 | 1.0.230 | rust/Cargo.lock |  |
| serde_json | 1.0.157 | 1.0.158 | 1.0.158 | experiments/issue-65/consumer/Cargo.lock |  |
| serde_json | 1.0.157 | 1.0.158 | 1.0.158 | rust/Cargo.lock |  |
| serde_json | 1.0.157 | 1.0.158 | 1.0.158 | rust/Cargo.toml |  |
| syn | 3.0.12 | 3.0.14 | 3.0.14 | experiments/issue-37/parenthesis-indentation/Cargo.lock |  |
| syn | 3.0.12 | 3.0.14 | 3.0.14 | experiments/issue-43/line-format-probe/Cargo.lock |  |
| syn | 3.0.12 | 3.0.14 | 3.0.14 | experiments/issue-45/quote-probe/Cargo.lock |  |
| syn | 3.0.12 | 3.0.14 | 3.0.14 | experiments/issue-47/rust-interop/Cargo.lock |  |
| syn | 3.0.12 | 3.0.14 | 3.0.14 | experiments/issue-65/consumer/Cargo.lock |  |
| syn | 3.0.12 | 3.0.14 | 3.0.14 | rust/Cargo.lock |  |
| unarray | 0.1.4 | 0.1.4 | 0.1.4 | rust/Cargo.lock |  |
| unicode-ident | 1.0.27 | 1.0.27 | 1.0.27 | experiments/issue-37/parenthesis-indentation/Cargo.lock |  |
| unicode-ident | 1.0.27 | 1.0.27 | 1.0.27 | experiments/issue-43/line-format-probe/Cargo.lock |  |
| unicode-ident | 1.0.27 | 1.0.27 | 1.0.27 | experiments/issue-45/quote-probe/Cargo.lock |  |
| unicode-ident | 1.0.27 | 1.0.27 | 1.0.27 | experiments/issue-47/rust-interop/Cargo.lock |  |
| unicode-ident | 1.0.27 | 1.0.27 | 1.0.27 | experiments/issue-65/consumer/Cargo.lock |  |
| unicode-ident | 1.0.27 | 1.0.27 | 1.0.27 | rust/Cargo.lock |  |
| zmij | 1.0.23 | 1.0.23 | 1.0.23 | experiments/issue-65/consumer/Cargo.lock |  |
| zmij | 1.0.23 | 1.0.23 | 1.0.23 | rust/Cargo.lock |  |

## github-actions

| Package | Base | Latest stable | PR | File | Reason for older PR version |
| --- | --- | --- | --- | --- | --- |
| NuGet/login | 1.2.0 | 1.2.0 | 1.2.0 | .github/workflows/csharp.yml |  |
| actions/cache | 6.1.0 | 6.1.0 | 6.1.0 | .github/workflows/rust.yml |  |
| actions/checkout | 7.0.1 | 7.0.1 | 7.0.1 | .github/workflows/csharp.yml |  |
| actions/checkout | 7.0.1 | 7.0.1 | 7.0.1 | .github/workflows/dependencies.yml |  |
| actions/checkout | 7.0.1 | 7.0.1 | 7.0.1 | .github/workflows/js.yml |  |
| actions/checkout | 7.0.1 | 7.0.1 | 7.0.1 | .github/workflows/links.yml |  |
| actions/checkout | 7.0.1 | 7.0.1 | 7.0.1 | .github/workflows/parity.yml |  |
| actions/checkout | 7.0.1 | 7.0.1 | 7.0.1 | .github/workflows/python.yml |  |
| actions/checkout | 7.0.1 | 7.0.1 | 7.0.1 | .github/workflows/rerun-unacquired.yml |  |
| actions/checkout | 7.0.1 | 7.0.1 | 7.0.1 | .github/workflows/rust.yml |  |
| actions/checkout | 7.0.1 | 7.0.1 | 7.0.1 | .github/workflows/scripts.yml |  |
| actions/checkout | 7.0.1 | 7.0.1 | 7.0.1 | .github/workflows/security.yml |  |
| actions/checkout | 7.0.1 | 7.0.1 | 7.0.1 | .github/workflows/workflows.yml |  |
| actions/dependency-review-action | 5.0.1 | 5.0.1 | 5.0.1 | .github/workflows/security.yml |  |
| actions/download-artifact | 8.0.2 | 8.0.2 | 8.0.2 | .github/actions/download-artifact/action.yml |  |
| actions/setup-dotnet | 6.1.0 | 6.1.0 | 6.1.0 | .github/workflows/csharp.yml |  |
| actions/setup-dotnet | 6.1.0 | 6.1.0 | 6.1.0 | .github/workflows/security.yml |  |
| actions/setup-node | 7.2.0 | 7.2.0 | 7.2.0 | .github/workflows/csharp.yml |  |
| actions/setup-node | 7.2.0 | 7.2.0 | 7.2.0 | .github/workflows/dependencies.yml |  |
| actions/setup-node | 7.2.0 | 7.2.0 | 7.2.0 | .github/workflows/js.yml |  |
| actions/setup-node | 7.2.0 | 7.2.0 | 7.2.0 | .github/workflows/parity.yml |  |
| actions/setup-node | 7.2.0 | 7.2.0 | 7.2.0 | .github/workflows/python.yml |  |
| actions/setup-node | 7.2.0 | 7.2.0 | 7.2.0 | .github/workflows/rerun-unacquired.yml |  |
| actions/setup-node | 7.2.0 | 7.2.0 | 7.2.0 | .github/workflows/rust.yml |  |
| actions/setup-node | 7.2.0 | 7.2.0 | 7.2.0 | .github/workflows/scripts.yml |  |
| actions/setup-node | 7.2.0 | 7.2.0 | 7.2.0 | .github/workflows/security.yml |  |
| actions/setup-python | 7.1.0 | 7.1.0 | 7.1.0 | .github/workflows/dependencies.yml |  |
| actions/setup-python | 7.1.0 | 7.1.0 | 7.1.0 | .github/workflows/python.yml |  |
| actions/setup-python | 7.1.0 | 7.1.0 | 7.1.0 | .github/workflows/security.yml |  |
| actions/upload-artifact | 7.0.2 | 7.0.2 | 7.0.2 | .github/workflows/csharp.yml |  |
| actions/upload-artifact | 7.0.2 | 7.0.2 | 7.0.2 | .github/workflows/python.yml |  |
| codecov/codecov-action | 7.2.0 | 7.2.0 | 7.2.0 | .github/workflows/csharp.yml |  |
| codecov/codecov-action | 7.2.0 | 7.2.0 | 7.2.0 | .github/workflows/python.yml |  |
| github/codeql-action | 4.39.7 | 4.39.7 | 4.39.7 | .github/workflows/security.yml |  |
| lycheeverse/lychee-action | 2.9.0 | 2.9.0 | 2.9.0 | .github/workflows/links.yml |  |
| peter-evans/create-pull-request | 8.1.4 | 8.1.5 | 8.1.5 | .github/workflows/js.yml |  |
| peter-evans/create-pull-request | 8.1.4 | 8.1.5 | 8.1.5 | .github/workflows/rust.yml |  |
| pypa/gh-action-pypi-publish | 1.14.3 | 1.14.3 | 1.14.3 | .github/workflows/python.yml |  |
| rust-lang/crates-io-auth-action | 1.0.6 | 1.0.6 | 1.0.6 | .github/workflows/rust.yml |  |
| zizmorcore/zizmor-action | 0.9.2 | 0.10.0 | 0.10.0 | .github/workflows/workflows.yml |  |

## github-hooks

| Package | Base | Latest stable | PR | File | Reason for older PR version |
| --- | --- | --- | --- | --- | --- |
| astral-sh/ruff-pre-commit | 0.17.8 | 0.17.8 | 0.17.8 | python/.pre-commit-config.yaml |  |
| pre-commit/mirrors-mypy | 2.5.0 | 2.5.0 | 2.5.0 | python/.pre-commit-config.yaml |  |
| pre-commit/pre-commit-hooks | 6.0.0 | 6.0.0 | 6.0.0 | python/.pre-commit-config.yaml |  |

## github-tools

| Package | Base | Latest stable | PR | File | Reason for older PR version |
| --- | --- | --- | --- | --- | --- |
| gitleaks/gitleaks | 8.30.1 | 8.30.1 | 8.30.1 | .github/workflows/security.yml |  |
| rhysd/actionlint | 1.7.12 | 1.7.12 | 1.7.12 | .github/workflows/workflows.yml |  |
| zizmorcore/zizmor | 1.33.1 | 1.34.0 | 1.34.0 | .github/workflows/workflows.yml |  |

## npm

| Package | Base | Latest stable | PR | File | Reason for older PR version |
| --- | --- | --- | --- | --- | --- |
| @cacheable/memory | 2.2.0 | 2.2.2 | 2.2.2 | js/package-lock.json |  |
| @cacheable/utils | 2.5.0 | 2.5.2 | 2.5.2 | js/package-lock.json |  |
| @changesets/apply-release-plan | 8.2.0 | 8.2.0 | 8.2.0 | js/package-lock.json |  |
| @changesets/assemble-release-plan | 7.1.0 | 7.1.0 | 7.1.0 | js/package-lock.json |  |
| @changesets/changelog-git | 1.0.1 | 1.0.1 | 1.0.1 | js/package-lock.json |  |
| @changesets/cli | 3.2.0 | 3.2.0 | 3.2.0 | js/package-lock.json |  |
| @changesets/cli | 3.2.0 | 3.2.0 | 3.2.0 | js/package.json |  |
| @changesets/config | 4.1.0 | 4.1.0 | 4.1.0 | js/package-lock.json |  |
| @changesets/errors | 1.0.0 | 1.0.0 | 1.0.0 | js/package-lock.json |  |
| @changesets/format | 0.1.3 | 0.1.3 | 0.1.3 | js/package-lock.json |  |
| @changesets/get-dependents-graph | 3.0.1 | 3.0.1 | 3.0.1 | js/package-lock.json |  |
| @changesets/git | 4.0.2 | 4.0.2 | 4.0.2 | js/package-lock.json |  |
| @changesets/parse | 1.1.0 | 1.1.0 | 1.1.0 | js/package-lock.json |  |
| @changesets/pre | 3.0.1 | 3.0.1 | 3.0.1 | js/package-lock.json |  |
| @changesets/read | 1.1.0 | 1.1.0 | 1.1.0 | js/package-lock.json |  |
| @changesets/should-skip-package | 1.0.1 | 1.0.1 | 1.0.1 | js/package-lock.json |  |
| @changesets/types | 7.1.0 | 7.1.0 | 7.1.0 | js/package-lock.json |  |
| @changesets/write | 1.1.1 | 1.1.1 | 1.1.1 | js/package-lock.json |  |
| @clack/core | 1.6.0 | 1.6.1 | 1.6.1 | js/package-lock.json |  |
| @clack/prompts | 1.9.0 | 1.9.1 | 1.9.1 | js/package-lock.json |  |
| @dual-bundle/import-meta-resolve | 4.2.1 | 4.2.1 | — | js/package-lock.json |  |
| @eslint-community/eslint-utils | 4.10.1 | 4.10.1 | 4.10.1 | js/package-lock.json |  |
| @eslint-community/regexpp | 4.12.4 | 4.12.4 | 4.12.4 | js/package-lock.json |  |
| @eslint/config-array | 0.23.7 | 0.23.7 | 0.23.7 | js/package-lock.json |  |
| @eslint/config-helpers | 0.7.0 | 0.7.0 | 0.7.0 | js/package-lock.json |  |
| @eslint/core | 1.2.1 | 1.2.1 | 1.2.1 | js/package-lock.json |  |
| @eslint/js | 10.0.1 | 10.0.1 | 10.0.1 | js/package-lock.json |  |
| @eslint/js | 10.0.1 | 10.0.1 | 10.0.1 | js/package.json |  |
| @eslint/object-schema | 3.0.5 | 3.0.5 | 3.0.5 | js/package-lock.json |  |
| @eslint/plugin-kit | 0.7.3 | 0.7.3 | 0.7.3 | js/package-lock.json |  |
| @gar/promise-retry | 1.0.3 | 1.0.3 | 1.0.3 | package-lock.json |  |
| @humanfs/core | 0.19.2 | 0.20.0 | 0.19.2 | js/package-lock.json | 0.19.2 → @humanfs/node@0.16.8 requires ^0.19.2 |
| @humanfs/node | 0.16.8 | 0.17.0 | 0.16.8 | js/package-lock.json | 0.16.8 → eslint@10.17.0 requires ^0.16.8 |
| @humanfs/types | 0.15.0 | 0.16.0 | 0.15.0 | js/package-lock.json | 0.15.0 → @humanfs/core@0.19.2 requires ^0.15.0, @humanfs/node@0.16.8 requires ^0.15.0 |
| @humanwhocodes/module-importer | 1.0.1 | 1.0.1 | 1.0.1 | js/package-lock.json |  |
| @humanwhocodes/retry | 0.4.3 | 0.4.3 | 0.4.3 | js/package-lock.json |  |
| @isaacs/fs-minipass | 4.0.1 | 4.0.1 | 4.0.1 | package-lock.json |  |
| @isaacs/nonrecursive-glob-match | 1.1.0 | 1.1.14 | 1.1.14 | js/package-lock.json |  |
| @isaacs/string-locale-compare | 1.1.0 | 1.1.0 | 1.1.0 | package-lock.json |  |
| @keyv/bigmap | 1.3.1 | 6.2.0 | 1.3.1 | js/package-lock.json | 1.3.1 → @cacheable/memory@2.2.2 requires ^1.3.1 |
| @keyv/serialize | 1.1.1 | 1.1.1 | 1.1.1 | js/package-lock.json |  |
| @manypkg/find-root | 3.1.0 | 3.1.0 | 3.1.0 | js/package-lock.json |  |
| @manypkg/get-packages | 3.1.0 | 3.1.0 | 3.1.0 | js/package-lock.json |  |
| @manypkg/tools | 2.1.2 | 2.1.2 | 2.1.2 | js/package-lock.json |  |
| @npmcli/agent | 5.0.2 | 5.0.2 | 5.0.2 | package-lock.json |  |
| @npmcli/arborist | 10.0.5 | 10.0.5 | 10.0.5 | package-lock.json |  |
| @npmcli/config | 11.2.1 | 11.2.1 | 11.2.1 | package-lock.json |  |
| @npmcli/fs | 6.0.0 | 6.0.0 | 6.0.0 | package-lock.json |  |
| @npmcli/git | 8.0.0 | 8.0.0 | 8.0.0 | package-lock.json |  |
| @npmcli/installed-package-contents | 5.0.0 | 5.0.0 | 5.0.0 | package-lock.json |  |
| @npmcli/map-workspaces | 6.0.0 | 6.0.1 | 6.0.0 | package-lock.json | 6.0.0 → Bundled in npm 12.2.3, npm@12.2.3 requires ^6.0.0 |
| @npmcli/metavuln-calculator | 10.0.0 | 10.0.1 | 10.0.0 | package-lock.json | 10.0.0 → Bundled in npm 12.2.3, npm@12.2.3 requires ^10.0.0 |
| @npmcli/name-from-folder | 5.0.0 | 5.0.0 | 5.0.0 | package-lock.json |  |
| @npmcli/node-gyp | 6.0.0 | 6.0.0 | 6.0.0 | package-lock.json |  |
| @npmcli/package-json | 8.0.0 | 8.0.1 | 8.0.0 | package-lock.json | 8.0.0 → Bundled in npm 12.2.3, npm@12.2.3 requires ^8.0.0 |
| @npmcli/promise-spawn | 10.0.1 | 10.0.2 | 10.0.1 | package-lock.json | 10.0.1 → Bundled in npm 12.2.3, npm@12.2.3 requires ^10.0.1 |
| @npmcli/query | 5.0.0 | 6.0.0 | 5.0.0 | package-lock.json | 5.0.0 → Bundled in npm 12.2.3 |
| @npmcli/redact | 5.0.0 | 5.0.0 | 5.0.0 | package-lock.json |  |
| @npmcli/run-script | 11.0.0 | 11.0.1 | 11.0.0 | package-lock.json | 11.0.0 → Bundled in npm 12.2.3, npm@12.2.3 requires ^11.0.0 |
| @peggyjs/from-mem | 4.0.0 | 4.0.2 | 4.0.2 | package-lock.json |  |
| @peggyjs/from-mem | — | 4.0.2 | 4.0.2 | package.json |  |
| @pkgr/core | 0.3.6 | 0.3.6 | 0.3.6 | js/package-lock.json |  |
| @pnpm/deps.graph-sequencer | 1100.0.1 | 1101.0.1 | 1100.0.1 | js/package-lock.json | 1100.0.1 → @changesets/cli@3.2.0 requires ^1100.0.1 |
| @sec-ant/readable-stream | 0.4.1 | 0.7.1 | 0.4.1 | package-lock.json | 0.4.1 → get-stream@9.0.1 requires ^0.4.1 |
| @sigstore/bundle | 5.0.0 | 5.0.1 | 5.0.0 | package-lock.json | 5.0.0 → Bundled in npm 12.2.3 |
| @sigstore/core | 4.0.1 | 4.0.2 | 4.0.1 | package-lock.json | 4.0.1 → Bundled in npm 12.2.3 |
| @sigstore/protobuf-specs | 0.5.1 | 0.5.2 | 0.5.1 | package-lock.json | 0.5.1 → Bundled in npm 12.2.3 |
| @sigstore/sign | 5.0.0 | 5.1.3 | 5.0.0 | package-lock.json | 5.0.0 → Bundled in npm 12.2.3 |
| @sigstore/tuf | 5.0.0 | 5.0.2 | 5.0.0 | package-lock.json | 5.0.0 → Bundled in npm 12.2.3, npm@12.2.3 requires ^5.0.0 |
| @sigstore/verify | 4.1.0 | 4.1.5 | 4.1.0 | package-lock.json | 4.1.0 → Bundled in npm 12.2.3 |
| @sindresorhus/merge-streams | 4.0.0 | 4.0.0 | 4.0.0 | package-lock.json |  |
| @tufjs/canonical-json | 2.0.0 | 2.0.0 | 2.0.0 | package-lock.json |  |
| @tufjs/models | 5.0.0 | 5.0.3 | 5.0.0 | package-lock.json | 5.0.0 → Bundled in npm 12.2.3 |
| @types/estree | 1.0.11 | 1.0.11 | 1.0.11 | js/package-lock.json |  |
| @types/json-schema | 7.0.15 | 7.0.15 | 7.0.15 | js/package-lock.json |  |
| abbrev | 5.0.0 | 5.0.0 | 5.0.0 | package-lock.json |  |
| acorn | 8.19.2 | 8.19.2 | 8.19.2 | js/package-lock.json |  |
| acorn | 8.19.2 | 8.19.2 | 8.19.2 | package-lock.json |  |
| acorn-jsx | 5.3.2 | 5.3.2 | 5.3.2 | js/package-lock.json |  |
| agent-base | 9.0.0 | 9.0.1 | 9.0.0 | package-lock.json | 9.0.0 → Bundled in npm 12.2.3 |
| ajv | 6.15.0 | 8.21.0 | 6.15.1 | js/package-lock.json | 6.15.1 → eslint@10.17.0 requires ^6.14.0 |
| ansi-regex | 6.6.0 | 6.6.0 | 6.6.0 | package-lock.json |  |
| ansi-styles | 6.2.3 | 7.0.0 | 6.2.3 | package-lock.json | 6.2.3 → wrap-ansi@9.0.2 requires ^6.2.1 |
| aproba | 2.1.0 | 2.1.0 | 2.1.0 | package-lock.json |  |
| archy | 1.0.0 | 1.0.0 | 1.0.0 | package-lock.json |  |
| balanced-match | 4.0.4 | 5.0.2 | 4.0.4 | js/package-lock.json | 4.0.4 → brace-expansion@5.1.6 requires ^4.0.2 |
| balanced-match | 4.0.4 | 5.0.2 | 4.0.4 | package-lock.json | 4.0.4 → Bundled in npm 12.2.3 |
| bin-links | 7.0.1 | 7.0.1 | 7.0.1 | package-lock.json |  |
| binary-extensions | 3.1.0 | 3.2.0 | 3.1.0 | package-lock.json | 3.1.0 → Bundled in npm 12.2.3 |
| brace-expansion | 5.1.4 | 5.1.6 | 5.1.6 | js/package-lock.json |  |
| brace-expansion | 5.0.12 | 5.1.6 | 5.0.12 | package-lock.json | 5.0.12 → Bundled in npm 12.2.3 |
| cac | 7.1.1 | 7.1.1 | 7.1.1 | js/package-lock.json |  |
| cacache | 21.0.1 | 21.0.2 | 21.0.1 | package-lock.json | 21.0.1 → Bundled in npm 12.2.3, npm@12.2.3 requires ^21.0.1 |
| cacheable | 2.5.0 | 2.6.0 | 2.6.0 | js/package-lock.json |  |
| chalk | 5.6.2 | 6.0.1 | 5.6.2 | package-lock.json | 5.6.2 → Bundled in npm 12.2.3, npm@12.2.3 requires ^5.6.2 |
| chownr | 3.0.0 | 3.0.0 | 3.0.0 | package-lock.json |  |
| ci-info | 4.4.0 | 4.5.0 | 4.4.0 | package-lock.json | 4.4.0 → Bundled in npm 12.2.3, npm@12.2.3 requires ^4.4.0 |
| cidr-regex | 6.0.0 | 7.1.2 | 6.0.0 | package-lock.json | 6.0.0 → Bundled in npm 12.2.3 |
| cliui | 9.0.1 | 9.0.1 | 9.0.1 | package-lock.json |  |
| cmd-shim | 9.0.2 | 9.0.2 | 9.0.2 | package-lock.json |  |
| command-stream | 4.0.3 | 4.1.0 | 4.1.0 | package-lock.json |  |
| command-stream | 4.0.3 | 4.1.0 | 4.1.0 | package.json |  |
| commander | 14.0.3 | 15.1.0 | 14.0.3 | package-lock.json | 14.0.3 → peggy@5.1.1 requires ^14.0.3 |
| common-ancestor-path | 2.0.0 | 2.0.0 | 2.0.0 | package-lock.json |  |
| cross-spawn | 7.1.2 | 8.0.0 | 7.1.2 | js/package-lock.json | 7.1.2 → eslint@10.17.0 requires ^7.0.6 |
| cross-spawn | 8.0.0 | 8.0.0 | 8.0.0 | package-lock.json |  |
| cssesc | 3.0.0 | 3.0.0 | 3.0.0 | package-lock.json |  |
| debug | 4.4.3 | 4.4.3 | 4.4.3 | js/package-lock.json |  |
| debug | 4.4.3 | 4.4.3 | 4.4.3 | package-lock.json |  |
| deep-is | 0.1.4 | 0.1.4 | 0.1.4 | js/package-lock.json |  |
| diff | 8.0.4 | 10.0.1 | 8.0.4 | package-lock.json | 8.0.4 → Bundled in npm 12.2.3, npm@12.2.3 requires ^8.0.2 |
| emoji-regex | 10.6.0 | 11.0.0 | 10.6.0 | package-lock.json | 10.6.0 → string-width@7.2.0 requires ^10.3.0 |
| env-paths | 2.2.1 | 4.0.0 | 2.2.1 | package-lock.json | 2.2.1 → Bundled in npm 12.2.3 |
| escalade | 3.2.0 | 3.2.0 | 3.2.0 | package-lock.json |  |
| escape-string-regexp | 4.0.0 | 5.0.0 | 4.0.0 | js/package-lock.json | 4.0.0 → eslint@10.17.0 requires ^4.0.0 |
| eslint | 10.17.0 | 10.17.0 | 10.17.0 | js/package-lock.json |  |
| eslint | 10.17.0 | 10.17.0 | 10.17.0 | js/package.json |  |
| eslint-config-prettier | 10.2.0 | 10.2.0 | 10.2.0 | js/package-lock.json |  |
| eslint-config-prettier | 10.2.0 | 10.2.0 | 10.2.0 | js/package.json |  |
| eslint-plugin-prettier | 5.5.7 | 5.5.7 | 5.5.7 | js/package-lock.json |  |
| eslint-plugin-prettier | 5.5.7 | 5.5.7 | 5.5.7 | js/package.json |  |
| eslint-scope | 9.1.3 | 9.1.3 | 9.1.3 | js/package-lock.json |  |
| eslint-visitor-keys | 3.4.3, 5.0.1 | 5.0.1 | 3.4.3, 5.0.1 | js/package-lock.json | 3.4.3 → @eslint-community/eslint-utils@4.10.1 requires ^3.4.3 |
| espree | 11.2.0 | 11.2.0 | 11.2.0 | js/package-lock.json |  |
| esquery | 1.7.0 | 1.7.0 | 1.7.0 | js/package-lock.json |  |
| estraverse | 5.3.0 | 5.3.0 | 5.3.0 | js/package-lock.json |  |
| esutils | 2.0.3 | 2.0.3 | 2.0.3 | js/package-lock.json |  |
| execa | 10.2.1 | 10.2.1 | 10.2.1 | package-lock.json |  |
| exponential-backoff | 3.1.3 | 3.1.3 | 3.1.3 | package-lock.json |  |
| fast-deep-equal | 3.1.3 | 3.1.5 | 3.1.5 | js/package-lock.json |  |
| fast-diff | 1.3.0 | 1.3.0 | 1.3.0 | js/package-lock.json |  |
| fast-json-stable-stringify | 2.1.0 | 2.1.0 | 2.1.0 | js/package-lock.json |  |
| fast-levenshtein | 2.0.6 | 3.0.0 | 2.0.6 | js/package-lock.json | 2.0.6 → optionator@0.9.4 requires ^2.0.6 |
| fast-string-truncated-width | 3.0.3 | 3.0.3 | 3.0.3 | js/package-lock.json |  |
| fast-string-width | 3.0.2 | 3.0.2 | 3.0.2 | js/package-lock.json |  |
| fast-wrap-ansi | 0.2.4 | 0.2.4 | 0.2.4 | js/package-lock.json |  |
| fastest-levenshtein | 1.0.16 | 1.0.16 | 1.0.16 | package-lock.json |  |
| fdir | 6.5.0 | 6.5.0 | 6.5.0 | js/package-lock.json |  |
| fdir | 6.5.0 | 6.5.0 | 6.5.0 | package-lock.json |  |
| figures | 6.1.0 | 6.1.0 | 6.1.0 | package-lock.json |  |
| file-entry-cache | 11.1.5 | 11.1.7 | 11.1.7 | js/package-lock.json |  |
| find-up | 5.0.0 | 8.0.0 | 5.0.0 | js/package-lock.json | 5.0.0 → eslint@10.17.0 requires ^5.0.0 |
| flat-cache | 6.1.23 | 6.1.25 | 6.1.25 | js/package-lock.json |  |
| flatted | 3.6.1 | 3.6.1 | 3.6.1 | js/package-lock.json |  |
| fs-minipass | 3.0.3 | 3.0.3 | 3.0.3 | package-lock.json |  |
| get-caller-file | 2.0.5 | 2.0.5 | 2.0.5 | package-lock.json |  |
| get-east-asian-width | 1.7.0 | 1.7.0 | 1.7.0 | package-lock.json |  |
| get-stream | 9.0.1 | 9.0.1 | 9.0.1 | package-lock.json |  |
| getenv | 2.0.0 | 2.0.0 | 2.0.0 | package-lock.json |  |
| glob | 13.0.6 | 15.0.20 | 13.0.6 | package-lock.json | 13.0.6 → Bundled in npm 12.2.3, npm@12.2.3 requires ^13.0.6 |
| glob-parent | 6.0.2 | 7.0.0 | 6.0.2 | js/package-lock.json | 6.0.2 → eslint@10.17.0 requires ^6.0.2 |
| graceful-fs | 4.2.11 | 4.2.12 | 4.2.11 | package-lock.json | 4.2.11 → Bundled in npm 12.2.3, npm@12.2.3 requires ^4.2.11 |
| hashery | 1.5.1 | 4.0.0 | 1.5.1, 3.0.6 | js/package-lock.json | 1.5.1 → @keyv/bigmap@1.3.1 requires ^1.4.0 / 3.0.6 → @cacheable/utils@2.5.2 requires ^3.0.2 |
| hookified | 1.15.1, 2.2.0 | 3.3.1 | 1.15.1, 3.3.1 | js/package-lock.json | 1.15.1 → @keyv/bigmap@1.3.1 requires ^1.15.0, hashery@1.5.1 requires ^1.15.0 |
| hosted-git-info | 10.1.1 | 10.1.1 | 10.1.1 | package-lock.json |  |
| http-cache-semantics | 4.3.0 | 4.3.0 | 4.3.0 | package-lock.json |  |
| http-proxy-agent | 9.1.0 | 9.1.1 | 9.1.0 | package-lock.json | 9.1.0 → Bundled in npm 12.2.3 |
| https-proxy-agent | 9.1.0 | 9.1.2 | 9.1.0 | package-lock.json | 9.1.0 → Bundled in npm 12.2.3 |
| human-id | 4.2.2 | 4.2.2 | 4.2.2 | js/package-lock.json |  |
| human-signals | 8.0.1 | 8.0.1 | 8.0.1 | package-lock.json |  |
| husky | 9.1.7 | 9.1.7 | 9.1.7 | js/package-lock.json |  |
| husky | 9.1.7 | 9.1.7 | 9.1.7 | js/package.json |  |
| iconv-lite | 0.7.3 | 1.1.0 | 0.7.3 | package-lock.json | 0.7.3 → Bundled in npm 12.2.3 |
| ignore | 5.3.2 | 7.0.18 | 5.3.2 | js/package-lock.json | 5.3.2 → eslint@10.17.0 requires ^5.2.0 |
| ignore-walk | 9.0.0 | 9.0.1 | 9.0.0 | package-lock.json | 9.0.0 → Bundled in npm 12.2.3 |
| import-meta-resolve | 4.2.0 | 4.2.0 | 4.2.0 | js/package-lock.json |  |
| imurmurhash | 0.1.4 | 0.1.4 | 0.1.4 | js/package-lock.json |  |
| ini | 7.0.0 | 7.0.0 | 7.0.0 | package-lock.json |  |
| init-package-json | 9.0.0 | 9.0.1 | 9.0.0 | package-lock.json | 9.0.0 → Bundled in npm 12.2.3, npm@12.2.3 requires ^9.0.0 |
| ip-address | 10.7.5 | 10.7.8 | 10.7.5 | package-lock.json | 10.7.5 → Bundled in npm 12.2.3 |
| is-cidr | 7.0.0 | 7.0.3 | 7.0.0 | package-lock.json | 7.0.0 → Bundled in npm 12.2.3, npm@12.2.3 requires ^7.0.0 |
| is-extglob | 2.1.1 | 2.1.1 | 2.1.1 | js/package-lock.json |  |
| is-glob | 4.0.3 | 4.0.3 | 4.0.3 | js/package-lock.json |  |
| is-plain-obj | 4.1.0 | 4.1.0 | 4.1.0 | package-lock.json |  |
| is-stream | 4.0.1 | 4.0.1 | 4.0.1 | package-lock.json |  |
| is-unicode-supported | 2.1.0 | 2.1.0 | 2.1.0 | package-lock.json |  |
| isexe | 2.0.0 | 4.0.0 | 2.0.0 | js/package-lock.json | 2.0.0 → which@2.0.2 requires ^2.0.0 |
| isexe | 4.0.0 | 4.0.0 | 4.0.0 | package-lock.json |  |
| jju | 1.4.0 | 1.4.0 | 1.4.0 | js/package-lock.json |  |
| jscpd | 5.5.0 | 5.5.0 | 5.5.0 | js/package-lock.json |  |
| jscpd | 5.5.0 | 5.5.0 | 5.5.0 | js/package.json |  |
| jscpd-darwin-arm64 | 5.5.0 | 5.5.0 | 5.5.0 | js/package-lock.json |  |
| jscpd-darwin-x64 | 5.5.0 | 5.5.0 | 5.5.0 | js/package-lock.json |  |
| jscpd-linux-arm64-gnu | 5.5.0 | 5.5.0 | 5.5.0 | js/package-lock.json |  |
| jscpd-linux-arm64-musl | 5.5.0 | 5.5.0 | 5.5.0 | js/package-lock.json |  |
| jscpd-linux-x64-gnu | 5.5.0 | 5.5.0 | 5.5.0 | js/package-lock.json |  |
| jscpd-linux-x64-musl | 5.5.0 | 5.5.0 | 5.5.0 | js/package-lock.json |  |
| jscpd-windows-arm64-msvc | 5.5.0 | 5.5.0 | 5.5.0 | js/package-lock.json |  |
| jscpd-windows-x64-msvc | 5.5.0 | 5.5.0 | 5.5.0 | js/package-lock.json |  |
| json-parse-even-better-errors | 6.0.0 | 6.0.0 | 6.0.0 | package-lock.json |  |
| json-schema-traverse | 0.4.1 | 1.1.0 | 0.4.1 | js/package-lock.json | 0.4.1 → ajv@6.15.1 requires ^0.4.1 |
| json-stable-stringify-without-jsonify | 1.0.1 | 1.0.1 | 1.0.1 | js/package-lock.json |  |
| json-stringify-nice | 1.1.4 | 1.1.4 | 1.1.4 | package-lock.json |  |
| jsonc-parser | 3.3.1 | 3.3.1 | 3.3.1 | js/package-lock.json |  |
| jsonparse | 1.3.1 | 1.3.1 | 1.3.1 | package-lock.json |  |
| just-diff | 6.0.2 | 6.0.2 | 6.0.2 | package-lock.json |  |
| just-diff-apply | 5.5.0 | 5.5.0 | 5.5.0 | package-lock.json |  |
| keyv | 5.6.0 | 6.2.0 | 5.6.0 | js/package-lock.json | 5.6.0 → @cacheable/memory@2.2.2 requires ^5.6.0, @cacheable/utils@2.5.2 requires ^5.6.0, cacheable@2.6.0 requires ^5.6.0 |
| launch-editor | 2.14.2 | 3.0.0 | 2.14.2 | js/package-lock.json | 2.14.2 → @changesets/cli@3.2.0 requires ^2.14.2 |
| levn | 0.4.1 | 0.4.1 | 0.4.1 | js/package-lock.json |  |
| libnpmaccess | 11.0.0 | 11.0.0 | 11.0.0 | package-lock.json |  |
| libnpmdiff | 9.0.5 | 9.0.5 | 9.0.5 | package-lock.json |  |
| libnpmexec | 11.0.6 | 11.0.6 | 11.0.6 | package-lock.json |  |
| libnpmfund | 8.0.5 | 8.0.5 | 8.0.5 | package-lock.json |  |
| libnpmorg | 9.0.0 | 9.0.0 | 9.0.0 | package-lock.json |  |
| libnpmpack | 10.0.5 | 10.0.5 | 10.0.5 | package-lock.json |  |
| libnpmpublish | 12.0.1 | 12.0.1 | 12.0.1 | package-lock.json |  |
| libnpmsearch | 10.0.0 | 10.0.0 | 10.0.0 | package-lock.json |  |
| libnpmteam | 9.0.0 | 9.0.0 | 9.0.0 | package-lock.json |  |
| libnpmversion | 9.0.0 | 9.0.0 | 9.0.0 | package-lock.json |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | js/package-lock.json |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | js/package.json |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | package-lock.json |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | package.json |  |
| lino-arguments | 0.4.1 | 0.4.1 | 0.4.1 | package-lock.json |  |
| lino-arguments | 0.4.1 | 0.4.1 | 0.4.1 | package.json |  |
| lino-env | 0.2.8 | 0.2.8 | 0.2.8 | package-lock.json |  |
| lint-staged | 17.7.1 | 17.7.1 | 17.7.1 | js/package-lock.json |  |
| lint-staged | 17.7.1 | 17.7.1 | 17.7.1 | js/package.json |  |
| locate-path | 6.0.0 | 8.0.0 | 6.0.0 | js/package-lock.json | 6.0.0 → find-up@5.0.0 requires ^6.0.0 |
| lru-cache | 11.5.2 | 11.6.8 | 11.5.2 | package-lock.json | 11.5.2 → Bundled in npm 12.2.3 |
| make-fetch-happen | 16.0.1 | 16.0.2 | 16.0.1 | package-lock.json | 16.0.1 → Bundled in npm 12.2.3, npm@12.2.3 requires ^16.0.1 |
| meta-language | 0.46.0 | 0.46.0 | 0.46.0 | package-lock.json |  |
| minimatch | 11.0.13 | 11.0.31 | 11.0.31 | js/package-lock.json |  |
| minimatch | 10.2.5 | 11.0.31 | 10.2.5 | package-lock.json | 10.2.5 → Bundled in npm 12.2.3, npm@12.2.3 requires ^10.2.5 |
| minipass | 3.3.6, 7.1.3 | 7.1.3 | 3.3.6, 7.1.3 | package-lock.json | 3.3.6 → Bundled in npm 12.2.3 |
| minipass-collect | 2.0.1 | 2.0.1 | 2.0.1 | package-lock.json |  |
| minipass-fetch | 6.0.0 | 6.0.1 | 6.0.0 | package-lock.json | 6.0.0 → Bundled in npm 12.2.3 |
| minipass-flush | 1.0.6 | 2.0.1 | 1.0.6 | package-lock.json | 1.0.6 → Bundled in npm 12.2.3 |
| minipass-pipeline | 1.2.4 | 3.0.1 | 1.2.4 | package-lock.json | 1.2.4 → Bundled in npm 12.2.3, npm@12.2.3 requires ^1.2.4 |
| minipass-sized | 2.0.0 | 2.0.0 | 2.0.0 | package-lock.json |  |
| minizlib | 3.1.0 | 3.1.0 | 3.1.0 | package-lock.json |  |
| ms | 2.1.3 | 2.1.3 | 2.1.3 | js/package-lock.json |  |
| ms | 2.1.3 | 2.1.3 | 2.1.3 | package-lock.json |  |
| mute-stream | 4.0.0 | 4.0.0 | 4.0.0 | package-lock.json |  |
| natural-compare | 1.4.0 | 1.4.0 | 1.4.0 | js/package-lock.json |  |
| negotiator | 1.0.0 | 1.1.0 | 1.0.0 | package-lock.json | 1.0.0 → Bundled in npm 12.2.3 |
| node-addon-api | 7.1.1 | 8.9.2 | 7.1.1 | package-lock.json | 7.1.1 → node-pty@1.1.0 requires ^7.1.0 |
| node-gyp | 13.0.0 | 13.2.0 | 13.0.0 | package-lock.json | 13.0.0 → Bundled in npm 12.2.3, npm@12.2.3 requires ^13.0.0 |
| node-pty | 1.1.0 | 1.1.0 | 1.1.0 | package-lock.json |  |
| nopt | 10.0.1 | 10.0.1 | 10.0.1 | package-lock.json |  |
| npm | 12.2.3 | 12.2.3 | 12.2.3 | js/package.json |  |
| npm | 12.2.3 | 12.2.3 | 12.2.3 | package-lock.json |  |
| npm | 12.2.3 | 12.2.3 | 12.2.3 | package.json |  |
| npm-audit-report | 8.0.0 | 8.0.0 | 8.0.0 | package-lock.json |  |
| npm-bundled | 6.0.0 | 6.0.0 | 6.0.0 | package-lock.json |  |
| npm-install-checks | 9.0.0 | 9.0.0 | 9.0.0 | package-lock.json |  |
| npm-normalize-package-bin | 6.0.0 | 6.0.0 | 6.0.0 | package-lock.json |  |
| npm-package-arg | 14.0.0 | 14.0.0 | 14.0.0 | package-lock.json |  |
| npm-packlist | 11.3.0 | 11.3.2 | 11.3.0 | package-lock.json | 11.3.0 → Bundled in npm 12.2.3 |
| npm-pick-manifest | 12.0.0 | 12.0.0 | 12.0.0 | package-lock.json |  |
| npm-profile | 13.0.1 | 13.0.2 | 13.0.1 | package-lock.json | 13.0.1 → Bundled in npm 12.2.3, npm@12.2.3 requires ^13.0.1 |
| npm-registry-fetch | 20.0.1 | 20.0.2 | 20.0.1 | package-lock.json | 20.0.1 → Bundled in npm 12.2.3, npm@12.2.3 requires ^20.0.1 |
| npm-run-path | 6.0.0 | 6.0.0 | 6.0.0 | package-lock.json |  |
| npm-user-validate | 5.0.0 | 5.0.0 | 5.0.0 | package-lock.json |  |
| optionator | 0.9.4 | 0.9.4 | 0.9.4 | js/package-lock.json |  |
| p-limit | 3.1.0 | 7.3.3 | 3.1.0 | js/package-lock.json | 3.1.0 → p-locate@5.0.0 requires ^3.0.2 |
| p-locate | 5.0.0 | 7.0.0 | 5.0.0 | js/package-lock.json | 5.0.0 → locate-path@6.0.0 requires ^5.0.0 |
| p-map | 7.0.5 | 7.1.2 | 7.0.5 | package-lock.json | 7.0.5 → Bundled in npm 12.2.3, npm@12.2.3 requires ^7.0.4 |
| package-manager-detector | 1.10.0 | 1.11.0 | 1.11.0 | js/package-lock.json |  |
| pacote | 22.0.1 | 22.0.2 | 22.0.1 | package-lock.json | 22.0.1 → Bundled in npm 12.2.3, npm@12.2.3 requires ^22.0.1 |
| parse-conflict-json | 6.0.0 | 6.0.0 | 6.0.0 | package-lock.json |  |
| parse-ms | 4.0.0 | 5.0.0 | 4.0.0 | package-lock.json | 4.0.0 → pretty-ms@9.3.1 requires ^4.0.0 |
| path-exists | 4.0.0 | 5.0.0 | 4.0.0 | js/package-lock.json | 4.0.0 → find-up@5.0.0 requires ^4.0.0 |
| path-key | 3.1.1 | 4.0.0 | 3.1.1 | js/package-lock.json | 3.1.1 → cross-spawn@7.1.2 requires ^3.1.0 |
| path-key | 4.0.0 | 4.0.0 | 4.0.0 | package-lock.json |  |
| path-scurry | 2.0.2 | 4.1.8 | 2.0.2 | package-lock.json | 2.0.2 → Bundled in npm 12.2.3 |
| peggy | 5.1.1 | 5.1.1 | 5.1.1 | package-lock.json |  |
| peggy | 5.1.1 | 5.1.1 | 5.1.1 | package.json |  |
| picocolors | 1.1.1 | 1.1.1 | 1.1.1 | js/package-lock.json |  |
| picomatch | 4.0.7 | 4.0.7 | 4.0.7 | js/package-lock.json |  |
| picomatch | 4.0.5 | 4.0.7 | 4.0.5 | package-lock.json | 4.0.5 → Bundled in npm 12.2.3 |
| postcss-selector-parser | 7.1.6 | 7.2.1 | 7.1.6 | package-lock.json | 7.1.6 → Bundled in npm 12.2.3 |
| prelude-ls | 1.2.1 | 1.2.1 | 1.2.1 | js/package-lock.json |  |
| prettier | 3.10.3 | 3.10.3 | 3.10.3 | js/package-lock.json |  |
| prettier | 3.10.3 | 3.10.3 | 3.10.3 | js/package.json |  |
| prettier-linter-helpers | 1.0.1 | 1.0.1 | 1.0.1 | js/package-lock.json |  |
| pretty-ms | 9.3.1 | 10.0.0 | 9.3.1 | package-lock.json | 9.3.1 → execa@10.2.1 requires ^9.3.1 |
| proc-log | 7.0.0 | 7.0.0 | 7.0.0 | package-lock.json |  |
| proggy | 4.0.0 | 5.0.0 | 4.0.0 | package-lock.json | 4.0.0 → Bundled in npm 12.2.3 |
| promise-all-reject-late | 1.0.1 | 1.0.1 | 1.0.1 | package-lock.json |  |
| promise-call-limit | 3.0.2 | 3.0.2 | 3.0.2 | package-lock.json |  |
| promzard | 4.0.0 | 4.0.0 | 4.0.0 | package-lock.json |  |
| proxy-agent-negotiate | 1.1.0 | 1.1.1 | 1.1.0 | package-lock.json | 1.1.0 → Bundled in npm 12.2.3 |
| punycode | 2.3.1 | 2.3.1 | 2.3.1 | js/package-lock.json |  |
| qified | 0.10.1 | 0.13.4 | 0.13.4 | js/package-lock.json |  |
| qrcode-terminal | 0.12.0 | 0.12.0 | 0.12.0 | package-lock.json |  |
| read | 6.0.0 | 6.0.0 | 6.0.0 | package-lock.json |  |
| read-cmd-shim | 7.0.1 | 7.0.1 | 7.0.1 | package-lock.json |  |
| safer-buffer | 2.1.2 | 2.1.2 | 2.1.2 | package-lock.json |  |
| semver | 7.8.6 | 7.8.6 | 7.8.6 | js/package-lock.json |  |
| semver | 7.8.6 | 7.8.6 | 7.8.6 | package-lock.json |  |
| semver | 7.8.6 | 7.8.6 | — | package.json |  |
| shebang-command | 2.0.0 | 2.0.0 | 2.0.0 | js/package-lock.json |  |
| shebang-command | 2.0.0 | 2.0.0 | 2.0.0 | package-lock.json |  |
| shebang-regex | 3.0.0 | 4.0.0 | 3.0.0 | js/package-lock.json | 3.0.0 → shebang-command@2.0.0 requires ^3.0.0 |
| shebang-regex | 3.0.0 | 4.0.0 | 3.0.0 | package-lock.json | 3.0.0 → shebang-command@2.0.0 requires ^3.0.0 |
| shell-quote | 1.12.0 | 1.12.1 | 1.12.1 | js/package-lock.json |  |
| signal-exit | 4.1.0 | 4.1.0 | 4.1.0 | package-lock.json |  |
| sigstore | 5.0.0 | 5.0.3 | 5.0.0 | package-lock.json | 5.0.0 → Bundled in npm 12.2.3 |
| sisteransi | 2.0.1 | 2.0.1 | 2.0.1 | js/package-lock.json |  |
| smart-buffer | 4.2.0 | 4.2.0 | 4.2.0 | package-lock.json |  |
| socks | 2.8.9 | 2.8.11 | 2.8.9 | package-lock.json | 2.8.9 → Bundled in npm 12.2.3 |
| socks-proxy-agent | 10.1.0 | 10.1.1 | 10.1.0 | package-lock.json | 10.1.0 → Bundled in npm 12.2.3 |
| source-map-generator | 2.0.7 | 2.0.8 | 2.0.8 | package-lock.json |  |
| source-map-generator | 2.0.7 | 2.0.8 | 2.0.8 | package.json |  |
| spdx-exceptions | 2.5.0 | 2.5.0 | 2.5.0 | package-lock.json |  |
| spdx-expression-parse | 4.0.0 | 5.0.0 | 4.0.0 | package-lock.json | 4.0.0 → Bundled in npm 12.2.3, npm@12.2.3 requires ^4.0.0 |
| spdx-license-ids | 3.0.23 | 3.0.24 | 3.0.23 | package-lock.json | 3.0.23 → Bundled in npm 12.2.3 |
| ssri | 14.0.0 | 14.0.0 | 14.0.0 | package-lock.json |  |
| string-argv | 0.4.0 | 0.4.0 | 0.4.0 | js/package-lock.json |  |
| string-width | 7.2.0, 8.3.0 | 9.0.0 | 7.2.0, 8.3.0 | package-lock.json | 7.2.0 → cliui@9.0.1 requires ^7.2.0, wrap-ansi@9.0.2 requires ^7.0.0 / 8.3.0 → yargs@18.2.1 requires ^8.2.1 |
| strip-ansi | 7.2.0 | 8.0.0 | 7.2.0 | package-lock.json | 7.2.0 → cliui@9.0.1 requires ^7.1.0, string-width@7.2.0 requires ^7.1.0, string-width@8.3.0 requires ^7.1.2, wrap-ansi@9.0.2 requires ^7.1.0 |
| strip-final-newline | 4.0.0 | 4.0.0 | 4.0.0 | package-lock.json |  |
| supports-color | 10.2.2 | 11.0.0 | 10.2.2 | package-lock.json | 10.2.2 → Bundled in npm 12.2.3, npm@12.2.3 requires ^10.2.2 |
| synckit | 0.12.3 | 0.12.6 | 0.12.6 | js/package-lock.json |  |
| tar | 7.5.22 | 8.2.3 | 7.5.22 | package-lock.json | 7.5.22 → Bundled in npm 12.2.3, npm@12.2.3 requires ^7.5.22 |
| text-table | 0.2.0 | 0.2.0 | 0.2.0 | package-lock.json |  |
| tiny-relative-date | 2.0.2 | 2.0.2 | 2.0.2 | package-lock.json |  |
| tinyexec | 1.5.1 | 1.6.0 | 1.6.0 | js/package-lock.json |  |
| tinyglobby | 0.2.17 | 0.2.17 | 0.2.17 | js/package-lock.json |  |
| tinyglobby | 0.2.17 | 0.2.17 | 0.2.17 | package-lock.json |  |
| treeverse | 3.0.0 | 3.0.0 | 3.0.0 | package-lock.json |  |
| tuf-js | 6.0.0 | 6.0.3 | 6.0.0 | package-lock.json | 6.0.0 → Bundled in npm 12.2.3 |
| type-check | 0.4.0 | 0.4.0 | 0.4.0 | js/package-lock.json |  |
| undici | 6.29.1 | 8.14.1 | 6.29.1 | package-lock.json | 6.29.1 → Bundled in npm 12.2.3 |
| unicorn-magic | 0.3.0 | 0.4.1 | 0.3.0 | package-lock.json | 0.3.0 → npm-run-path@6.0.0 requires ^0.3.0 |
| uri-js | 4.4.1 | 4.4.1 | 4.4.1 | js/package-lock.json |  |
| util-deprecate | 1.0.2 | 1.0.2 | 1.0.2 | package-lock.json |  |
| validate-npm-package-name | 8.0.0 | 8.0.0 | 8.0.0 | package-lock.json |  |
| verkit | — | 0.5.0 | 0.5.0 | js/package-lock.json |  |
| verkit | — | 0.5.0 | 0.5.0 | js/package.json |  |
| verkit | — | 0.5.0 | 0.5.0 | package-lock.json |  |
| verkit | — | 0.5.0 | 0.5.0 | package.json |  |
| walk-up-path | 4.0.0 | 4.0.0 | 4.0.0 | package-lock.json |  |
| which | 2.0.2 | 7.0.0 | 2.0.2 | js/package-lock.json | 2.0.2 → cross-spawn@7.1.2 requires ^2.0.1 |
| which | 7.0.0 | 7.0.0 | 7.0.0 | package-lock.json |  |
| which-command | 0.1.0 | 0.1.0 | 0.1.0 | package-lock.json |  |
| word-wrap | 1.2.5 | 1.2.5 | 1.2.5 | js/package-lock.json |  |
| wrap-ansi | 9.0.2 | 11.0.0 | 9.0.2 | package-lock.json | 9.0.2 → cliui@9.0.1 requires ^9.0.0 |
| write-file-atomic | 8.0.0 | 8.0.0 | 8.0.0 | package-lock.json |  |
| y18n | 5.0.8 | 6.0.0 | 5.0.8 | package-lock.json | 5.0.8 → yargs@18.2.1 requires ^5.0.5 |
| yallist | 4.0.0, 5.0.0 | 5.0.0 | 4.0.0, 5.0.0 | package-lock.json | 4.0.0 → Bundled in npm 12.2.3 |
| yaml | 2.9.1 | 2.9.1 | 2.9.1 | js/package-lock.json |  |
| yargs | 18.2.1 | 18.2.1 | 18.2.1 | package-lock.json |  |
| yargs-parser | 22.0.0 | 22.0.1 | 22.0.1 | package-lock.json |  |
| yocto-queue | 0.1.0 | 1.2.2 | 0.1.0 | js/package-lock.json | 0.1.0 → p-limit@3.1.0 requires ^0.1.0 |
| yoctocolors | 2.2.0 | 2.2.0 | 2.2.0 | package-lock.json |  |

## nuget

| Package | Base | Latest stable | PR | File | Reason for older PR version |
| --- | --- | --- | --- | --- | --- |
| Azure.Core | 1.65.1 | 1.65.1 | 1.65.1 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Azure.Core | 1.65.1 | 1.65.1 | 1.65.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Azure.Monitor.OpenTelemetry.Exporter | 1.10.0 | 1.10.0 | 1.10.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.ApplicationInsights | 3.2.0 | 3.2.0 | 3.2.0 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.ApplicationInsights | 3.2.0 | 3.2.0 | 3.2.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Bcl.AsyncInterfaces | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Bcl.AsyncInterfaces | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Bcl.Cryptography | — | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Bcl.Cryptography | 10.0.16 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.CodeCoverage | 18.13.0 | 18.13.0 | 18.13.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.DiaSymReader | 3.0.1 | 3.0.1 | 3.0.1 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.DiaSymReader | 3.0.1 | 3.0.1 | 3.0.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Extensions.Configuration | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Extensions.Configuration | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Extensions.Configuration.Binder | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Extensions.Configuration.Binder | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Extensions.Configuration.EnvironmentVariables | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Extensions.Configuration.EnvironmentVariables | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Extensions.DependencyInjection | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Extensions.DependencyInjection | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Extensions.DependencyModel | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Extensions.DependencyModel | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Extensions.Logging | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Extensions.Logging | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Extensions.Logging.Configuration | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Extensions.Logging.Configuration | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Extensions.Options.ConfigurationExtensions | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Extensions.Options.ConfigurationExtensions | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Identity.Client | 4.94.0 | 4.94.0 | 4.94.0 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Identity.Client | 4.94.0 | 4.94.0 | 4.94.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Identity.Client.Extensions.Msal | 4.94.0 | 4.94.0 | 4.94.0 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Identity.Client.Extensions.Msal | 4.94.0 | 4.94.0 | 4.94.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.IdentityModel.Abstractions | 8.26.0 | 8.26.0 | 8.26.0 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.IdentityModel.Abstractions | 8.26.0 | 8.26.0 | 8.26.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.NET.Test.Sdk | 18.13.0 | 18.13.0 | 18.13.0 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.NET.Test.Sdk | 18.13.0 | 18.13.0 | 18.13.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.TestPlatform.ObjectModel | 18.13.0 | 18.13.0 | 18.13.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.TestPlatform.TestHost | 18.13.0 | 18.13.0 | 18.13.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Testing.Extensions.CodeCoverage | 18.12.0 | 18.12.0 | 18.12.0 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Testing.Extensions.CodeCoverage | 18.12.0 | 18.12.0 | 18.12.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Testing.Extensions.Telemetry | 2.5.3 | 2.5.3 | 2.5.3 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Testing.Extensions.Telemetry | 2.5.3 | 2.5.3 | 2.5.3 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Testing.Extensions.TrxReport.Abstractions | 2.5.3 | 2.5.3 | 2.5.3 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Testing.Extensions.TrxReport.Abstractions | 2.5.3 | 2.5.3 | 2.5.3 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Testing.Platform | 2.5.3 | 2.5.3 | 2.5.3 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Testing.Platform | 2.5.3 | 2.5.3 | 2.5.3 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Testing.Platform.MSBuild | 2.5.3 | 2.5.3 | 2.5.3 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| Microsoft.Testing.Platform.MSBuild | 2.5.3 | 2.5.3 | 2.5.3 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Microsoft.Win32.Registry | 5.0.0 | 5.0.0 | 5.0.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Mono.Cecil | 0.11.6 | 0.11.6 | 0.11.6 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| OpenTelemetry | 1.22.0 | 1.22.0 | 1.22.0 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| OpenTelemetry | 1.22.0 | 1.22.0 | 1.22.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| OpenTelemetry.Api | 1.22.0 | 1.22.0 | 1.22.0 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| OpenTelemetry.Api | 1.22.0 | 1.22.0 | 1.22.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| OpenTelemetry.Api.ProviderBuilderExtensions | 1.22.0 | 1.22.0 | 1.22.0 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| OpenTelemetry.Api.ProviderBuilderExtensions | 1.22.0 | 1.22.0 | 1.22.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| OpenTelemetry.Extensions.Hosting | 1.22.0 | 1.22.0 | 1.22.0 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| OpenTelemetry.Extensions.Hosting | 1.22.0 | 1.22.0 | 1.22.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| OpenTelemetry.PersistentStorage.Abstractions | 1.3.0 | 1.3.0 | 1.3.0 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| OpenTelemetry.PersistentStorage.Abstractions | 1.3.0 | 1.3.0 | 1.3.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| OpenTelemetry.PersistentStorage.FileSystem | 1.3.0 | 1.3.0 | 1.3.0 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| OpenTelemetry.PersistentStorage.FileSystem | 1.3.0 | 1.3.0 | 1.3.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Pegasus | 4.1.0 | 4.1.0 | 4.1.0 | csharp/examples/packages.lock.json |  |
| Pegasus | 4.1.0 | 4.1.0 | 4.1.0 | csharp/src/Lino.Objects.Codec/packages.lock.json |  |
| Pegasus | 4.1.0 | 4.1.0 | 4.1.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Pegasus | 4.1.0 | 4.1.0 | 4.1.0 | experiments/issue-47/csharp-interop/packages.lock.json |  |
| Platform.Collections | 0.4.0 | 0.4.0 | 0.4.0 | csharp/examples/packages.lock.json |  |
| Platform.Collections | 0.4.0 | 0.4.0 | 0.4.0 | csharp/src/Lino.Objects.Codec/packages.lock.json |  |
| Platform.Collections | 0.4.0 | 0.4.0 | 0.4.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Platform.Collections | 0.4.0 | 0.4.0 | 0.4.0 | experiments/issue-47/csharp-interop/packages.lock.json |  |
| Platform.Disposables | 0.4.0 | 0.4.0 | 0.4.0 | csharp/examples/packages.lock.json |  |
| Platform.Disposables | 0.4.0 | 0.4.0 | 0.4.0 | csharp/src/Lino.Objects.Codec/packages.lock.json |  |
| Platform.Disposables | 0.4.0 | 0.4.0 | 0.4.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Platform.Disposables | 0.4.0 | 0.4.0 | 0.4.0 | experiments/issue-47/csharp-interop/packages.lock.json |  |
| Platform.Exceptions | 0.5.0 | 0.5.0 | 0.5.0 | csharp/examples/packages.lock.json |  |
| Platform.Exceptions | 0.5.0 | 0.5.0 | 0.5.0 | csharp/src/Lino.Objects.Codec/packages.lock.json |  |
| Platform.Exceptions | 0.5.0 | 0.5.0 | 0.5.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Platform.Exceptions | 0.5.0 | 0.5.0 | 0.5.0 | experiments/issue-47/csharp-interop/packages.lock.json |  |
| Platform.Interfaces | 0.5.0 | 0.5.0 | 0.5.0 | csharp/examples/packages.lock.json |  |
| Platform.Interfaces | 0.5.0 | 0.5.0 | 0.5.0 | csharp/src/Lino.Objects.Codec/packages.lock.json |  |
| Platform.Interfaces | 0.5.0 | 0.5.0 | 0.5.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Platform.Interfaces | 0.5.0 | 0.5.0 | 0.5.0 | experiments/issue-47/csharp-interop/packages.lock.json |  |
| Platform.Random | 0.3.0 | 0.3.0 | 0.3.0 | csharp/examples/packages.lock.json |  |
| Platform.Random | 0.3.0 | 0.3.0 | 0.3.0 | csharp/src/Lino.Objects.Codec/packages.lock.json |  |
| Platform.Random | 0.3.0 | 0.3.0 | 0.3.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Platform.Random | 0.3.0 | 0.3.0 | 0.3.0 | experiments/issue-47/csharp-interop/packages.lock.json |  |
| Platform.Ranges | 0.5.0 | 0.5.0 | 0.5.0 | csharp/examples/packages.lock.json |  |
| Platform.Ranges | 0.5.0 | 0.5.0 | 0.5.0 | csharp/src/Lino.Objects.Codec/packages.lock.json |  |
| Platform.Ranges | 0.5.0 | 0.5.0 | 0.5.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| Platform.Ranges | 0.5.0 | 0.5.0 | 0.5.0 | experiments/issue-47/csharp-interop/packages.lock.json |  |
| System.ClientModel | 1.18.0 | 1.18.0 | 1.18.0 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| System.ClientModel | 1.18.0 | 1.18.0 | 1.18.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| System.Memory.Data | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| System.Memory.Data | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| System.Security.AccessControl | 6.0.1 | 6.0.1 | 6.0.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| System.Security.Cryptography.ProtectedData | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| System.Security.Cryptography.ProtectedData | 11.0.1 | 11.0.1 | 11.0.1 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | csharp/examples/packages.lock.json |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | csharp/src/Lino.Objects.Codec/Lino.Objects.Codec.csproj |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | csharp/src/Lino.Objects.Codec/packages.lock.json |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | experiments/issue-47/csharp-interop/packages.lock.json |  |
| xunit.analyzers | 2.4.0 | 2.4.0 | 2.4.0 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| xunit.runner.visualstudio | 4.0.2 | 4.0.2 | 4.0.2 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| xunit.runner.visualstudio | 4.0.2 | 4.0.2 | 4.0.2 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| xunit.v3 | 4.0.4 | 4.0.4 | 4.0.4 | csharp/tests/Lino.Objects.Codec.Tests/Lino.Objects.Codec.Tests.csproj |  |
| xunit.v3 | 4.0.4 | 4.0.4 | 4.0.4 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| xunit.v3.assert | 4.0.4 | 4.0.4 | 4.0.4 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| xunit.v3.common | 4.0.4 | 4.0.4 | 4.0.4 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| xunit.v3.core.mtp-v2 | 4.0.4 | 4.0.4 | 4.0.4 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| xunit.v3.extensibility.core | 4.0.4 | 4.0.4 | 4.0.4 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| xunit.v3.mtp-v2 | 4.0.4 | 4.0.4 | 4.0.4 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| xunit.v3.runner.common | 4.0.4 | 4.0.4 | 4.0.4 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |
| xunit.v3.runner.inproc.console | 4.0.4 | 4.0.4 | 4.0.4 | csharp/tests/Lino.Objects.Codec.Tests/packages.lock.json |  |

## pypi

| Package | Base | Latest stable | PR | File | Reason for older PR version |
| --- | --- | --- | --- | --- | --- |
| ast-serialize | 0.13.1 | 0.13.1 | 0.13.1 | python/requirements-dev.lock |  |
| attrs | 26.1.0 | 26.1.0 | 26.1.0 | python/requirements-dev.lock |  |
| backports-tarfile | 1.2.0 | 1.2.0 | 1.2.0 | python/requirements-dev.lock |  |
| boolean-py | 5.0 | 5.0 | 5.0 | python/requirements-dev.lock |  |
| build | 1.6.1 | 1.6.1 | 1.6.1 | python/pyproject.toml |  |
| build | 1.6.1 | 1.6.1 | 1.6.1 | python/requirements-dev.lock |  |
| cachecontrol | 0.15.0 | 0.15.0 | 0.15.0 | python/requirements-dev.lock |  |
| certifi | 2026.11.20 | 2026.11.20 | 2026.11.20 | python/requirements-dev.lock |  |
| cffi | 2.1.1 | 2.1.1 | 2.1.1 | python/requirements-dev.lock |  |
| cfgv | 3.5.0 | 3.5.0 | 3.5.0 | python/requirements-dev.lock |  |
| charset-normalizer | 3.5.3 | 3.5.3 | 3.5.3 | python/requirements-dev.lock |  |
| click | 8.5.1 | 8.5.1 | 8.5.1 | python/requirements-dev.lock |  |
| click-log | 0.4.0 | 0.4.0 | 0.4.0 | python/requirements-dev.lock |  |
| colorama | 0.4.6 | 0.4.6 | 0.4.6 | python/requirements-dev.lock |  |
| coverage | 7.18.0 | 7.18.1 | 7.18.1 | python/requirements-dev.lock |  |
| cryptography | 51.0.1 | 51.0.1 | 51.0.1 | python/requirements-dev.lock |  |
| cyclonedx-python-lib | 11.14.0 | 11.14.0 | 11.14.0 | python/requirements-dev.lock |  |
| defusedxml | 0.7.1 | 0.7.1 | 0.7.1 | python/requirements-dev.lock |  |
| distlib | 0.4.5 | 0.4.5 | 0.4.5 | python/requirements-dev.lock |  |
| docutils | 0.23.1 | 0.23.2 | 0.23.2 | python/requirements-dev.lock |  |
| filelock | 4.5.3 | 4.7.0 | 4.7.0 | python/requirements-dev.lock |  |
| id | 1.6.1 | 1.6.1 | 1.6.1 | python/requirements-dev.lock |  |
| identify | 2.6.20 | 2.6.20 | 2.6.20 | python/requirements-dev.lock |  |
| idna | 3.22 | 3.22 | 3.22 | python/requirements-dev.lock |  |
| importlib-metadata | 10.2.0 | 10.2.0 | 10.2.0 | python/requirements-dev.lock |  |
| iniconfig | 2.3.1 | 2.3.1 | 2.3.1 | python/requirements-dev.lock |  |
| jaraco-classes | 3.4.0 | 3.4.0 | 3.4.0 | python/requirements-dev.lock |  |
| jaraco-context | 6.1.2 | 6.1.2 | 6.1.2 | python/requirements-dev.lock |  |
| jaraco-functools | 4.6.0 | 4.6.0 | 4.6.0 | python/requirements-dev.lock |  |
| jeepney | 0.9.0 | 0.9.0 | 0.9.0 | python/requirements-dev.lock |  |
| jinja2 | 3.1.6 | 3.1.6 | 3.1.6 | python/requirements-dev.lock |  |
| keyring | 25.7.0 | 25.7.0 | 25.7.0 | python/requirements-dev.lock |  |
| lazy-importer | 0.1.0 | 0.1.0 | 0.1.0 | python/requirements-dev.lock |  |
| librt | 0.17.0 | 0.17.0 | 0.17.0 | python/requirements-dev.lock |  |
| license-expression | 30.4.4 | 30.4.4 | 30.4.4 | python/requirements-dev.lock |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | python/.pre-commit-config.yaml |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | python/pyproject.toml |  |
| links-notation | 0.36.0 | 0.36.0 | 0.36.0 | python/requirements-dev.lock |  |
| markdown-it-py | 4.3.0 | 4.4.0 | 4.4.0 | python/requirements-dev.lock |  |
| markupsafe | 3.0.4 | 3.0.4 | 3.0.4 | python/requirements-dev.lock |  |
| mdurl | 0.1.2 | 0.1.2 | 0.1.2 | python/requirements-dev.lock |  |
| more-itertools | 11.2.1 | 11.2.1 | 11.2.1 | python/requirements-dev.lock |  |
| msgpack | 1.2.4 | 1.2.4 | 1.2.4 | python/requirements-dev.lock |  |
| mypy | 2.5.0 | 2.5.0 | 2.5.0 | python/pyproject.toml |  |
| mypy | 2.5.0 | 2.5.0 | 2.5.0 | python/requirements-dev.lock |  |
| mypy-extensions | 1.2.0 | 1.2.0 | 1.2.0 | python/requirements-dev.lock |  |
| nh3 | 0.3.8 | 0.3.8 | 0.3.8 | python/requirements-dev.lock |  |
| nodeenv | 1.12.0 | 1.12.0 | 1.12.0 | python/requirements-dev.lock |  |
| packageurl-python | 0.17.6 | 0.17.6 | 0.17.6 | python/requirements-dev.lock |  |
| packaging | 26.4 | 26.4 | 26.4 | python/requirements-dev.lock |  |
| pathspec | 1.1.1 | 1.1.1 | 1.1.1 | python/requirements-dev.lock |  |
| pip | 26.3.1 | 26.3.1 | 26.3.1 | .github/workflows/python.yml |  |
| pip | 26.3.1 | 26.3.1 | 26.3.1 | .github/workflows/security.yml |  |
| pip | 26.3.1 | 26.3.1 | 26.3.1 | python/requirements-dev.lock |  |
| pip-api | 0.0.35 | 0.0.35 | 0.0.35 | python/requirements-dev.lock |  |
| pip-audit | 2.10.1 | 2.10.1 | 2.10.1 | python/pyproject.toml |  |
| pip-audit | 2.10.1 | 2.10.1 | 2.10.1 | python/requirements-dev.lock |  |
| pip-requirements-parser | 32.0.1 | 32.0.1 | 32.0.1 | python/requirements-dev.lock |  |
| platformdirs | 4.14.10 | 4.16.0 | 4.16.0 | python/requirements-dev.lock |  |
| pluggy | 1.7.0 | 1.7.0 | 1.7.0 | python/requirements-dev.lock |  |
| pre-commit | 4.7.0 | 4.7.0 | 4.7.0 | python/pyproject.toml |  |
| pre-commit | 4.7.0 | 4.7.0 | 4.7.0 | python/requirements-dev.lock |  |
| py-serializable | 2.2.0 | 2.2.0 | 2.2.0 | python/requirements-dev.lock |  |
| pycparser | 3.12 | 3.12 | 3.12 | python/requirements-dev.lock |  |
| pyflakes | 4.1.0 | 4.1.0 | 4.1.0 | .github/workflows/workflows.yml |  |
| pygments | 2.21.0 | 2.21.1 | 2.21.1 | python/requirements-dev.lock |  |
| pyparsing | 3.3.3 | 3.3.4 | 3.3.4 | python/requirements-dev.lock |  |
| pyproject-hooks | 1.3.3 | 1.3.3 | 1.3.3 | python/requirements-dev.lock |  |
| pytest | 9.2.0 | 9.2.0 | 9.2.0 | python/.pre-commit-config.yaml |  |
| pytest | 9.2.0 | 9.2.0 | 9.2.0 | python/pyproject.toml |  |
| pytest | 9.2.0 | 9.2.0 | 9.2.0 | python/requirements-dev.lock |  |
| pytest-cov | 7.1.0 | 7.1.0 | 7.1.0 | python/pyproject.toml |  |
| pytest-cov | 7.1.0 | 7.1.0 | 7.1.0 | python/requirements-dev.lock |  |
| python-discovery | 1.9.12 | 1.9.16 | 1.9.16 | python/requirements-dev.lock |  |
| pywin32-ctypes | 0.2.3 | 0.2.3 | 0.2.3 | python/requirements-dev.lock |  |
| pyyaml | 6.0.4 | 6.0.5 | 6.0.5 | python/requirements-dev.lock |  |
| readme-renderer | 46.0 | 46.0 | 46.0 | python/requirements-dev.lock |  |
| requests | 2.34.2 | 2.34.2 | 2.34.2 | python/requirements-dev.lock |  |
| requests-toolbelt | 1.0.0 | 1.0.0 | 1.0.0 | python/requirements-dev.lock |  |
| rfc3986 | 2.0.0 | 2.0.0 | 2.0.0 | python/requirements-dev.lock |  |
| rich | 15.0.0 | 15.0.0 | 15.0.0 | python/requirements-dev.lock |  |
| ruff | 0.17.8 | 0.17.8 | 0.17.8 | python/pyproject.toml |  |
| ruff | 0.17.8 | 0.17.8 | 0.17.8 | python/requirements-dev.lock |  |
| scriv | 1.8.2 | 1.8.2 | 1.8.2 | python/pyproject.toml |  |
| scriv | 1.8.2 | 1.8.2 | 1.8.2 | python/requirements-dev.lock |  |
| secretstorage | 3.5.0 | 3.5.0 | 3.5.0 | python/requirements-dev.lock |  |
| setuptools | 84.2.1 | 84.2.1 | 84.2.1 | python/pyproject.toml |  |
| setuptools | 84.2.1 | 84.2.1 | 84.2.1 | python/requirements-dev.lock |  |
| sortedcontainers | 2.4.0 | 2.4.0 | 2.4.0 | python/requirements-dev.lock |  |
| tomli | 2.5.0 | 2.5.0 | 2.5.0 | python/requirements-dev.lock |  |
| tomli-w | 1.2.0 | 1.2.0 | 1.2.0 | python/requirements-dev.lock |  |
| twine | 7.0.0 | 7.0.0 | 7.0.0 | python/pyproject.toml |  |
| twine | 7.0.0 | 7.0.0 | 7.0.0 | python/requirements-dev.lock |  |
| typing-extensions | 4.16.0 | 4.16.0 | 4.16.0 | python/requirements-dev.lock |  |
| urllib3 | 2.8.0 | 2.8.1 | 2.8.1 | python/requirements-dev.lock |  |
| virtualenv | 21.17.5 | 21.19.0 | 21.19.0 | python/requirements-dev.lock |  |
| wheel | 0.48.0 | 0.48.0 | 0.48.0 | python/pyproject.toml |  |
| wheel | 0.48.0 | 0.48.0 | 0.48.0 | python/requirements-dev.lock |  |
| zipp | 4.1.2 | 4.1.2 | 4.1.2 | python/requirements-dev.lock |  |

## toolchain

| Package | Base | Latest stable | PR | File | Reason for older PR version |
| --- | --- | --- | --- | --- | --- |
| dotnet-sdk | 11.0.101 | 11.0.101 | 11.0.101 | csharp/global.json |  |
| node | 26.15.1 | 26.15.1 | 26.15.1 | .github/workflows/csharp.yml |  |
| node | 26.15.1 | 26.15.1 | 26.15.1 | .github/workflows/dependencies.yml |  |
| node | 26.15.1 | 26.15.1 | 26.15.1 | .github/workflows/js.yml |  |
| node | 26.15.1 | 26.15.1 | 26.15.1 | .github/workflows/parity.yml |  |
| node | 26.15.1 | 26.15.1 | 26.15.1 | .github/workflows/python.yml |  |
| node | 26.15.1 | 26.15.1 | 26.15.1 | .github/workflows/rerun-unacquired.yml |  |
| node | 26.15.1 | 26.15.1 | 26.15.1 | .github/workflows/rust.yml |  |
| node | 26.15.1 | 26.15.1 | 26.15.1 | .github/workflows/scripts.yml |  |
| node | 26.15.1 | 26.15.1 | 26.15.1 | .github/workflows/security.yml |  |
| node | 26.15.1 | 26.15.1 | 26.15.1 | js/package.json |  |
| node | 26.15.1 | 26.15.1 | 26.15.1 | package.json |  |
| python | 3.15.3 | 3.15.3 | 3.15.3 | .github/workflows/dependencies.yml |  |
| python | 3.11, 3.15.3 | 3.15.3 | 3.11, 3.15.3 | .github/workflows/python.yml | Lowest supported interpreter, tracks 3.11 patches |
| python | 3.15.3 | 3.15.3 | 3.15.3 | .github/workflows/security.yml |  |
| rust | 1.101.0 | 1.101.0 | 1.101.0 | .github/workflows/dependencies.yml |  |
| rust | 1.101.0 | 1.101.0 | 1.101.0 | .github/workflows/rust.yml |  |
| rust | 1.101.0 | 1.101.0 | 1.101.0 | .github/workflows/security.yml |  |
| rust | 1.101.0 | 1.101.0 | 1.101.0 | rust-toolchain.toml |  |
