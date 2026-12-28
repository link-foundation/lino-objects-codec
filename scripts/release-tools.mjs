import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';

/** Release commands must reject a non-zero exit, including nested npm scripts. */
export async function loadReleaseTools(
  { configuration = true } = {},
  importModule = (name) => import(name)
) {
  const { $, shell } = await importModule('command-stream');
  shell.errexit(true);
  return configuration
    ? { $, ...(await importModule('lino-arguments')) }
    : { $ };
}

const git = (...args) =>
  execFileSync('git', args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'inherit'],
  }).trim();

const releases = {
  js: {
    manifest: 'js/package.json',
    files: /^js\/(package(-lock)?\.json|CHANGELOG\.md|\.changeset\/[^/]+\.md)$/,
    prefix: '',
  },
  python: {
    manifest: 'python/pyproject.toml',
    version: /^version = "([\d.]+)"/m,
    files: /^python\/(pyproject\.toml|CHANGELOG\.md|changelog\.d\/[^/]+\.md)$/,
    prefix: '',
  },
  rust: {
    manifest: 'rust/Cargo.toml',
    version: /^version = "([\d.]+)"/m,
    files:
      /^(rust\/(Cargo\.(toml|lock)|CHANGELOG\.md|changelog\.d\/[^/]+\.md)|experiments\/.+\/Cargo\.lock)$/,
    prefix: 'rust-v',
  },
  csharp: {
    manifest: 'csharp/src/Lino.Objects.Codec/Lino.Objects.Codec.csproj',
    version: /<Version>([\d.]+)<\/Version>/,
    files:
      /^csharp\/(src\/Lino\.Objects\.Codec\/Lino\.Objects\.Codec\.csproj|CHANGELOG\.md|\.changeset\/[^/]+\.md)$/,
    prefix: 'csharp-v',
  },
};

function checkPaths(files, rule) {
  if (
    !files.includes(rule.manifest) ||
    files.some((path) => !rule.files.test(path))
  )
    throw new Error('Unexpected release changes. Run CI on current main.');
}

function versionAt(rule, ref) {
  const text = git('show', ref + ':' + rule.manifest);
  return rule === releases.js
    ? JSON.parse(text).version
    : rule.version.exec(text)?.[1];
}

// The writer queue serializes pushes, but each checkout starts at its own
// triggering SHA. Only follow intervening version commits. A retry must pack
// the precise commit it previously pushed, even if another writer followed it.
export function prepareRelease(language) {
  const start = git('rev-parse', 'HEAD');
  if (process.env.GITHUB_ACTIONS === 'true' && process.env.GITHUB_SHA !== start)
    throw new Error('Release checkout differs from the tested revision.');
  if (git('status', '--porcelain'))
    throw new Error('Expected a clean release checkout.');
  git('config', 'user.name', 'github-actions[bot]');
  git(
    'config',
    'user.email',
    '41898282+github-actions[bot]@users.noreply.github.com'
  );
  git('fetch', 'origin', 'refs/heads/main:refs/remotes/origin/main');
  git('merge-base', '--is-ancestor', start, 'origin/main');
  const commits = git('rev-list', '--reverse', start + '..origin/main');
  if (!commits) return;
  let parent = start;
  for (const sha of commits.split('\n')) {
    if (git('show', '-s', '--format=%P', sha) !== parent)
      throw new Error('Main changed after validation. Run CI on current main.');
    const files = git('diff', '--name-only', '--no-renames', parent, sha).split(
      '\n'
    );
    const rule = Object.values(releases).find((item) =>
      files.includes(item.manifest)
    );
    if (!rule)
      throw new Error(
        'Unexpected commit after validation. Run CI on current main.'
      );
    checkPaths(files, rule);
    const version = versionAt(rule, sha);
    const previous = versionAt(rule, parent);
    if (
      !previous ||
      !/^\d+\.\d+\.\d+$/.test(version) ||
      version.localeCompare(previous, 'en', { numeric: true }) <= 0 ||
      git('show', '-s', '--format=%s', sha) !== rule.prefix + version ||
      git('show', parent + ':' + rule.manifest).replace(previous, version) !==
        git('show', sha + ':' + rule.manifest)
    )
      throw new Error(
        'Cannot identify a version-only commit. Run CI on current main.'
      );
    if (rule === releases[language]) {
      git('merge', '--ff-only', sha);
      return version;
    }
    parent = sha;
  }
  git('merge', '--ff-only', parent);
}

