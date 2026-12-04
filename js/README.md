# lino-objects-codec (JavaScript)

[![JS CI](https://github.com/link-foundation/lino-objects-codec/actions/workflows/js.yml/badge.svg)](https://github.com/link-foundation/lino-objects-codec/actions/workflows/js.yml)
[![npm](https://img.shields.io/npm/v/lino-objects-codec?label=npm&logo=npm)](https://www.npmjs.com/package/lino-objects-codec)
[![npm downloads](https://img.shields.io/npm/dm/lino-objects-codec.svg)](https://www.npmjs.com/package/lino-objects-codec)
[![License: Unlicense](https://img.shields.io/badge/license-Unlicense-blue.svg)](https://unlicense.org/)

A JavaScript library for working with Links Notation format. The default documented path is readable recursive indented Links Notation for repository data, with a typed codec available when exact JavaScript type preservation or object identity is required. This library provides:

- Readable recursive indented Links Notation for JSON-style objects
- Typed serialization/deserialization for JavaScript object graphs with circular reference support
- Compact JSON to Links Notation conversion utilities
- Fuzzy matching utilities for string comparison

These tools enable easy implementation of higher-level features like:

- [LinksNotationManager](https://github.com/konard/follow/blob/main/lino.lib.mjs) - Intermediate application data storage
- [Q&A Database](https://github.com/konard/hh-job-application-automation/blob/main/src/qa-database.mjs) - Questions and answers database

## Features

- **Readable Indented Format**: Write nested objects and arrays as reviewable recursive Links Notation definitions with `formatIndented({ id, obj })`
- **Dynamic Parsing**: Parse readable indented data back with `parseIndented({ text })`; quoted references stay strings and unquoted numbers, booleans, and `null` become dynamic values
- **Typed Object Codec**: Encode JavaScript object graphs to Links Notation with type markers when exact type preservation is required
- **Typed Support**: Handle all common JavaScript types:
  - Basic types: `null`, `undefined`, `boolean`, `number`, `string`
  - Collections: `Array`, `Object`
  - Special number values: `NaN`, `Infinity`, `-Infinity`
- **Readable by Default**: `encode({ obj })` writes plain, indented text that can be read and reviewed
- **JSON Handling of `undefined`**: `encode({ obj, undefinedValues: 'json' })` (and `encodeLine`) omits an `undefined` object property and writes an `undefined` array element as `null`, like `JSON.stringify`, without copying the input; the default keeps `undefined`
- **One Record per Line**: `encodeLine({ obj })` writes the same document on one line and `decodeLine({ notation })` reads it back exactly, so an append-only log stays greppable, tailable and countable by `wc -l`
- **Object Identity**: Shared references and circular references are preserved by the compact format (`encodeCompact`) via object ids
- **Full Unicode**: Strings are always written as text — a newline stays a newline and a tab stays a tab, so every word stays greppable; only the characters a form cannot carry are percent-escaped, in a value marked individually as `(escaped "…")`
- **Opt-in Tracing**: Set `LINO_CODEC_DEBUG=1` to trace encoding and decoding, the same way in every language
- **Browser Ready**: No Node-only globals are required — without `process` or `Buffer` (a Vite, esbuild or Rollup bundle) every function works unchanged
- **Compact JSON/Lino Conversion**: Convert between JSON and compact Links Notation with `jsonToLino({ json })` and `linoToJson({ lino })`
- **Reference Escaping**: Properly escape strings for Links Notation format with `escapeReference({ value })`
- **Fuzzy Matching**: Find similar strings with Levenshtein distance and keyword similarity

## Installation

```bash
npm install lino-objects-codec
```

Or with other package managers:

```bash
# Bun
bun add lino-objects-codec

# Yarn
yarn add lino-objects-codec

# pnpm
pnpm add lino-objects-codec
```

The package supports Node.js 22.0.0 and later (`engines.node` is `>=22.0.0`),
and CI runs the full test suite and an `npm install --engine-strict` of the
packed tarball on Node.js 22, 24 and 26. The newer Node.js and npm versions
in `devEngines` apply only to working on this repository, not to installing
the package.

## Quick Start

```javascript
import { formatIndented, parseIndented } from 'lino-objects-codec';

const data = {
  title: 'Indian Law',
  defaultLanguage: 'en',
  maxLines: 1500,
  nested: { ok: true },
  items: ['a', 1],
};

const lino = formatIndented({ id: 'obj_root', obj: data });
console.log(lino);
// Output:
// obj_root:
//   title 'Indian Law'
//   defaultLanguage en
//   maxLines 1500
//   nested obj_root_nested
//   items obj_root_items
//
// obj_root_nested:
//   ok true
//
// obj_root_items:
//   a
//   1

const parsed = parseIndented({ text: lino });
console.log(parsed.obj.items[1] === 1);
// Output: true
```

`encode({ obj })` writes the readable format. Use `encodeCompact({ obj })` when you
need exact JavaScript type preservation, circular references, or shared object
identity -- the compact format names shared nodes with `obj_N` ids, which the
readable tree has nowhere to put:

```javascript
import { encodeCompact, decode } from 'lino-objects-codec';

const obj = { name: 'root' };
obj.self = obj;

const encoded = encodeCompact({ obj });
const decoded = decode({ notation: encoded });

console.log(decoded.self === decoded);
// Output: true
```

## Output Formats

| Function                        | Output                                              |
| ------------------------------- | --------------------------------------------------- |
| `encode({ obj })`               | Readable, indented Links Notation (the default)     |
| `encode({ obj, indent: '\t' })` | Same, with a custom indentation string              |
| `encodeLine({ obj })`           | The same document on one line, for append-only logs |
| `encodeCompact({ obj })`        | The previous single-line, base64 form               |
| `encodeObfuscated({ obj })`     | Alias of `encodeCompact`                            |

`decode({ notation })` accepts every one of them, so files written by older
versions keep working and are rewritten in the readable form the next time they
are saved.

## Usage Examples

### Public value formatting

`formatValueSingleLine(text)` returns a readable string value with no CR/LF.
`formatValueVerbatim(text)` retains real newlines and tabs. Both use the same
quoting and escaping as `encode`, and `decode` recovers the original text:

```javascript
import { decode, formatValueSingleLine } from 'lino-objects-codec';

const text = 'quoted "value"\nnext line';
const value = formatValueSingleLine(text);
console.assert(!value.includes('\n'));
console.assert(decode(value) === text);
```

### Readable Indented Data

```javascript
import { formatIndented, parseIndented } from 'lino-objects-codec';

const data = {
  catalog: {
    title: 'Indian Law',
    languages: ['en', 'hi'],
  },
  maxLines: 1500,
};

const text = formatIndented({ id: 'obj_root', obj: data });
const { obj } = parseIndented({ text });

console.log(obj.catalog.languages[0]);
// Output: en
```

Pass `nested: true` to keep nested objects and arrays under their parent instead of writing a separate section with a generated id for each of them:

```javascript
const state = {
  intake: { state: 'draining' },
  tasks: { 'q-1': { args: ['--model', '', '#x'] } },
};
const text = formatIndented({
  id: 'hive_mind_state',
  obj: state,
  nested: true,
});
// hive_mind_state:
//   intake:
//     state draining
//   tasks:
//     q-1:
//       args:
//         --model
//         ~1{}
//         '#x'
parseIndented({ text, nested: true }).obj; // deep-equals state
```

Both forms write every reference so that the plain links-notation `Parser` reads it back unchanged: the empty string is the reference literal `~1{}`, and text starting with `#` (a comment) or `~1{` (a reference literal) is quoted.

Readable indented data is intentionally untyped and acyclic. Use quoted references for strings that look like numbers, booleans, `null`, or generated definition ids. Use the typed codec below when you need circular references, shared object identity, `undefined`, `NaN`, or exact string/number distinctions in all cases.

### Typed Basic Types

```javascript
import { encode, decode } from 'lino-objects-codec';

// null and undefined
console.log(decode({ notation: encode({ obj: null } }))); // null
console.log(decode({ notation: encode({ obj: undefined } }))); // undefined

// Booleans
console.log(decode({ notation: encode({ obj: true } }))); // true
console.log(decode({ notation: encode({ obj: false } }))); // false

// Numbers (integers and floats)
console.log(decode({ notation: encode({ obj: 42 } }))); // 42
console.log(decode({ notation: encode({ obj: -123 } }))); // -123
console.log(decode({ notation: encode({ obj: 3.14 } }))); // 3.14

// Special number values
console.log(decode({ notation: encode({ obj: Infinity } }))); // Infinity
console.log(decode({ notation: encode({ obj: -Infinity } }))); // -Infinity
console.log(Number.isNaN(decode({ notation: encode({ obj: NaN } })))); // true

// Strings (with full Unicode support)
console.log(decode({ notation: encode({ obj: 'hello' } }))); // 'hello'
console.log(decode({ notation: encode({ obj: '你好世界 🌍' } }))); // '你好世界 🌍'
console.log(decode({ notation: encode({ obj: 'multi\nline\nstring' } }))); // 'multi\nline\nstring'
```

### Typed Collections

```javascript
import { encode, decode } from 'lino-objects-codec';

// Arrays
const data = [1, 2, 3, 'hello', true, null];
console.log(JSON.stringify(decode({ notation: encode({ obj: data } }))) === JSON.stringify(data)); // true

// Nested arrays
const nested = [[1, 2], [3, 4], [5, [6, 7]]];
console.log(JSON.stringify(decode({ notation: encode({ obj: nested } }))) === JSON.stringify(nested)); // true

// Objects
const person = {
  name: 'Bob',
  age: 25,
  email: 'bob@example.com',
};
console.log(JSON.stringify(decode({ notation: encode({ obj: person } }))) === JSON.stringify(person)); // true

// Complex nested structures
const complexData = {
  users: [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
  ],
  metadata: {
    version: 1,
    count: 2,
  },
};
console.log(JSON.stringify(decode({ notation: encode({ obj: complexData } }))) === JSON.stringify(complexData)); // true
```

### Circular References

Object identity -- shared nodes and cycles -- is a property of the **compact**
format, which names shared nodes with `obj_N` ids. The readable format is a plain
tree with nowhere to put those ids, so `encode` throws `CircularReferenceError`
on a cycle. Use `encodeCompact` when you need identity preserved:

```javascript
import { encode, encodeCompact, decode } from 'lino-objects-codec';

// Self-referencing array -- preserved by the compact format
const arr = [1, 2, 3];
arr.push(arr); // Circular reference
const decoded = decode({ notation: encodeCompact({ obj: arr }) });
console.log(decoded[3] === decoded); // true - Reference preserved

// Shared references -- the same object is restored once
const shared = { shared: 'data' };
const container = { first: shared, second: shared };
const decoded3 = decode({ notation: encodeCompact({ obj: container }) });
console.log(decoded3.first === decoded3.second); // true

// The readable format rejects a cycle rather than losing the identity
try {
  encode({ obj: arr });
} catch (error) {
  console.log(error.name); // CircularReferenceError
}
```

### JSON/Lino Conversion

Convert between JSON and Links Notation format:

```javascript
import { jsonToLino, linoToJson, escapeReference } from 'lino-objects-codec';

// Convert JSON to Links Notation
const data = { name: 'Alice', age: 30 };
const lino = jsonToLino({ json: data });
console.log(lino);
// Output: ((name Alice) (age 30))

// Convert Links Notation back to JSON
const json = linoToJson({ lino: '((name Alice) (age 30))' });
console.log(json);
// Output: { name: 'Alice', age: 30 }

// Escape strings for Links Notation
console.log(escapeReference({ value: 'hello' })); // hello
console.log(escapeReference({ value: 'hello world' })); // 'hello world'
console.log(escapeReference({ value: "it's" })); // "it's"
console.log(escapeReference({ value: 'key:value' })); // "key:value"
```

### Fuzzy Matching

Find similar strings using edit distance and keyword similarity:

```javascript
import {
  levenshteinDistance,
  stringSimilarity,
  findBestMatch,
  findAllMatches,
  extractKeywords,
  normalizeQuestion,
} from 'lino-objects-codec';

// Calculate edit distance
const distance = levenshteinDistance({ a: 'hello', b: 'hallo' }); // 1

// Calculate similarity (0-1)
const similarity = stringSimilarity({ a: 'hello', b: 'hallo' }); // 0.8

// Normalize questions for comparison
const normalized = normalizeQuestion({ question: 'What is your NAME?' });
// Output: 'what is your name'

// Extract keywords (no stopwords by default)
const keywords = extractKeywords({ question: 'What is the best programming language?' });
// Output: Set { 'what', 'is', 'the', 'best', 'programming', 'language', 'progr' }

// Extract keywords with custom stopwords
const stopwords = new Set(['what', 'is', 'the']);
const filteredKeywords = extractKeywords({ question: 'What is the best programming language?', stopwords });
// Output: Set { 'best', 'programming', 'language', 'progr' }

// Find best matching question in a database
const qaDatabase = new Map([
  ['What is your name?', 'Claude'],
  ['How old are you?', 'Unknown'],
]);

const match = findBestMatch({ question: { question: 'What is your age?', qaDatabase: qaDatabase: qaDatabase, threshold: 0.3 } });
// Returns: { question: 'How old are you?', answer: 'Unknown', score: 0.xx }

// Find all matches above threshold
const matches = findAllMatches({ question: { question: 'What is your name?', qaDatabase: qaDatabase: qaDatabase, threshold: 0.3 } });
```

## How It Works

The library uses the [links-notation](https://github.com/link-foundation/links-notation) format as the serialization target.

Readable indented mode emits a root definition and a definition for each nested object or non-empty array:

- Object definitions contain key/value doublets: `title 'Indian Law'`
- Array definitions contain one value per line
- Nested values reference generated definition ids such as `obj_root_items`
- Empty arrays are written as `()`
- Quoted references parse as strings; unquoted references parse dynamically as numbers, booleans, `null`, definition references, or strings
- The empty string is written as the reference literal `~1{}`, and references starting with `#` or `~<digits>{` are quoted, so the plain links-notation `Parser` reads every value back unchanged

With `nested: true` there is a single root definition and nesting is shown by indentation:

- `key value` is an object entry, a line with one value is an array item
- `key:` followed by indented lines is a nested object or array; `key:` alone is an empty object
- A nested object or array inside an array is written under a bare `-:` header; a key that is literally `-` is quoted (`'-':`)

### Readable format (the default)

`encode({ obj })` writes one `( )` construct for both objects and arrays, at
every level including the root. Lines of the form `key value` make an object,
bare-value lines make an array:

- Strings are double-quoted and written as text: `name "Alice"`
- Numbers, `true`, `false` and `null` are bare, so types survive a round trip
- `NaN`, `Infinity` and `-Infinity` are written as such
- An integer Number beyond `Number.MAX_SAFE_INTEGER` is written with an
  exponent — `1e18` as `1e+18`, `-9007199254740992` as
  `-9.007199254740992e+15` — so it reads back as the same Number; bare digits
  that do not fit a safe integer (a `bigint`, or a hand-written identifier) read
  back as their exact digit string
- An empty array is `()`; an empty object is `(` + newline + `)`
- A string is written as text whatever it holds: a newline stays a newline and
  a tab stays a tab, so every word stays greppable
- A string containing the quote delimiter is written between a run of at least
  three of them — `"""say "hi""""` — rather than by doubling the quote
- Only the characters this form cannot carry — a carriage return and the
  remaining control characters — are percent-escaped, in a value marked on its
  own as `(escaped "first%0D")`; everything around it stays readable, and
  `(base64 "…")` written by earlier versions is still decoded
- A value that occurs more than once is written out every time: a shared
  reference would make one record depend on another

### Single-line format (`encodeLine`)

The same readable document on one line, so an append-only log holds one record
per line — appending is one write, compaction cuts at a newline, and `grep`,
`tail -f` and `wc -l` all treat a line as one event:

```lino
(o: (bytes 2827) (complete true) (server (o: (host "127.0.0.1") (port 18878))))
```

- An object is `(o: (key value) …)` and an empty object is `(o:)`
- An array is `(value …)` and an empty array is `()`
- Scalars and strings are written exactly as in the indented form
- The `o` marker removes the ambiguity a flat layout otherwise has: a bare `( )`
  on one line is always an array, so a _hand-written_ `(a 1)` is the two-element
  array, not the one-pair object
- `decode({ notation })` reads this form too; `decodeLine({ notation })` is its
  exact inverse and rejects input spanning more than one line

### Compact format (`encodeCompact`)

The previous single-line form, kept for compatibility and for the object graphs
the readable tree cannot express (shared and circular references):

- Basic types carry a type marker: `(int 42)`, `(str aGVsbG8=)`, `(bool true)`
- Strings are base64-encoded here, and only here: this is the one form that
  asks for it by name, and `encode()` never reaches for it
- Shared / cyclic collections are defined inline with a self-reference id, e.g.
  `(obj_0: array (int 1) (int 2) ...)`; a self-referencing object `{ self: obj }`
  encodes as `(obj_0: object ((str c2VsZg==) obj_0))`. See
  [issue #27](https://github.com/link-foundation/lino-objects-codec/issues/27)
  for the rationale.

`decode` detects which of the two forms it is given, so previously written files
keep decoding.

## Debugging

Tracing is off by default. Turn it on to see what the codec does, either from
the environment or from code:

```bash
LINO_CODEC_DEBUG=1 node your_script.js   # 1, true, yes or on
```

```javascript
import { setDebugEnabled } from 'lino-objects-codec';

setDebugEnabled(true); // force on
setDebugEnabled(null); // follow LINO_CODEC_DEBUG again
```

Trace lines are written to standard error, prefixed with `[lino-codec]`. In a
browser, where there is no `process`, the environment variable counts as unset
and trace lines go to `console.debug`. The
same switch and the same `LINO_CODEC_DEBUG` variable exist in the Python, Rust
and C# implementations.

## API Reference

### Readable Indented Data

#### `formatIndented({ id: id, obj: obj, indent: indent, nested: nested })`

Format a plain object as readable recursive indented Links Notation.

**Parameters:**

- `options.id` - Root definition id
- `options.obj` - Plain object to format
- `options.indent` - Optional indentation string, defaulting to two spaces
- `options.nested` - Optional; `true` keeps nested objects and arrays under their parent instead of separate generated-id definitions (default `false`)

**Returns:**

- Formatted indented Links Notation string

**Throws:**

- `Error` - If `id` is missing, `obj` is not a plain object, or a circular reference is found

```javascript
formatIndented({
  id: 'obj_root',
  obj: { title: 'Indian Law', nested: { ok: true }, items: ['a', 1] },
});
```

#### `parseIndented({ text: text, nested: nested })`

Parse readable recursive indented Links Notation back to `{ id, obj }`.

**Parameters:**

- `options.text` - Indented Links Notation text
- `options.nested` - Optional; `true` reads the form written by `formatIndented({ nested: true })` (default `false`)

**Returns:**

- `{ id, obj }`, where `id` is the root definition id and `obj` is the parsed dynamic object

### Typed Object Codec

#### `encode({ obj: obj })`

Encode a JavaScript object to Links Notation format with type markers.

**Parameters:**

- `options.obj` - The JavaScript object to encode
- `options.indent` - Optional indentation string per nesting level (default two spaces)
- `options.undefinedValues` - Optional; how to write `undefined` (default `'preserve'`):
  - `'preserve'` writes `undefined` bare, so it reads back as `undefined` and an `undefined` property keeps its key
  - `'json'` follows `JSON.stringify`: an `undefined` object property is omitted and an `undefined` array element (or a hole) is written as `null`, so arrays keep their positions; a root `undefined` is written as `null`

**Returns:**

- String representation in Links Notation format

**Throws:**

- `TypeError` - If the object type is not supported
- `RangeError` - If `options.undefinedValues` is not `'preserve'` or `'json'`

```javascript
const report = { kept: 'fixture', optional: undefined, items: [undefined] };

decode({ notation: encode({ obj: report, undefinedValues: 'json' }) });
// { kept: 'fixture', items: [null] }, the same as JSON.parse(JSON.stringify(report))

decode({ notation: encode({ obj: report }) });
// { kept: 'fixture', optional: undefined, items: [undefined] }
```

The setting applies while the readable encoder writes each entry, so the input
is neither copied nor changed. The compact format (`encodeCompact`) always
preserves `undefined`.

#### `decode({ notation: notation })`

Decode Links Notation format to a JavaScript object.

**Parameters:**

- `options.notation` - String in Links Notation format
- `options.readableOnly` - Reject compact notation
- `options.rejectDuplicateKeys` - Reject repeated decoded keys within an object
- `options.maxDepth` - Maximum number of open parentheses outside quotes

All restrictions are opt-in. Duplicate checking and a depth limit also require
readable input.

**Returns:**

- Reconstructed JavaScript object

#### `encodeLine({ obj: obj })`

Encode a JavaScript object into the readable format on one line.

**Parameters:**

- `options.obj` - The JavaScript object to encode
- `options.undefinedValues` - Optional; `'preserve'` (default) or `'json'`, exactly as for `encode`

**Returns:**

- String representation in readable Links Notation format, holding no newline

```javascript
encodeLine({ obj: { age: 30 } }); // '(o: (age 30))'
```

#### `decodeLine({ notation: notation })`

Decode one line of a readable Links Notation log. The exact inverse of `encodeLine`.

**Parameters:**

- `options.notation` - One line written by `encodeLine`

**Returns:**

- Reconstructed JavaScript object

**Throws:**

- `SyntaxError` - If the input spans more than one line or is malformed

#### `ObjectCodec`

The main codec class that performs encoding and decoding. The module-level `encode({ obj: )` and `decode({ notation:  } })` functions use a shared instance of this class.

```javascript
import { ObjectCodec } from 'lino-objects-codec';

const codec = new ObjectCodec();
const encoded = codec.encode({ obj: [1, 2, 3] });
const decoded = codec.decode({ notation: encoded });
```

### JSON/Lino Conversion

#### `jsonToLino({ json: json })`

Convert JSON data to Links Notation format.

**Parameters:**

- `options.json` - Any JSON-serializable value (object, array, string, number, boolean, null)

**Returns:**

- Links Notation string representation

```javascript
jsonToLino({ json: { name: 'Alice', age: 30 } });
// Returns: ((name Alice) (age 30))

jsonToLino({ json: [1, 2, 3] });
// Returns: (1 2 3)
```

#### `linoToJson({ lino: lino })`

Convert Links Notation to JSON.

**Parameters:**

- `options.lino` - Links Notation string

**Returns:**

- Parsed JSON value

```javascript
linoToJson({ lino: '((name Alice) (age 30))' });
// Returns: { name: 'Alice', age: 30 }
```

#### `escapeReference({ value: value })`

Escape a value for safe use in Links Notation format.

**Parameters:**

- `options.value` - The value to escape (string, number, or boolean)

**Returns:**

- Escaped string suitable for Links Notation

```javascript
escapeReference({ value: 'hello' }); // 'hello'
escapeReference({ value: 'hello world' }); // "'hello world'"
escapeReference({ value: "it's" }); // "\"it's\""
```

#### `unescapeReference(options = {})`

Unescape a Links Notation reference.

**Parameters:**

- `options.str` - The escaped reference string

**Returns:**

- Unescaped string

#### `formatAsLino(options = {})`

Format an array as Links Notation with proper indentation.

**Parameters:**

- `options.values` - Array of values

**Returns:**

- Formatted Links Notation string

### Fuzzy Matching Utilities

#### `levenshteinDistance(options = {})`

Calculate edit distance between two strings.

**Parameters:**

- `options.a`, `options.b` - Strings to compare

**Returns:**

- Number of edits (insertions, deletions, substitutions) needed

#### `stringSimilarity(options = {})`

Calculate normalized similarity score between two strings.

**Parameters:**

- `options.a`, `options.b` - Strings to compare

**Returns:**

- Score between 0 (completely different) and 1 (identical)

#### `normalizeQuestion({ question: question })`

Normalize a question for comparison (lowercase, remove punctuation, standardize whitespace).

**Parameters:**

- `options.question` - Question string

**Returns:**

- Normalized string

#### `extractKeywords(options = {})`

Extract meaningful keywords from a question, optionally filtering out stopwords.

**Parameters:**

- `options.question` - Question string
- `options.stopwords` - Custom stopwords set to filter out (default: empty Set, no filtering)
- `options.minWordLength` - Minimum word length (default: 2)
- `options.stemLength` - Length for word stemming (default: 5, 0 to disable)

**Returns:**

- Set of keywords

#### `keywordSimilarity(options = {})`

Calculate keyword overlap similarity (Jaccard index).

**Parameters:**

- `options.a`, `options.b` - Questions to compare
- `options` - Same as extractKeywords

**Returns:**

- Score between 0 and 1

#### `findBestMatch({ question: question, qaDatabase: database, options })`

Find the best matching question from a database.

**Parameters:**

- `options.question` - Question to match
- `options.qaDatabase` - Map of questions to answers
- `options.threshold` - Minimum similarity threshold (default: 0.4)
- `options.editWeight` - Weight for edit distance similarity (default: 0.4)
- `options.keywordWeight` - Weight for keyword similarity (default: 0.6)
- `options.stopwords` - Stopwords to filter from keyword extraction
- `options.minWordLength` - Minimum word length for keyword extraction
- `options.stemLength` - Stem length for keyword extraction

**Returns:**

- `{ question, answer, score }` or null if no match above threshold

#### `findAllMatches({ question: question, qaDatabase: database, options })`

Find all matches above a threshold, sorted by score.

**Parameters:**

- Same as findBestMatch

**Returns:**

- Array of `{ question, answer, score }` sorted by score descending

## Development

### Setup

Contributors need the toolchain declared in `devEngines` in `package.json`
(currently Node.js 26.14.0+ and npm 12.2.3+); npm 10.9 and later refuse to install
dependencies with an older toolchain.

```bash
# Clone the repository
git clone https://github.com/link-foundation/lino-objects-codec.git
cd lino-objects-codec/js

# Install dependencies
npm install
```

### Running Tests

```bash
# Run all tests
npm test

# Run example
npm run example
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Add tests for your changes
4. Ensure all tests pass (`npm test`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## License

This project is licensed under the Unlicense - see the [LICENSE](../LICENSE) file for details.

## Links

- [GitHub Repository](https://github.com/link-foundation/lino-objects-codec)
- [Links Notation Specification](https://github.com/link-foundation/links-notation)
- [npm Package](https://www.npmjs.com/package/lino-objects-codec/)
- [Python Implementation](../python/)

## Acknowledgments

This project is built on top of the [links-notation](https://github.com/link-foundation/links-notation) library.
