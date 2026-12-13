# Dependency inventory

Baseline `1a7f787`. The current column includes manifest floors, exact runtime pins,
and versions resolved by every committed lockfile. Multiple versions indicate multiple
resolved copies or a platform-specific dependency. The registry column records the latest
stable release from npm, PyPI, the crates.io sparse index, NuGet, GitHub or the runtime
distribution index. The Rust action uses its default branch SHA.

See [verification notes](verification.md) for registry differences and migration evidence.

## JavaScript

| Dependency | Baseline | Current | Registry |
| --- | --- | --- | --- |
| `@cacheable/memory` | lock 2.2.0 | lock 2.2.0 | 2.2.0 |
| `@cacheable/utils` | lock 2.5.0 | lock 2.5.0 | 2.5.0 |
| `@changesets/apply-release-plan` | lock 8.2.0 | lock 8.2.0 | 8.2.0 |
| `@changesets/assemble-release-plan` | lock 7.1.0 | lock 7.1.0 | 7.1.0 |
| `@changesets/changelog-git` | lock 1.0.1 | lock 1.0.1 | 1.0.1 |
| `@changesets/cli` | lock 3.1.0<br>pin 3.1.0 | lock 3.2.0<br>pin 3.2.0 | 3.2.0 |
| `@changesets/config` | lock 4.1.0 | lock 4.1.0 | 4.1.0 |
| `@changesets/errors` | lock 1.0.0 | lock 1.0.0 | 1.0.0 |
| `@changesets/format` | lock 0.1.3 | lock 0.1.3 | 0.1.3 |
| `@changesets/get-dependents-graph` | lock 3.0.1 | lock 3.0.1 | 3.0.1 |
| `@changesets/git` | lock 4.0.2 | lock 4.0.2 | 4.0.2 |
| `@changesets/parse` | lock 1.1.0 | lock 1.1.0 | 1.1.0 |
| `@changesets/pre` | lock 3.0.1 | lock 3.0.1 | 3.0.1 |
| `@changesets/read` | lock 1.1.0 | lock 1.1.0 | 1.1.0 |
| `@changesets/should-skip-package` | lock 1.0.1 | lock 1.0.1 | 1.0.1 |
| `@changesets/types` | lock 7.1.0 | lock 7.1.0 | 7.1.0 |
| `@changesets/write` | lock 1.1.0 | lock 1.1.1 | 1.1.1 |
| `@clack/core` | lock 1.6.0 | lock 1.6.0 | 1.6.0 |
| `@clack/prompts` | lock 1.9.0 | lock 1.9.0 | 1.9.0 |
| `@dual-bundle/import-meta-resolve` | lock 4.2.1 | lock 4.2.1 | 4.2.1 |
| `@eslint-community/eslint-utils` | lock 4.10.1 | lock 4.10.1 | 4.10.1 |
| `@eslint-community/regexpp` | lock 4.12.3 | lock 4.12.4 | 4.12.4 |
| `@eslint/config-array` | lock 0.23.7 | lock 0.23.7 | 0.23.7 |
| `@eslint/config-helpers` | lock 0.7.0 | lock 0.7.0 | 0.7.0 |
| `@eslint/core` | lock 1.2.1 | lock 1.2.1 | 1.2.1 |
| `@eslint/js` | lock 10.0.1<br>pin 10.0.1 | lock 10.0.1<br>pin 10.0.1 | 10.0.1 |
| `@eslint/object-schema` | lock 3.0.5 | lock 3.0.5 | 3.0.5 |
| `@eslint/plugin-kit` | lock 0.7.3 | lock 0.7.3 | 0.7.3 |
| `@gar/promise-retry` | bundled 1.0.3 | bundled 1.0.3 | 1.0.3 |
| `@humanfs/core` | lock 0.19.2 | lock 0.19.2 | 0.20.0 |
| `@humanfs/node` | lock 0.16.8 | lock 0.16.8 | 0.17.0 |
| `@humanfs/types` | lock 0.15.0 | lock 0.15.0 | 0.16.0 |
| `@humanwhocodes/module-importer` | lock 1.0.1 | lock 1.0.1 | 1.0.1 |
| `@humanwhocodes/retry` | lock 0.4.3 | lock 0.4.3 | 0.4.3 |
| `@isaacs/fs-minipass` | bundled 4.0.1 | bundled 4.0.1 | 4.0.1 |
| `@isaacs/nonrecursive-glob-match` | lock 1.1.0 | lock 1.1.0 | 1.1.0 |
| `@isaacs/string-locale-compare` | bundled 1.1.0 | bundled 1.1.0 | 1.1.0 |
| `@keyv/bigmap` | lock 1.3.1 | lock 1.3.1 | 6.2.0 |
| `@keyv/serialize` | lock 1.1.1 | lock 1.1.1 | 1.1.1 |
| `@manypkg/find-root` | lock 3.1.0 | lock 3.1.0 | 3.1.0 |
| `@manypkg/get-packages` | lock 3.1.0 | lock 3.1.0 | 3.1.0 |
| `@manypkg/tools` | lock 2.1.2 | lock 2.1.2 | 2.1.2 |
| `@npmcli/agent` | bundled 5.0.2 | bundled 5.0.2 | 5.0.2 |
| `@npmcli/arborist` | bundled 10.0.5 | bundled 10.0.5 | 10.0.5 |
| `@npmcli/config` | bundled 11.2.1 | bundled 11.2.1 | 11.2.1 |
| `@npmcli/fs` | bundled 6.0.0 | bundled 6.0.0 | 6.0.0 |
| `@npmcli/git` | bundled 8.0.0 | bundled 8.0.0 | 8.0.0 |
| `@npmcli/installed-package-contents` | bundled 5.0.0 | bundled 5.0.0 | 5.0.0 |
| `@npmcli/map-workspaces` | bundled 6.0.0 | bundled 6.0.0 | 6.0.1 |
| `@npmcli/metavuln-calculator` | bundled 10.0.0 | bundled 10.0.0 | 10.0.1 |
| `@npmcli/name-from-folder` | bundled 5.0.0 | bundled 5.0.0 | 5.0.0 |
| `@npmcli/node-gyp` | bundled 6.0.0 | bundled 6.0.0 | 6.0.0 |
| `@npmcli/package-json` | bundled 8.0.0 | bundled 8.0.0 | 8.0.1 |
| `@npmcli/promise-spawn` | bundled 10.0.1 | bundled 10.0.1 | 10.0.2 |
| `@npmcli/query` | bundled 5.0.0 | bundled 5.0.0 | 6.0.0 |
| `@npmcli/redact` | bundled 5.0.0 | bundled 5.0.0 | 5.0.0 |
| `@npmcli/run-script` | bundled 11.0.0 | bundled 11.0.0 | 11.0.1 |
| `@peggyjs/from-mem` | lock 4.0.0 | lock 4.0.0 | 4.0.0 |
| `@pkgr/core` | lock 0.3.6 | lock 0.3.6 | 0.3.6 |
| `@pnpm/deps.graph-sequencer` | lock 1100.0.1 | lock 1100.0.1 | 1101.0.1 |
| `@sec-ant/readable-stream` | lock 0.4.1 | lock 0.4.1 | 0.7.1 |
| `@sigstore/bundle` | bundled 5.0.0 | bundled 5.0.0 | 5.0.1 |
| `@sigstore/core` | bundled 4.0.1 | bundled 4.0.1 | 4.0.2 |
| `@sigstore/protobuf-specs` | bundled 0.5.1 | bundled 0.5.1 | 0.5.2 |
| `@sigstore/sign` | bundled 5.0.0 | bundled 5.0.0 | 5.1.2 |
| `@sigstore/tuf` | bundled 5.0.0 | bundled 5.0.0 | 5.0.2 |
| `@sigstore/verify` | bundled 4.1.0 | bundled 4.1.0 | 4.1.5 |
| `@sindresorhus/merge-streams` | lock 4.0.0 | lock 4.0.0 | 4.0.0 |
| `@tufjs/canonical-json` | bundled 2.0.0 | bundled 2.0.0 | 2.0.0 |
| `@tufjs/models` | bundled 5.0.0 | bundled 5.0.0 | 5.0.3 |
| `@types/estree` | lock 1.0.10 | lock 1.0.11 | 1.0.11 |
| `@types/json-schema` | lock 7.0.15 | lock 7.0.15 | 7.0.15 |
| `abbrev` | bundled 5.0.0 | bundled 5.0.0 | 5.0.0 |
| `acorn` | lock 8.19.0 | lock 8.19.2 | 8.19.2 |
| `acorn-jsx` | lock 5.3.2 | lock 5.3.2 | 5.3.2 |
| `agent-base` | bundled 9.0.0 | bundled 9.0.0 | 9.0.0 |
| `ajv` | lock 6.15.0 | lock 6.15.0 | 8.20.0 |
| `ansi-regex` | lock 6.6.0 | lock 6.6.0 | 6.6.0 |
| `ansi-styles` | lock 6.2.3 | lock 6.2.3 | 7.0.0 |
| `aproba` | bundled 2.1.0 | bundled 2.1.0 | 2.1.0 |
| `archy` | bundled 1.0.0 | bundled 1.0.0 | 1.0.0 |
| `balanced-match` | bundled 4.0.4<br>lock 4.0.4 | bundled 4.0.4<br>lock 4.0.4 | 5.0.0 |
| `bin-links` | bundled 7.0.1 | bundled 7.0.1 | 7.0.1 |
| `binary-extensions` | bundled 3.1.0 | bundled 3.1.0 | 3.2.0 |
| `brace-expansion` | bundled 5.0.12<br>lock 5.1.2 | bundled 5.0.12<br>lock 5.1.4 | 5.1.4 |
| `cac` | lock 7.1.0 | lock 7.1.1 | 7.1.1 |
| `cacache` | bundled 21.0.1 | bundled 21.0.1 | 21.0.2 |
| `cacheable` | lock 2.5.0 | lock 2.5.0 | 2.5.0 |
| `chalk` | bundled 5.6.2 | bundled 5.6.2 | 6.0.1 |
| `chownr` | bundled 3.0.0 | bundled 3.0.0 | 3.0.0 |
| `ci-info` | bundled 4.4.0 | bundled 4.4.0 | 4.5.0 |
| `cidr-regex` | bundled 6.0.0 | bundled 6.0.0 | 7.1.2 |
| `cliui` | lock 9.0.1 | lock 9.0.1 | 9.0.1 |
| `cmd-shim` | bundled 9.0.2 | bundled 9.0.2 | 9.0.2 |
| `command-stream` | lock 3.0.1<br>pin 3.0.1 | lock 4.0.0<br>pin 4.0.0 | 4.0.0 |
| `commander` | lock 14.0.3 | lock 14.0.3 | 15.1.0 |
| `common-ancestor-path` | bundled 2.0.0 | bundled 2.0.0 | 2.0.0 |
| `cross-spawn` | lock 7.1.2 | lock 7.1.2, 8.0.0 | 8.0.0 |
| `cssesc` | bundled 3.0.0 | bundled 3.0.0 | 3.0.0 |
| `debug` | bundled 4.4.3<br>lock 4.4.3 | bundled 4.4.3<br>lock 4.4.3 | 4.4.3 |
| `deep-is` | lock 0.1.4 | lock 0.1.4 | 0.1.4 |
| `diff` | bundled 8.0.4 | bundled 8.0.4 | 9.0.0 |
| `emoji-regex` | lock 10.6.0 | lock 10.6.0 | 11.0.0 |
| `env-paths` | bundled 2.2.1 | bundled 2.2.1 | 4.0.0 |
| `escalade` | lock 3.2.0 | lock 3.2.0 | 3.2.0 |
| `escape-string-regexp` | lock 4.0.0 | lock 4.0.0 | 5.0.0 |
| `eslint` | lock 10.16.0<br>pin 10.16.0 | lock 10.17.0<br>pin 10.17.0 | 10.17.0 |
| `eslint-config-prettier` | lock 10.1.9<br>pin 10.1.9 | lock 10.2.0<br>pin 10.2.0 | 10.2.0 |
| `eslint-plugin-prettier` | lock 5.5.7<br>pin 5.5.7 | lock 5.5.7<br>pin 5.5.7 | 5.5.7 |
| `eslint-scope` | lock 9.1.2 | lock 9.1.3 | 9.1.3 |
| `eslint-visitor-keys` | lock 3.4.3, 5.0.1 | lock 3.4.3, 5.0.1 | 5.0.1 |
| `espree` | lock 11.2.0 | lock 11.2.0 | 11.2.0 |
| `esquery` | lock 1.7.0 | lock 1.7.0 | 1.7.0 |
| `estraverse` | lock 5.3.0 | lock 5.3.0 | 5.3.0 |
| `esutils` | lock 2.0.3 | lock 2.0.3 | 2.0.3 |
| `execa` | lock 10.2.1 | lock 10.2.1 | 10.2.1 |
| `exponential-backoff` | bundled 3.1.3 | bundled 3.1.3 | 3.1.3 |
| `fast-deep-equal` | lock 3.1.3 | lock 3.1.3 | 3.1.3 |
| `fast-diff` | lock 1.3.0 | lock 1.3.0 | 1.3.0 |
| `fast-json-stable-stringify` | lock 2.1.0 | lock 2.1.0 | 2.1.0 |
| `fast-levenshtein` | lock 2.0.6 | lock 2.0.6 | 3.0.0 |
| `fast-string-truncated-width` | lock 3.0.3 | lock 3.0.3 | 3.0.3 |
| `fast-string-width` | lock 3.0.2 | lock 3.0.2 | 3.0.2 |
| `fast-wrap-ansi` | lock 0.2.2 | lock 0.2.4 | 0.2.4 |
| `fastest-levenshtein` | bundled 1.0.16 | bundled 1.0.16 | 1.0.16 |
| `fdir` | bundled 6.5.0<br>lock 6.5.0 | bundled 6.5.0<br>lock 6.5.0 | 6.5.0 |
| `figures` | lock 6.1.0 | lock 6.1.0 | 6.1.0 |
| `file-entry-cache` | lock 11.1.5 | lock 11.1.5 | 11.1.5 |
| `find-up` | lock 5.0.0 | lock 5.0.0 | 8.0.0 |
| `flat-cache` | lock 6.1.23 | lock 6.1.23 | 6.1.23 |
| `flatted` | lock 3.4.4 | lock 3.6.1 | 3.6.1 |
| `fs-minipass` | bundled 3.0.3 | bundled 3.0.3 | 3.0.3 |
| `get-caller-file` | lock 2.0.5 | lock 2.0.5 | 2.0.5 |
| `get-east-asian-width` | lock 1.7.0 | lock 1.7.0 | 1.7.0 |
| `get-stream` | lock 9.0.1 | lock 9.0.1 | 9.0.1 |
| `getenv` | lock 2.0.0 | lock 2.0.0 | 2.0.0 |
| `glob` | bundled 13.0.6 | bundled 13.0.6 | 15.0.3 |
| `glob-parent` | lock 6.0.2 | lock 6.0.2 | 7.0.0 |
| `graceful-fs` | bundled 4.2.11 | bundled 4.2.11 | 4.2.12 |
| `hashery` | lock 1.5.1 | lock 1.5.1 | 4.0.0 |
| `hookified` | lock 1.15.1, 2.2.0 | lock 1.15.1, 2.2.0 | 3.3.0 |
| `hosted-git-info` | bundled 10.1.1 | bundled 10.1.1 | 10.1.1 |
| `http-cache-semantics` | bundled 4.3.0 | bundled 4.3.0 | 4.3.0 |
| `http-proxy-agent` | bundled 9.1.0 | bundled 9.1.0 | 9.1.0 |
| `https-proxy-agent` | bundled 9.1.0 | bundled 9.1.0 | 9.1.0 |
| `human-id` | lock 4.2.2 | lock 4.2.2 | 4.2.2 |
| `human-signals` | lock 8.0.1 | lock 8.0.1 | 8.0.1 |
| `husky` | lock 9.1.7<br>pin 9.1.7 | lock 9.1.7<br>pin 9.1.7 | 9.1.7 |
| `iconv-lite` | bundled 0.7.3 | bundled 0.7.3 | 0.7.3 |
| `ignore` | lock 5.3.2 | lock 5.3.2 | 7.0.17 |
| `ignore-walk` | bundled 9.0.0 | bundled 9.0.0 | 9.0.1 |
| `import-meta-resolve` | lock 4.2.0 | lock 4.2.0 | 4.2.0 |
| `imurmurhash` | lock 0.1.4 | lock 0.1.4 | 0.1.4 |
| `ini` | bundled 7.0.0 | bundled 7.0.0 | 7.0.0 |
| `init-package-json` | bundled 9.0.0 | bundled 9.0.0 | 9.0.1 |
| `ip-address` | bundled 10.7.5 | bundled 10.7.5 | 10.7.7 |
| `is-cidr` | bundled 7.0.0 | bundled 7.0.0 | 7.0.3 |
| `is-extglob` | lock 2.1.1 | lock 2.1.1 | 2.1.1 |
| `is-glob` | lock 4.0.3 | lock 4.0.3 | 4.0.3 |
| `is-plain-obj` | lock 4.1.0 | lock 4.1.0 | 4.1.0 |
| `is-stream` | lock 4.0.1 | lock 4.0.1 | 4.0.1 |
| `is-unicode-supported` | lock 2.1.0 | lock 2.1.0 | 2.1.0 |
| `isexe` | bundled 4.0.0<br>lock 2.0.0 | bundled 4.0.0<br>lock 2.0.0 | 4.0.0 |
| `jju` | lock 1.4.0 | lock 1.4.0 | 1.4.0 |
| `jscpd` | lock 5.4.3<br>pin 5.4.3 | lock 5.4.3<br>pin 5.4.3 | 5.4.3 |
| `jscpd-darwin-arm64` | lock 5.4.3 | lock 5.4.3 | 5.4.3 |
| `jscpd-darwin-x64` | lock 5.4.3 | lock 5.4.3 | 5.4.3 |
| `jscpd-linux-arm64-gnu` | lock 5.4.3 | lock 5.4.3 | 5.4.3 |
| `jscpd-linux-arm64-musl` | lock 5.4.3 | lock 5.4.3 | 5.4.3 |
| `jscpd-linux-x64-gnu` | lock 5.4.3 | lock 5.4.3 | 5.4.3 |
| `jscpd-linux-x64-musl` | lock 5.4.3 | lock 5.4.3 | 5.4.3 |
| `jscpd-windows-arm64-msvc` | lock 5.4.3 | lock 5.4.3 | 5.4.3 |
| `jscpd-windows-x64-msvc` | lock 5.4.3 | lock 5.4.3 | 5.4.3 |
| `json-parse-even-better-errors` | bundled 6.0.0 | bundled 6.0.0 | 6.0.0 |
| `json-schema-traverse` | lock 0.4.1 | lock 0.4.1 | 1.0.0 |
| `json-stable-stringify-without-jsonify` | lock 1.0.1 | lock 1.0.1 | 1.0.1 |
| `json-stringify-nice` | bundled 1.1.4 | bundled 1.1.4 | 1.1.4 |
| `jsonc-parser` | lock 3.3.1 | lock 3.3.1 | 3.3.1 |
| `jsonparse` | bundled 1.3.1 | bundled 1.3.1 | 1.3.1 |
| `just-diff` | bundled 6.0.2 | bundled 6.0.2 | 6.0.2 |
| `just-diff-apply` | bundled 5.5.0 | bundled 5.5.0 | 5.5.0 |
| `keyv` | lock 5.6.0 | lock 5.6.0 | 6.2.0 |
| `launch-editor` | lock 2.14.2 | lock 2.14.2 | 2.14.2 |
| `levn` | lock 0.4.1 | lock 0.4.1 | 0.4.1 |
| `libnpmaccess` | bundled 11.0.0 | bundled 11.0.0 | 11.0.0 |
| `libnpmdiff` | bundled 9.0.5 | bundled 9.0.5 | 9.0.5 |
| `libnpmexec` | bundled 11.0.6 | bundled 11.0.6 | 11.0.6 |
| `libnpmfund` | bundled 8.0.5 | bundled 8.0.5 | 8.0.5 |
| `libnpmorg` | bundled 9.0.0 | bundled 9.0.0 | 9.0.0 |
| `libnpmpack` | bundled 10.0.5 | bundled 10.0.5 | 10.0.5 |
| `libnpmpublish` | bundled 12.0.1 | bundled 12.0.1 | 12.0.1 |
| `libnpmsearch` | bundled 10.0.0 | bundled 10.0.0 | 10.0.0 |
| `libnpmteam` | bundled 9.0.0 | bundled 9.0.0 | 9.0.0 |
| `libnpmversion` | bundled 9.0.0 | bundled 9.0.0 | 9.0.0 |
| `links-notation` | lock 0.31.8, 0.32.0<br>override 0.31.8<br>pin 0.32.0 | lock 0.33.0<br>override 0.33.0<br>pin 0.33.0 | 0.33.0 |
| `lino-arguments` | lock 0.4.1<br>pin 0.4.1 | lock 0.4.1<br>pin 0.4.1 | 0.4.1 |
| `lino-env` | lock 0.2.8 | lock 0.2.8 | 0.2.8 |
| `lint-staged` | lock 17.6.3<br>pin 17.6.3 | lock 17.7.0<br>pin 17.7.0 | 17.7.0 |
| `locate-path` | lock 6.0.0 | lock 6.0.0 | 8.0.0 |
| `lru-cache` | bundled 11.5.2 | bundled 11.5.2 | 11.6.0 |
| `make-fetch-happen` | bundled 16.0.1 | bundled 16.0.1 | 16.0.2 |
| `meta-language` | lock 0.46.0 | lock 0.46.0 | 0.46.0 |
| `minimatch` | bundled 10.2.5<br>lock 11.0.10 | bundled 10.2.5<br>lock 11.0.13 | 11.0.13 |
| `minipass` | bundled 3.3.6, 7.1.3 | bundled 3.3.6, 7.1.3 | 7.1.3 |
| `minipass-collect` | bundled 2.0.1 | bundled 2.0.1 | 2.0.1 |
| `minipass-fetch` | bundled 6.0.0 | bundled 6.0.0 | 6.0.1 |
| `minipass-flush` | bundled 1.0.6 | bundled 1.0.6 | 2.0.1 |
| `minipass-pipeline` | bundled 1.2.4 | bundled 1.2.4 | 3.0.1 |
| `minipass-sized` | bundled 2.0.0 | bundled 2.0.0 | 2.0.0 |
| `minizlib` | bundled 3.1.0 | bundled 3.1.0 | 3.1.0 |
| `ms` | bundled 2.1.3<br>lock 2.1.3 | bundled 2.1.3<br>lock 2.1.3 | 2.1.3 |
| `mute-stream` | bundled 4.0.0 | bundled 4.0.0 | 4.0.0 |
| `natural-compare` | lock 1.4.0 | lock 1.4.0 | 1.4.0 |
| `negotiator` | bundled 1.0.0 | bundled 1.0.0 | 1.1.0 |
| `node-addon-api` | lock 7.1.1 | lock 7.1.1 | 8.9.2 |
| `node-gyp` | bundled 13.0.0 | bundled 13.0.0 | 13.2.0 |
| `node-pty` | lock 1.1.0 | lock 1.1.0 | 1.1.0 |
| `nopt` | bundled 10.0.1 | bundled 10.0.1 | 10.0.1 |
| `npm` | lock 12.2.3<br>pin 12.2.3 | lock 12.2.3<br>pin 12.2.3 | 12.2.3 |
| `npm-audit-report` | bundled 8.0.0 | bundled 8.0.0 | 8.0.0 |
| `npm-bundled` | bundled 6.0.0 | bundled 6.0.0 | 6.0.0 |
| `npm-install-checks` | bundled 9.0.0 | bundled 9.0.0 | 9.0.0 |
| `npm-normalize-package-bin` | bundled 6.0.0 | bundled 6.0.0 | 6.0.0 |
| `npm-package-arg` | bundled 14.0.0 | bundled 14.0.0 | 14.0.0 |
| `npm-packlist` | bundled 11.3.0 | bundled 11.3.0 | 11.3.2 |
| `npm-pick-manifest` | bundled 12.0.0 | bundled 12.0.0 | 12.0.0 |
| `npm-profile` | bundled 13.0.1 | bundled 13.0.1 | 13.0.2 |
| `npm-registry-fetch` | bundled 20.0.1 | bundled 20.0.1 | 20.0.2 |
| `npm-run-path` | lock 6.0.0 | lock 6.0.0 | 6.0.0 |
| `npm-user-validate` | bundled 5.0.0 | bundled 5.0.0 | 5.0.0 |
| `optionator` | lock 0.9.4 | lock 0.9.4 | 0.9.4 |
| `p-limit` | lock 3.1.0 | lock 3.1.0 | 7.3.3 |
| `p-locate` | lock 5.0.0 | lock 5.0.0 | 7.0.0 |
| `p-map` | bundled 7.0.5 | bundled 7.0.5 | 7.1.2 |
| `package-manager-detector` | lock 1.10.0 | lock 1.10.0 | 1.10.0 |
| `pacote` | bundled 22.0.1 | bundled 22.0.1 | 22.0.2 |
| `parse-conflict-json` | bundled 6.0.0 | bundled 6.0.0 | 6.0.0 |
| `parse-ms` | lock 4.0.0 | lock 4.0.0 | 5.0.0 |
| `path-exists` | lock 4.0.0 | lock 4.0.0 | 5.0.0 |
| `path-key` | lock 3.1.1, 4.0.0 | lock 3.1.1, 4.0.0 | 4.0.0 |
| `path-scurry` | bundled 2.0.2 | bundled 2.0.2 | 4.1.2 |
| `peggy` | lock 5.1.1<br>override 5.1.1 | lock 5.1.1<br>override 5.1.1 | 5.1.1 |
| `picocolors` | lock 1.1.1 | lock 1.1.1 | 1.1.1 |
| `picomatch` | bundled 4.0.5<br>lock 4.0.7 | bundled 4.0.5<br>lock 4.0.7 | 4.0.7 |
| `postcss-selector-parser` | bundled 7.1.6 | bundled 7.1.6 | 7.2.1 |
| `prelude-ls` | lock 1.2.1 | lock 1.2.1 | 1.2.1 |
| `prettier` | lock 3.10.2<br>pin 3.10.2 | lock 3.10.2<br>pin 3.10.2 | 3.10.2 |
| `prettier-linter-helpers` | lock 1.0.1 | lock 1.0.1 | 1.0.1 |
| `pretty-ms` | lock 9.3.1 | lock 9.3.1 | 10.0.0 |
| `proc-log` | bundled 7.0.0 | bundled 7.0.0 | 7.0.0 |
| `proggy` | bundled 4.0.0 | bundled 4.0.0 | 5.0.0 |
| `promise-all-reject-late` | bundled 1.0.1 | bundled 1.0.1 | 1.0.1 |
| `promise-call-limit` | bundled 3.0.2 | bundled 3.0.2 | 3.0.2 |
| `promzard` | bundled 4.0.0 | bundled 4.0.0 | 4.0.0 |
| `proxy-agent-negotiate` | bundled 1.1.0 | bundled 1.1.0 | 1.1.0 |
| `punycode` | lock 2.3.1 | lock 2.3.1 | 2.3.1 |
| `qified` | lock 0.10.1 | lock 0.10.1 | 0.13.3 |
| `qrcode-terminal` | bundled 0.12.0 | bundled 0.12.0 | 0.12.0 |
| `read` | bundled 6.0.0 | bundled 6.0.0 | 6.0.0 |
| `read-cmd-shim` | bundled 7.0.1 | bundled 7.0.1 | 7.0.1 |
| `safer-buffer` | bundled 2.1.2 | bundled 2.1.2 | 2.1.2 |
| `semver` | bundled 7.8.6<br>lock 7.8.6<br>override 7.8.6 | bundled 7.8.6<br>lock 7.8.6<br>override 7.8.6 | 7.8.6 |
| `shebang-command` | lock 2.0.0 | lock 2.0.0 | 2.0.0 |
| `shebang-regex` | lock 3.0.0 | lock 3.0.0 | 4.0.0 |
| `shell-quote` | lock 1.12.0 | lock 1.12.0 | 1.12.0 |
| `signal-exit` | bundled 4.1.0<br>lock 4.1.0 | bundled 4.1.0<br>lock 4.1.0 | 4.1.0 |
| `sigstore` | bundled 5.0.0 | bundled 5.0.0 | 5.0.2 |
| `sisteransi` | lock 2.0.0 | lock 2.0.1 | 2.0.1 |
| `smart-buffer` | bundled 4.2.0 | bundled 4.2.0 | 4.2.0 |
| `socks` | bundled 2.8.9 | bundled 2.8.9 | 2.8.11 |
| `socks-proxy-agent` | bundled 10.1.0 | bundled 10.1.0 | 10.1.0 |
| `source-map-generator` | lock 2.0.7<br>override 2.0.7 | lock 2.0.7<br>override 2.0.7 | 2.0.7 |
| `spdx-exceptions` | bundled 2.5.0 | bundled 2.5.0 | 2.5.0 |
| `spdx-expression-parse` | bundled 4.0.0 | bundled 4.0.0 | 5.0.0 |
| `spdx-license-ids` | bundled 3.0.23 | bundled 3.0.23 | 3.0.24 |
| `ssri` | bundled 14.0.0 | bundled 14.0.0 | 14.0.0 |
| `string-argv` | lock 0.4.0 | lock 0.4.0 | 0.4.0 |
| `string-width` | lock 7.2.0, 8.3.0 | lock 7.2.0, 8.3.0 | 9.0.0 |
| `strip-ansi` | lock 7.2.0 | lock 7.2.0 | 7.2.0 |
| `strip-final-newline` | lock 4.0.0 | lock 4.0.0 | 4.0.0 |
| `supports-color` | bundled 10.2.2 | bundled 10.2.2 | 11.0.0 |
| `synckit` | lock 0.12.3 | lock 0.12.3 | 0.12.3 |
| `tar` | bundled 7.5.22 | bundled 7.5.22 | 8.1.8 |
| `text-table` | bundled 0.2.0 | bundled 0.2.0 | 0.2.0 |
| `tiny-relative-date` | bundled 2.0.2 | bundled 2.0.2 | 2.0.2 |
| `tinyexec` | lock 1.4.0 | lock 1.5.1 | 1.5.1 |
| `tinyglobby` | bundled 0.2.17<br>lock 0.2.17 | bundled 0.2.17<br>lock 0.2.17 | 0.2.17 |
| `treeverse` | bundled 3.0.0 | bundled 3.0.0 | 3.0.0 |
| `tuf-js` | bundled 6.0.0 | bundled 6.0.0 | 6.0.3 |
| `type-check` | lock 0.4.0 | lock 0.4.0 | 0.4.0 |
| `undici` | bundled 6.29.1 | bundled 6.29.1 | 8.14.1 |
| `unicorn-magic` | lock 0.3.0 | lock 0.3.0 | 0.4.1 |
| `uri-js` | lock 4.4.1 | lock 4.4.1 | 4.4.1 |
| `util-deprecate` | bundled 1.0.2 | bundled 1.0.2 | 1.0.2 |
| `validate-npm-package-name` | bundled 8.0.0 | bundled 8.0.0 | 8.0.0 |
| `walk-up-path` | bundled 4.0.0 | bundled 4.0.0 | 4.0.0 |
| `which` | bundled 7.0.0<br>lock 2.0.2 | bundled 7.0.0<br>lock 2.0.2 | 7.0.0 |
| `which-command` | lock 0.1.0 | lock 0.1.0 | 0.1.0 |
| `word-wrap` | lock 1.2.5 | lock 1.2.5 | 1.2.5 |
| `wrap-ansi` | lock 9.0.2 | lock 9.0.2 | 10.0.2 |
| `write-file-atomic` | bundled 8.0.0 | bundled 8.0.0 | 8.0.0 |
| `y18n` | lock 5.0.8 | lock 5.0.8 | 5.0.8 |
| `yallist` | bundled 4.0.0, 5.0.0 | bundled 4.0.0, 5.0.0 | 5.0.0 |
| `yaml` | lock 2.9.1 | lock 2.9.1 | 2.9.1 |
| `yargs` | lock 18.2.0 | lock 18.2.1 | 18.2.1 |
| `yargs-parser` | lock 22.0.0 | lock 22.0.0 | 22.0.0 |
| `yocto-queue` | lock 0.1.0 | lock 0.1.0 | 1.2.2 |
| `yoctocolors` | lock 2.2.0 | lock 2.2.0 | 2.2.0 |

