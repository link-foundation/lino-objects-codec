import { execFileSync } from 'node:child_process';

export function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' }).replace(/\n$/, '');
}

// Keep both sides of moves, even when a file crosses package boundaries.
function diff(range, ...options) {
  return git(
    'diff',
    '--no-renames',
    '--name-only',
    '-z',
    ...options,
    range,
    '--'
  )
    .split('\0')
    .filter(Boolean);
}

export function getChangedFiles() {
  const {
    GITHUB_EVENT_NAME: event,
    GITHUB_BASE_SHA: base,
    GITHUB_HEAD_SHA: head,
  } = process.env;
  if (event === 'pull_request' || event === 'push') {
    if (!base || !head) throw new Error('Missing event revisions');
    if (!/^0+$/.test(base)) {
      const range =
        event === 'pull_request' ? base + '...' + head : base + '..' + head;
      return diff(range);
    }
  } else if (git('rev-list', '--parents', '-1', 'HEAD').includes(' ')) {
    return diff('HEAD^..HEAD');
  }
  return git('ls-tree', '-rz', '--full-tree', '--name-only', 'HEAD')
    .split('\0')
    .filter(Boolean);
}

// A removed or edited fragment cannot satisfy a requirement for a new one.
export function packageChanges(isFragment) {
  const range = 'origin/' + (process.env.GITHUB_BASE_REF || 'main') + '...HEAD';
  const additions = new Set(
    diff(range, '--relative', '--find-renames=100%', '--diff-filter=A')
  );
  return diff(range, '--relative').filter(
    (path) => !isFragment(path) || additions.has(path)
  );
}
