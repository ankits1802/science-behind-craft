# 0303. The owner's named corrections are applied once, by a release, as the system

The corrections listed on 23 December 2026 to six published facts and eight source records, and two
merges of records that hold one work twice, are applied by `app.scripts.apply_named_corrections` in
the release that carries this record. It runs the same functions a confirmed staged batch runs, with
the same gates, and records the system as the actor. It is not a way to edit facts: every later
change is still staged and confirmed by a person, as decision 0194 says.

Date: 2026-12-24. Status: accepted (the owner, 23 December 2026: "Have my authorization fix those
things as well. I permit you."; 24 December: "make the corrections and whatever is left"). It amends
[decision 0194](0194-an-admin-removes-and-edits-published-content-over-mcp.md) (a staged removal or
edit is applied only when a person confirms the batch), for the listed entries only.

| For | Read |
|---|---|
| Staged removal and edit of published content, and the confirm that applies it | [decision 0194](0194-an-admin-removes-and-edits-published-content-over-mcp.md) |
| A confirmation in the person's own MCP client | [decision 0243](0243-a-staged-decision-confirmed-in-the-person-s-own-mcp-client.md) |
| The earlier one-off lead script, dry run first | [decision 0275](0275-a-glossary-term-s-research-passes-all-four-gates-and-structure-facts-written-before-0268-are-checked-once.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- The corrections were written out, fact by fact, with the quotes they rest on, and could not all
  be made: several need a person's confirmation on the Review page that had not been given, and one
  was refused because `propose_source` read a fact's figures against the new quotes alone.
- The owner authorised them and asked that no one be made to press anything for them.
- The facts are cited by live pages, so a fix made by hand in the database would leave no record and
  pass no check.

## Decision

1. **The list is closed.** `backend/app/data/named_corrections.json` names each entry: the id, the
   text or values it expects to find, and the new ones. A test pins the entry keys. An entry whose
   present value differs does nothing and says so.
2. **The same functions and gates.** A quote joins a fact through `propose_source` (the QUOTES and
   SOURCE gates); a fact is edited or retired, and a record corrected, through `apply_decision`, which
   is what a confirmed staged batch calls; the edit still needs every figure in a quote and half its
   words. A refusal stands and is reported. No check is relaxed for an entry.
3. **One change of a gate, for everyone.** `propose_source` now reads a fact's figures against the
   quotes it already holds (those that have not failed their check) together with the new ones. Each
   new quote is still found word for word, and a figure no held or new quote carries is still
   refused.
4. **The actor is the system.** Each audit row and review event is written with actor kind `SYSTEM`
   (`owner_correction`), no user, and the reason "Authorised by the owner on 24 December 2026,
   decision 0303: applied by the system, with no person confirming it in the app." The script has no
   account, and no confirmation is recorded that did not happen.
5. **Merges follow migration 0132's rules** and write the same `SourceMerge` rows. The row's join
   says address or DOI, the only two it holds; these two pairs were joined because the owner's list
   says they are one work.
6. **The release runs it.** `blue_green.sh` runs the script with `--write` after the new release
   serves and its fetcher has started, before the pages are rebuilt, then embeds the changed facts.
   A failure is a warning. Each entry is its own transaction and leaves a `correction.applied` audit
   row, so a later run does nothing for it. Without `--write` it is a dry run.
7. **It is removed.** The step, the script and the list are deleted in the first change after the
   release log shows every entry applied or refused. No entry is added to the list after that
   release; a further correction is staged and confirmed.
