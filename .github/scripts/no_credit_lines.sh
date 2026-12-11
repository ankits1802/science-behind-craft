#!/usr/bin/env bash
set -euo pipefail

TRAILER='^[[:space:]]*co-authored-by:'
FOOTER='generated with \[?claude code'
RULE="ground rule 12, decision 0274"

credited="$(git log --format='%H %s' --regexp-ignore-case --extended-regexp --grep="$TRAILER" --grep="$FOOTER" HEAD)"
if [ -n "$credited" ]; then
  printf '%s\n' "$credited" | sed "s/^/::error::a commit credits a co-author or a tool ($RULE): /"
  exit 1
fi
if printf '%s\n' "${PULL_REQUEST_BODY:-}" | grep -qiE "$TRAILER|$FOOTER"; then
  printf '%s\n' "::error::the pull request's description credits a co-author or a tool ($RULE); remove that line"
  exit 1
fi
printf '%s\n' "no commit in the history of $(git rev-parse --short HEAD) and no pull request description credits a co-author or a tool"
