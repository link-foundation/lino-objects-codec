import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The release toolchain floors live in `devEngines` in package.json, next to
 * the consumer `engines` range they used to share (issues #97 and #98). They
 * are read from there so the release scripts and npm enforce the same values.
 */
export function devEngineFloor(devEngines, key, name) {
  const entries = [devEngines?.[key] ?? []].flat();
  const entry = entries.find((candidate) => candidate?.name === name);
  const match = /^>=\s*v?(\d+\.\d+\.\d+)$/.exec(entry?.version?.trim() ?? '');
  if (!match) {
    throw new Error(
      `package.json devEngines.${key} must declare ${name} as ">=X.Y.Z".`
    );
  }
  return match[1];
}

const { devEngines } = JSON.parse(
  readFileSync(join(import.meta.dirname, '..', 'package.json'), 'utf8')
);

export const MINIMUM_NPM_VERSION = devEngineFloor(
  devEngines,
  'packageManager',
  'npm'
);
export const MINIMUM_NODE_VERSION = devEngineFloor(
  devEngines,
  'runtime',
  'node'
);

export function parseVersion(version) {
  const clean = String(version).trim().replace(/^v/, '');
  const match = clean.match(/^(\d+)\.(\d+)\.(\d+)(?:[-+].*)?$/);
  if (!match) {
    throw new Error(`Invalid semantic version: ${version}`);
  }

  return match.slice(1, 4).map(Number);
}

export function compareVersions(left, right) {
  const leftParts = parseVersion(left);
  const rightParts = parseVersion(right);

  for (let index = 0; index < leftParts.length; index += 1) {
    if (leftParts[index] > rightParts[index]) {
      return 1;
    }
    if (leftParts[index] < rightParts[index]) {
      return -1;
    }
  }

  return 0;
}

export function isVersionAtLeast(version, minimum) {
  return compareVersions(version, minimum) >= 0;
}