## Python

| Dependency | Baseline | Current | Registry |
| --- | --- | --- | --- |
| `ast-serialize` | lock 0.13.1 | lock 0.13.1 | 0.13.1 |
| `attrs` | lock 26.1.0 | lock 26.1.0 | 26.1.0 |
| `backports-tarfile` | lock 1.2.0 | lock 1.2.0 | 1.2.0 |
| `boolean-py` | lock 5.0 | lock 5.0 | 5.0 |
| `build` | lock 1.6.1<br>pin 1.6.1 | lock 1.6.1<br>pin 1.6.1 | 1.6.1 |
| `cachecontrol` | lock 0.14.4 | lock 0.15.0 | 0.15.0 |
| `certifi` | lock 2026.10.23 | lock 2026.11.20 | 2026.11.20 |
| `cffi` | lock 2.1.1 | lock 2.1.1 | 2.1.1 |
| `cfgv` | lock 3.5.0 | lock 3.5.0 | 3.5.0 |
| `charset-normalizer` | lock 3.5.2 | lock 3.5.3 | 3.5.3 |
| `click` | lock 8.5.0 | lock 8.5.1 | 8.5.1 |
| `click-log` | lock 0.4.0 | lock 0.4.0 | 0.4.0 |
| `colorama` | lock 0.4.6 | lock 0.4.6 | 0.4.6 |
| `coverage` | lock 7.17.3 | lock 7.18.0 | 7.18.0 |
| `cryptography` | lock 50.0.2 | lock 51.0.1 | 51.0.1 |
| `cyclonedx-python-lib` | lock 11.12.0 | lock 11.14.0 | 11.14.0 |
| `defusedxml` | lock 0.7.1 | lock 0.7.1 | 0.7.1 |
| `distlib` | lock 0.4.4 | lock 0.4.5 | 0.4.5 |
| `docutils` | lock 0.23 | lock 0.23.1 | 0.23.1 |
| `filelock` | lock 4.2.10 | lock 4.5.3 | 4.5.3 |
| `id` | lock 1.6.1 | lock 1.6.1 | 1.6.1 |
| `identify` | lock 2.6.20 | lock 2.6.20 | 2.6.20 |
| `idna` | lock 3.20 | lock 3.22 | 3.22 |
| `importlib-metadata` | lock 10.2.0 | lock 10.2.0 | 10.2.0 |
| `iniconfig` | lock 2.3.1 | lock 2.3.1 | 2.3.1 |
| `jaraco-classes` | lock 3.4.0 | lock 3.4.0 | 3.4.0 |
| `jaraco-context` | lock 6.1.2 | lock 6.1.2 | 6.1.2 |
| `jaraco-functools` | lock 4.6.0 | lock 4.6.0 | 4.6.0 |
| `jeepney` | lock 0.9.0 | lock 0.9.0 | 0.9.0 |
| `jinja2` | lock 3.1.6 | lock 3.1.6 | 3.1.6 |
| `keyring` | lock 25.7.0 | lock 25.7.0 | 25.7.0 |
| `lazy-importer` | lock 0.1.0 | lock 0.1.0 | 0.1.0 |
| `librt` | lock 0.16.0 | lock 0.17.0 | 0.17.0 |
| `license-expression` | lock 30.4.4 | lock 30.4.4 | 30.4.4 |
| `links-notation` | hook pin 0.32.0<br>lock 0.32.0<br>pin 0.32.0 | hook pin 0.33.0<br>lock 0.33.0<br>pin 0.33.0 | 0.33.0 |
| `markdown-it-py` | lock 4.2.0 | lock 4.3.0 | 4.3.0 |
| `markupsafe` | lock 3.0.4 | lock 3.0.4 | 3.0.4 |
| `mdurl` | lock 0.1.2 | lock 0.1.2 | 0.1.2 |
| `more-itertools` | lock 11.2.1 | lock 11.2.1 | 11.2.1 |
| `msgpack` | lock 1.2.4 | lock 1.2.4 | 1.2.4 |
| `mypy` | lock 2.4.1<br>pin 2.4.1 | lock 2.4.1<br>pin 2.4.1 | 2.4.1 |
| `mypy-extensions` | lock 1.2.0 | lock 1.2.0 | 1.2.0 |
| `nh3` | lock 0.3.7 | lock 0.3.8 | 0.3.8 |
| `nodeenv` | lock 1.12.0 | lock 1.12.0 | 1.12.0 |
| `packageurl-python` | lock 0.17.6 | lock 0.17.6 | 0.17.6 |
| `packaging` | lock 26.3 | lock 26.4 | 26.4 |
| `pathspec` | lock 1.1.1 | lock 1.1.1 | 1.1.1 |
| `pip` | lock 26.3<br>pin 26.3 | lock 26.3.1<br>pin 26.3.1 | 26.3.1 |
| `pip-api` | lock 0.0.35 | lock 0.0.35 | 0.0.35 |
| `pip-audit` | lock 2.10.1<br>pin 2.10.1 | lock 2.10.1<br>pin 2.10.1 | 2.10.1 |
| `pip-requirements-parser` | lock 32.0.1 | lock 32.0.1 | 32.0.1 |
| `platformdirs` | lock 4.14.5 | lock 4.14.10 | 4.14.10 |
| `pluggy` | lock 1.7.0 | lock 1.7.0 | 1.7.0 |
| `pre-commit` | lock 4.7.0<br>pin 4.7.0 | lock 4.7.0<br>pin 4.7.0 | 4.7.0 |
| `py-serializable` | lock 2.2.0 | lock 2.2.0 | 2.2.0 |
| `pycparser` | lock 3.12 | lock 3.12 | 3.12 |
| `pygments` | lock 2.21.0 | lock 2.21.0 | 2.21.0 |
| `pyparsing` | lock 3.3.3 | lock 3.3.3 | 3.3.3 |
| `pyproject-hooks` | lock 1.3.3 | lock 1.3.3 | 1.3.3 |
| `pytest` | hook pin 9.2.0<br>lock 9.2.0<br>pin 9.2.0 | hook pin 9.2.0<br>lock 9.2.0<br>pin 9.2.0 | 9.2.0 |
| `pytest-cov` | lock 7.1.0<br>pin 7.1.0 | lock 7.1.0<br>pin 7.1.0 | 7.1.0 |
| `python-discovery` | lock 1.9.5 | lock 1.9.12 | 1.9.12 |
| `pywin32-ctypes` | lock 0.2.3 | lock 0.2.3 | 0.2.3 |
| `pyyaml` | lock 6.0.3 | lock 6.0.4 | 6.0.4 |
| `readme-renderer` | lock 46.0 | lock 46.0 | 46.0 |
| `requests` | lock 2.34.2 | lock 2.34.2 | 2.34.2 |
| `requests-toolbelt` | lock 1.0.0 | lock 1.0.0 | 1.0.0 |
| `rfc3986` | lock 2.0.0 | lock 2.0.0 | 2.0.0 |
| `rich` | lock 15.0.0 | lock 15.0.0 | 15.0.0 |
| `ruff` | lock 0.17.6<br>pin 0.17.6 | lock 0.17.7<br>pin 0.17.7 | 0.17.7 |
| `scriv` | lock 1.8.2<br>pin 1.8.2 | lock 1.8.2<br>pin 1.8.2 | 1.8.2 |
| `secretstorage` | lock 3.5.0 | lock 3.5.0 | 3.5.0 |
| `setuptools` | lock 84.2.1<br>pin 84.2.1 | lock 84.2.1<br>pin 84.2.1 | 84.2.1 |
| `sortedcontainers` | lock 2.4.0 | lock 2.4.0 | 2.4.0 |
| `tomli` | lock 2.5.0 | lock 2.5.0 | 2.5.0 |
| `tomli-w` | lock 1.2.0 | lock 1.2.0 | 1.2.0 |
| `twine` | lock 7.0.0<br>pin 7.0.0 | lock 7.0.0<br>pin 7.0.0 | 7.0.0 |
| `typing-extensions` | lock 4.16.0 | lock 4.16.0 | 4.16.0 |
| `urllib3` | lock 2.8.0 | lock 2.8.0 | 2.8.0 |
| `virtualenv` | lock 21.15.6 | lock 21.17.5 | 21.17.5 |
| `wheel` | lock 0.48.0<br>pin 0.48.0 | lock 0.48.0<br>pin 0.48.0 | 0.48.0 |
| `zipp` | lock 4.1.2 | lock 4.1.2 | 4.1.2 |

