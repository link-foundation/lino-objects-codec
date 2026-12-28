import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Read the package in the caller's directory, including from a Git ref. */
export function packageVersion({ ref, cwd = process.cwd() } = {}) {
  const source = ref
    ? execFileSync('git', ['show', `${ref}:./package.json`], {
        cwd,
        encoding: 'utf8',
        stdio: 'pipe',
      })
    : readFileSync(join(cwd, 'package.json'), 'utf8');
  return JSON.parse(source).version;
}

/** Public, anonymous lookup. Only 404 means the version is absent. */
export async function probeVersion(name, version, request = fetch) {
  const response = await request(
    `https://registry.npmjs.org/${encodeURIComponent(name)}/${version}`,
    { signal: globalThis.AbortSignal.timeout(15000) }
  );
  if (process.env.REGISTRY_WAIT_VERBOSE === '1') {
    console.log(`npm ${name}@${version} HTTP ${response.status}`);
  }
  if (response.status === 404) {
    return null;
  }
  if (response.status !== 200) {
    throw new Error(`npm version probe returned HTTP ${response.status}`);
  }
  const entry = await response.json();
  if (entry.name !== name || entry.version !== version) {
    throw new Error('Unexpected npm registry metadata');
  }
  return entry;
}
