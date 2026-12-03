# Sanganeri Hand Block Printing: state

**Phase:** LIVE (2026-12-03, PR #293 merged as b0089e1f by Craft merge); the follow-up round fixed round 3's defects and the open items, and review round 4 PASSED (`review.md` = `review-round4.md`, render 47136008098, page c6b68ad7, `Page: 3ced4b1f1334c28d`), better than the live page; it goes live as a second PR. Round 4 left 13 finish defects; a last pass fixed them and review round 5 PASSED it (`review-round5.md`, render 47158049080, page 6dd5ee3d, `Page: db98ed1e4516d519`), better than round 4's live page, with 5 finish defects left (D5: Jain and Hada still back 49 sentences; no stronger source was found). Round 3's review is kept as `review-round3.md`. Review round 3 PASSED (`review.md`, render 47110355945, page abd29535, `Page: 4f0ea7424503624f`): all 17 chapters and all six gates pass, and the page matches or passes Blue Pottery in every role. Rounds: 1 FAIL (76 defects, `review-round1.md`), 2 FAIL (16 of 17 chapters, 49 defects, `review-round2.md`), 3 PASS (15 small defects). The page: 749 cited sentences with the Hindi and Urdu translations, 117 sources (97 own: A36 B48 C13), 80 numbered figures, first load 1.33 MB, 4.10 MB after scrolling.

## The design

[`storyboard.md`](storyboard.md) holds:
- 15 chapters and 89 figures (78 bespoke and 11 site reading tools, against Ajrakh's 71);
- 22 picture slots, each with its candidate, source and licence;
- the wow list: tapai's white coming last, one bath making two colours, one river under five names, the flowers the printers never saw, and who pays for clean water.

[`research-gaps.md`](research-gaps.md) holds 61 gaps and 6 colour records, against a target of 68 or more sources and about 350 citations.

## Research, first

1. **Repair what is held, before new research:**
   - about 50 held facts lack a verbatim quote: add the quote through `propose_source`, or retract them;
   - 15 rest on an internal draft note or on books held without page references;
   - six works are stored twice or more, so 56 source records are about 46 works.
2. **Fill the 61 gaps** in `research-gaps.md`, the wow figures' needs first. Tapai's mechanism (why the sun clears the loose stain and spares the red and black, and what cow dung does) is the most important one.
3. **Masthead and cloth pictures.** No open picture of a Sanganeri print was found yet. Search the CC0 museums (the Met, Cooper Hewitt, the Rijksmuseum, LACMA) for Sanganer or Jaipur block prints. If none exists, the masthead is a designed figure of the cloth, not a stand-in photograph.

## Decisions made so the run need not wait (lead, 2026-11-28)

- **Colours:**
  - a figure shows only colours that a held fact or colour record states;
  - a colour no fact states is not drawn;
  - green is drawn as yellow over indigo only if a source says so.
- **The flowers map:** a world map on Natural Earth (public domain), already credited in the site's layers.
- **The Jaipur climate charts:** this page gets its own bespoke climate figures. The shared Jaipur charts stay as they are, so Bagru and other Jaipur pages are unaffected.
- **Field photographs as evidence:** they are pictures, not facts. A figure never cites a photograph for a measurement. Block sizes come from cited sources, or are not drawn.

## Held so far

- Facts from the MCP rounds of 2026-11-28 (`get_page` brief and coverage). Fact `3ec568cd` ("carried no information") should be retracted.
- 31 field photographs (`list_field_photos`).
- Jaipur district climate at `/api/map/districts/102`.
- The rejected MCP page (layout v11): do not reuse its design.

## Runs

| Date | Machine or account | Phase | Tokens | Minutes | Notes |
|---|---|---|---|---|---|
| 2026-11-28 | lead's session | storyboard | about 592,000 | 33 | 89 figures, 61 gaps |
| 2026-12-03 | lead's session | repairs, three research lanes, pictures, storyboard refresh | about 2,900,000 in subagent context | 20 to 49 each | 17 repaired, 210 proposals, 83 pictures |
| 2026-12-03 | lead's session | settle, wave 2, six builders | about 3,900,000 in subagent context | 30 to 45 each | 173 + about 60 facts; 15 chapters |

## Do not cite

Reported for retraction (research-repairs.md): `3ec568cd`, `daccd00a`, `53b936f9`, `9de0da7e`, `8a41cd5f`. Duplicates made by the structure bug (decision 0268 fixes it going forward): cite `8554c29f`, never `3ccc072e` or `607560f0`; cite `0b36a8d4`, never `5f9bbd70`; `0efd0885` repeats `4de37203`.
| 2026-12-03 | lead's session | chem-deep, classification, review 1, six fix lanes | about 3,700,000 in subagent context | 30 to 75 each | 76 defects answered |
| 2026-12-03 | lead's session | review 2, five round 2 lanes, review 3 | about 3,000,000 in subagent context | 25 to 75 each | PASS |

## Open after go-live (review round 3's small defects)

These are in `review.md`, D1 to D15. None stops a reader. A follow-up run fixes them through a fresh review, because the verdict holds only for the page digest above.

- **D6:** the chemistry runs about 42,300 px at 360; fold Fig. 26 into Fig. 27.
- **D15:** Jain and Hada, Gaatha and India Water Portal still support 91 sentences between them. No GI text, court order or paper states those facts.
- **D9:** Fig. 68 retells history and market facts row by row.
- **D13:** two differ cards link Fig. 40 instead of the map, Fig. 37.
- **D7:** a V&A photograph in Fig. 53 is squeezed at desktop width.
- The rest: blank stretches (D4, D10, D12), facts told twice (D5, D8, D11).

Also open:
- the Hindi and Urdu wait for a reader's review;
- story panels from the team's comic pictures;
- tapai's months and Chitroli are found in no source.
| 2026-12-03 | lead's session | follow-up: chem3, front3, tail3, web3, trans, finish; review 4 | about 2,600,000 in subagent context | 12 to 30 each | PASS |
