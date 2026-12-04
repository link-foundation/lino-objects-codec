/**
 * Keep the published consumer floor and the CI runtimes in step (issues #97
 * and #98): `engines.node` is only a tested promise while js.yml runs the
 * full suite and the packed-install smoke test on that exact floor and on
 * every later supported line, including the release toolchain line.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { MINIMUM_NODE_VERSION } from './npm-version-helpers.mjs';

const js = join(import.meta.dirname, '..');
const manifest = JSON.parse(readFileSync(join(js, 'package.json'), 'utf8'));
const workflow = readFileSync(
  join(js, '..', '.github', 'workflows', 'js.yml'),
  'utf8'
);

/** The text of one top-level job in js.yml. */
function job(name) {
  const start = workflow.indexOf(`\n  ${name}:\n`);
  assert.notEqual(start, -1, `js.yml has no ${name} job`);
  const next = workflow.slice(start + 1).search(/\n {2}[\w-]+:\n/);
  return next === -1
    ? workflow.slice(start)
    : workflow.slice(start, start + 1 + next);
}

const testNodes = JSON.parse(
  /\n {8}node: (\[.*\])\n/.exec(job('test'))[1].replaceAll("'", '"')
);
const installNodes = [
  ...job('consumer-install').matchAll(/- node: '([\d.]+)'/g),
].map((match) => match[1]);
const floor = /^>=(\d+\.\d+\.\d+)$/.exec(manifest.engines.node)?.[1];

test('engines.node is a plain floor tested first in both CI jobs', () => {
  assert.ok(
    floor,
    `engines.node must be ">=X.Y.Z", got ${manifest.engines.node}`
  );
  assert.equal(testNodes[0], floor);
  assert.equal(installNodes[0], floor);
});

test('both CI jobs cover the same consumer runtimes', () => {
  assert.deepEqual(installNodes, testNodes);
});

test('every even line from the floor to the toolchain is covered', () => {
  const lines = new Set(
    testNodes.map((version) => Number(version.split('.')[0]))
  );
  const toolchainMajor = Number(MINIMUM_NODE_VERSION.split('.')[0]);
  for (
    let major = Number(floor.split('.')[0]);
    major <= toolchainMajor;
    major += 2
  ) {
    assert.ok(
      testNodes.includes(String(major)),
      `js.yml must test the current Node.js ${major} release`
    );
  }
  assert.ok(lines.has(toolchainMajor));
});
