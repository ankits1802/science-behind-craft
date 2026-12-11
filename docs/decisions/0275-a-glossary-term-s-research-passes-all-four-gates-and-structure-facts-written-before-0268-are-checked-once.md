# 0275. A glossary term's research passes all four gates, and structure facts written before decision 0268 are checked once

The research a glossary term's summary writes back now passes the duplicate and novelty gates with the
reader's embedder and the thrifty judges, as an answer's write-back does. The structure facts approved
before decision 0268, which passed only the quote and source gates, are put through the duplicate and
novelty gates once by a lead script; it records their outcomes and writes nothing else, and a fact it
refuses is healed through the review path, as decision 0268 says.

Date: 2026-12-11. Status: accepted (the owner, 2026-12-11: "fix those three repository issues as a PR",
on a read-only investigation of the gate records behind the preprint's funnel). It amends
[decision 0268](0268-a-structure-item-rests-on-the-held-fact-that-states-it-a-source-s-address-drops-its-tracking-and-an-archive-item-is-described-by-its-record.md) (its consequence "Healing the Sanganeri duplicates": the facts to heal are
now found by the script). The contract is `docs/contracts/knowledge-writes.md` (Write-back gates;
Structure proposals); the RUNBOOK's lead scripts say how to run it. No migration.

| For | Read |
|---|---|
| Structure items checked by the fact gates, and healing a duplicate through review | [decision 0268](0268-a-structure-item-rests-on-the-held-fact-that-states-it-a-source-s-address-drops-its-tracking-and-an-archive-item-is-described-by-its-record.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **47 candidates never reached the later gates.** Between 21 November and 10 December 2026, 47
  checked candidates have `QUOTES` and `SOURCE` rows but no `DUPLICATE` or no `NOVELTY` row:
  - 44 are structure facts (Sanganeri Hand Block Printing 38, Blue Pottery of Jaipur 6) approved from
    25 November to 3 December, when structure items ran only the quote and source gates (decision 0108,
    item 1). Seven of them repeat facts the pages held, as decision 0268 names; its repair was not
    carried out, and the other 37 were never compared with the pages' facts.
  - 3 are facts a glossary term's research wrote back on 23 November. `term_store.SqlTermStore.write_back`
    passed no embedder and no judge to `write_through_gates`, so the duplicate gate looked only for
    identical texts and the novelty gate did not run, although the store already held the reader's
    embedder.

## Decision

1. **A term's research passes all four gates.** `SqlTermStore` takes a `judge` (`JudgeLadder`) beside its
   embedder and passes both to `write_through_gates`; `api/routes/terms.term_lookup` gives it the
   reader's `thrifty_judges`, as an answer's write-back is given. A stored term summary is unchanged;
   only a lookup that researches pays for the embedding and the judge calls.
2. **The earlier structure facts are checked once.** `python -m app.scripts.recheck_structure_facts`
   (`services/structure_recheck`) lists every fact an approved structure proposal wrote that has a
   `QUOTES` row and no `DUPLICATE` or `NOVELTY` row (a dossier fact an item rests on has no gate rows and
   is not listed), and runs `DUPLICATE` and `NOVELTY` on its text with the worker's embedder, judges and
   thrift, against the facts its craft or category held before it was written (a word-for-word twin in
   any field, as for an item). It prints each fact's outcomes, the refusing gate, its reasons and the
   facts it names. With `--write` it records the outcomes as `CandidateCheck` rows, checked at the run;
   it never changes a fact's status, text or citations.
3. **A refused fact is healed through review.** A fact the script refuses stays published until a person
   decides: for a duplicate, the entries resting on it are proposed again with `claim_id` the held fact,
   then its retraction is staged (`stage_reviews`, `FACTS`, `remove`) and confirmed on the Review page,
   as decision 0268 says. Rejected: retracting refused facts from the script, which would write
   production data from a machine and decide a refusal for the owner.

## Consequences

- **The seven duplicates are healed** through the review path on 2026-12-11, before this release: Sanganeri's
  stage entries P02, P06, P07 and P09 (colour after) and P07 (why) were proposed again resting on
  `4de37203`, `0b36a8d4`, `8554c29f`, `28fcd8a6` and `0db7cb78`; its open question on tapai was removed and
  proposed again resting on `8554c29f`; and `44f3c191`, `5f9bbd70`, `3ccc072e`, `95d8c607`, `2f3959ee`,
  `0efd0885` and `607560f0` were retracted, each batch confirmed by the owner in the client. The script
  therefore lists the other 37, since a retracted fact is not a held one.
- The script is run once after the release that carries this decision, first without `--write`.
- The three glossary-term facts of 23 November wait in review as before; a reviewer decides them.
- A voice turn's write-back still runs without a judge (`field-voices.md`); it is not changed here.

## How this record is kept true

It is not edited after acceptance except to mark it superseded. Its rules are tested by
`backend/tests/db/test_term_write_back_gates_db.py` (a term's research with an embedder and judges passes
all four gates) and `backend/tests/db/test_structure_recheck_db.py` (only facts written by structure
approval without the later gates are listed; a word-for-word twin of an earlier fact is refused and stays
published; a fact that adds passes both gates once; a dry run records nothing).
