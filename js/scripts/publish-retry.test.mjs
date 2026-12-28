import { test } from 'node:test';
import assert from 'node:assert/strict';
import { publishWithRetry } from './publish-retry.mjs';
import { validatePackReport } from './check-npm-tarball-size.mjs';

test('never republish while an accepted or staged version propagates', async () => {
  for (const success of [true, false]) {
    let writes = 0;
    const result = await publishWithRetry({
      publish: () => {
        writes++;
        return {
          success,
          output: success
            ? ''
            : 'E409 Cannot publish over previously staged version',
        };
      },
      verify: () => false,
      sleepFn: async () => {},
    });
    assert.equal(result.success, false);
    assert.equal(writes, 1);
  }
});

test('reject missing or oversized archive evidence before publish', () => {
  const pack = { size: 100, files: [{ path: 'src/index.js', size: 200 }] };
  assert.throws(() => validatePackReport([]));
  assert.throws(() => validatePackReport([pack], 99), /index.js/);
  assert.deepEqual(validatePackReport([pack], 100), [pack]);
});