## Rust

| Dependency | Baseline | Current | Registry |
| --- | --- | --- | --- |
| `autocfg` | lock 1.5.1 | lock 1.5.1 | 1.5.1 |
| `base64` | lock 0.23.1<br>pin 0.23.1 | lock 0.23.1<br>pin 0.23.1 | 0.23.1 |
| `bitflags` | lock 2.13.2 | lock 2.13.2 | 2.13.2 |
| `cargo-audit` | pin 0.23.0 | pin 0.23.0 | 0.23.0 |
| `cfg-if` | lock 1.0.5 | lock 1.0.5 | 1.0.5 |
| `chacha20` | lock 0.10.2 | lock 0.10.2 | 0.10.2 |
| `core_detect` | lock 1.0.0 | lock 1.0.0 | 1.0.0 |
| `cpufeatures` | lock 0.3.1 | lock 0.3.2 | 0.3.2 |
| `equivalent` | lock 1.0.3 | lock 1.0.3 | 1.0.3 |
| `foldhash` | lock 0.2.0 | lock 0.2.0 | 0.2.0 |
| `getrandom` | lock 0.4.3 | lock 0.4.4 | 0.4.4 |
| `hashbrown` | lock 0.17.2 | lock 0.17.2 | 0.17.2 |
| `indexmap` | lock 2.14.2 | lock 2.15.0 | 2.15.0 |
| `itoa` | lock 1.0.19 | lock 1.0.19 | 1.0.19 |
| `libc` | lock 0.2.191 | lock 0.2.191 | 0.2.191 |
| `links-notation` | lock 0.32.0<br>pin 0.32.0 | lock 0.33.0<br>pin 0.33.0 | 0.33.0 |
| `links-notation-macro` | lock 0.1.2 | lock 0.1.2 | 0.1.2 |
| `memchr` | lock 2.8.3 | lock 2.8.4 | 2.8.4 |
| `nom` | lock 8.0.0 | lock 8.0.0 | 8.0.0 |
| `num-traits` | lock 0.2.19 | lock 0.2.19 | 0.2.19 |
| `proc-macro2` | lock 1.0.107 | lock 1.0.107 | 1.0.107 |
| `proptest` | lock 1.12.0<br>pin 1.12.0 | lock 1.12.0<br>pin 1.12.0 | 1.12.0 |
| `quote` | lock 1.0.47 | lock 1.0.47 | 1.0.47 |
| `r-efi` | lock 6.0.0 | lock 7.2.0 | 7.2.0 |
| `rand` | lock 0.10.4 | lock 0.10.5 | 0.10.5 |
| `rand_core` | lock 0.10.1 | lock 0.10.1 | 0.10.1 |
| `rand_xorshift` | lock 0.5.0 | lock 0.5.0 | 0.5.0 |
| `regex-syntax` | lock 0.8.12 | lock 0.8.12 | 0.8.12 |
| `serde` | lock 1.0.229 | lock 1.0.230 | 1.0.230 |
| `serde_core` | lock 1.0.229 | lock 1.0.230 | 1.0.230 |
| `serde_derive` | lock 1.0.229 | lock 1.0.230 | 1.0.230 |
| `serde_json` | lock 1.0.154<br>pin 1.0.154 | lock 1.0.157<br>pin 1.0.157 | 1.0.157 |
| `syn` | lock 3.0.10 | lock 3.0.10 | 3.0.10 |
| `unarray` | lock 0.1.4 | lock 0.1.4 | 0.1.4 |
| `unicode-ident` | lock 1.0.27 | lock 1.0.27 | 1.0.27 |
| `zmij` | lock 1.0.23 | lock 1.0.23 | 1.0.23 |

