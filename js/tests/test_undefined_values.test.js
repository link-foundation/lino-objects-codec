/**
 * Regression tests for issue #99: the readable encoders always preserve
 * `undefined`, so a caller that wants the JSON shape of a value (an `undefined`
 * property omitted, an `undefined` array element written as `null`) had to walk
 * and copy the whole tree before encoding it. `undefinedValues: 'json'` now
 * applies those semantics while the readable encoder writes each entry, and the
 * default (`'preserve'`) keeps the documented behavior.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  ObjectCodec,
  UNDEFINED_VALUES,
  encode,
  decode,
  encodeLine,
  decodeLine,
} from '../src/index.js';

/** The fixture from the issue report. */
const fixture = () => ({
  kept: 'fixture',
  optional: undefined,
  items: [undefined],
});

/** Same shape as `JSON.parse(JSON.stringify(value))`, without the copy. */
const jsonShape = (value) => JSON.parse(JSON.stringify(value));

test('json mode: the issue fixture round-trips to its JSON shape', () => {
  const notation = encode({ obj: fixture(), undefinedValues: 'json' });
  const decoded = decode({ notation, readableOnly: true });

  assert.deepEqual(decoded, { kept: 'fixture', items: [null] });
  assert.equal(Object.hasOwn(decoded, 'optional'), false);
  assert.deepEqual(decoded, jsonShape(fixture()));
  assert.equal(notation, '(\n  kept "fixture"\n  items (\n    null\n  )\n)');
});

test('json mode: the single-line form applies the same semantics', () => {
  const notation = encodeLine({ obj: fixture(), undefinedValues: 'json' });

  assert.equal(notation, '(o: (kept "fixture") (items (a: null)))');
  assert.deepEqual(decodeLine({ notation }), {
    kept: 'fixture',
    items: [null],
  });
});

test('default mode still preserves undefined, as documented', () => {
  for (const options of [{}, { undefinedValues: 'preserve' }]) {
    const decoded = decode({
      notation: encode({ obj: fixture(), ...options }),
      readableOnly: true,
    });
    assert.equal(Object.hasOwn(decoded, 'optional'), true);
    assert.equal(decoded.optional, undefined);
    assert.equal(decoded.items.length, 1);
    assert.equal(decoded.items[0], undefined);

    const line = decodeLine({
      notation: encodeLine({ obj: fixture(), ...options }),
    });
    assert.equal(Object.hasOwn(line, 'optional'), true);
    assert.equal(line.items[0], undefined);
  }
});

test('json mode matches JSON.stringify on nested and edge-case values', () => {
  const values = [
    { a: undefined },
    { a: { b: undefined, c: [undefined, 1, { d: undefined }] } },
    [undefined, undefined],
    [[undefined], { x: undefined }],
    // A hole reads like `undefined` and JSON writes it as `null`.
    // eslint-disable-next-line no-sparse-arrays
    [1, , 3],
    { nested: [{ keep: null, drop: undefined }], empty: {} },
    { '': undefined, ' ': 'space key' },
  ];
  for (const value of values) {
    const expected = jsonShape(value);
    assert.deepEqual(
      decode({ notation: encode({ obj: value, undefinedValues: 'json' }) }),
      expected
    );
    assert.deepEqual(
      decodeLine({
        notation: encodeLine({ obj: value, undefinedValues: 'json' }),
      }),
      expected
    );
  }
});

test('json mode: an object left empty keeps the empty-object shape', () => {
  const notation = encode({ obj: { a: undefined }, undefinedValues: 'json' });
  assert.equal(notation, '(\n)');
  assert.deepEqual(decode({ notation }), {});

  const line = encodeLine({ obj: { a: undefined }, undefinedValues: 'json' });
  assert.equal(line, '(o:)');
  assert.deepEqual(decodeLine({ notation: line }), {});
});

test('json mode: a root undefined is written as null', () => {
  assert.equal(encode({ obj: undefined, undefinedValues: 'json' }), 'null');
  assert.equal(encodeLine({ obj: undefined, undefinedValues: 'json' }), 'null');
  assert.equal(encode({ obj: undefined }), 'undefined');
});

test('json mode does not change values without undefined', () => {
  const value = {
    name: 'value',
    count: 3,
    flags: [true, false, null],
    nested: { list: ['a', 'b'], empty: [] },
  };
  assert.equal(
    encode({ obj: value, undefinedValues: 'json' }),
    encode({ obj: value })
  );
  assert.equal(
    encodeLine({ obj: value, undefinedValues: 'json' }),
    encodeLine({ obj: value })
  );
});

test('json mode does not mutate the input', () => {
  const value = fixture();
  encode({ obj: value, undefinedValues: 'json' });
  encodeLine({ obj: value, undefinedValues: 'json' });
  assert.equal(Object.hasOwn(value, 'optional'), true);
  assert.equal(value.items[0], undefined);
});

test('json mode works through ObjectCodec and with a custom indent', () => {
  const codec = new ObjectCodec();
  assert.equal(
    codec.encode({ obj: fixture(), indent: '\t', undefinedValues: 'json' }),
    '(\n\tkept "fixture"\n\titems (\n\t\tnull\n\t)\n)'
  );
  assert.equal(
    codec.encodeLine({ obj: fixture(), undefinedValues: 'json' }),
    '(o: (kept "fixture") (items (a: null)))'
  );
});

test('an unknown undefinedValues setting is rejected', () => {
  assert.deepEqual([...UNDEFINED_VALUES], ['preserve', 'json']);
  for (const undefinedValues of ['JSON', 'omit', null, true, 1]) {
    assert.throws(
      () => encode({ obj: fixture(), undefinedValues }),
      RangeError
    );
    assert.throws(
      () => encodeLine({ obj: fixture(), undefinedValues }),
      RangeError
    );
  }
});
