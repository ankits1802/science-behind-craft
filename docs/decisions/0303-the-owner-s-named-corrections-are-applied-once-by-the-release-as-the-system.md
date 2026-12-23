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
Carried out on 24 December 2026 (deploy run 51442530649): all sixteen entries applied and none
refused. The step, the script, the list and the system actor were then removed, as item 8 says.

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
   text or values it expects to find, and the new ones. A test pins the digest of the whole file and
   its sixteen entries. An entry whose present value differs does nothing and says so. An entry is
   applied once per thing it changes: its `correction.applied` audit row names the fact or record, not
   the entry's key, so renaming an entry or giving it new words does not run it again.
2. **The same functions and gates.** A quote joins a fact through `propose_source` (the QUOTES and
   SOURCE gates); a fact is edited or retired, and a record corrected, through `apply_decision`, which
   is what a confirmed staged batch calls; the edit still needs every figure in a quote and half its
   words. A refusal stands and is reported. No check is relaxed for an entry. A fact held twice is
   retired only when the one kept is approved, says the same words, is shown to readers and has a quote
   that has not failed its check.
3. **One change of a gate, for everyone.** `propose_source` now reads a fact's figures against the
   quotes it already holds (those that have not failed their check, including those never checked)
   together with the new ones. Each new quote is still found word for word, and a figure no held or
   new quote carries is still refused. So on a fact with figures, a new quote carrying none of them can
   now join it, as it always could on a fact without figures; the gate never judged relevance.
4. **A quote added through the gates and the dossier.** The import keeps it, unless the dossier
   rewrites the fact's sentence and the quote alone no longer passes the edit's rule for the new
   sentence (every figure, half the words), or the dossier takes the same quote in as its own.
5. **The actor is the system.** Each audit row has actor kind `SYSTEM` and no user, and each review
   event also names `owner_correction`. The reason "Authorised by the owner on 24 December 2026,
   decision 0303: applied by the system, with no person confirming it in the app." is on the review
   events of the fact changes and on each entry's `correction.applied` row, with its key and the fact
   or record it changed; the other audit rows carry what their functions always write. The script has
   no account, and no confirmation is recorded that did not happen. `core/system_actor.permits` lets a
   `SystemActor` pass every capability check; only this script makes one.
6. **Merges move rows as migration 0132 does**, but the survivor is the record the owner's list names,
   not the one 0132's ranking would keep (`12e103cb` is the dossier's own record and is merged away).
   The `SourceMerge` row's `rule` says so. Its `joinedBy` column holds only `DOI` or `URL`, so it reads
   `URL` although the two addresses differ. Each merge takes `SHARE ROW EXCLUSIVE` on the thirteen
   tables 0132 locks and reads the `Source` table, against live traffic, for a moment. No alias of a
   merged-away address is kept, as after 0132: a later reading of that address would make a record again.
7. **The release runs it.** `blue_green.sh` runs the script with `--write` after the new release
   serves and its fetcher has started, before the pages are rebuilt, then embeds the changed facts.
   Each entry is its own transaction, so a later run does nothing for one already applied. An entry
   that is refused, differs, could not run or failed is logged as such, and the step ends on a warning
   naming them; the release goes on. Without `--write` it is a dry run.
8. **It is removed.** The step, the script, the list and the system actor's pass through `permits` are
   deleted in the first change after the release log shows every entry applied or refused. No entry is
   added after that release; a further correction is staged and confirmed. The debt register may only
   shrink, so this removal is named here and in the RUNBOOK and not entered there.

## What the list leaves out, and where its values come from

- Sentences 1 to 4 of the Bidriware list were corrected earlier, in the dossier; so was record
  `abf73c67`. Record `99373d55` asks for a note, and a source record has no field for one.
- Besides the two facts named, the dossier's quotes for claims C018 and C122 move from the merged
  record to the chapter's record with page numbers for their locator.
- New words, quotes and record values are the lists'. The Khaleej Times year (2021, from the
  article's own date data, 8 September 2021) is from the owner's brief for this change. The expected
  text of the Konark fact, the expected titles of two records and the source addresses are the server's.
