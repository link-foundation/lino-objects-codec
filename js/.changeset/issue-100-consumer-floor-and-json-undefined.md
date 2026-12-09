---
'lino-objects-codec': minor
---

Add `undefinedValues: 'json'` to `encode` and `encodeLine`: an `undefined` object property is omitted and an `undefined` array element (or hole) is written as `null`, the same shape `JSON.stringify` gives, without a `JSON.stringify`/`JSON.parse` round trip of the input. The default (`'preserve'`) keeps writing `undefined`. Any other setting throws a `RangeError`. The accepted settings are exported as `UNDEFINED_VALUES`.

Publish the tested consumer Node.js floor: `engines.node` is now `>=22.0.0` instead of the contributor toolchain (`>=26.13.1` and npm 12), so `npm install --engine-strict` works on Node.js 22, 24 and 26 (issues #97 and #98). The Node.js and npm toolchain requirements for working on this repository move to `devEngines`. CI runs the full test suite and an `--engine-strict` install of the packed tarball on every supported Node.js line. The published package now ships only `src/`, `examples/` and the changelog. Also update `links-notation` to 0.32.0.
