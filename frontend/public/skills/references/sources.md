# What counts as a source

How KalaVigyan chooses, grades and records the sources its facts rest on, and which licences let a
source's material be shown. Every contributor follows it, over the MCP server or in the repository.
The gates read each source again themselves: they fetch it, grade it and read its licence, so a
source chosen against these rules is refused, never argued.

| For | Read |
|---|---|
| The SOURCE gate and supplied sources | `kalavigyan://contracts/knowledge-writes.md` |
| Quoting a source once it is chosen | `quotes.md` |
| A dataset's licence and record | `datasets.md` |
| A picture a person gives, and its declaration | `kalavigyan://contracts/image-contributions.md` |

## Where to look

KalaVigyan's own research reads these, and over the MCP server every contributor reads them
through the very same adapters, keys and limits:

| Kind | Sources | Tool |
|---|---|---|
| Scholarly | OpenAlex, Semantic Scholar, Crossref, Europe PMC, DOAJ, CORE, arXiv, Springer Nature, Elsevier; Unpaywall for open-access copies | `search_sources` |
| Reference | Wikipedia, Wikidata | `search_sources`; `lookup` for one item |
| Web | SearXNG, then Brave when it finds too little | `search_sources` |
| Compounds | PubChem, with its GHS hazard records | `lookup` |
| Pictures | Wikimedia Commons, Openverse, Europe PMC's open figures; Flickr pages and museum open-access pages (The Met, Cleveland, the Smithsonian, Europeana, the Rijksmuseum) too when placing one | `search_sources` with kinds pictures, then `give_pictures` with its `page_url` |
| Snapshots | the Wayback Machine | `read_source` with archive; it names an existing one too |

A source found anywhere else is judged by the same rules below.

## The grades

Grade every source before quoting it, and prefer A and B:

| Grade | What it holds |
|---|---|
| **A** | primary or authoritative. The GI journal and registry, peer-reviewed papers, museum collection records, government reports (Textiles Committee, Development Commissioner (Handicrafts), state handicraft boards), academic books |
| **B** | theses, conference papers, edited encyclopedias, established craft institutions with named authors |
| **C** | reputable press features, artisan organisations' pages with a named author, and a page a named organisation publishes about its own work, author named or not (a cooperative about its members) |
| **D** | other web pages, and any shop, sales or retail page (a page that sells the craft, or links its visitors to a shop for it) |

A fact whose quotes all come from D sources is refused, except an ECONOMICS fact stating a price in
a currency from a dated page (a price on that date). A source without a named author is never
graded B: it is A when it is one of the A kinds (a registry, a government report) and C or D
otherwise. A recorded field interview held by KalaVigyan's own portals is graded A for what the
speaker says of their own practice, and reaches facts only through the site's own write-back, never
through a proposal.

`search_sources` shows the grade its adapter gives each result by these rules, or the grade of
KalaVigyan's own record when the source is held already. `read_source`, reading or checking quotes, reports
the grade the gates will record for the address you cite: the held source's grade, the lowest of
KalaVigyan's records of that work when it holds more than one (decision 0283); for a DOI, the grade
its Crossref or OpenAlex record earns by these rules, the same grade `search_sources` shows; and for any
other page the grade of its host (C unless it is a government, university, museum or standards site
KalaVigyan lists). So a paper keeps its registry's grade when you cite it at its DOI address
(`https://doi.org/<doi>`), or at the open copy `read_source` found for its DOI with that DOI as the
source's `doi`; cited at its publisher's or a repository's page without its DOI, it takes its
registry's grade when OpenAlex lists that page as one of the work's locations, or when exactly one work
in Crossref or OpenAlex has the page's title, word for word, and its year, and else the host's grade:
a near title, another year or two works of one title change nothing. A Wayback
Machine snapshot is graded as the page it copies would be, by that page's DOI or its host. A book or
journal read through the Internet Archive (`archive.org/details`, `stream` or `download`) is graded
by the archive's own record of the item: a text whose record names its publisher, or a library's
collection, is graded as the published book or journal it is (A); any other item, such as a private
upload naming no publisher, keeps the archive's grade (C), so prefer the copy whose record names
them. Either way, choose by the grades above.

## Never used

Shadow libraries, AI-generated content farms, social media posts, unattributed blog posts,
screenshots of other sites, and anything behind a login, unless the contributor supplies its text
with `supply_source` (decision 0110): a paywalled paper read through their own subscription or
library, a book or PDF they hold, an archive, or a site that refuses our fetcher. Its identity is
confirmed in Crossref, OpenAlex or Semantic Scholar where it can be; a work found nowhere is graded
C at most (D with no named author or publisher). The text is kept privately for reviewers and
never shown; pages show only the short quote and its citation.

## Recording a source

- **Address**: the canonical page, over https, with no tracking parameters (`utm_*`, `fbclid`,
  `gclid`), never a search result or a redirect page. Give the DOI when there is one. Never give a
  signed download address that expires (one carrying `X-Amz-Signature`, `X-Amz-Credential`,
  `X-Goog-Signature`, `Key-Pair-Id`, or `Signature` with `Expires`); give the address that leads to
  it, such as figshare's `https://figshare.com/ndownloader/files/<file id>`. The reader keeps that
  address when it is redirected to a signed one (decision 0271).
