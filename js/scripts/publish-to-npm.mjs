#!/usr/bin/env node

/**
 * Publish to npm using OIDC trusted publishing
 * Usage: node scripts/publish-to-npm.mjs [--should-pull]
 *   should_pull: Optional flag to pull latest changes before publishing (for release job)
 *
 * Reads name and version dynamically from ./package.json so the script does not
 * need to be edited when the package is renamed.
 *
 * Multi-layer publish failure detection (port of link-assistant/agent PR #116):
 *   1. Capture stdout/stderr from `npm run changeset:publish` and scan for failure
 *      markers like "packages failed to publish", "error occurred while publishing",
 *      and standard npm error codes. `@changesets/cli` prints these markers and
 *      keeps exit code 0, so without this scan a logical failure shows as success.
 *   2. Re-check the registry with `npm view <name>@<version>` after publish to
 *      confirm the version actually exists.
 *   3. Surface ::error:: directives with credential-recovery hints when
 *      authentication failures are detected.
 *
 * See: docs/case-studies/issue-29/README.md for the full story.
 *
 * Uses link-foundation libraries:
 * - Shared lockfile-managed release dependencies from the repository root
 * - command-stream: Modern shell command execution with streaming support
 * - lino-arguments: Unified configuration from CLI args, env vars, and .lenv files
 */

import { readFileSync } from 'fs';
import { publishWithRetry } from './publish-retry.mjs';
import { checkNpmTarballSize } from './check-npm-tarball-size.mjs';

import { loadReleaseTools, setOutput } from './release-tools.mjs';

const { $, makeConfig } = await loadReleaseTools();

// Parse CLI arguments using lino-arguments
const config = makeConfig({
  yargs: ({ yargs, getenv }) =>
    yargs.option('should-pull', {
      type: 'boolean',
      default: getenv('SHOULD_PULL', false),
      describe: 'Pull latest changes before publishing',
    }),
});

const { shouldPull } = config;
// Patterns that indicate publish failure in changeset output.
// `@changesets/cli` exits 0 even when individual packages fail; these are the
// stable markers it prints in that case, plus the standard npm error code lines.
const FAILURE_PATTERNS = [
  'packages failed to publish',
  'error occurred while publishing',
  'npm error code E',
  'npm error 404',
  'npm error 401',
  'npm error 403',
  'access token expired',
  'eneedauth',
];

// Patterns that specifically indicate a credentials problem. When matched, the
// script prints an actionable runbook to the GitHub Actions log so the operator
// does not need to dig through the case-study folder.
const CREDENTIAL_FAILURE_PATTERNS = [
  'npm error 401',
  'npm error 403',
  'access token expired',
  'eneedauth',
  'unable to authenticate',
  'oidc id token exchange failed',
];

/**
 * Lowercase scan for any of the supplied patterns.
 * @param {string} output
 * @param {string[]} patterns
 * @returns {string|null}
 */
function findFailurePattern(output, patterns) {
  const lowerOutput = output.toLowerCase();
  for (const pattern of patterns) {
    if (lowerOutput.includes(pattern.toLowerCase())) {
      return pattern;
    }
  }
  return null;
}

/**
 * Detect failures that should print credential and trusted-publisher guidance.
 * @param {string} output
 * @returns {boolean}
 */
function isLikelyAccessFailure(output) {
  return (
    Boolean(findFailurePattern(output, CREDENTIAL_FAILURE_PATTERNS)) ||
    /E404 Not Found - PUT https:\/\/registry\.npmjs\.org\//i.test(output) ||
    /npm error 404 Not Found - PUT https:\/\/registry\.npmjs\.org\//i.test(
      output
    )
  );
}

/**
 * Print a credential-recovery runbook to GitHub Actions logs.
 * @param {string} packageName
 */
function printCredentialRunbook(packageName) {
  console.error(
    '::error title=npm credentials or trusted publisher problem::npm publish failed with an authentication or package-access error.'
  );
  console.error('');
  console.error('How to fix:');
  console.error(
    '  1. This workflow uses npm OIDC trusted publishing - no NPM_TOKEN secret is required,'
  );
  console.error(
    '     but the package on npm must list this GitHub repository as a trusted publisher.'
  );
  console.error(
    `     Configure it at: https://www.npmjs.com/package/${packageName}/access`
  );
  console.error('     Docs: https://docs.npmjs.com/trusted-publishers');
  console.error('');
  console.error(
    '  2. Verify the workflow has `permissions: id-token: write` (see .github/workflows/js.yml).'
  );
  console.error('');
  console.error(
    '  3. If you are using a legacy NPM_TOKEN secret, rotate it at:'
  );
  console.error(
    '     GitHub repo -> Settings -> Secrets and variables -> Actions -> NPM_TOKEN.'
  );
  console.error(
    '     Generate a new token at https://www.npmjs.com/settings/<user>/tokens with publish scope.'
  );
  console.error('');
  console.error(
    '  4. See docs/case-studies/issue-29/README.md for the full investigation.'
  );
}

