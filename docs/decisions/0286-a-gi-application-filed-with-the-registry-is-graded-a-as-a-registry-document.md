# 0286. A GI application filed with the registry is graded A, as a registry document

A Geographical Indication application filed with the registry (its Form GI-1 and statement of case,
wherever a copy is hosted) is graded A under the rubric's "GI journal and registry", not C as a page a
named organisation publishes about its own work. The two applications the dossiers graded C are
graded A.

Date: 2026-12-13. Status: accepted (the owner asked the lead on 2026-12-13 to regrade the two
applications if the rubric called for it). It follows
[decision 0285](0285-every-dossier-gives-one-work-one-grade-and-a-curated-grade-stands-over-an-automatic-or-older-one.md),
whose Consequences named the two and left them. The contract is `docs/contracts/curation.md`
(Reliability rubric).

| For | Read |
|---|---|
| The grades the dossiers give a work they share, and the two applications it left | [decision 0285](0285-every-dossier-gives-one-work-one-grade-and-a-curated-grade-stands-over-an-automatic-or-older-one.md) |
| The rubric | [curation.md](../contracts/curation.md) (Reliability rubric) |
| Every decision, by group | [README.md](README.md) |

## Context

- **The rubric could be read two ways.** An application is filed with the registry and is the record
  the registry examines, which reads as A ("GI journal and registry"). It is also written by the
  applicant about its own craft, which could read as C ("a page a named organisation publishes about
  its own work").
- **The dossiers had read it as A.** Of the 117 GI journal entries, registry pages and applications
  the dossiers cite, 115 were A, the applications among them (Bidriware, Blue Pottery of Jaipur,
  Andhra Pradesh leather puppetry, Madurkathi, Channapatna, Firozabad glass, Sanganeri and, since
  decision 0285, Konark). Two applications were C, each cited by one dossier only: the statement of case
  for Varanasi soft stone undercut work (stone category S22) and the Form GI-1C for Nizamabad black clay
  pottery (Nizamabad S04).

## Decision

1. A GI application filed with the registry is a registry document and is graded A. What it asserts
   is still attributed to the applicant in a claim (curator checklist, "one voice stays one voice").
2. Stone category S22 and Nizamabad S04 go from C to A. Writing about GIs that is not the registry's
   own record (a compendium, a paper, a press page, a list of supported products) keeps its own grade.

## Consequences

- The next deploy's import writes A onto the two records the dossiers hold. No gate outcome changes:
  SOURCE refuses only facts whose sources are all D.
- The index's counts by grade change for the two dossiers; their coverage and check status do not.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-13; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md).
