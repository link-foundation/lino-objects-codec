# lino-objects-codec

## 1.3.6

### Patch Changes

- 1dd5a23: Update the JavaScript development dependencies, including a security update for minimatch, and refresh the shared release tools.

## 1.3.5

### Patch Changes

- fcf34a4: Run package checks on lockfile changes and reject skipped required checks.

## 1.3.4

### Patch Changes

- adb2e54: Verify the version commit before publishing and bind the release tag to that commit.

## 1.3.3

### Patch Changes

- Preserve lone surrogates in in-memory references and indented values containing all three quote delimiters. UTF-8 reference literals still require valid Unicode.

  Update `links-notation` to 0.36.0 across all four implementations.

## 1.3.2

### Patch Changes

- afced12: Use `links-notation` 0.33.0. Quote colons in references and use spaces for indentation in readable notation passed to the decoder.

## 1.3.1

### Patch Changes

- 8ca2b6f: Ignore Links Notation comments when decoding readable documents, preserving quoted hashes and inline bare references such as `#release`. Quote indented object keys that begin with `#` when encoding.

  Update the Links Notation parser dependency to 0.33.0.

## 1.3.0

### Minor Changes

- dd594b6: Add `undefinedValues: 'json'` to `encode` and `encodeLine`: an `undefined` object property is omitted and an `undefined` array element (or hole) is written as `null`, the same shape `JSON.stringify` gives, without a `JSON.stringify`/`JSON.parse` round trip of the input. The default (`'preserve'`) keeps writing `undefined`. Any other setting throws a `RangeError`. The accepted settings are exported as `UNDEFINED_VALUES`.

  Publish the tested consumer Node.js floor: `engines.node` is now `>=22.0.0` instead of the contributor toolchain (`>=26.13.1` and npm 12), so `npm install --engine-strict` works on Node.js 22, 24 and 26 (issues #97 and #98). The Node.js and npm toolchain requirements for working on this repository move to `devEngines`. CI runs the full test suite and an `--engine-strict` install of the packed tarball on every supported Node.js line. The published package now ships only `src/`, `examples/` and the changelog. Also update `links-notation` to 0.32.0.

## 1.2.0

### Minor Changes

- 5323d5b: Make `formatIndented` output readable by the plain links-notation `Parser`: the empty string is written as the reference literal `~1{}`, references starting with `#` or `~<digits>{` are quoted, and doubled quotes are never placed where the `Parser` reads a wider delimiter. Add `nested: true` to `formatIndented` and `parseIndented`, which keeps nested objects and arrays under their parent instead of writing separate sections with generated ids.

## 1.1.0

### Minor Changes

- dbd877d: Add opt-in readable-only decoding, duplicate property rejection, and a maximum nesting depth to `decode`.

## 1.0.0

### Major Changes

- Require Node.js 26.13.1 and npm 12.2.2, update Links Notation to 0.31.5, and install reproducible release tools from the repository lockfile. Replace legacy npm-major selection and manual regular-expression escaping with current runtime APIs. Fix release version checks when main advances in the monorepo.

  Update `links-notation` from `^0.31.3` to `^0.31.4`, the latest release, so a project that also depends on the current parser installs one copy instead of two. The test suite passes unchanged against 0.31.4. Refresh ESLint, Prettier and the lockfile for the dependency freshness gate.

  Refresh links-notation to 0.31.6 and lint-staged to 17.6.1 to satisfy dependency freshness while preparing the Python release.

## 0.9.6

### Patch Changes

- af1d7c0: Keep unsafe integer Numbers as Numbers in the readable formats: `encode` and `encodeLine` now write a finite integer Number beyond `Number.MAX_SAFE_INTEGER` with an exponent (`1e18` as `1e+18`, `-9007199254740992` as `-9.007199254740992e+15`), so `decode`/`decodeLine` read it back as the same Number instead of the digit string. Safe integers, numeric-looking strings and keys, and bigint values are written as before.

  Update `links-notation` from `^0.27.1` to `^0.31.3`, the latest release, so a project that also depends on the current parser installs one copy instead of two. The test suite passes unchanged against 0.31.3. Refresh jscpd and the lockfile for the dependency freshness gate.

## 0.9.5

### Patch Changes

- f124b53: Run in browsers without Node.js globals: `parseIndented`, `decode` and every other function no longer throw `process is not defined` when there is no `process`, and base64 (legacy `(base64 "…")` values and the compact format) no longer needs `Buffer`. Without `process`, `LINO_CODEC_DEBUG` counts as unset and trace lines go to `console.debug`.

## 0.9.4

### Patch Changes

- 4765b97: Preserve multiline strings in `parseIndented`, including blank lines, indentation, quotes and CRLFs. Quote literal backticks and empty references so values survive `formatIndented`/`parseIndented` unchanged.

## 0.9.3

### Patch Changes

- d5da17e: Update `links-notation` from `^0.25.2` to `^0.27.1`, the latest release (0.26.0 included), so a project that also depends on the current parser installs one copy instead of two (issue #74). The test suite passes unchanged against 0.25.2, 0.26.0 and 0.27.1. Refresh ESLint, eslint-plugin-prettier and jscpd for the dependency freshness gate.

## 0.9.2

### Patch Changes

- b1a818a: CI: the changeset check now counts only changesets added by the pull request, so a changeset still pending on main no longer fails unrelated PRs or satisfies a PR that adds none. Dependabot PRs are exempt and get a notice instead of a false failure.

## 0.9.1

### Patch Changes

- c9c266d: Decode large readable documents without whole-document character arrays. Use string slices for quoted values and bounded strict UTF-8 processing for escaped payloads, preserving Unicode and legacy quote behavior. Refresh dependencies required by freshness CI.

## 0.9.0

### Minor Changes

- dba405e: Expose single-line and verbatim value formatters. Preserve a one-null array on a single-line round trip. Update links-notation to 0.23.0, refresh all direct and transitive dependencies, and check freshness in CI.

## 0.8.0

### Minor Changes

- 9881e29: Bring every dependency current (issue #47).

  - `links-notation` `^0.11.0` → `^0.16.1`, the same version Python, Rust and C# now pin, so all four codecs read and write against one grammar.
  - `eslint` 9 → 10, with `@eslint/js` added as an explicit dev dependency: ESLint 10 no longer supplies it transitively, and `eslint.config.js` has always imported it.
  - `jscpd` 4 → 5, and `.jscpd.json` repaired. Its `"format": "console"` was read as the list of _file_ formats to scan rather than as a reporter, so the duplication check had never analysed a file; `skipComments` is `"mode": "weak"` in v5.
  - `lint-staged` 16 → 17, `@changesets/cli` 2 → 3, `prettier` 3.6.2 → 3.9.6, `eslint-plugin-prettier` 5.5.4 → 5.5.6.

  `engines.node` moves from `>=18.0.0` to `>=22.11.0`. Node 18 has been end-of-life for a year and CI has only ever run 22, so the old floor claimed support that nothing tested; 22.11 is also what `@changesets/cli` 3 and `eslint` 10 require.

## 0.7.0

### Minor Changes

- 1154c50: `encode` and `encodeLine` never reach for base64. A single control character
  used to turn a whole string into base64, so a log message holding one newline
  hid its own text: the message, the stack trace and every word a reader would
  grep for. Both readable forms now write the text as it is and escape only what
  the form itself cannot carry — the newline on a single line, the carriage return
  everywhere, and the remaining control characters — in a value marked
  `(escaped "line one%0Aline two")` whose payload is percent-escaped, so even the
  escaped part stays readable. base64 is reachable only through `encodeCompact()`
  / `encodeObfuscated()`, which say so by name.

  A string containing the quote delimiter is written between a run of at least
  three of them — `"""say "hi""""` — instead of by doubling the quote, which
  desynchronises the notation's own parser. The exported `ESCAPED_MARKER` names
  the new `escaped` link id.

  Fixes a key holding a control character, which used to be written as
  `(base64 "…")` in key position and read back as an array element, so
  `{"a\nb": "a\nb"}` decoded to `["a\nb", "a\nb"]`. `(base64 "…")` is still
  decoded, so every document written up to 0.6.0 keeps reading; the shared
  fixtures pin this in a `legacy` section.

  See [issue #45](https://github.com/link-foundation/lino-objects-codec/issues/45).

## 0.6.0

### Minor Changes

- 5029620: Add `encodeLine` and `decodeLine`: the readable format written on one line, so
  an append-only log holds one record per line. Appending is one write, compaction
  cuts at a newline, and `grep`, `tail -f` and `wc -l` treat a line as one event.
  The output is valid Links Notation, keeps numbers, booleans and `null` bare so
  types survive the round trip, and `decode(encodeLine(v))` equals
  `decode(encode(v))`.

  The exported `OBJECT_MARKER` (`o`) tells an object from an array on one line:
  `(o: (bytes 2827) (complete true))` is a record, `("a" 1)` is a two-element
  array, `(o:)` is the empty object and `()` the empty array. Because the marker
  is part of the notation, the empty key round-trips as `(o: ("" 2))`. The
  single-line spelling of every shared fixture is pinned in
  `fixtures/readable-format/cases.json`, so all four languages write the same
  bytes.

  Also fixes `decode`, which used to route a readable single-line document such as
  `(null 1)` to the compact (base64) reader; the document `(null)` stays the
  compact null so older documents keep decoding. See
  [issue #43](https://github.com/link-foundation/lino-objects-codec/issues/43).

## 0.5.1

### Patch Changes

- 51f7ed4: Refactor `ObjectCodec._encodeValue` and `ObjectCodec._decodeLink` into small
  dispatch methods so the JavaScript sources lint clean: the three ESLint
  `complexity`/`max-statements` warnings the pipeline had been printing on every
  run are gone. Behaviour and the public API are unchanged and the full 244-test
  suite is untouched. Part of the CI/CD clean-up in
  [issue #41](https://github.com/link-foundation/lino-objects-codec/issues/41),
  which also fixes the seven `npm audit` advisories in the dev dependency tree.

  The same change also fixes the JavaScript change-detection script, which
  compared repository-root paths (`js/examples/demo.mjs`) against
  package-relative prefixes (`examples/`), so an examples-only pull request was
  reported as a code change and `package-changed` could never be true.

## 0.5.0

### Minor Changes

- 84f6f96: Make the readable indented Links Notation the default `encode`/`decode` output,
  matching the Rust implementation, and add opt-in tracing via the
  `LINO_CODEC_DEBUG` environment variable (or `setDebugEnabled` from code). Byte
  identical output across all four languages is now locked in by the shared
  fixtures in `fixtures/readable-format/cases.json`. Also fixes cross-language
  compact interop: booleans are written lowercase (`(bool true)`) and decoded
  case-insensitively so documents written by any language decode in every other.
  See [issue #39](https://github.com/link-foundation/lino-objects-codec/issues/39).

## 0.4.0

### Minor Changes

- a9ad369: Add recursive readable indented object formatting and parsing for untyped repository data.

## 0.3.6

### Patch Changes

- d0fe09b: Fix the npm publish false positive (`##[error]` annotations in green runs) by retrying the registry verification with exponential backoff and pre-checking the registry before re-running `changeset publish`. Standardize GitHub Release titles to `[JavaScript] X.Y.Z` and tag prefix to `js_v`. Fix the shields.io badge URL so it embeds bare SemVer instead of leaving the `js-v` language prefix in the badge and npm links.

## 0.3.5

### Patch Changes

- c78eb96: Harden npm trusted-publishing setup so CI fails when npm cannot be upgraded to an OIDC-capable version, and surface access/trusted-publisher guidance for npm publish 404 failures.

## 0.3.4

### Patch Changes

- b2fc507: Detect npm publish failures that previously slipped through. The
  `@changesets/cli`-based publish flow used to exit 0 even when individual
  packages failed to publish, and the scripts hardcoded the package name,
  so v0.3.3 was reported as "✅ published" while npm 404'd. The publish
  script now reads the package name and version dynamically from
  `package.json`, scans changeset output for known failure markers,
  re-queries the npm registry to verify the version actually landed, and
  prints a credential-recovery runbook on auth failures. GitHub releases
  also now use the `js-v` tag prefix so they no longer collide with
  releases from the other languages in this repo.

## 0.3.3

### Patch Changes

- 1c69cfb: Document the built-in references format for circular references and add
  regression tests that lock it in. The encoder already emits cycles as bare
  `obj_N` links inside an `(obj_N: type ...)` self-reference definition, but the
  README still showed the legacy `(ref obj_N)` marker. README, regression tests,
  and the format-invariant assertions are now consistent. See issue #27.

## 0.3.2

### Patch Changes

- 240826f: Add registry-version, CI, and license badges to the JavaScript README so the
  package's published state on npm is visible at a glance. No code changes.

## 0.3.1

### Patch Changes

- a46090a: Add CI/CD improvements based on template best practices:
  - Add detect-code-changes.mjs for smart change detection
  - Add check-version.mjs to prevent manual package.json version changes
  - Add check-changesets.mjs to check for pending changesets
  - Add merge-changesets.mjs to merge multiple changesets on release
  - Update workflow with detect-changes job, conditional changeset checks,
    and improved concurrency configuration

## 0.3.0

### Minor Changes

- bfa0a4e: Add indented Links Notation format support for human-readable object display.

  New functions:
  - `formatIndented({ id, obj, indent })` - Format an object with identifier in indented style
  - `parseIndented({ text })` - Parse indented format back to { id, obj }

  The indented format displays objects as:

  ```
  <identifier>
    <key> "<value>"
    <key> "<value>"
    ...
  ```

  Also adds:
  - `escapeReference()` for escaping values with special characters
  - `unescapeReference()` for reversing escape sequences

## 0.1.1

### Patch Changes

- 7f6aba3: Add complete CI/CD workflows and release automation for both JavaScript and Python packages
