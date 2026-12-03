# Sanganeri Hand Block Printing: state

**Phase:** review (2026-12-03). Round 1 FAILED with 76 defects (`review-round1.md`); six fix lanes answered them (`build-fix-*.md`), merged at 2dc9cdf1 (878 cited sentences with the Hindi and Urdu translations, 127 own sources, 82 numbered figures). Round 2 render: run 47093342105. **Branch:** `craft/Sanganeri-Hand-Block-Printing`, claimed 2026-12-03 by the lead's session on the owner's word. Stitch: `node .claude/craft-memory/crafts/Sanganeri-Hand-Block-Printing/stitch.mjs --fetch --with Bagru-Hand-Block-Print --with Kutch-Ajrakh --with Machilipatnam-Kalamkari --with Bagh-Prints-Of-Madhya-Pradesh --with Dabu-Hand-Block-Printing --with Block-Printing-Of-Akola`. Render: `gh workflow run "Craft page" --ref craft/Sanganeri-Hand-Block-Printing -f slug=Sanganeri-Hand-Block-Printing`.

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