/**
 * Verify that a package version is published on npm
 * @param {string} packageName
 * @param {string} version
 * @returns {Promise<boolean>}
 */
async function verifyPublished(packageName, version) {
  const result = await $`npm view "${packageName}@${version}" version`.run({
    capture: true,
  });
  return result.code === 0 && result.stdout.trim() === version;
}

/**
 * Run changeset:publish and capture stdout/stderr.
 * @returns {Promise<{result: object|null, error: Error|null}>}
 */
async function runChangesetPublish() {
  try {
    const result = await $`npm run changeset:publish`.run({ capture: true });
    return { result, error: null };
  } catch (error) {
    return { result: null, error };
  }
}

/**
 * Examine the captured publish output to decide whether the run actually
 * succeeded. Returns null on success or an Error describing the failure.
 * @param {object|null} publishResult
 * @param {Error|null} commandError
 * @param {string} packageName
 * @returns {Error|null}
 */
function analyzePublishResult(publishResult, commandError, packageName) {
  const combinedOutput = publishResult
    ? `${publishResult.stdout || ''}\n${publishResult.stderr || ''}`
    : '';

  if (combinedOutput.trim()) {
    console.log('Changeset output:');
    console.log(combinedOutput);
  }

  if (commandError) {
    return commandError;
  }

  const failurePattern = findFailurePattern(combinedOutput, FAILURE_PATTERNS);
  if (failurePattern) {
    if (isLikelyAccessFailure(combinedOutput)) {
      printCredentialRunbook(packageName);
    }
    return new Error(
      `Publish failed: detected "${failurePattern}" in changeset output`
    );
  }

  if (publishResult && publishResult.code !== 0) {
    return new Error(`Publish failed with exit code ${publishResult.code}`);
  }

  return null;
}

async function main() {
  try {
    if (shouldPull) {
      // Pull the latest changes we just pushed
      await $`git pull origin main`;
    }

    // Read name and version dynamically from package.json - never trust a hardcoded constant
    // (this is the bug that produced the v0.3.3 false-positive; see
    // docs/case-studies/issue-29/README.md).
    const packageJson = JSON.parse(readFileSync('./package.json', 'utf8'));
    const packageName = packageJson.name;
    const currentVersion = packageJson.version;

    if (!packageName || !currentVersion) {
      console.error(
        '::error::package.json is missing required "name" or "version" fields.'
      );
      process.exit(1);
    }

    console.log(`Package to publish: ${packageName}`);
    console.log(`Current version to publish: ${currentVersion}`);

    const check =
      await $`npm view "${packageName}@${currentVersion}" version`.run({
        capture: true,
      });
    if (check.code === 0 && check.stdout.trim() === currentVersion) {
      setOutput('already_published', 'true');
    } else {
      if (!/\bE404\b/.test(`${check.stdout}\n${check.stderr}`)) {
        throw new Error(
          'Cannot establish npm version availability. Check registry access before publishing.'
        );
      }
      checkNpmTarballSize();
      const outcome = await publishWithRetry({
        publish: async () => {
          const { result, error } = await runChangesetPublish();
          const failure = analyzePublishResult(result, error, packageName);
          const output = [
            result?.stdout,
            result?.stderr,
            error?.message,
            error?.stderr,
          ].join('\n');
          if (
            failure &&
            (/E413|payload too large/i.test(output) ||
              isLikelyAccessFailure(output))
          ) {
            failure.nonRetryable = true;
          }
          return { success: !failure, error: failure, output };
        },
        verify: () => verifyPublished(packageName, currentVersion),
        log: console.log,
      });
      if (!outcome.success) {
        throw outcome.error;
      }
    }
    setOutput('published', 'true');
    setOutput('published_version', currentVersion);
    console.log(`Verified ${packageName}@${currentVersion} on npm.`);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();
