# 0265. A source cited by its DOI takes its registry's grade wherever it is graded, and a held one is graded again from the same record

`search_sources`, `read_source` and every proposal gate now grade a DOI by the same evidence: the
Crossref or OpenAlex record of the DOI, graded by the source rubric, first, and the page's host only
when no registry holds the DOI. A proposal may name the DOI of the open copy it cites. A source held
before this change keeps its grade until the lead's script `source_grades`, run on the box, grades it
again from the same records.

Date: 2026-12-03. Status: accepted (the lead's lane brief `fix/source-grade`, 2026-12-03, on the Blue
Pottery of Jaipur research lane's report of 2026-12-03, `research-r1-sources.md`, first section). It
amends [decision 0101](0101-knowledge-architecture-for-every-craft.md) (the SOURCE gate's grade for a
source not yet held). It grades by the rubric of [decision 0110](0110-contributor-supplied-sources.md)
(item 2) and keeps the host list of [decision 0139](0139-sources-and-providers-reach-outside-services-once.md)
(item 11) for every source with no registry record. The contracts are `docs/contracts/knowledge-writes.md`
(the SOURCE gate) and `docs/contracts/research.md` (the scholarly adapters' DOI lookup). No migration.

| For | Read |
|---|---|
| The four gates and the SOURCE gate | [decision 0101](0101-knowledge-architecture-for-every-craft.md) |
| The rubric a registry's kind of work is graded by | [decision 0110](0110-contributor-supplied-sources.md), item 2 |
| A page's grade by its host | [decision 0139](0139-sources-and-providers-reach-outside-services-once.md), item 11 |
| A source read through an archive is graded as the work it copies, and held archive copies are graded again (amends items 2 and 5) | [decision 0266](0266-a-source-read-through-an-archive-is-graded-as-the-work-it-copies-not-by-the-archive-s-host.md) |
| A paper cited without its DOI is graded by the one record its address or its exact title and year names, and held ones are graded again so (amends items 2 and 5) | [decision 0267](0267-a-paper-cited-without-its-doi-is-graded-by-the-one-registry-record-its-address-or-its-exact-title-and-year-names.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **One DOI, two grades.** `search_sources` lists a DOI with the grade its scholarly adapter gives the
  registry's record (`sources/records.classify`: an article, book or chapter A; a preprint, repository
  copy, dataset, thesis or report B; anything else C), or the held grade. `read_source` and every
  proposal (facts, sources, structure, whole pages and the contribution worker) read the cited address
  through the fetcher and graded the page by its final host alone (`web_trust`), and matched a held
  source by its address only. A DOI address redirects to its publisher, whose host is rarely listed,
  so DOI 10.3390/molecules31173120, A in `search_sources`, was C in `read_source` and in a proposal.
  On the Blue Pottery page 101 of 138 sources read C.
- **Held sources keep their grade.** A source stored from a proposal kept the host's grade, and no
  job read a held source's grade again: the nightly upkeep re-checks quotes and archives, and
  `source_journals` fills a held DOI's journal only.

## Decision

1. **A DOI known to the path is graded by its registry first.** `services/work_grades` asks the
   registries that say what a DOI is (`research/evidence.WorkRegistry`: `CrossrefAdapter.work` reads
   `/works/{doi}`, `OpenAlexAdapter.work` reads `/works/doi:{doi}`) at once, keeps the records of that
   DOI and takes the best grade, as `search_sources` leads a group of hits with its best. With such a
   record the read document takes its grade, kind and DOI, so the source is stored under its DOI. A
   DOI no registry holds, or a registry that fails, leaves the host's grade: nothing is raised without
   a record. Supplied sources keep decision 0110's grade.
2. **When the DOI is known.** A cited url that is a DOI address (`https://doi.org/` or
   `https://dx.doi.org/`, `research/supplied_sources.doi_address`) names its DOI. `read_source` with
   `doi` names it too, also when it reads the DOI's open copy. A proposed source may give `doi` beside
   its url; when the url is not the DOI address, the DOI counts only when Unpaywall places the DOI's
   open copy (its PDF or landing page) at that url, which is how `read_source` found the copy, so a
   blog naming a paper's DOI keeps its own grade. A `doi` naming another work than a DOI address in
   the url is refused. A page cited at its publisher without a DOI is graded by its host, as before.
3. **A held source is found by its DOI too, and keeps its grade.** The gates find a held source by
   its DOI before its address, as `search_sources` does, take its grade, and keep the fact's quotes on
   that row.
4. **The registries are passed in, never found.** `read_source` and `read_sources` take
   `registries: DoiRegistries` (the registries and the open-copy locator); `ProposalAdapters`,
   `SourceAsk` and `propose_structure` carry them; the entry points build them from the scholarly keys
   (`candidate_sources.proposal_registries`), the contribution worker once at its start, and
   `read_source` from its lookup sources (`LookupSources.doi_registries`).
5. **A held source is graded again by the lead's script, the smallest safe path.** No existing job
   writes a grade, and the nightly upkeep writes without anyone reading what changed first. So
   `python -m app.scripts.source_grades` (on the box, as `kalavigyan`, like `source_journals`) reads
   every held source graded by its host (its evidence id names the proposal, SearXNG or Brave page
   reader) whose DOI is known (its own, or the DOI address it was cited at), asks the same registries,
   and prints `{read, changes, written, pagesRefreshed, sources [{id, doi, from, to, foundIn}]}`;
   `--limit <n>` reads fewer, and `--write` stores each grade that differs (only while the row still
   holds the grade read), writes a `source.regraded` audit row for each and refreshes the pages of the
   facts citing them. It never reads curated, supplied or scholarly sources.

## Consequences

- **What readers see.** A source cited at a DOI the registries hold shows the rubric's grade (a
  journal article A instead of C) in its citation, in the page's source list grouped by grade, in the
  masthead's count by grade, in lessons' reading lists and in open data. After `--write`, a held
  source cited at its DOI address shows its registry grade the same way; a source whose registry
  record is a kind the rubric grades below its host (a Crossref "other" on a `gov.in` page) would fall
  from B to C, which the dry run lists first. No fact's evidence level changes: levels come from the
  QUOTES gate and from review, never from a grade. A fact resting on D sources is refused as before.
- A source cited at its DOI is now stored under the DOI, so a second citation of the same DOI, at its
  address or as an open copy with its DOI, is the same source; one stored earlier at its publisher's
  address stays apart.
- A proposal citing a DOI makes one or two registry calls, through the shared scholarly pacing.
- Live research's own web hits at a DOI address are still graded by host: research finds scholarly
  works through the registries, and changing its stored keys would change answers, which a release
  measures first.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-03; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md). Its rules are tested by `backend/tests/mcp/test_lookup_grades.py`
(one DOI graded the same by search, `read_source` and a proposal), `backend/tests/sources/test_registry_works.py`
and `backend/tests/db/test_source_grades_db.py`.
