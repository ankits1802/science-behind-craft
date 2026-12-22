# 0294. A field fact is held or erased, never deleted, and its quote is judged against the whole transcript

A changed recording keeps every fact whose quoted words are still in its transcript. A fact whose
words are gone is held, not deleted. A withdrawn recording erases the words of the facts that rest
only on it and keeps their rows and review history.

Date: 2026-12-23. Status: accepted. It amends [decision 0072](0072-field-voices-contract.md) and
[decision 0084](0084-field-voices-v2.md) on what a changed or withdrawn recording does to a fact, and
[decision 0179](0179-transcript-windows-a-chunk-kind-linked-shared-concepts-and-one-paid-clip.md), whose recheck read quote
chunks only.
The contract is `docs/contracts/field-voices.md` (How KalaVigyan withdraws).

## Context

On 22 December 2026 the field voices sync failed with `ReviewEvent is append-only`. The recheck
after a changed revision looked for a cited quote in `PASSAGE` chunks only, and a recording whose
speakers are not mapped holds only `WINDOW` chunks, so every citation of it was dropped. It then
deleted the facts left with no source. A fact with a review event cannot be deleted, so the whole
run rolled back. Withdrawal deleted facts the same way, so a withdrawn recording could not be
withdrawn while a reviewed fact cited it.

## Decision

1. **The quote is judged against the whole transcript:** passages, then the windows of one language
   read as one text, then the stored turns without speakers' labels and the recording's whole English.
2. **Words gone, fact held.** The citation keeps its quote with `quoteCheck` `FAIL`, which is the
   hold of decision 0121 and needs no new status: hidden from readers, listed for review, repaired
   with a new source, lifted when the words return. A claim another source cites loses the failed
   citation and stands on the other.
3. **Withdrawn, fact erased.** A claim that rests only on the recording is erased by
   `testimony_claims.erase_claims`, the eraser testimony withdrawal uses, with its own text. It
   erases exactly the claims that cite the recording, not their earlier or later versions, which may
   rest on other sources.
4. **No claim is deleted and no review event is edited.** The append-only guard stands.
5. **Only the sync judges a recording's quotes.** The nightly re-check and the failed-quote repair
   would read the reading page, or a text a contributor once supplied of it, and could pass a quote
   the transcript no longer holds.

## Consequences

- A tombstone of any reason erases, `REPLACED` and `MERGED` too: a fact does not move to a successor
  recording by itself.
- A stored explainer no longer shows a sentence whose field quote has failed.
- One recording that fails to apply still stops its stream. Skipping it would move the cursor past
  an item that was never stored, or a withdrawal that was never applied.

## How this record is kept true

It is not edited after acceptance except to mark it superseded. The behaviour is in the contract
and held by `backend/tests/db/test_field_voices_citations_db.py` and
`test_field_voices_withdrawal_db.py`.
