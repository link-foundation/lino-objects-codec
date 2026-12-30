import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  compareVersions,
  isVersionAtLeast,
} from '../scripts/npm-version-helpers.mjs';

test('compareVersions orders semantic versions numerically', () => {
  assert.equal(compareVersions('11.10.0', '11.5.1'), 1);
  assert.equal(compareVersions('11.5.1', '11.5.1'), 0);
  assert.equal(compareVersions('11.4.9', '11.5.1'), -1);
});

test('isVersionAtLeast accepts v-prefixed Node.js versions', () => {
  assert.equal(isVersionAtLeast('v22.14.0', '22.14.0'), true);
  assert.equal(isVersionAtLeast('v22.13.1', '22.14.0'), false);
});

test('prereleases fall below the stable floor and build metadata is ignored', () => {
  assert.equal(isVersionAtLeast('v26.15.1-rc.1', '26.15.1'), false);
  assert.equal(compareVersions('12.2.3+local', '12.2.3'), 0);
});
