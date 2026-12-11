# 0277. The pipeline's retrieval and the composer's checks as two reading tools, for answers composed outside

The MCP server gains two tools in the reading group, 28 in six groups: `retrieve_facts` returns the
stored facts a question is answered from, ranked by the answer pipeline's own retrieval, and
`check_answer` runs the composer's own per-sentence checks, and the after-check that follows them,
on sentences composed elsewhere from stored facts and from documents read for the answer. An
outside agent can then compose an answer that rests on KalaVigyan's facts, researches what they
leave open as the site's live research does, and obeys every rule the site's own composer obeys,
with no paid answer pipeline.

Date: 2026-12-12. Status: accepted; asked for by the owner on 2026-12-12 for the 500-question
comparison, in which KalaVigyan's answers are composed by an outside agent over MCP, and extended
the same day so that the agent's live research, through the source tools, is cited and checked as
the composer's "documents just read" are. It amends
[decision 0111](0111-fewer-mcp-tools.md) (the tool list, now 28 in six groups, within the 32 of
[decision 0191](0191-room-for-the-page-quality-tools.md)). The contract is
`docs/contracts/knowledge-api.md`, Answering outside the site; the checks themselves are those of
`docs/contracts/research.md`, Post-checks. No migration.

| For | Read |
|---|---|
| The tool list this adds two tools to | [decision 0111](0111-fewer-mcp-tools.md) |
| The retrieval the first tool calls: fusion and reranking | [decision 0008](0008-stored-knowledge-retrieval.md), [decision 0133](0133-the-evaluation-scores-what-answers-read.md) |
| The checks the second tool runs | [decision 0010](0010-composer.md), [decision 0120](0120-grounded-sentences.md), [decision 0167](0167-answer-leftovers-kept-true.md) |
| The tools' arguments, replies and costs | [knowledge-api.md](../contracts/knowledge-api.md), Answering outside the site |
| Every decision, by group | [README.md](README.md) |

## Context

- **No tool gave the pipeline's ranking.** `get_facts` with `query` ranks a page's facts by full
  text alone (`knowledge_view.claims_for`); `find_crafts` ranks crafts, `lookup` reads PubChem and
  Wikidata, `get_page` reads a page. The answer pipeline ranks the facts its composer writes from
  with `planner/coverage.stored_knowledge`: full-text, vector and named-concept rankings fused by
  reciprocal rank fusion, reranked, restatements collapsed (`retrieval/hybrid.StoredKnowledgeSearch`).
- **No tool ran the composer's checks.** An outside agent could compose cited sentences but not
  know whether the site's composer would keep them.
- **Live research.** Where the stored facts leave a question open, the pipeline searches and reads
  sources and its composer cites the documents it read. An agent researches the same way with
  `search_sources` and `read_source`, through the same adapters, reader and quote matcher.

## Decision

1. **`retrieve_facts(question, craft_slug?, field?, limit?)`** calls `stored_knowledge` with a
   `StoredKnowledgeSearch` on the call's own session, given the account's embedding and rerank
   routes (`providers/embedding.router_embedder`, `providers/rerank_router.router_reranker`, with
   the account as the principal, so their use is recorded and capped as on the site), in the
   reader's mode (`knowledge_api.PUBLIC_MODE`, HYBRID; DEEP keeps the same facts), the field as the
   pipeline's sections pass it (`retrieval.searched_fields`), and the limit of an answer's depth:
   20 by default, 40 at most (the fewest and the most stored facts a depth writes from,
   `DEPTH_POLICIES`). It returns each fact whole (`knowledge_api.fact_of`: text, field, level,
   citations with quotes and locators), its fused score, its rank in each ranking and its rerank
   score, the facts collapsed into it, the sources cited and whether the reranker failed and the
   fused order stands (`retrieval/evaluation.kept_fused_order`). The retrieval's own conditions
   keep it to facts a signed-out reader can see; quotes from passages only researchers read are
   left out (`OPEN_CHUNK_ACLS`), as everywhere a reader is answered.
