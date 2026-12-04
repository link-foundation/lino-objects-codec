#!/usr/bin/env node
/**
 * Install a packed lino-objects-codec tarball the way a strict consumer does
 * and run consumer-smoke.mjs against it (issues #97 and #98).
 *
 * Usage:
 *   node scripts/consumer-install-smoke.mjs <tarball> [npm-cli ...]
 *
 * Every npm CLI given (default: the `npm` on PATH) installs the tarball into
 * its own empty project with `npm install --engine-strict --ignore-scripts`,
 * then this Node.js runs the smoke test there. Run it with the consumer
 * runtime under test: like consumer-smoke.mjs, this script only uses APIs
 * available on the published `engines.node` floor.
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [tarballArgument, ...npmClis] = process.argv.slice(2);
if (!tarballArgument) {
  console.error(
    'Usage: node scripts/consumer-install-smoke.mjs <tarball> [npm-cli ...]'
  );
  process.exit(2);
}
const tarball = resolve(tarballArgument);
const smoke = join(
  dirname(fileURLToPath(import.meta.url)),
  'consumer-smoke.mjs'
);

for (const npm of npmClis.length > 0 ? npmClis : ['npm']) {
  const project = mkdtempSync(join(tmpdir(), 'lino-objects-codec-consumer-'));
  try {
    writeFileSync(
      join(project, 'package.json'),
      `${JSON.stringify({ name: 'consumer', private: true, type: 'module' })}\n`
    );
    // npm is a .cmd launcher on Windows, which needs a shell to start.
    const run = (file, args) =>
      execFileSync(file, args, {
        cwd: project,
        stdio: 'inherit',
        shell: process.platform === 'win32' && file !== process.execPath,
      });
    run(npm, ['--version']);
    run(npm, [
      'install',
      '--engine-strict',
      '--ignore-scripts',
      '--no-audit',
      '--no-fund',
      tarball,
    ]);
    copyFileSync(smoke, join(project, 'smoke.mjs'));
    run(process.execPath, ['smoke.mjs']);
  } finally {
    rmSync(project, { recursive: true, force: true });
  }
}
