# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.1.8] - 2026-12-30

### Changed

- Update serde_json to 1.0.158 and refresh the Rust and experiment lockfiles.

## [1.1.7] - 2026-12-29

### Fixed

- Require successful package validation even for lockfile-only pull requests.
- Refresh the locked bitflags dependency to 2.13.3.

## [1.1.6] - 2026-12-28

### Fixed

- Update local path dependency locks during version bumps and verify the release tag.

## [1.1.5] - 2026-12-28

### Changed

- Update `links-notation` to 0.36.0 across all four implementations.

## [1.1.4] - 2026-12-17

### Added

- Cover Unicode values containing all three quote delimiters in shared parser round-trip tests. Rust strings always contain valid UTF-8, so the existing literal fallback remains lossless.

## [1.1.3] - 2026-12-14

### Changed

- Use `links-notation` 0.33.0. Quote colons in references and use spaces for indentation in readable notation passed to the decoder.

### Security

- Update `serde_json` to 1.0.157, which resolves published advisories affecting deserialization.

## [1.1.2] - 2026-12-13

### Fixed

- Ignore Links Notation comments when decoding readable documents, preserving quoted hashes and inline bare references such as `#release`. Quote indented object keys that begin with `#` when encoding.

### Changed

- Update the Links Notation parser dependency to 0.33.0.

### Security

- Update `serde_json` to 1.0.157 to resolve deserialization advisories.

## [1.1.1] - 2026-12-09

### Fixed
- `format_indented` and `format_indented_ordered` output now reads back unchanged with the plain links-notation parser: empty keys and values are written as the reference literal `~1{}` instead of an empty quote pair that swallowed the following lines, keys starting with `#` or `~<digits>{` are quoted, and values containing both quote characters use a spelling the parser cannot misread.

### Changed
- Update `links-notation` from 0.31.8 to 0.32.0, the latest release, so a project that also uses the current parser builds one version. The test suite passes unchanged.

## [1.1.0] - 2026-11-21

### Added

- Add `decode_with_options` for readable-only decoding, duplicate property rejection, and a maximum nesting depth.

## [1.0.1] - 2026-11-16

### Changed

- Refresh links-notation to 0.31.6 to satisfy the dependency freshness check while preparing the Python release.

## [1.0.0] - 2026-11-14

### Changed

- Require Rust 1.100.0, update Links Notation to 0.31.5 and refresh every library and experiment lockfile.
- Use current let-chain syntax accepted by the latest Clippy, and install release tooling from the shared npm lockfile.

## [0.9.4] - 2026-11-14

### Changed

- Update `links-notation` from 0.27.1 to 0.31.3, the latest release, so a project that also depends on the current parser resolves one copy instead of two. No public API changes: no `links-notation` type is part of this crate's API, and the test suite passes unchanged against 0.31.3.

### Changed

