# 0274. A release named by its id before the rewrite is read by its id now, and no commit credits a co-author or a tool

On 2026-12-11 the history of `main` was rewritten from 2026-11-20 on the owner's instruction:
twelve commit messages carried co-author trailers that ground rule 12 forbids, and the rewrite
removed them. Every tree, author and date is unchanged; every commit from the first of the twelve
on took a new id. The deploy scripts now read a release that production names by its old id as
its new one, through a committed map, and Hygiene fails any commit or pull request description
that carries a co-author trailer or a generated-with line.

Date: 2026-12-11. Status: accepted (the owner, 2026-12-11: "I don't mind the hashes getting
changed. Ensure that the next deploy itself is not getting blocked"). It amends
[decision 0186](0186-pages-rebuilt-by-the-release-that-serves-and-a-deploy-that-never-goes-back.md)
(which commit Deploy backend may ship, and which releases the migrated database is read under).
The contract is `docs/contracts/infra.md` (CI); the RUNBOOK's Deploy says how to use it. No
migration.

| For | Read |
|---|---|
| A deploy that never moves production back, which this amends | [decision 0186](0186-pages-rebuilt-by-the-release-that-serves-and-a-deploy-that-never-goes-back.md) |
| The release order, the map and the post-deploy wait | [infra.md](../contracts/infra.md), CI |
| Every decision, by group | [README.md](README.md) |

## Context

- **The rewrite.** 1,548 commits from 2026-11-20 on (`main`, `fix/scan-shelf` and four craft
  branches) took new ids; the 190 commits before them kept theirs. Twelve messages lost their
  trailer lines, and three messages had the commit ids they cite replaced with the new ones.
  Trees, authors, committers, dates and parents were checked equal commit by commit. The eighteen
  rewritten commits GitHub had signed lost their signatures, since a signature covers the message.
- **Production named the old id.** `/health` and `/api/version` named `4de0bd3c`, which the
  repository no longer holds. `release_order.sh descends` refuses a deploy when production serves
  a commit the repository does not hold (decision 0186), so every deploy after the rewrite would
  have been refused until a rollback, and the post-deploy wait could never see production reach a
  commit of `main`.
- **A rule kept by reminder.** Ground rule 12 (`.claude/craft-memory/ground-rules.md`) already
  forbade trailers, and twelve commits carried one all the same.

## Decision

1. **The map.** `.github/scripts/rewritten-commits.txt` lists every replaced commit, the id before
   and the id after, one line each. It is the record of the rewrite as well as the deploy's input:
   an id cited before the rewrite in a document, a decision or a review is found there.
2. **One reading.** `release_order.sh current <commit>` prints the id a commit has now (itself when
   the map does not list it) and says on stderr when it was rewritten. `live` reads the commit
   `/health` names through it and `before` reads a base given by id through it, so `descends`,
   Backend checks' releases before and `api_ready.sh` all see an id the repository holds. The
   post-deploy wait (`.github/actions/await-build/served.sh`) reads both `/api/version` and
   `/health` through the same command. A commit the map does not list is held or refused as
   before.
3. **The check.** Hygiene checks out the whole history (commits and trees, no file contents) and
   runs `.github/scripts/no_credit_lines.sh`. It fails when any commit in the history being
   checked carries a `Co-Authored-By` line or a coding tool's "Generated with" line, or when the
   pull request's description carries either. A ref from before the rewrite that is pushed or
   merged again brings the trailers back with it, and the check fails it.

## Consequences

- The first deploy after the rewrite reads `4de0bd3c` as `fde932a7`, an ancestor of what it ships,
  and goes on.
- Ids cited before 2026-12-11 in documents, decisions, craft notes and reviews are left as
  written; the map translates them. GitHub keeps the old commits reachable from pull-request refs;
  only GitHub Support can remove them.
- A clone from before the rewrite is re-cloned or reset to the new history; a pull request from
  one fails Hygiene.

## How this is kept true

`backend/tests/deploy/test_release_order.py` (a deploy after a rewritten release, a refusal that
still holds, the releases before by their new ids, a commit the map does not list, and the
committed map itself), `backend/tests/deploy/test_served_commit.py` (a site and an API named by
rewritten ids) and `backend/tests/deploy/test_no_credit_lines.py` (both lines, in a commit or a
description) run in Backend checks. Hygiene runs the check on every pull request and every push to
`main`.