## .NET

| Dependency | Baseline | Current | Registry |
| --- | --- | --- | --- |
| `Azure.Core` | lock 1.65.0<br>pin 1.65.0 | lock 1.65.0<br>pin 1.65.0 | 1.65.0 |
| `Azure.Monitor.OpenTelemetry.Exporter` | lock 1.10.0 | lock 1.10.0 | 1.10.0 |
| `links-notation` | lock 0.32.0<br>pin 0.32.0 | lock 0.33.0<br>pin 0.33.0 | 0.33.0 |
| `Microsoft.ApplicationInsights` | lock 3.2.0<br>pin 3.2.0 | lock 3.2.0<br>pin 3.2.0 | 3.2.0 |
| `Microsoft.Bcl.AsyncInterfaces` | lock 11.0.0<br>pin 11.0.0 | lock 11.0.1<br>pin 11.0.1 | 11.0.1 |
| `Microsoft.CodeCoverage` | lock 18.12.0 | lock 18.13.0 | 18.13.0 |
| `Microsoft.DiaSymReader` | lock 3.0.0<br>pin 3.0.0 | lock 3.0.1<br>pin 3.0.1 | 3.0.1 |
| `Microsoft.Extensions.Configuration` | lock 11.0.0<br>pin 11.0.0 | lock 11.0.1<br>pin 11.0.1 | 11.0.1 |
| `Microsoft.Extensions.Configuration.Binder` | lock 11.0.0<br>pin 11.0.0 | lock 11.0.1<br>pin 11.0.1 | 11.0.1 |
| `Microsoft.Extensions.Configuration.EnvironmentVariables` | lock 11.0.0<br>pin 11.0.0 | lock 11.0.1<br>pin 11.0.1 | 11.0.1 |
| `Microsoft.Extensions.DependencyInjection` | lock 11.0.0<br>pin 11.0.0 | lock 11.0.1<br>pin 11.0.1 | 11.0.1 |
| `Microsoft.Extensions.DependencyModel` | lock 11.0.0<br>pin 11.0.0 | lock 11.0.1<br>pin 11.0.1 | 11.0.1 |
| `Microsoft.Extensions.Logging` | lock 11.0.0<br>pin 11.0.0 | lock 11.0.1<br>pin 11.0.1 | 11.0.1 |
| `Microsoft.Extensions.Logging.Configuration` | lock 11.0.0<br>pin 11.0.0 | lock 11.0.1<br>pin 11.0.1 | 11.0.1 |
| `Microsoft.Extensions.Options.ConfigurationExtensions` | lock 11.0.0<br>pin 11.0.0 | lock 11.0.1<br>pin 11.0.1 | 11.0.1 |
| `Microsoft.Identity.Client` | lock 4.93.0<br>pin 4.93.0 | lock 4.93.0<br>pin 4.93.0 | 4.93.0 |
| `Microsoft.Identity.Client.Extensions.Msal` | lock 4.93.0<br>pin 4.93.0 | lock 4.93.0<br>pin 4.93.0 | 4.93.0 |
| `Microsoft.IdentityModel.Abstractions` | lock 8.25.0<br>pin 8.25.0 | lock 8.25.0<br>pin 8.25.0 | 8.25.0 |
| `Microsoft.NET.Test.Sdk` | lock 18.12.0<br>pin 18.12.0 | lock 18.13.0<br>pin 18.13.0 | 18.13.0 |
| `Microsoft.Testing.Extensions.CodeCoverage` | lock 18.12.0<br>pin 18.12.0 | lock 18.12.0<br>pin 18.12.0 | 18.12.0 |
| `Microsoft.Testing.Extensions.Telemetry` | lock 2.5.3<br>pin 2.5.3 | lock 2.5.3<br>pin 2.5.3 | 2.5.3 |
| `Microsoft.Testing.Extensions.TrxReport.Abstractions` | lock 2.5.3<br>pin 2.5.3 | lock 2.5.3<br>pin 2.5.3 | 2.5.3 |
| `Microsoft.Testing.Platform` | lock 2.5.3<br>pin 2.5.3 | lock 2.5.3<br>pin 2.5.3 | 2.5.3 |
| `Microsoft.Testing.Platform.MSBuild` | lock 2.5.3<br>pin 2.5.3 | lock 2.5.3<br>pin 2.5.3 | 2.5.3 |
| `Microsoft.TestPlatform.ObjectModel` | lock 18.12.0 | lock 18.13.0 | 18.13.0 |
| `Microsoft.TestPlatform.TestHost` | lock 18.12.0 | lock 18.13.0 | 18.13.0 |
| `Microsoft.Win32.Registry` | lock 5.0.0 | lock 5.0.0 | 5.0.0 |
| `Mono.Cecil` | lock 0.11.6 | lock 0.11.6 | 0.11.6 |
| `OpenTelemetry` | lock 1.21.0<br>pin 1.21.0 | lock 1.21.0<br>pin 1.21.0 | 1.21.0 |
| `OpenTelemetry.Api` | lock 1.21.0<br>pin 1.21.0 | lock 1.21.0<br>pin 1.21.0 | 1.21.0 |
| `OpenTelemetry.Api.ProviderBuilderExtensions` | lock 1.21.0<br>pin 1.21.0 | lock 1.21.0<br>pin 1.21.0 | 1.21.0 |
| `OpenTelemetry.Extensions.Hosting` | lock 1.21.0<br>pin 1.21.0 | lock 1.21.0<br>pin 1.21.0 | 1.21.0 |
| `OpenTelemetry.PersistentStorage.Abstractions` | lock 1.2.0<br>pin 1.2.0 | lock 1.3.0<br>pin 1.3.0 | 1.3.0 |
| `OpenTelemetry.PersistentStorage.FileSystem` | lock 1.2.0<br>pin 1.2.0 | lock 1.3.0<br>pin 1.3.0 | 1.3.0 |
| `Pegasus` | lock 4.1.0 | lock 4.1.0 | 4.1.0 |
| `Platform.Collections` | lock 0.4.0 | lock 0.4.0 | 0.4.0 |
| `Platform.Disposables` | lock 0.4.0 | lock 0.4.0 | 0.4.0 |
| `Platform.Exceptions` | lock 0.5.0 | lock 0.5.0 | 0.5.0 |
| `Platform.Interfaces` | lock 0.5.0 | lock 0.5.0 | 0.5.0 |
| `Platform.Random` | lock 0.3.0 | lock 0.3.0 | 0.3.0 |
| `Platform.Ranges` | lock 0.5.0 | lock 0.5.0 | 0.5.0 |
| `System.ClientModel` | lock 1.17.0<br>pin 1.17.0 | lock 1.17.0<br>pin 1.17.0 | 1.17.0 |
| `System.Memory.Data` | lock 11.0.0<br>pin 11.0.0 | lock 11.0.1<br>pin 11.0.1 | 11.0.1 |
| `System.Security.AccessControl` | lock 6.0.1 | lock 6.0.1 | 6.0.1 |
| `System.Security.Cryptography.ProtectedData` | lock 11.0.0<br>pin 11.0.0 | lock 11.0.1<br>pin 11.0.1 | 11.0.1 |
| `xunit.analyzers` | lock 2.3.0 | lock 2.4.0 | 2.4.0 |
| `xunit.runner.visualstudio` | lock 4.0.1<br>pin 4.0.1 | lock 4.0.2<br>pin 4.0.2 | 4.0.2 |
| `xunit.v3` | lock 4.0.3<br>pin 4.0.3 | lock 4.0.4<br>pin 4.0.4 | 4.0.4 |
| `xunit.v3.assert` | lock 4.0.3 | lock 4.0.4 | 4.0.4 |
| `xunit.v3.common` | lock 4.0.3 | lock 4.0.4 | 4.0.4 |
| `xunit.v3.core.mtp-v2` | lock 4.0.3 | lock 4.0.4 | 4.0.4 |
| `xunit.v3.extensibility.core` | lock 4.0.3 | lock 4.0.4 | 4.0.4 |
| `xunit.v3.mtp-v2` | lock 4.0.3 | lock 4.0.4 | 4.0.4 |
| `xunit.v3.runner.common` | lock 4.0.3 | lock 4.0.4 | 4.0.4 |
| `xunit.v3.runner.inproc.console` | lock 4.0.3 | lock 4.0.4 | 4.0.4 |

