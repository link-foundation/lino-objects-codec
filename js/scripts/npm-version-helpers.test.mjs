import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  MINIMUM_NODE_VERSION,
  MINIMUM_NPM_VERSION,
  devEngineFloor,
  isVersionAtLeast,
} from './npm-version-helpers.mjs';

const manifest = JSON.parse(
  readFileSync(join(import.meta.dirname, '..', 'package.json'), 'utf8')
);

test('release toolchain floors come from devEngines', () => {
  assert.equal(
    `>=${MINIMUM_NODE_VERSION}`,
    manifest.devEngines.runtime.version
  );
  assert.equal(
    `>=${MINIMUM_NPM_VERSION}`,
    manifest.devEngines.packageManager.version
  );
});

test('the published engines declare only the consumer Node floor', () => {
  // Issues #97 and #98: npm is a contributor tool, not a consumer requirement,
  // and the consumer floor is below the release toolchain.
  assert.deepEqual(Object.keys(manifest.engines), ['node']);
  const consumerFloor = manifest.engines.node.replace(/^>=/, '');
  assert.equal(isVersionAtLeast(consumerFloor, MINIMUM_NODE_VERSION), false);
});

test('devEngineFloor reads objects and arrays and rejects other ranges', () => {
  assert.equal(
    devEngineFloor(
      { runtime: { name: 'node', version: '>=26.14.0' } },
      'runtime',
      'node'
    ),
    '26.14.0'
  );
  assert.equal(
    devEngineFloor(
      {
        packageManager: [
          { name: 'pnpm', version: '>=9.0.0' },
          { name: 'npm', version: '>= 12.2.3' },
        ],
      },
      'packageManager',
      'npm'
    ),
    '12.2.3'
  );
  for (const devEngines of [
    undefined,
    {},
    { runtime: { name: 'deno', version: '>=2.0.0' } },
    { runtime: { name: 'node', version: '^26.14.0' } },
    { runtime: { name: 'node' } },
  ]) {
    assert.throws(
      () => devEngineFloor(devEngines, 'runtime', 'node'),
      /devEngines\.runtime/
    );
  }
});
