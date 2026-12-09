/**
 * Consumer smoke test for the packed tarball (issues #97, #98 and #99).
 *
 * consumer-install-smoke.mjs copies this file into an empty consumer project
 * after `npm install --engine-strict --ignore-scripts <tarball>`, so the bare
 * `lino-objects-codec` import below resolves to the installed tarball, not to
 * this checkout. It runs on every declared consumer Node line, so it may only
 * use APIs available on the published `engines.node` floor.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  decode,
  decodeLine,
  encode,
  encodeCompact,
  encodeLine,
} from 'lino-objects-codec';

const strict = { readableOnly: true, maxDepth: 32, rejectDuplicateKeys: true };
const obj = {
  status: 'ready',
  records: [1, 2],
  nested: { flag: true, empty: null, text: 'a "quoted" value' },
};

// Readable round trip through the strict decoder that downstream adopts.
assert.deepEqual(decode({ notation: encode({ obj }), ...strict }), obj);
assert.deepEqual(decodeLine({ notation: encodeLine({ obj }), ...strict }), obj);

// The strict decoder rejects compact notation, duplicate keys and depth.
assert.throws(
  () => decode({ notation: encodeCompact({ obj }), ...strict }),
  /compact/i
);
assert.throws(
  () => decode({ notation: '(\n  a 1\n  a 2\n)', ...strict }),
  /duplicate/i
);
assert.throws(
  () => decode({ notation: `${'('.repeat(33)}${')'.repeat(33)}`, ...strict }),
  /depth/i
);

// Issue #99: JSON handling of undefined in the readable encoders.
const fixture = { kept: 'fixture', optional: undefined, items: [undefined] };
assert.deepEqual(
  decode({
    notation: encode({ obj: fixture, undefinedValues: 'json' }),
    ...strict,
  }),
  { kept: 'fixture', items: [null] }
);

// The published manifest declares only the consumer Node floor.
const manifest = JSON.parse(
  readFileSync('node_modules/lino-objects-codec/package.json', 'utf8')
);
assert.deepEqual(Object.keys(manifest.engines), ['node']);

console.log(
  `lino-objects-codec ${manifest.version} (engines.node ${manifest.engines.node}) ` +
    `works on Node.js ${process.version}`
);
