# 0295. The proposers of one subject take turns in the contribution queue

The queue still checks one fact of a subject at a time. Which proposer's fact goes next is now the one
checked longest ago, so one account's backlog no longer holds back everyone else's fact.

Date: 2026-12-23. Status: accepted.
The contract is `docs/contracts/knowledge-writes.md` (The worker).

## Context

The queue was first come, first served within a subject. One account had about 50 facts waiting for one
craft, so another account's single fact waited 5 minutes 12 seconds, past the 4 minutes the release check
waits. The fact was published after the check gave up and stayed live.

## Decision

1. Subjects keep their order: the one whose ready fact has waited longest is served first.
2. Within a subject, a proposer's turn is the last time one of their checks started or finished there,
   or, for one never checked, when their oldest ready fact arrived. The oldest turn goes next.
3. One proposer's facts stay first come, first served. A retry starts no new turn until it finishes; five
   tries bound what that can take.
4. `position` counts in this order. It stays an estimate: later arrivals may take a turn ahead.
5. No column or migration: the turn is read from `startedAt` and `finishedAt`.

## How this record is kept true

It is not edited after acceptance except to mark it superseded. The behaviour is held by
`backend/tests/db/test_contribution_queue_db.py`.