## GitHub Actions

| Dependency | Baseline | Current | Registry |
| --- | --- | --- | --- |
| `actions/cache` | pin 6.1.0 | pin 6.1.0 | 6.1.0 |
| `actions/checkout` | pin 7.0.1 | pin 7.0.1 | 7.0.1 |
| `actions/download-artifact` | pin 8.0.2 | pin 8.0.2 | 8.0.2 |
| `actions/setup-dotnet` | pin 6.1.0 | pin 6.1.0 | 6.1.0 |
| `actions/setup-node` | pin 7.2.0 | pin 7.2.0 | 7.2.0 |
| `actions/setup-python` | pin 7.1.0 | pin 7.1.0 | 7.1.0 |
| `actions/upload-artifact` | pin 7.0.2 | pin 7.0.2 | 7.0.2 |
| `codecov/codecov-action` | pin 7.1.1 | pin 7.1.1 | 7.1.1 |
| `dtolnay/rust-toolchain` | pin 683b588c487a69d01f6c6ddf40f036ff682cc2c8 | pin d915a31d3cb64096b97269d1c7dd6373c82e7d31 | d915a31d3cb64096b97269d1c7dd6373c82e7d31 |
| `github/codeql-action` | pin 4.39.5 | pin 4.39.6 | 4.39.6 |
| `lycheeverse/lychee-action` | pin 2.9.0 | pin 2.9.0 | 2.9.0 |
| `peter-evans/create-pull-request` | pin 8.1.3 | pin 8.1.3 | 8.1.3 |
| `pypa/gh-action-pypi-publish` | pin 1.14.3 | pin 1.14.3 | 1.14.3 |
| `rust-lang/crates-io-auth-action` | pin 1.0.6 | pin 1.0.6 | 1.0.6 |
| `zizmorcore/zizmor-action` | pin 0.9.2 | pin 0.9.2 | 0.9.2 |

