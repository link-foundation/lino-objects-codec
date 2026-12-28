#!/usr/bin/env node

/**
 * Version packages and commit to main
 * Usage: node scripts/version-and-commit.mjs --mode <changeset|instant> [--bump-type <type>] [--description <desc>]
 *   changeset: Run changeset version
 *   instant: Run instant version bump with bump_type (patch|minor|major) and optional description
 *
 * Uses link-foundation libraries:
 * - Shared lockfile-managed release dependencies from the repository root
 * - command-stream: Modern shell command execution with streaming support
 * - lino-arguments: Unified configuration from CLI args, env vars, and .lenv files
 */

import { existsSync, readFileSync } from 'node:fs';
import { compareVersions } from './npm-version-helpers.mjs';
import { probeVersion, packageVersion } from './package-version.mjs';

import { loadReleaseTools, setOutput } from './release-tools.mjs';

const { $, makeConfig } = await loadReleaseTools();

// Parse CLI arguments using lino-arguments
const config = makeConfig({
  yargs: ({ yargs, getenv }) =>
    yargs
      .option('mode', {
        type: 'string',
        default: getenv('MODE', 'changeset'),
        describe: 'Version mode: changeset or instant',
        choices: ['changeset', 'instant'],
      })
      .option('bump-type', {
        type: 'string',
        default: getenv('BUMP_TYPE', ''),
        describe: 'Version bump type for instant mode: major, minor, or patch',
      })
      .option('description', {
        type: 'string',
        default: getenv('DESCRIPTION', ''),
        describe: 'Description for instant version bump',
      }),
});

const { mode, bumpType, description } = config;

// Debug: Log parsed configuration
console.log('Parsed configuration:', {
  mode,
  bumpType,
  description: description || '(none)',
});

// Detect if positional arguments were used (common mistake)
const args = process.argv.slice(2);
if (args.length > 0 && !args[0].startsWith('--')) {
  console.error('Error: Positional arguments detected!');
  console.error('Command line arguments:', args);
  console.error('');
  console.error(
    'This script requires named arguments (--mode, --bump-type, --description).'
  );
  console.error('Usage:');
  console.error('  Changeset mode:');
  console.error('    node scripts/version-and-commit.mjs --mode changeset');
  console.error('  Instant mode:');
  console.error(
    '    node scripts/version-and-commit.mjs --mode instant --bump-type <major|minor|patch> [--description <desc>]'
  );
  console.error('');
  console.error('Examples:');
  console.error(
    '  node scripts/version-and-commit.mjs --mode instant --bump-type patch --description "Fix bug"'
  );
  console.error('  node scripts/version-and-commit.mjs --mode changeset');
  process.exit(1);
}

// Validation: Ensure mode is set correctly
if (mode !== 'changeset' && mode !== 'instant') {
  console.error(`Invalid mode: "${mode}". Expected "changeset" or "instant".`);
  console.error('Command line arguments:', process.argv.slice(2));
  process.exit(1);
}

// Validation: Ensure bump type is provided for instant mode
if (mode === 'instant' && !bumpType) {
  console.error('Error: --bump-type is required for instant mode');
  console.error(
    'Usage: node scripts/version-and-commit.mjs --mode instant --bump-type <major|minor|patch> [--description <desc>]'
  );
  process.exit(1);
}

import { prepareRelease, commitRelease } from '../../scripts/release-tools.mjs';

async function main() {
  try {
    const resumed = prepareRelease('js');
    if (resumed) {
      setOutput('version_committed', 'false');
      setOutput('already_released', 'true');
      setOutput('new_version', resumed);
      return;
    }

    // Get current version before bump
    const oldVersion = packageVersion();
    console.log(`Current version: ${oldVersion}`);

    // A previous writer can have published without pushing the bump (#118).
    // Resume from the published changelog only after an exact registry read.
    if (existsSync('CHANGELOG.md')) {
      const latest = readFileSync('CHANGELOG.md', 'utf8').match(
        /^## (\d+\.\d+\.\d+)$/m
      )?.[1];
      if (latest && compareVersions(latest, oldVersion) > 0) {
        const { name } = JSON.parse(readFileSync('package.json', 'utf8'));
        if (!(await probeVersion(name, latest))) {
          throw new Error('Latest changelog version is missing on npm');
        }
        await $`npm version ${latest} --no-git-tag-version --ignore-scripts`;
      }
    }
    if (mode === 'instant') {
      console.log('Running instant version bump...');
      // Run instant version bump script
      // Rely on command-stream's auto-quoting for proper argument handling
      if (description) {
        await $`node scripts/instant-version-bump.mjs --bump-type ${bumpType} --description ${description}`;
      } else {
        await $`node scripts/instant-version-bump.mjs --bump-type ${bumpType}`;
      }
    } else {
      await $`node scripts/merge-changesets.mjs`;
      console.log('Running changeset version...');
      // Run changeset version to bump versions and update CHANGELOG
      await $`npm run changeset:version`;
    }

    // Get new version after bump
    const newVersion = packageVersion();
    console.log(`New version: ${newVersion}`);
    commitRelease('js', newVersion);
    setOutput('new_version', newVersion);
    setOutput('version_committed', 'true');
    console.log('Version bump committed and pushed to main');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();