- **Title, authors, publisher and year** as the source states them, never guessed.
- **Language**: Indian-language sources are welcome; quote them in their own language and record
  the language code (`gu`, `hi`, `sd`).
- **Access**: open, abstract only, or restricted. A restricted source is cited from its open
  abstract, or from text the contributor supplied.
- **Archive**: when the live page blocks automated reading, give its Wayback Machine snapshot
  (`https://web.archive.org/web/<timestamp>/<url>`) as well. The same page at a new address, or its
  snapshot, is a source like any other when the quote is found in it. `read_source` with archive asks the
  Wayback Machine for a fresh snapshot, and without it names one that already exists.
- **The day you read it**, as `YYYY-MM-DD`.
- **Independence**: a near-verbatim rewrite of another source is not independent support, and two
  quotes corroborate a fact only when their publishers differ.

## Licences

- **A source's own licence** is recorded as the source states it. Any source may be quoted in
  short verbatim quotes, and every reader sees them, attributed and linked out, as quotations for
  research and education (decision 0260). Its licence decides only whether the source's full text
  is public or kept for researchers: KalaVigyan is non-commercial, so full text under an open
  licence or under Creative Commons NC or ND terms is public; text whose terms grant no public
  display (all rights reserved, a publisher's own terms, none stated) is kept for researchers. A
  licence declared open that the page itself contradicts is refused. The source tools mark each
  stated licence open or not by the very test the gates apply; open means KalaVigyan may hand the
  text on, which NC and ND are not.
- **A picture from elsewhere** (Wikimedia Commons, Openverse, Flickr or a museum's open-access
  collection: The Met, the Cleveland Museum of Art, the Smithsonian, Europeana, the Rijksmuseum,
  whose licence is read from the museum's own record) needs a licence that lets
  KalaVigyan, which is non-commercial, show it: CC0, the public domain or the public domain mark,
  PDDL, CC BY or CC BY-SA, any version, and their non-commercial (NC) and no-derivatives (ND) forms,
  CC BY-NC, CC BY-NC-SA, CC BY-ND and CC BY-NC-ND; the Government Open Data License - India
  (GODL-India) and the UK Open Government Licence (OGL); and a museum's or library's open-access
  statement on the source's own record (Flickr Commons' "no known copyright restrictions", a
  rightsstatements.org No Copyright statement) or its own non-commercial terms (the V&A's "free for
  non-commercial use"), which is shown but, granting no open licence, never handed on. Curated
  dossier pictures and Europe PMC figures follow the same rules. Never "all rights reserved", terms
  that are not a public licence (such as "free for personal use"), or a picture whose page states no
  licence, or names no author under a licence that asks for attribution (a public domain or CC0
  picture with no author is credited "Author unknown"). It is credited
  where it is shown: "Photo: Author, licence, via Wikimedia Commons" ("via Flickr", "via" the museum, or "via
  Openverse from" the site that holds it), linked to its page.
- **An NC picture is shown, never handed on.** KalaVigyan's pages and answers show it; the page's
  PDF and Word name it and link its page in its place, an MCP tool names it by its page instead of
  handing back its file (a pictures search gives no file addresses for it, and `give_pictures`
  returns no thumbnail), and the open-data exports hold no pictures.
- **An ND picture is never cropped.** It is shown, copied into the PDF and Word and handed back
  whole, at its own shape: a layout's crop and a focal box are ignored for it, so give it a place
  where a whole picture reads. A pictures search marks `openLicence` true only for an open licence.
- **Placing one.** A pictures search lists only pictures whose licence passes these rules and that
  name their author, each with its credit line. Place one with `give_pictures` by its `page_url`:
  the server reads its licence and author again from the source's own record, refuses one that
  fails saying why, writes the credit itself, screens the file as it screens every picture and
  returns a thumbnail to look at unless the picture is NC. Never write the licence or the credit
  yourself, and never give such a picture as a person's own.
- **A picture a person gives** carries the person's own declaration instead of a licence (the
  contributor skill, Pictures).
- **A dataset** follows the dataset guide (`datasets.md`): the licences it may carry, how it is
  recorded, and which values belong to a dataset rather than to a fact.

## How this reference is kept true

| Rule | Kept true by |
|---|---|
| The licences a picture from elsewhere may and may not carry | `test_reference_limits.py` in `backend/tests/mcp`, against `research/licences.open_licence` |
| A picture placed by its page: the licence and author read, the refusals and the credit | `test_open_pictures.py` in `backend/tests/research` and `test_open_picture_pages.py` in `backend/tests/sources` |
| The grades and licence marks a search shows | `test_lookup_tools.py` in `backend/tests/mcp` |
| The SOURCE gate's grading and refusals | `test_candidate_gates.py` and `test_gate_orchestration.py` in `backend/tests/knowledge_writes` |
| A supplied work's grade | `test_supplied_sources_db.py` in `backend/tests/db` |
| This text, as every prompt and the site serve it | `test_skill_references.py` in `backend/tests/mcp` |

Read it again whenever an adapter is added, a grade rule changes, or a licence is read differently.
