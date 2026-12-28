import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

test('every detector includes early push commits and fails on a missing PR head', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'ci-range-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const git = (...args) =>
    execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
  git('init', '-q', '-b', 'main');
  git('config', 'user.email', 'test@example.invalid');
  git('config', 'user.name', 'test');
  git('commit', '-qm', 'base', '--allow-empty');
  const base = git('rev-parse', 'HEAD');
  for (const lang of ['js', 'python', 'rust', 'csharp']) {
    mkdirSync(join(cwd, lang));
    writeFileSync(
      join(
        cwd,
        lang,
        'code.' + { js: 'mjs', rust: 'rs', python: 'py', csharp: 'cs' }[lang]
      ),
      'source'
    );
  }
  git('add', '.');
  git('commit', '-qm', 'code');
  writeFileSync(join(cwd, 'README.md'), 'docs');
  git('add', '.');
  git('commit', '-qm', 'docs');
  const head = git('rev-parse', 'HEAD');
  for (const lang of ['js', 'python', 'rust', 'csharp']) {
    const python = lang === 'python';
    const run = (event, revision) =>
      spawnSync(
        python ? 'python3' : process.execPath,
        [
          resolve(
            lang,
            'scripts',
            python ? 'detect_code_changes.py' : 'detect-code-changes.mjs'
          ),
        ],
        {
          cwd: join(cwd, lang),
          encoding: 'utf8',
          env: {
            ...process.env,
            GITHUB_EVENT_NAME: event,
            GITHUB_OUTPUT: '',
            GITHUB_BASE_SHA: base,
            GITHUB_HEAD_SHA: revision,
          },
        }
      );
    const push = run('push', head);
    assert.equal(push.status, 0, push.stderr);
    assert.match(push.stdout, /any-code-changed=true/, lang);
    assert.notEqual(run('pull_request', 'f'.repeat(40)).status, 0, lang);
  }
});
