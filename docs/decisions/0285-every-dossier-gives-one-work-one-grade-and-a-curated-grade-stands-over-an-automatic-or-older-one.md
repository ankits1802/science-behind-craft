# 0285. Every dossier gives one work one grade, and a curated grade stands over an automatic or older one

A work that several curated dossiers cite carries one grade in all of them, and the record the store
keeps for it takes that grade, even where a record merged into it had been graded lower by live
research or by an older import. The six works the dossiers in git graded differently get one grade
each, chosen by the reliability rubric, and a test holds every dossier to the rule.

Date: 2026-12-13. Status: accepted (the owner chose this on 2026-12-13 among three ways the release
of decision 0284 left open: keep each dossier's grade, take the worst grade everywhere, or let a
dossier's grade stand over an automatic or older one with the dossiers agreeing). It settles the
choice [decision 0284](0284-one-record-per-source-duplicates-merged-at-the-worst-grade-and-every-write-path-matches-a-held-record-first.md)
left to the owner (its Consequences, "A dossier's own grade"). The contract is
`docs/contracts/curation.md` (Reliability rubric).

| For | Read |
|---|---|
| The merge and the import's grade this settles | [decision 0284](0284-one-record-per-source-duplicates-merged-at-the-worst-grade-and-every-write-path-matches-a-held-record-first.md) |
| The rubric the grades are chosen by | [curation.md](../contracts/curation.md) (Reliability rubric) |
| The two GI applications this left, graded A | [decision 0286](0286-a-gi-application-filed-with-the-registry-is-graded-a-as-a-registry-document.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **The import gave six works back a higher grade.** Decision 0284 merged the 221 records of 93 works
  into one each at the worst grade among them (release 62dc6a06). The same deploy imported every
  dossier again, and the import writes a dossier's grade onto the record that dossier holds, so six
  survivors ended one grade above their group's worst:

  | Work | Grade the holding dossier gives | Lower grade, from |
  |---|---|---|
  | Penn Museum, "Cambay Beadmaking" | B (Agates of Cambay S05; the stone category agrees) | C, live research's automatic grade |
  | The Met, "Indian Block-Printed Textiles: Past and Present" | B (textiles category S01) | C in Bagru S10 and Dabu S10 |
  | imp-art.org, "In Perpetual Bloom" | B (stone category S14) | C in Agra marble inlay S15 |
  | Sahapedia, "Tholu Bommalata" | B (leather category S16) | C, live research's automatic grade |
  | IJTK, "Study on Indian traditional art - Karuppur Kalamkari" | A (Machilipatnam Kalamkari S11) | B, the seed import of 2026-11-15 |
  | harappa.com, "Carnelian Bead Production in Khambhat" | A (Agates of Cambay S07) | B in the stone category S04 |

- **The dossiers disagreed among themselves.** Grouping every dossier entry in git by decision 0284's
  work identity found six works two entries graded differently: the Met essay, "In Perpetual Bloom"
  and the harappa.com study above, and three whose survivor's dossier gave the lower grade, so
  production held it: the IIS University Journal of Arts paper on GI in Bagru and Sanganer (Bagru S05
  B, Sanganeri S07 A), UNESCO's "Sacred Ensembles of the Hoysalas" (stone category S12 A, Mysuru S03
  B) and the Form GI-1 application for Konark stone carving (stone category S26 C, Konark S03 A).
  Which grade a shared work showed depended on which record survived the merge, not on a judgement.
- No gate turned on these grades: SOURCE refuses a fact only when every source it cites is D, and
  none of these works is.

## Decision

1. **A curated grade stands.** The grade a dossier gives a work is the work's grade, over a grade
   live research's host list or an older import gave a record merged into it. The worst grade of
   decision 0284 still holds for works no dossier cites.
2. **One work, one grade across the dossiers.** Every dossier entry that names one work (decision
   0284's identity: the same DOI in any case, or the same canonical address and, for a book chapter or
   a GI journal entry, the same title) gives it the same grade. A new entry for a work another dossier
   cites copies that grade, or changes every entry.
3. **The six works the dossiers disagreed on**, graded by the rubric:

   | Work | Grade | Entries changed | Why |
   |---|---|---|---|
   | The Met, "Indian Block-Printed Textiles: Past and Present" | B | Bagru S10, Dabu S10 (C to B) | an essay with a named author on the museum's own site: an established institution with a named author |
   | imp-art.org, "In Perpetual Bloom" | B | Agra marble inlay S15 (C to B) | the grade every other imp-art.org entry in the dossiers has (96 entries) |
   | harappa.com, "Carnelian Bead Production in Khambhat" | A | stone category S04 (B to A) | the authors' own abstract of their 1994 book chapter, with the chapter attached as a PDF (the archived copy of 2026-11-26): an academic book |
   | Form GI-1 for Konark stone carving (scanned copy on oriGIn) | A | stone category S26 (C to A) | a GI application filed with the registry, as the Konark dossier grades it |
   | UNESCO World Heritage Centre, "Sacred Ensembles of the Hoysalas" | A | Mysuru S03 (B to A) | the World Heritage List's own record, as the dossiers grade the other eight entries of the list they cite |
   | IIS University Journal of Arts, "Lack of Post-Registration Exploitation of GI" (2025) | B | Sanganeri S07 (A to B) | neither the paper nor the journal's site (which did not answer on 2026-12-13) states peer review, so the rubric's A for peer-reviewed papers is not shown |

4. **Held by a test.** `backend/tests/curation/test_shared_work_grades.py` groups every entry of the
   dossiers in git by work identity and fails on a work given two grades.

## Consequences

- The next deploy's import writes the agreed grades. Two records change in production: the Konark
  application goes from C to A and the Hoysala listing from B to A. The other four keep the grade
  production holds (B, B, A and B).
- The six survivors of the first table keep the grade their dossier gives, by item 1. The merge's
  audit rows (`SourceMerge.grade`) keep the worst grade as it was recorded at the merge.
- Read against production on 2026-12-13, the seven entries changed here are the only dossier entries
  whose grade differs from the record that holds their work. One entry cites a record another path
  stored first (textiles category S02); the import does not write its grade (decision 0284, item 5),
  and the two agree.
- The index's counts by grade change for the six dossiers edited; their coverage and check status do
  not.
- Two other GI applications on oriGIn are graded C by the one dossier that cites each (stone category
  S22, Varanasi soft stone jali work; Nizamabad black pottery S04). No other dossier cites them, so this
  decision leaves them.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-13; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md). Its rule is tested by
`backend/tests/curation/test_shared_work_grades.py`.
