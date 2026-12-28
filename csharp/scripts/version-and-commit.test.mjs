import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test('a manual retry packs the release commit after a partial push', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'nuget-retry-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' });
  git('init', '-b', 'main');
  git('config', 'user.email', 'test@example.com');
  git('config', 'user.name', 'Test');
  git('remote', 'add', 'origin', '.');
  const dir = join(cwd, 'csharp/src/Lino.Objects.Codec');
  mkdirSync(dir, { recursive: true });
  const project = join(dir, 'Lino.Objects.Codec.csproj');
  for (const version of ['0.3.1', '0.3.2']) {
    writeFileSync(project, `<Version>${version}</Version>`);
    git('add', 'csharp');
    git('commit', '-m', `csharp-v${version}`);
  }
  git('checkout', '-q', '--detach', 'HEAD~1');
  const output = join(cwd, 'output');
  const script = fileURLToPath(new URL('./version-and-commit.mjs', import.meta.url));
  execFileSync(process.execPath, [script, '--bump-type', 'patch'], {
    cwd: join(cwd, 'csharp'),
    env: { ...process.env, GITHUB_SHA: git('rev-parse', 'HEAD').trim(), GITHUB_OUTPUT: output },
  });
  assert.match(readFileSync(output, 'utf8'), /already_released=true\nnew_version=0\.3\.2/);
  assert.equal(readFileSync(project, 'utf8'), '<Version>0.3.2</Version>');
});
