#!/usr/bin/env node

/**
 * Create GitHub Release from CHANGELOG.md
 * Usage: node scripts/create-github-release.mjs --release-version <version> --repository <repository> [--tag-prefix <prefix>] [--language <name>]
 *   release-version: Version number (e.g., 1.0.0)
 *   repository: GitHub repository (e.g., owner/repo)
 *   tag-prefix: Prefix for the git tag (default: "v", use "js_v" for multi-language repos)
 *   language: Display label for the release title (default: "JavaScript")
 *
 * Per issue #33, JS releases must use:
 *   - Tag format:   js_v<semver>     (was: js-v<semver>)
 *   - Title format: [JavaScript] X.Y.Z (was: js-v0.3.5)
 *
 * Uses link-foundation libraries:
 * - Shared lockfile-managed release dependencies from the repository root
 * - command-stream: Modern shell command execution with streaming support
 * - lino-arguments: Unified configuration from CLI args, env vars, and .lenv files
 */

import { extractChangelogEntry } from '../../scripts/release-notes.mjs';
import { createGitHubRelease } from '../../scripts/release-tools.mjs';
import { readFileSync } from 'fs';
import {
  buildReleaseTag,
  buildReleaseTitle,
  normalizeReleaseVersionForBadge,
} from './release-format-helpers.mjs';

import { loadReleaseTools, releaseArguments } from './release-tools.mjs';

const { makeConfig } = await loadReleaseTools();

// Parse CLI arguments using lino-arguments
// Note: Using --release-version instead of --version to avoid conflict with yargs' built-in --version flag
const config = makeConfig({
  yargs: ({ yargs, getenv }) =>
    releaseArguments({ yargs, getenv })
      .option('tag-prefix', {
        type: 'string',
        default: getenv('TAG_PREFIX', 'v'),
        describe:
          'Prefix for the git tag (e.g., "js_v" for multi-language repos)',
      })
      .option('language', {
        type: 'string',
        default: getenv('LANGUAGE', 'JavaScript'),
        describe:
          'Human-readable language label (used in the release title, e.g. "JavaScript")',
      }),
});

const { releaseVersion, repository, tagPrefix, language } = config;

if (!releaseVersion || !repository) {
  console.error('Error: Missing required arguments');
  console.error(
    'Usage: node scripts/create-github-release.mjs --release-version <version> --repository <repository> [--tag-prefix <prefix>] [--language <name>]'
  );
  process.exit(1);
}

// Strip any prefix the caller may have included so downstream callers get a
// canonical bare semver (e.g. "js-v0.3.5" -> "0.3.5").
const semver = normalizeReleaseVersionForBadge(releaseVersion);
const tag = buildReleaseTag(tagPrefix, semver);
const title = buildReleaseTitle(language, semver);

console.log(`Creating GitHub release for ${tag} (title: ${title})...`);

try {
  // Read CHANGELOG.md
  const changelog = readFileSync('./CHANGELOG.md', 'utf8');

  const releaseNotes =
    extractChangelogEntry(changelog, semver) || `Release ${semver}`;

  createGitHubRelease(repository, tag, title, releaseNotes);
  console.log(`✅ Created GitHub release: ${tag}`);
} catch (error) {
  console.error('Error creating release:', error.message);
  process.exit(1);
}
