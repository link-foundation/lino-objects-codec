#!/usr/bin/env bash
# Recover completed run evidence when the CLI cannot fetch a runnerless job.
# Run from the repository root. Supply numeric Actions run IDs.
set -euo pipefail
repo=link-foundation/lino-objects-codec
dest=dev/log/issues/114/pulls/115
temp=$(mktemp -d)
trap 'rm -rf "$temp"' EXIT
for run in "$@"; do
  [[ "$run" =~ ^[0-9]+$ ]]
  gh api "repos/$repo/actions/runs/$run/jobs" --paginate --jq \
    '.jobs[] | [.id, .name, .conclusion] | @tsv' >"$dest/$run.jobs"
  while IFS=$'\t' read -r job name conclusion; do
    if [[ "$conclusion" == cancelled || "$conclusion" == failure ]]; then
      gh api "repos/$repo/actions/jobs/$job" --jq \
        '{id, runner_name, steps, created_at, started_at, completed_at, check_run_url}' >"$dest/$job.json"
      gh api "repos/$repo/check-runs/$job/annotations" --paginate --slurp --jq 'add' >"$dest/$job-annotations.json"
    fi
  done <"$dest/$run.jobs"
  gh api "repos/$repo/actions/runs/$run/logs" >"$temp/archive.zip"
  python3 - "$temp/archive.zip" <<'PY' | gzip -cn >"$temp/run.gz"
import re
import shutil
import sys
import zipfile

with zipfile.ZipFile(sys.argv[1]) as archive:
    files = [f for f in archive.namelist() if re.match(r"^\d+_[^/]+\.txt$", f)]
    if not files:
        raise ValueError("No numbered job logs")
    for name in sorted(files, key=lambda f: int(f.split("_")[0])):
        with archive.open(name) as log:
            shutil.copyfileobj(log, sys.stdout.buffer)
PY
  mv "$temp/run.gz" "$dest/$run.log.gz"
done
