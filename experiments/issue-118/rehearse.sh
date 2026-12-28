#!/usr/bin/env bash
# Rehearse versioning against local bare Git only. No package or tag publication.
# Requires npm ci in the root and js/, scriv, and public npm registry reads.
set -euo pipefail
root=$(git rev-parse --show-toplevel)
cd "$root"
temp=$(mktemp -d)
trap 'rm -rf "$temp"' EXIT
git init --bare -q -b main "$temp/origin"
git init -q -b main "$temp/work"
git ls-files -z -- .gitignore js scripts rust/Cargo.lock rust/Cargo.toml rust/scripts rust/CHANGELOG.md rust/changelog.d 'experiments/**/Cargo.lock' \
  python/pyproject.toml python/scripts python/CHANGELOG.md python/changelog.d \
  csharp/scripts csharp/CHANGELOG.md csharp/.changeset csharp/src/Lino.Objects.Codec/Lino.Objects.Codec.csproj |
  tar --null -T - -cf - | tar xf - -C "$temp/work"
cd "$temp/work"
ln -s "$root/node_modules" node_modules
ln -s "$root/js/node_modules" js/node_modules
git remote add origin "$temp/origin"
git add .
git -c user.name=Test -c user.email=test@example.invalid commit -qm tested
git push -q origin main
export PATH="$root/node_modules/.bin:$PATH" HUSKY=0
GITHUB_SHA=$(git rev-parse HEAD)
export GITHUB_SHA GITHUB_OUTPUT="$temp/output"
(cd rust && node scripts/version-and-commit.mjs --bump-type patch)
git reset -q --hard "$GITHUB_SHA"
(cd js && node scripts/version-and-commit.mjs --mode changeset)
js_release=$(git rev-parse HEAD)
git reset -q --hard "$GITHUB_SHA"
(cd python && python3 scripts/version_and_commit.py --bump-type patch)
git reset -q --hard "$GITHUB_SHA"
(cd csharp && node scripts/version-and-commit.mjs --bump-type patch)
git log -5 --oneline
test "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)"
test "$(git rev-list --count "$GITHUB_SHA"..HEAD)" = 4
git reset -q --hard "$GITHUB_SHA"
(cd js && node scripts/version-and-commit.mjs --mode changeset)
test "$(git rev-parse HEAD)" = "$js_release"
grep -qx 'already_released=true' "$GITHUB_OUTPUT"
node -e 'const pkg=require("./js/package.json"); const lock=require("./js/package-lock.json"); if (pkg.version !== lock.version || pkg.version !== lock.packages[""].version) process.exit(1)'