## CI tools and container images

| Dependency | Baseline | Current | Registry |
| --- | --- | --- | --- |
| `gitleaks/gitleaks` | pin 8.30.1 | pin 8.30.1 | 8.30.1 |
| `rhysd/actionlint` | pin 1.7.12 | pin 1.7.12 | 1.7.12 |
| `zizmorcore/zizmor` | pin 1.33.1 | pin 1.33.1 | 1.33.1 |

## Infrastructure and pre-commit

| Dependency | Baseline | Current | Registry |
| --- | --- | --- | --- |
| `astral-sh/ruff-pre-commit` | pin 0.17.6 | pin 0.17.7 | 0.17.7 |
| `pre-commit/mirrors-mypy` | pin 2.4.1 | pin 2.4.1 | 2.4.1 |
| `pre-commit/pre-commit-hooks` | pin 6.0.0 | pin 6.0.0 | 6.0.0 |

## Language toolchains

| Dependency | Baseline | Current | Registry |
| --- | --- | --- | --- |
| `dotnet-sdk` | pin 11.0.100 | pin 11.0.101 | 11.0.101 |
| `node` | pin 26.14.0 | pin 26.15.0 | 26.15.0 |
| `node@22` | matrix 22, 22.0.0 | matrix 22, 22.0.0 | 22.24.0 |
| `node@24` | matrix 24 | matrix 24 | 24.24.0 |
| `node@26` | matrix 26 | matrix 26 | 26.15.0 |
| `python` | pin 3.11, 3.14, 3.15.2 | pin 3.11, 3.15.3 | 3.15.3 |
| `python@3.11` | matrix 3.11 | matrix 3.11 | 3.11.18 |
| `python@3.12` | matrix 3.12 | matrix 3.12 | 3.12.16 |
| `python@3.13` | matrix 3.13 | matrix 3.13 | 3.13.18 |
| `python@3.14` | matrix 3.14 | matrix 3.14 | 3.14.11 |
| `python@3.15` | matrix 3.15 | matrix 3.15 | 3.15.3 |
| `rust` | pin 1.100.1 | pin 1.100.1 | 1.100.1 |
