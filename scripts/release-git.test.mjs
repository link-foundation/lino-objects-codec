import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
  existsSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';

function checkout(t) {
  const root = mkdtempSync(join(tmpdir(), 'codec-writer-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const cwd = join(root, 'work');
  const remote = join(root, 'remote');
  const output = join(root, 'output');
  mkdirSync(cwd);
  const git = (...args) =>
    execFileSync('git', args, { cwd, encoding: 'utf8', stdio: 'pipe' }).trim();
  git('init', '--bare', '-b', 'main', remote);
  git('init', '-b', 'main');
  git('remote', 'add', 'origin', remote);
  git('config', 'user.name', 'Test');
  git('config', 'user.email', 'test@example.invalid');
  const put = (path, text, options) =>
    writeFileSync(join(cwd, path), text, options);
  mkdirSync(join(cwd, 'js/.changeset'), { recursive: true });
  mkdirSync(join(cwd, 'js/scripts'));
  mkdirSync(join(cwd, 'rust'));
  put(
    'js/package.json',
    '{"version":"1.0.0","scripts":{"changeset:version":"node bump.cjs"}}'
  );
  put(
    'js/bump.cjs',
    `const fs = require('fs'); const pkg = require('./package.json');
    pkg.version = '1.0.1'; fs.writeFileSync('package.json', JSON.stringify(pkg));`
  );
  put('js/.changeset/test.md', 'patch');
  put('js/scripts/merge-changesets.mjs', '');
  put('rust/Cargo.toml', 'version = "1.0.0"');
  function push(message) {
    git('add', '.');
    git('commit', '-m', message);
    git('push', 'origin', 'main');
  }
  push('tested revision');
  const sha = git('rev-parse', 'HEAD');
  function run() {
    const result = spawnSync(
      process.execPath,
      [resolve('js/scripts/version-and-commit.mjs'), '--mode', 'changeset'],
      {
        cwd: join(cwd, 'js'),
        encoding: 'utf8',
        env: { ...process.env, GITHUB_SHA: sha, GITHUB_OUTPUT: output },
      }
    );
    return {
      ...result,
      outputs: existsSync(output) ? readFileSync(output, 'utf8') : '',
    };
  }
  return { git, put, run, push, sha, remote };
}

test('a rejected push cannot authorize publishing', (t) => {
  const { run, remote } = checkout(t);
  writeFileSync(join(remote, 'hooks/pre-receive'), '#!/bin/sh\nexit 1\n', {
    mode: 0o755,
  });
  const result = run();
  assert.notEqual(result.status, 0);
  assert.doesNotMatch(
    result.outputs,
    /version_committed=true|already_released=true/
  );
});

test('a queued JS release follows a sibling version commit and retries without bumping twice', (t) => {
  const { git, put, run, push, sha } = checkout(t);
  put('rust/Cargo.toml', 'version = "1.0.1"');
  push('rust-v1.0.1');
  git('reset', '--hard', sha);
  const first = run();
  assert.equal(first.status, 0, first.stderr);
  assert.match(first.outputs, /version_committed=true/);
  const release = git('rev-parse', 'origin/main');
  assert.equal(git('log', '-1', '--format=%s', 'HEAD^'), 'rust-v1.0.1');
  git('reset', '--hard', sha);
  const retry = run();
  assert.equal(retry.status, 0, retry.stderr);
  assert.match(retry.outputs, /already_released=true/);
  assert.equal(git('rev-parse', 'HEAD'), release);
});

test('a source change after validation requires a new run', (t) => {
  const { git, put, run, push, sha } = checkout(t);
  put('js/source.js', 'untested');
  push('rust-v1.0.1');
  git('reset', '--hard', sha);
  assert.notEqual(run().status, 0);
});

test('Python retries resume the committed monorepo version', (t) => {
  const { git, put, push, sha } = checkout(t);
  const cwd = git('rev-parse', '--show-toplevel');
  mkdirSync(join(cwd, 'python'));
  put('python/pyproject.toml', 'version = "0.1.0"');
  push('initial Python package');
  const start = git('rev-parse', 'HEAD');
  assert.notEqual(start, sha);
  put('python/pyproject.toml', 'version = "0.1.1"');
  push('0.1.1');
  git('reset', '--hard', start);
  const version = execFileSync(
    process.execPath,
    [resolve('scripts/release-tools.mjs'), 'prepare'],
    {
      cwd: join(cwd, 'python'),
      encoding: 'utf8',
      env: { ...process.env, GITHUB_SHA: start },
    }
  );
  assert.equal(version.trim(), '0.1.1');
  assert.equal(git('rev-parse', 'HEAD'), git('rev-parse', 'origin/main'));
});

test('Rust bumps update only path copies in all tracked locks', (t) => {
  const { git, put, push } = checkout(t);
  const cwd = git('rev-parse', '--show-toplevel');
  mkdirSync(join(cwd, 'experiments/sample'), { recursive: true });
  const local = '\nname = "lino-objects-codec"\nversion = "1.0.0"\n';
  const registry = local + 'source = "registry"\n';
  const paths = ['rust/Cargo.lock', 'experiments/sample/Cargo.lock'];
  for (const path of paths) put(path, local + '\n' + registry);
  push('add locks');
  const helper = new URL('./release-tools.mjs', import.meta.url);
  execFileSync(
    process.execPath,
    [
      '--input-type=module',
      '-e',
      'import { syncCargoLocks } from "' +
        helper +
        '"; syncCargoLocks("1.0.0", "1.0.1");',
    ],
    { cwd: join(cwd, 'rust') }
  );
  for (const path of paths)
    assert.equal(
      git('show', ':' + path),
      (local.replace('1.0.0', '1.0.1') + '\n' + registry).trim()
    );
});
