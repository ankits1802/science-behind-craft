# 0271. A source keeps the address before a signed redirect, and every signature of one stored file is one work

A page the reader reaches through a redirect to a storage address signed for a short grant is stored
at the address before that redirect: the one the proposer gave, or the last hop that is not signed.
A signed address is keyed without its signing parameters, so every signature of one stored file is
one work. `python -m app.scripts.signed_sources` lists the sources held at a signed address with the
unsigned address their proposals or their storage key name, writes them only with `--write`, and lists
the records that then share one address for healing through the review path.

Date: 2026-12-03. Status: accepted (the lead's lane brief `fix/stable-source-addresses`, 2026-12-03, on
the Sanganeri Hand Block Printing page's sources, measured that day). It amends
[decision 0007](0007-web-search-and-fetcher.md) (item 10: the address a read page's item carries) and
[decision 0268](0268-a-structure-item-rests-on-the-held-fact-that-states-it-a-source-s-address-drops-its-tracking-and-an-archive-item-is-described-by-its-record.md)
(item 4: what the source key drops). The contract is `docs/contracts/research.md` (the source identity;
the fetcher). No migration.

| For | Read |
|---|---|
| The fetcher, its redirects and what a read page returns | [decision 0007](0007-web-search-and-fetcher.md) |
| The source key and the tracking it drops | [decision 0268](0268-a-structure-item-rests-on-the-held-fact-that-states-it-a-source-s-address-drops-its-tracking-and-an-archive-item-is-described-by-its-record.md) |
| A held source graded again, the repair this one's script follows | [decision 0265](0265-a-source-cited-by-its-doi-takes-its-registry-s-grade-wherever-it-is-graded-and-a-held-one-is-graded-again-from-the-same-record.md) |
| The repair leaving an address another record holds, and every record of one work merged into one (amends item 3) | [decision 0284](0284-one-record-per-source-duplicates-merged-at-the-worst-grade-and-every-write-path-matches-a-held-record-first.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **A source's link expired.** Shilpi Dhall and Nidhi Vats's paper (Golden Research Thoughts, 2014),
  deposited on figshare as article 915340 (DOI 10.6084/m9.figshare.915340.v1), is held as five source
  records, each at an address like
  `https://<account>.r2.cloudflarestorage.com/figshare-com-storage/1363105/3283.pdf?X-Amz-Algorithm=...&X-Amz-Credential=...&X-Amz-Date=...&X-Amz-Expires=...&X-Amz-Signature=...`.
  figshare's stable `https://figshare.com/ndownloader/files/1363105` redirects to such an address,
  signed for seconds. `page_item` gave the read item the fetch's `final_url`, the last redirect, and
  the source was stored there, so the page API (`/api/crafts/Sanganeri-Hand-Block-Printing/page`)
  served an address whose "Open the source" fails once the signature expires.
- **Every read made a new record.** The source key is the canonical address, and every signature
  differs, so each proposal that read the paper met no held source and made its own.

## Decision

1. **The address before a signed redirect.** `research/evidence.signed_url` names an address signed
   for a storage grant: its query carries `X-Amz-Signature`, `X-Amz-Credential`, `X-Goog-Signature` or
   `Key-Pair-Id`, or `Signature` together with `Expires`, names compared case-folded.
   `FetchedPage.source_url` is the last address of the fetch's chain (the requested address, its
   redirects, its final address) that is not signed, or the requested address when every one is. The
   one place a read page becomes a source's address, `sources/web/page.page_item`, takes it for the
   item's url, its trust and its fallback title, and the planner's open-access copy read takes it for
   the copy's address; `final_url` stays what the fetcher read, in the fetch log. A redirect to an
   address that is not signed still gives its final address. Rejected: changing what the fetcher
   reports as `final_url`, which is the address it read and is checked against the redirect chain.
2. **One work behind every signature.** `canonical_url`, the source key, applies
   `research/evidence.unsigned_url`: a signed address drops every `X-Amz-*` and `X-Goog-*` parameter
   and `Signature`, `Expires`, `Key-Pair-Id` and `Policy`, keeping every other parameter in its order.
   An address that is not signed keeps those names. The stored address keeps its signature (the bare
   storage address would not open either), so a proposer who gives a signed address itself still has
   it stored; the contributor reference on sources now says to give the address that leads to it.
   Rejected: refusing a signed address in a proposal, a restriction the owner has not set.
3. **The repair.** `services/signed_sources` with `scripts/signed_sources` lists every source whose
   stored address is signed. Its unsigned address is the one address, compared by source key, that
   its proposals gave (the `QueuedProposal` of each fact citing it, the proposal source whose quotes
   hold the quote that fact cites from it) or that its evidence id names (`<adapter>:<https address>`,
   the address the reader was asked for); failing exactly one, a figshare storage key
   (`figshare-com-storage/<file id>/`) gives `https://figshare.com/ndownloader/files/<file id>`.
   `--write` stores each one found, only while the record still holds the signed address, with a
   `source.unsigned` audit row, and refreshes the pages citing it. The site has no path that merges
   two source records, so the script does not merge: it lists each address that more than one record
   then holds (`sharedAddresses`), for the review path of decision 0268.

## Consequences

- A reader's "Open the source" for a figshare file opens figshare's own download address, which
  signs a fresh storage address on every visit.
- Two proposals that read the same paper through its stable address meet one record.
- **Healing what is stored.** After the release, the lead runs `python -m app.scripts.signed_sources`
  on the box, reads its dry run and runs it again with `--write`; it is not run from a development
  machine. Each record listed in `sharedAddresses` beyond the one kept is retired through the review
  path, as decision 0268 retires a tracked record: its facts are given the kept source with
  `propose_source`, then the record is removed (`SOURCES`, `remove`, refused while it is a fact's only
  source). The Dhall and Vats records' PDF-metadata author (`ISRJ_Nayana`) and year (2006) are
  corrected through the same path (`SOURCES`, `correct`, with `authors` and `year`).

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-03; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md). Its rules are tested by
`backend/tests/research/test_evidence_and_fetcher.py`, `backend/tests/sources/test_web_hits.py` and
`backend/tests/db/test_signed_sources_db.py`.