2. **`check_answer(question, craft_slug?, sentences)`**, each sentence `{text, citations}`, each
   citation `{claim_id, quote}` for a stored fact or `{url | doi, quote}` for a document read for
   the answer. It builds the composer's candidates and runs its checks unchanged:
   - a stored fact the signed-out reader can see (`knowledge_view.claims_by_id`) is offered as the
     composer offers it (`composer/candidates.stored_claim_candidate` with
     `section_attempts.claim_support`), its stored verified quotes being what a span is checked
     against; a cited fact the reader cannot see is not offered, so the sentence fails
     `UNKNOWN_ID`, and the reply names it under `hidden_facts`;
   - a document is read again with `read_source`'s own path (`source_lookup_read.read_page`
     through `source_lookup_store.lookup_sources`, whose fetcher keeps each page ten minutes, so a
     page `read_source` just read is not fetched again), each quote verified by the quote gate
     (`candidate_gates.quote_gate`), and offered as the composer offers a document just read
     (`composer/candidates.document_candidate`: the whole text when short, else the verified
     quotes, else the passages holding the question's words), level `PROVISIONAL` as live
     evidence is; an unreadable or restricted document is not offered, and the reply says why;
   - each sentence goes through `composer/drafts.checked_block_sentence`, the section composer's
     check (every code of the contract's table, `INTERNAL_WORDS` and `MALFORMED`), then the
     after-check: `section_blocks.section_sentences` for a sentence citing a stored fact (alone,
     as the sectioned flow drops one), and for a sentence resting only on documents
     `section_blocks.named_problems` over its spans, which is what the after-check sees of the
     claim the write-back would write for it (its text is the sentence itself, so only its quotes
     count, decision 0120). The after-check's reasons get codes: `NO_STORED_CLAIM`, `NOT_A_FACT`,
     `UNSTATED_FIGURE` and `UNSTATED_NAME` (`answer_checks.AFTER_CHECK_CODES`, keyed by
     `section_rewrite.DROP_REASONS`). Every failing code is returned, not only the first stage's.
   - the level is the composer's (`composition.sentence_level`, the weakest cited), and a
     hypothesis-level sentence is an open question (`composer.is_open_question`).
   Nothing is written: no write-back, no candidate, no stored answer. No model is called.
3. **Made importable in place.** `composer.is_open_question`, `section_rewrite.drop_reason`,
   `section_blocks.named_problems` and `knowledge_api.PUBLIC_MODE` lost their leading underscore
   or joined `__all__`; their callers are unchanged.
4. **Who may call them.** Both need a signed-in account and are rate-limited as every reading tool
   is, by the connection's allowance. `check_answer` asks for the contribute scope only when it
   reads a document, as `read_source` does, and counts one source read per document, as
   `read_source` counts reading a text; a call citing only stored facts costs nothing.

## Consequences

- An outside agent's answer is a KalaVigyan answer in everything but the composing model: the
  same facts in the same order, the same live research, the same checks, the same levels.
- What the tools do not do, and why:
  - The question is searched as given. The pipeline searches a non-English question's English
    rendering, which costs a translation call; the tool asks for the question in English.
  - A quote in another script is checked as written. The composer translates such a quote before
    it checks a sentence a second time, which costs a model call.
  - A sentence resting only on documents is not filed: the write-back's filing (another craft's
    page, a field the gates refuse) can still drop a sentence the site would compose, and only a
    stored answer runs it.
  - A fact outside the craft's scope is not refused: the pipeline would not have offered it, but
    the tool checks the sentence, not the choice of facts, and `retrieve_facts` gives the facts the
    pipeline would offer.
- The tool list is 28 tools in six groups, and an Admin's 32.

## How this is kept true

`backend/tests/answering/test_answer_checks.py` (a passing sentence; `SPAN_NOT_IN_SOURCE`,
`UNSUPPORTED_FIGURE`, `DROPPED_HEDGE`, `NEGATION_CHANGED` and `UNSTATED_NAME`, each with its
message; an open question; a hidden fact; a sentence resting on a stored fact and a document
read; every after-check reason coded), `backend/tests/mcp/test_answer_tools.py` (a document's span
found and not found, through the tool and the source tools' reader; the sign-in and scope rules)
and `backend/tests/db/test_answer_tools_db.py` (the tool's ranking is `stored_knowledge`'s, hidden
facts left out; a hidden fact refused) run in Backend checks, with the tool inventory in
`test_tool_budget.py`, `test_contributor_kit.py` and `test_skill_references.py`.
