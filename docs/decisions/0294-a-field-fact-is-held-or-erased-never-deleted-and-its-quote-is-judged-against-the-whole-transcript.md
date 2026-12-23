# 0294. A field fact is held or erased, never deleted, and its quote is judged against the whole transcript

A changed recording keeps every fact whose quoted words are still in its transcript, and a fact
whose words are gone is held. A consent withdrawal erases the words of the facts that rest only on
the recording and keeps their rows and review history; any other removal keeps the words.

Date: 2026-12-23. Status: accepted. It amends [decision 0072](0072-field-voices-contract.md) and
[decision 0084](0084-field-voices-v2.md) on what a changed or withdrawn recording does to a fact, and
[decision 0179](0179-transcript-windows-a-chunk-kind-linked-shared-concepts-and-one-paid-clip.md), whose recheck read quote
chunks only.
The contract is `docs/contracts/field-voices.md` (How KalaVigyan withdraws).

| For | Read |
|---|---|
| A related record, which leaves it unchanged | [decision 0304](0304-a-quote-is-failed-only-by-a-reading-that-can-judge-it.md) |
| Every decision, by group | [README.md](README.md) |

## Context

On 22 December 2026 the field voices sync failed with `ReviewEvent is append-only`. The recheck
after a changed revision looked for a cited quote in `PASSAGE` chunks only, and a recording whose
speakers are not mapped holds only `WINDOW` chunks, so every citation of it was dropped. It then
deleted the facts left with no source. A fact with a review event cannot be deleted, so the whole
run rolled back. Withdrawal deleted facts the same way, so a withdrawn recording could not be
withdrawn while a reviewed fact cited it.

## Decision

1. **The quote is judged against the whole transcript:** passages, then the windows of one language
   read as one text, then the turns and the recording's whole English, passing over one speaker's
   label before the start of a turn. No past label is remembered.
2. **Words gone, fact held.** The citation keeps its quote with `quoteCheck` `FAIL`, which is the
   hold of decision 0121 and needs no new status. This holds for a claim with another source too:
   its field citation row stays, marked `FAIL`, so the words returning restore it.
3. **Only consent erases by itself.** A `WITHDRAWN` tombstone erases the facts that rest only on the
   recording, with `testimony_claims.erase_claims`, the eraser testimony withdrawal uses, and
   removes supplied copies of its transcript.
4. **A replaced or merged recording's citations follow the successor:** passed where its transcript
   holds the quote, held where it does not or has not arrived.
5. **Unlisted, deleted or absent: held for a person.** A deletion may be a duplicate being tidied or
   a maker's wish, and only a person can tell. The `Source` stays, `RESTRICTED`, until a person
   restores or erases the fact or the recording is listed again.
6. **No claim is deleted and no review event is edited.** The append-only guard stands.
7. **Only the sync judges a portal recording's quotes.** The nightly re-check and the failed-quote
   repair would read the reading page, or a text a contributor once supplied of it.
8. **A run says what it did** to facts and pages, and warns when it holds many at once.

## Consequences

- A stored explainer no longer shows a sentence whose field quote has failed.
- A held-facts list and a restore or erase route exist for Admins; the site has no screen for them yet.
- One recording that fails to apply still stops its stream. Skipping it would move the cursor past
  an item that was never stored, or a withdrawal that was never applied.

## How this record is kept true

It is not edited after acceptance except to mark it superseded. The behaviour is in the contract
and held by `backend/tests/db/test_field_voices_citations_db.py`,
`test_field_voices_gone_db.py` and `test_field_voices_withdrawal_db.py`.
