#!/usr/bin/env bash
# Codecov's upload endpoint looks up an existing record. The public repository
# detail endpoint can populate it on first use. Upload remains authoritative.
set -euo pipefail

repo=${GITHUB_REPOSITORY:?}
if [[ ${VISIBILITY:-} == public ]]; then
  response=$(mktemp)
  trap 'rm -f "$response"' EXIT
  status=$(curl -sS --max-time 15 --retry 2 --output "$response" --write-out '%{http_code}' \
    "https://api.codecov.io/api/v2/github/${repo%/*}/repos/${repo#*/}/") || status=000
  if [[ ${CODECOV_DEBUG:-0} == 1 ]]; then
    echo "Codecov public repository lookup HTTP $status"
  fi
  if [[ $status == 200 ]] && jq -e --arg slug "$repo" \
    '.author.service == "github" and (.author.username + "/" + .name | ascii_downcase) == ($slug | ascii_downcase)' \
    "$response" >/dev/null 2>&1; then
    echo "Codecov recognizes $repo."
  else
    echo "::notice::Could not verify Codecov repository discovery. Check the Codecov GitHub App access for $repo. An authorized upload will still be attempted if configured."
  fi
fi

# Scope trust to the documented Codecov uploader fingerprint and this action.
# codecov-action still imports the key and verifies the signature and checksum.
home=$(mktemp -d "$RUNNER_TEMP/codecov.XXXXXX")
echo '27034E7FDB850E0BBC2C62FF806BB28AED779869:6:' | gpg --homedir "$home" --batch --import-ownertrust
echo "home=$home" >> "$GITHUB_OUTPUT"
