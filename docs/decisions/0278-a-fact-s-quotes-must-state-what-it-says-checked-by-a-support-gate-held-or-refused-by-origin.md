# 0278. A fact's quotes must state what it says, checked by a SUPPORT gate that holds or refuses by origin

A fifth automatic gate, SUPPORT, runs after QUOTES and SOURCE and before DUPLICATE and NOVELTY. It
sees only the quotes QUOTES verified and asks whether they state each claim the fact makes: at once
in code where words decide it, otherwise by the cheapest judge, whose answer is checked against the
quotes before it counts and asked once more of the next judge when it would hold or refuse. A mode
the owner sets per origin (research, contributors, outside agents) decides what a failing fact
does: nothing (OFF), wait for a reviewer whatever the account (HOLD) or be refused with the claim
that lacks a quote (REFUSE). Every origin starts OFF. `read_source` tests a statement the same way,
and a one-off script checks every fact already shown.

Date: 2026-12-12. Status: accepted (the owner approved the design on 2026-12-12); items 2 and 3 and
the consequence on extra quotes amended by [decision 0279](0279-the-support-gate-refuses-without-a-judge-only-what-holds-whatever-a-long-quote-says.md). It builds on
[decision 0101](0101-knowledge-architecture-for-every-craft.md) (items 5 and 8, the gates every
fact passes and the review switch), [decision 0149](0149-a-fact-readers-can-see.md) (the judges
scored every night) and [decision 0151](0151-a-release-the-live-side-can-read.md) (a migration the
release before reads). The contract is `docs/contracts/knowledge-writes.md` (The gates, in order;
The SUPPORT gate's modes; The bulk SUPPORT re-check). Migration `0130_support_gate`.

| For | Read |
|---|---|
| The gates and the review switch this adds to | [decision 0101](0101-knowledge-architecture-for-every-craft.md), items 5 and 8 |
| The labelled cases the judges are scored on every night | [decision 0149](0149-a-fact-readers-can-see.md) |
| Why a release writes nothing the release before cannot read | [decision 0151](0151-a-release-the-live-side-can-read.md) |
| Where a write-back is filed and when it waits for a reviewer | [decision 0136](0136-write-backs-filed-by-their-source.md) |
| A section's sentences checked against their facts (FAITHFUL) | [decision 0250](0250-a-contributor-s-ai-proposes-a-field-s-section-from-the-facts-its-page-holds.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **A quote can be real and still not say the fact.** QUOTES proves each quote stands verbatim in
  its source; nothing proved the quote states what the statement says. A Dokra fact read
  "measuring cups and bowls are a popular set of Dokra objects" on a quote that says only that
  Dokra craftsmen make artefacts for utility, functionality and decoration; a reviewer caught it by
  hand.
- **The checks already exist at answer time.** An answer's sentence is refused when its quotes hold
  a different count of negations, a hedge every quote carries and the sentence drops, or another
  unit or number word (`research/sentence_support.stance_gaps`).
- **A judge's verdict alone is not auditable.** The duplicate and novelty judges answer in parts
  and code decides (decision 0149); a "supported: yes" from a model can be invented.
- **The release before must read what this release writes.** A `CandidateCheck` row with gate
  `SUPPORT` is refused by the release before (its gate list and its readers know four gates), so no
  such row may be written until it has stopped.

## Decision

1. **The gate and its place.** `CANDIDATE_GATES` is `QUOTES, SOURCE, SUPPORT, DUPLICATE, NOVELTY`,
   and migration `0130_support_gate` adds `SUPPORT` to the `CandidateCheck` gate check (its
   downgrade deletes the rows first). SUPPORT runs only when QUOTES and SOURCE passed, on the quotes
   QUOTES verified, each numbered with its source's title; a fact with no verified quote passes it
   as a hypothesis.
2. **Words first, no model** (`research/fact_support.quick_support`). The statement passes at once
   when it stands word for word, case folded (`statement_key`, `match_key`), inside a quote whose
   own negations, hedges, units and number words it keeps; it is not stated at once when
   `stance_gaps` finds a negation count outside its quotes' range, a hedge every quote carries and
   it drops, or a changed unit or number word.
3. **Otherwise the judge, in parts** (`research/support_judge`). All candidates of one proposal or
   write-back go in one request to the thrifty ladder (`providers/judge_routes.thrifty_judges`,
   cheapest priced model first, the default route only on an unusable reply). It is given the
   subject (the owner and concept the fact is filed under, as context: a quote need not name the
   craft when its source is about it), the quotes and the statement, and returns the statement split
   into claims, each `STATED`, `NOT_STATED` or `CONTRADICTED`, with, for a stated claim, the quote
   numbers and the words copied from each.
4. **Code decides** (`judged_support`). The fact passes only when every claim is stated and, for
   each, the copied words occur in the quote named (`words_in_quote`: `match_key` and the word
   boundaries QUOTES uses, edge punctuation dropped) and every number or formula of the claim is in
   those words (`unsupported_figures`); a figure of the statement no stated claim's words hold is a
   claim not stated. A stated claim whose words are not in its quote counts as not stated.
5. **Asymmetric escalation** (`services/support_gate`). When the cheap judge's verdict would hold or
   refuse a fact, the next model of the ladder is asked once about that fact and its verdict stands;
   a pass from the cheap judge stands. The outcome names each claim not stated and why, the model
   that decided, and that it was asked again.
6. **Modes by origin** (`research/support_modes`, the setting `knowledge.support_gate`, kept and
   audited as the review switch is: `GET`/`PUT /api/knowledge/support-gate`, the admin card beside
   the review switch). `OFF` runs nothing. `HOLD` places a failing fact as waiting for review
   whatever the trust tier, role or review switch, its claims shown on the review card; the later
   gates still run, so a held fact that is also a duplicate is refused as one. `REFUSE` refuses it
   like any gate, stopping before DUPLICATE and NOVELTY, and tells the proposer which claim lacks a
   quote and that adding one or narrowing the statement fixes it. Every origin defaults to `OFF`.
7. **Paths covered.** A proposed fact (the queue and the site's single form, `fact_proposals`);
   the research write-back given a judge (answers, coverage enrichment and glossary terms, which now
   get the reader's thrifty ladder); a structure item carrying a new statement. Not covered: a voice
   turn's or an artisan turn's write-back (no judge), a structure item resting on a held fact, a
   group name, curated dossier imports and page sections (which have FAITHFUL).
8. **A judge that cannot be reached.** A queued proposal retries with the queue's back-off; the
   site's form answers 503 as for the other gates; a research write-back is held for review with a
   SUPPORT row saying so, whatever the mode, and is never published unchecked. A write-back held by
   SUPPORT is never released by a later write-back of the same sentence (`claim_writer`); only review
   releases it.
9. **Symmetric verification.** `read_source` takes `statement` (and `subject`) and tests it on the
   quotes that pass with the same code and ladder, returning the verdict, each claim's status and
   the words stating it; its model cost is the caller's.
10. **The bulk re-check.** `python -m app.scripts.recheck_support --max-usd <n> [--write] [--craft
    <slug>]` (`services/support_recheck`) checks every shown fact (`PROPOSED`, `IN_REVIEW`,
    `APPROVED`) with a verified quote and no SUPPORT row since its last change, in batches of eight,
    four at a time, within the spend cap (the router's request budget on the run's tagged spend),
    and prints `{write, facts, passed, notStated, contradicted, skipped, spentUsd, stopped, byFact}`.
    `--write` records the SUPPORT rows and changes nothing else; refused facts go to people through
    review. A second run skips what the first recorded.
11. **Scored every night.** Seventeen labelled SUPPORT cases join `judge_cases.json` (version 2),
    scored through the whole gate (words, judge, checks, escalation) with floors `supportAccuracy`
    0.80 and `supportedKept` 0.85.

Rejected: a judge's single yes or no (not auditable); asking the default model first (most facts
pass, so the cheap one decides most of them); escalating passes as well as refusals (doubles the
cost for no fewer false refusals); stopping a held fact before DUPLICATE and NOVELTY, as a refused
one stops (a reviewer would approve a duplicate the gates never compared); a new column on `Claim`
for the hold (the SUPPORT row already says why); and switching the gate on in the release that adds
it (the release before would refuse its rows).

## Consequences

- The release that adds the gate writes no SUPPORT row: every origin is `OFF`. Once it serves and
  the release before has stopped, the owner switches to `HOLD`, runs the re-check without `--write`,
  then with it, and compares its verdicts with a labelled sample before choosing `REFUSE`.
- A fact citing a quote whose negation, hedge, unit or number word it does not keep is not stated
  without a judge, so an unrelated extra quote with a negation holds a fact for a reviewer.
- Under `HOLD` an unsupported fact pays for the duplicate and novelty judges, as any fact in review
  does; under `REFUSE` it pays for none.
- A professor's own unsupported fact waits under `HOLD` like anyone's.
- The site's form runs the judge it already had alone (no cheaper model), as for DUPLICATE and
  NOVELTY; the queue and the write-back use the ladder.

## How this is kept true

`backend/tests/knowledge_writes/test_fact_support.py` (the verdict from its parts, the word checks,
the modes), `test_support_gate.py` (batching, the asymmetric escalation, the judge unreachable),
`test_support_placement.py`, `test_judge_eval.py` (the shipped cases, their floors and scoring),
`backend/tests/mcp/test_lookup_support.py` (`read_source`), `backend/tests/test_support_gate_migration.py`
and `backend/tests/db/test_support_gate_db.py` (the queue recording SUPPORT, HOLD in review with its
card, REFUSE, the judge unreachable for the queue and the write-back, a held write-back never
released, and the re-check's dry run, write and resume) run in Backend checks;
`frontend/e2e/support-gate-unit.spec.ts` in Frontend checks; the cases are scored every night by
`.github/workflows/judge-eval.yml`.
