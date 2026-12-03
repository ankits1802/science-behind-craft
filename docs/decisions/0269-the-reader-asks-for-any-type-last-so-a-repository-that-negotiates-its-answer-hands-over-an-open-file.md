# 0269. The reader asks for any type last, so a repository that negotiates its answer hands over an open file

The fetcher's page request now ends its `Accept` header with `*/*;q=0.1`, below every type it reads.
Zenodo's file API, which is where a Zenodo DOI's open copy points, answered the old header with 406
Not Acceptable, so no open paper deposited there could be read or quoted. What the reader accepts is
still decided by what comes back, never by what it asked for; https only, the address guards,
robots.txt and the size and time caps are unchanged, and a redirect to plain http is still refused.

Date: 2026-12-03. Status: accepted (the lead's lane brief `fix/zenodo-reader`, 2026-12-03, on the
Blue Pottery of Jaipur research lanes' reports of 2026-12-02 and 2026-12-03). It amends
[decision 0007](0007-web-search-and-fetcher.md) (item 7, what each hop asks for). The contract is
`docs/contracts/research.md` (the fetcher service). No migration.

| For | Read |
|---|---|
| The fetcher sandbox: https only (item 3), redirects (item 5), robots.txt (item 6) | [decision 0007](0007-web-search-and-fetcher.md) |
| A body starting `%PDF-` declared as an octet stream is read as a PDF (item 11), and the Zenodo open-copy locator (item 10) | [decision 0139](0139-sources-and-providers-reach-outside-services-once.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **What failed.** The lanes could not read Swami and Sharma 2025 (doi 10.5281/zenodo.15802993, CC BY
  4.0) or any other Zenodo PDF. For a Zenodo DOI, `ZenodoLocator` names the file's `links.self`, the
  API address `/api/records/<id>/files/<name>/content`. InvenioRDM serves it through a flask-resources
  resource, whose `with_content_negotiation` matches the request's `Accept` against the resource's
  answer types (`application/json`) before the view runs, takes `*/*` as the default, and raises
  `MIMETypeNotAccepted` (406) when nothing matches. The view itself streams the file whatever was
  negotiated. The fetcher asked only for `text/html`, `application/xhtml+xml`, `application/pdf` and
  `text/plain`, so every such read was 406, a non-retryable failure the reader reported as unread.
- **What was ruled out.** robots.txt: Zenodo's, as published in its repository and in the Wayback copy
  of 2026-11-24, opens `/records/<id>`, `/records/<id>/files/...` and `/api/records/*/files`, whose
  `Allow` is longer than `Disallow: /api`, and closes search, previews, the files archive and the rest
  of the API, which the reader keeps refusing. Redirects: Zenodo serves a record's files from
  zenodo.org itself. Content type: Zenodo serves every file as `application/octet-stream`
  (invenio-files-rest sanitises the type), which the reader reads as a PDF when the body starts
  `%PDF-`, as a 2024 Wayback copy of a Zenodo download does. Size: the 16 MiB cap. Rate: one live
  request on 2026-12-03 had 132 of Zenodo's 133 a minute left.
- **The download address.** That one request, to `/records/1403830/files/…pdf?download=1` with the
  fetcher's exact headers, answered 500 from Zenodo's application (its own error page and session
  cookie). Neither InvenioRDM's download view nor Zenodo's storage reads a header the request carried,
  so it is Zenodo's own failure, which the reader already reports as retryable.
- **Plain-http redirects.** A DOI landing page that redirects to a plain-http publisher page is refused
  `NOT_HTTPS`. That is decision 0007's item 3, a deliberate rule (plain http cannot be checked for the
  host it claims, and a redirect to http is the usual downgrade), so it stays. A redirect loop, as
  BioMed Central's cookie check makes for a client that keeps no cookies, is `TOO_MANY_REDIRECTS`, and
  stays too.

## Decision

1. **The wildcard last.** The page request asks
   `text/html,application/xhtml+xml,application/pdf;q=0.9,text/plain;q=0.8,*/*;q=0.1`
   (`fetcher/sandbox.ACCEPT`). Every type the reader reads outranks the wildcard, so a server that can
   choose still sends one of them; a server that negotiates against a fixed list answers instead of
   refusing. The picture fetch already ends its header the same way (`PICTURE_FETCH_ACCEPT`).
2. **The answer still decides.** The content check is unchanged: HTML, PDF, plain text and an octet
   stream starting `%PDF-`; anything else, JSON included, is `CONTENT_TYPE`.
3. **Nothing else moves.** https on port 443 only, address pinning, robots.txt for every host a fetch
   touches (still asked for as `text/plain`), the size and time caps, at most three redirects and no
   cookies.

Rejected: rewriting Zenodo's API address to its `?download=1` address (one host's workaround, and the
address that failed the live request); asking for `application/json` (the reader does not read it);
reading a plain-http redirect as https (decision 0007 keeps the refusal).

## Consequences

- An open Zenodo file is read at the address its DOI's open copy names, and at its `?download=1`
  address whenever Zenodo answers it; a path Zenodo closes to robots is still refused before it is
  requested.
- Any other InvenioRDM repository, and any server that negotiates its answer, is read the same way.
- The research lanes' notes that Zenodo PDFs are refused no longer hold for an open file.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-03; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md). Its rules are tested by
`backend/tests/fetcher/test_repository_files.py`, on Zenodo's robots.txt as a fixture, and
`backend/tests/fetcher/test_sandbox.py`.
