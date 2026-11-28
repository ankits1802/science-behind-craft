# Sanganeri Hand Block Printing: state

**Phase:** storyboard DONE (2026-11-28); research next. **Branch:** unclaimed. The first nightly run claims `craft/Sanganeri-Hand-Block-Printing` and starts at research.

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
