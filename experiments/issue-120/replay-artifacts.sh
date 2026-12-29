#!/usr/bin/env bash
# Replay the original coverage reports and the PR package layouts without
# executing any package code or requesting publishing credentials.
set -euo pipefail
cd "$(dirname "$0")/../.."
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT
repo=link-foundation/lino-objects-codec
jq -er '[.id, .digest] | @tsv' dev/log/issues/120/pulls/121/artifacts.jsonl > "$scratch/manifest"
while read -r id digest; do
  mkdir "$scratch/raw-$id"
  zip="$scratch/raw-$id/artifact.zip"
  gh api "repos/$repo/actions/artifacts/$id/zip" > "$zip"
  echo "${digest#sha256:}  $zip" | sha256sum --check --status
  python3 scripts/extract_artifact.py "$scratch/raw-$id" "$scratch/files-$id"
  echo "Verified and extracted $id"
  (cd "$scratch/files-$id" && sha256sum -- *)
done < "$scratch/manifest"
