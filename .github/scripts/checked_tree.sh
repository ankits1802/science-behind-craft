#!/usr/bin/env bash
set -euo pipefail

WORKFLOW=".github/workflows/backend-checks.yml"
RECORD="checked-tree"

say() { printf '%s\n' "$*"; }

digest() {
  local glob
  local -a globs specs
  command -v yq > /dev/null || { say "::error::yq is not on the runner; cannot read the Backend checks pull request paths" >&2; exit 1; }
  mapfile -t globs < <(yq -r '.on.pull_request.paths[]' "$WORKFLOW")
  [ "${#globs[@]}" -gt 0 ] || { say "::error::Backend checks lists no pull request paths" >&2; exit 1; }
  specs=()
  for glob in "${globs[@]}"; do specs+=(":(glob)$glob"); done
  git ls-files -s -- "${specs[@]}" | sha256sum | cut -d' ' -f1
}

checked_by_its_pull_request() {
  local commit="$1" want pull heads head runs run dir
  want="$(digest)" || return 1
  pull="$(gh api "repos/$GITHUB_REPOSITORY/commits/$commit/pulls" --jq '[.[] | select(.merged_at != null and .base.ref == "main")][0].number // empty' 2> /dev/null)" || pull=""
  [ -n "$pull" ] || { say "no merged pull request brought $commit to main"; return 1; }
  heads="$(gh api --paginate "repos/$GITHUB_REPOSITORY/pulls/$pull/commits" --jq '.[].sha' 2> /dev/null | tac)" || heads=""
  for head in $heads; do
    runs="$(gh run list -R "$GITHUB_REPOSITORY" --workflow backend-checks.yml --event pull_request --commit "$head" --status success --json databaseId --jq '.[].databaseId' 2> /dev/null)" || runs=""
    for run in $runs; do
      dir="$(mktemp -d)"
      if gh run download "$run" -R "$GITHUB_REPOSITORY" --name "$RECORD" --dir "$dir" > /dev/null 2>&1 && [ "$(cat "$dir/$RECORD")" = "$want" ]; then
        say "run $run of pull request #$pull passed on these files as $commit holds them, so they are not checked again"
        return 0
      fi
    done
  done
  say "no passing run of pull request #$pull checked these files as $commit holds them, so they are checked now"
  return 1
}

case "${1:-}" in
  digest) digest ;;
  checked)
    [ -n "${2:-}" ] || { say "::error::checked needs the commit pushed to main"; exit 1; }
    passed=false
    if checked_by_its_pull_request "$2"; then passed=true; fi
    say "passed=$passed" >> "$GITHUB_OUTPUT"
    ;;
  *) say "::error::usage: checked_tree.sh digest | checked <commit>"; exit 1 ;;
esac