- Publish the Links Notation 0.31 migration under a new crate version (issue #84). crates.io still served 0.9.3, which requires `links-notation ^0.27.1`, because the release run for the migration skipped publishing when GitHub could not acquire a macOS runner. This release requires `links-notation ^0.31.4`, the latest release; the round-trip and conformance suites pass unchanged against it.
- Releases now read the published dependency metadata back from crates.io and fail when it differs from `Cargo.toml`. They also build a fresh consumer crate against the registry artifact, round-trip a value through it and check that it resolves the same `links-notation` minor version as the source.
- When a push to `main` leaves changelog fragments unreleased because the tests or build did not finish, CI now fails with an error that says how to finish the release.

## [0.9.3] - 2026-10-29

### Fixed

- Preserve multiline strings, blank and whitespace-only continuation lines, and carriage returns when parsing `format_indented` output. Add shared regression fixtures for all four implementations and opt-in parsing traces.

## [0.9.2] - 2026-10-23

### Changed

- Update `links-notation` from 0.25.2 to 0.27.1, the latest release (0.26.0 included), so a project that also depends on the current parser resolves one copy instead of two (issue #74). No public API changes: no `links-notation` type is part of this crate's API, and the test suite passes unchanged against 0.25.2, 0.26.0 and 0.27.1.

### Changed

- Releases now publish to crates.io through trusted publishing (OIDC, `rust-lang/crates-io-auth-action`) first, falling back to the `CARGO_REGISTRY_TOKEN` / `CARGO_TOKEN` secret only when no trusted publisher is registered. The publish step names which credential it used and, on failure, points to the crate's Trusted Publishing settings (issue #73).

## [0.9.1] - 2026-10-11

### Changed
- Raised the `serde_json` floor to 1.0.154 (and refreshed `Cargo.lock`) so the Dependency Freshness gate passes again.
- CI: Dependabot pull requests are exempt from the changelog fragment check (decided from the PR author, not the branch name), so grouped dependency updates no longer fail it and get merged red.

## [0.9.0] - 2026-10-11

### Fixed

- Scan large readable documents directly in UTF-8 instead of materializing every character; retain exact Unicode and legacy quote behavior.

### Changed

- Refresh parser and test dependencies required by freshness CI.
- Require Rust 1.87 for the parser dependency, and 1.88 for development tests.

## [0.8.0] - 2026-10-07

### Added

- Public single-line and verbatim value formatting helpers, and an optional lossless `serde_json::Value` bridge preserving key order, number text and empty values.

### Changed

- Update links-notation to 0.23.0 and refresh the Cargo lockfile. CI tests the JSON feature and rejects stale dependencies.

### Fixed

- Disambiguate a readable array containing only null from the compact null document.

## [0.7.0] - 2026-08-28

### Changed
- Updated `links-notation` from 0.14.0 to 0.16.1. All four implementations now pin `links-notation` 0.16.1, so the conformance suites run against one grammar instead of four (issue #47).

### Changed
- Updated `base64` from 0.22 to 0.23.1 and the `serde_json` dev-dependency from 1.0.149 to 1.0.151.
- Moved the crate to edition 2024 and raised `rust-version` from 1.70 to 1.85. The declared 1.70 was already unreachable: `base64` 0.23 and `serde_json` 1.0.151 both require 1.71 or newer, so the floor had to move regardless (issue #47).

## [0.6.0] - 2026-08-27

### Changed

- `encode` and `encode_line` never reach for base64. A single control character
  used to turn a whole string into base64, so a log message holding one newline
  hid its own text: the message, the stack trace and every word a reader would
  grep for. Both readable forms now write the text as it is and escape only what
  the form itself cannot carry — the newline on a single line, the carriage
  return everywhere, and the remaining control characters — in a value marked
  `(escaped "line one%0Aline two")` whose payload is percent-escaped, so even the
  escaped part stays readable. base64 is reachable only through
  `encode_compact()` / `encode_obfuscated()`, which say so by name. See
  [issue #45](https://github.com/link-foundation/lino-objects-codec/issues/45).
- A string containing the quote delimiter is written between a run of at least
  three of them — `"""say "hi""""` — instead of by doubling the quote. The
  doubled form desynchronises `links-notation`'s own parser; the run form reads
  back unchanged, which `tests/plain_text_values.rs` checks with
  `parse_lino_to_links`.

### Added

- `readable::ESCAPED_MARKER`, the `escaped` link id that marks a
  percent-escaped value.

### Fixed

- A key holding a control character stays a key. It used to be written as
  `(base64 "…")` in key position and read back as an array element, so
  `{"a\nb": "a\nb"}` decoded to `["a\nb", "a\nb"]`.
- `(base64 "…")` is still decoded, so every document written up to 0.5.0 keeps
  reading; the shared fixtures pin this in a `legacy` section.

## [0.5.0] - 2026-08-27

### Added

- `encode_line` and `decode_line`: the readable format written on one line, so
  an append-only log holds one record per line. Appending is one write,
  compaction cuts at a newline, and `grep`, `tail -f` and `wc -l` treat a line
  as one event. The output is valid Links Notation, keeps numbers, booleans and
  `null` bare so types survive the round trip, and `decode(encode_line(v))`
  equals `decode(encode(v))`. See
  [issue #43](https://github.com/link-foundation/lino-objects-codec/issues/43).
- `readable::OBJECT_MARKER`, the `o` link id that tells an object from an array
  on one line: `(o: (bytes 2827) (complete true))` is a record, `("a" 1)` is a
  two-element array, `(o:)` is the empty object and `()` the empty array. The
  marker is part of the notation, so the empty key round-trips as `(o: ("" 2))`.
- The `append_only_log` example, which writes, counts, greps and reads back a
  log of one record per line.

### Fixed

- `decode` no longer routes a readable single-line document such as `(null 1)`
  to the compact (base64) reader. Only a compact document keeps that path; the
  document `(null)` stays the compact null so older documents keep decoding.

## [0.4.1] - 2026-08-20

### Changed

- CI/CD hardening from
  [issue #41](https://github.com/link-foundation/lino-objects-codec/issues/41):
  every action moves to a Node 24 major, each job gets a `timeout-minutes` and
  its own concurrency group, release jobs queue instead of racing so a
  `cargo publish` can no longer be cancelled mid-flight, and pull requests are
  now validated against a fresh merge with the base branch rather than a stale
  merge preview. No change to the crate's code or public API.

### Fixed

- The change-detection script compared repository-root paths
  (`rust/examples/demo.rs`) against package-relative prefixes (`examples/`), so
  the documented exclusions never applied and `toml-changed` fired on any
  `.toml` in the repository, including `python/pyproject.toml`.

## [0.4.0] - 2026-08-20

### Added

- Opt-in tracing via the `LINO_CODEC_DEBUG` environment variable (`1`, `true`,
  `yes`, `on`) or `debug::set_debug_enabled` from code, matching the JavaScript,
  Python and C# implementations. See
  [issue #39](https://github.com/link-foundation/lino-objects-codec/issues/39).

### Changed

- The readable indented output is now verified byte-for-byte against the other
  three languages through the shared fixtures in
  `fixtures/readable-format/cases.json`.

### Fixed

- Cross-language compact interop: booleans in the compact form are now decoded
  case-insensitively, so `(bool True)` written by the Python or C#
  implementations decodes correctly in Rust.

## [0.3.0] - 2026-08-20

### Added
- `encode_with_indent()` for choosing the indentation string of the readable format.
- `encode_compact()` (alias `encode_obfuscated()`) keeping the previous single-line base64 output under an explicit name.
- `readable` module with the indented encoder/decoder, plus `DEFAULT_INDENT` and `BASE64_MARKER` constants.

### Changed
- `encode()` now produces indented, plain-text Links Notation by default: one `( )` construct for objects and arrays at every level, keys and values written verbatim, strings double-quoted, and numbers/`true`/`false`/`null` bare so types survive a round trip.
- Values are base64-encoded only when they cannot be written as text (control characters), and each such value is marked individually as `(base64 "...")`.
- `decode()` accepts both the readable and the previous compact form, so existing files keep working and migrate to the readable form on the next write.
- Raised the `links-notation` dependency to 0.14, where parentheses open a nested indentation context.

## [0.2.1] - 2026-05-03

Add CI/CD improvements based on template best practices:

- Add detect-code-changes.mjs for smart change detection
- Add check-version-modification.mjs to prevent manual Cargo.toml version changes
- Add check-changelog-fragment.mjs for PR-diff-based changelog fragment checking
- Add check-file-size.mjs for Rust file line limit checking
- Add git-config.mjs for CI git configuration
- Update workflow with detect-changes job, version check, file size check,
  and improved concurrency configuration

Harden the Rust release workflow so ambiguous crates.io responses fail instead of triggering a duplicate publish, and test the release-decision logic.

## [0.1.0] - 2024-12-17

### Added
- Initial release of lino-objects-codec for Rust
- `LinoValue` enum for representing all serializable types
- `encode()` and `decode()` convenience functions
- `ObjectCodec` struct for direct usage
- Support for all basic types: null, bool, int, float, string
- Support for special float values: NaN, Infinity, -Infinity
- Support for collections: array, object
- Circular reference detection and handling
- UTF-8 string support via base64 encoding
- Comprehensive error handling with `CodecError`
- Example usage in `examples/basic_usage.rs`
- Full documentation with doc tests
