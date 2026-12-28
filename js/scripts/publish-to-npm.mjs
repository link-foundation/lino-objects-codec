#!/usr/bin/env node

/**
 * Publish to npm using OIDC trusted publishing
 * Usage: node scripts/publish-to-npm.mjs
 *
 * Reads name and version dynamically from ./package.json so the script does not
 * need to be edited when the package is renamed.
 *
 * Multi-layer publish failure detection (port of link-assistant/agent PR #116):
 *   1. Capture stdout/stderr from `npm run changeset:publish` and scan for failure
 *      markers like "packages failed to publish", "error occurred while publishing",
 *      and standard npm error codes. `@changesets/cli` prints these markers and
 *      keeps exit code 0, so without this scan a logical failure shows as success.
 *   2. Re-check the registry through the public version endpoint after publish to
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

import { spawnSync } from 'node:child_process';
import { verifyPushedHead } from '../../scripts/release-tools.mjs';
import { probeVersion } from './package-version.mjs';
import { setOutput } from './release-tools.mjs';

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

  if (publishResult && publishResult.status !== 0) {
    return new Error(`Publish failed with exit code ${publishResult.status}`);
  }

  return null;
}

async function main() {
  try {
    const head = verifyPushedHead();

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

    const verify = async () => {
      const entry = await probeVersion(packageName, currentVersion);
      if (entry && entry.gitHead !== head) {
        throw new Error('npm version belongs to a different Git commit');
      }
      return Boolean(entry);
    };
    if (await verify()) {
      setOutput('already_published', 'true');
    } else {
      checkNpmTarballSize();
      const outcome = await publishWithRetry({
        publish: () => {
          const result = spawnSync('npm', ['run', 'changeset:publish'], {
            encoding: 'utf8',
            maxBuffer: 8 * 1024 * 1024,
          });
          const { error } = result;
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
        verify,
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
