#!/usr/bin/env bash
# Exercise the real scanner with synthetic values and the same paths as CI.
set -euo pipefail
scanner=$(realpath "${1:-./gitleaks}")
config=$(realpath .gitleaks.toml)
temp=$(mktemp -d)
trap 'rm -rf "$temp"' EXIT
cd "$temp"
session=dev/log/issues/1/pulls/2/sessions/example
mkdir -p "$session"
hash=$(printf 'synthetic test value' | sha1sum | cut -d' ' -f1)

scan() {
  "$scanner" dir . --config "$config" --redact --no-banner --log-level error --exit-code 42
}

expect_finding() {
  local status=0
  scan || status=$?
  if [[ $status != 42 ]]; then
    echo "Expected scanner finding for $1, got exit $status" >&2
    exit 1
  fi
}

file=$session/codex.jsonl
printf 'Sourcegraph documentation\nrevision = "%s"\n' "$hash" >"$file"
scan
mv "$file" ./outside.txt
expect_finding 'bare hash outside session archives'
rm outside.txt
printf 'sgp_%s\n' "$hash" >"$file"
expect_finding 'prefixed token in transcript'
printf 'SOURCEGRAPH_ACCESS_TOKEN="%s"\n' "$hash" >"$file"
expect_finding 'legacy token assignment in transcript'