export function commitRelease(language, version) {
  const rule = releases[language];
  git('add', '-A', '--', '.');
  const files = git('diff', '--cached', '--name-only', '--no-renames').split(
    '\n'
  );
  checkPaths(files, rule);
  if (versionAt(rule, '') !== version || versionAt(rule, 'HEAD') === version)
    throw new Error('The version bump did not update the staged manifest.');
  git('commit', '-m', rule.prefix + version);
  checkPaths(
    git('diff', '--name-only', '--no-renames', 'HEAD^', 'HEAD').split('\n'),
    rule
  );
  if (git('status', '--porcelain') || versionAt(rule, 'HEAD') !== version)
    throw new Error('Release checkout changed during commit.');
  git('push', 'origin', 'HEAD:refs/heads/main');
  verifyPushedHead();
}

export function verifyPushedHead() {
  const head = git('rev-parse', 'HEAD');
  git('fetch', 'origin', 'refs/heads/main:refs/remotes/origin/main');
  git('merge-base', '--is-ancestor', head, 'origin/main');
  if (git('status', '--porcelain'))
    throw new Error('Release checkout changed before publication.');
  return head;
}

// Cargo's path dependencies carry the local crate version in each lock.
// Preserve the validated dependency graph, including all registry checksums.
export function syncCargoLocks(previous, version) {
  const paths = git(
    'ls-files',
    '--full-name',
    ':(top)rust/Cargo.lock',
    ':(top)experiments/**/Cargo.lock'
  );
  for (const path of paths.split('\n')) {
    const file = '../' + path;
    const text = readFileSync(file, 'utf8');
    const updated = text.replace(
      /(\nname = "lino-objects-codec"\nversion = ")([^"]+)("(?=\n(?:dependencies|\n|$)))/g,
      (_, start, current, end) => {
        if (current !== previous)
          throw new Error('Stale path dependency in ' + path);
        return start + version + end;
      }
    );
    if (updated !== text) {
      writeFileSync(file, updated);
      git('add', '--', file);
    } else if (path === 'rust/Cargo.lock')
      throw new Error('Missing local crate in Cargo.lock');
  }
}

// Bind releases to the packaged commit. GitHub otherwise uses the default
// branch tip, which can move independently of this job.
export function createGitHubRelease(
  repository,
  tag,
  title,
  body,
  run = spawnSync
) {
  const sha = git('rev-parse', 'HEAD');
  const api = (path, ...args) => [
    'api',
    'repos/' + repository + '/' + path,
    ...args,
  ];
  const result = run('gh', api('releases', '-X', 'POST', '--input', '-'), {
    input: JSON.stringify({
      tag_name: tag,
      target_commitish: sha,
      name: title,
      body,
    }),
    encoding: 'utf8',
  });
  if (result.status !== 0) {
    let errors;
    try {
      errors = JSON.parse(result.stdout).errors;
    } catch {
      /* no structured response */
    }
    if (
      !Array.isArray(errors) ||
      errors.length !== 1 ||
      errors[0]?.resource !== 'Release' ||
      errors[0].field !== 'tag_name' ||
      errors[0].code !== 'already_exists'
    )
      throw (
        result.error || new Error('Release creation failed: ' + result.stderr)
      );
    const existing = run(
      'gh',
      api(
        'releases/tags/' + tag,
        '--jq',
        'select(.draft == false and .prerelease == false) | .tag_name'
      ),
      { encoding: 'utf8' }
    );
    if (existing.status !== 0 || existing.stdout.trim() !== tag)
      throw new Error('Could not verify existing release ' + tag);
  }
  const commit = run('gh', api('commits/' + tag, '--jq', '.sha'), {
    encoding: 'utf8',
  });
  if (commit.status !== 0 || commit.stdout.trim() !== sha)
    throw new Error('Cannot confirm ' + tag + ' points to ' + sha);
}

// The Python writer uses the same Git checks through this narrow CLI.
if (import.meta.main) {
  const [, , action, version] = process.argv;
  if (action === 'prepare') console.log(prepareRelease('python') ?? '');
  else if (action === 'commit' && version) commitRelease('python', version);
  else throw new Error('Expected prepare or commit <version>');
}
