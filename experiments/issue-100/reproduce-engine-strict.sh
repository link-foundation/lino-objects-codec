#!/usr/bin/env bash
# Reproduce issue #97/#98 and verify the fix (issue #100).
#
# Before: the published lino-objects-codec 1.2.0 declares engines.node
# ">=26.13.1" and engines.npm ">=12.2.3", so a strict consumer on Node.js 22
# or 24 gets EBADENGINE. After: the packed tarball from this checkout declares
# only engines.node ">=22.0.0" and installs and runs on every consumer line.
#
# Usage: experiments/issue-100/reproduce-engine-strict.sh <node-bin-dir>...
#   e.g. /tmp/nodes/node-v22.23.5-linux-x64/bin /tmp/nodes/node-v24.23.0-linux-x64/bin
# Each directory must hold `node` and the `npm` bundled with that Node.js.
set -euo pipefail
repo=$(cd "$(dirname "$0")/../.." && pwd)
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

# Pack with the repository toolchain (devEngines), as the release job does.
(cd "$repo/js" && npm pack --pack-destination "$work" >/dev/null 2>&1)
tarball=$(ls "$work"/lino-objects-codec-*.tgz)

for bin in "$@"; do
  echo "== Node.js $("$bin/node" --version), npm $("$bin/npm" --version)"
  project="$work/published-$RANDOM"
  mkdir -p "$project" && echo '{"private":true}' > "$project/package.json"
  if (cd "$project" && PATH="$bin:$PATH" npm install --engine-strict \
      --ignore-scripts --no-audit --no-fund lino-objects-codec@1.2.0 \
      >"$project.log" 2>&1); then
    echo "published 1.2.0: installed"
  else
    echo "published 1.2.0: $(grep -o 'EBADENGINE' "$project.log" | head -1 || echo failed)"
  fi
  PATH="$bin:$PATH" node "$repo/js/scripts/consumer-install-smoke.mjs" \
    "$tarball" | tail -1
done
