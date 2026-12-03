# Fix lane: front (round 6 minor defects D1 to D4)

Lane `bp-front`, branch `craft-lane/bp-fix7-front`, from `deploy/craft/Blue-Pottery-Of-Jaipur` at `7a427dda`. Files: `chapters/01-answer.html`, `chapters/02-pot.html`, `chapters/03-dough.html`, `chapters/05-colour.html`, `figures/fig-oxide-lab.js`, `img/` (five new pictures and their credits), and `source-classes.json` and `source-titles.json` for D4's hides and new sources. `index.html` and `citations.json` are not committed.

The stitch passes with Nizamabad: 449 cited sentences, 96 sources, 77 numbered figures. `node --check` passes on `fig-oxide-lab.js`. Nothing was seen in a browser.

## Defects, by number (review chapter NN = file NN-1)

- **D1 (Fig. 1, answer).** The four chain captions under "Why black turns blue" are set at `max(13px, var(--text-label))`, not the 12 px caption token, at every width, and wrap inside their own column.
- **D2 (Fig. 4, the pot).** No pictogram is left. Eleven objects were drawn; now:
  - photographed: the palace tile (the Met 447256, a 14th-century tile from a squinch, Samarqand, CC0), the martaban (V&A IS.2-1964, a Jaipur pickle jar of about 1880, a different jar from Fig. 44's IS.3-1964), the flower vase (D'source, "the typical blue pottery flower vase"), the homes tile (D'source, "Tiles in floral motifs") and the tray (D'source, "Small serving trays"). D'source is CC BY-NC-SA 4.0, as the page's 29 other D'source pictures.
  - named, not drawn: the tiled fountain, the menu-holder, the tea pot, the button, the lamp shade and the jewellery box. I searched the V&A, the Met, Commons, Openverse (Flickr), the field repository's 78 photographs and D'source's galleries, and found no open photograph of a Jaipur piece of these kinds. Each is a named chip under its shelf ("Named, with no open photograph"), with the source that names it, and the source buttons still light it. A drawing "from a photograph's proportions" needs a photograph of the piece; with none, the round-1 rule's third way (put the fact in words) is the honest one.
  - not used: a Flickr lidded box (CC BY-NC-SA) that may not be a jewellery box, and the Rambagh courtyard, whose garden fountain is not the blue-tiled fountain of the marble halls (and is already shown in Fig. 43; the stitch refuses a picture shown twice).
  - layout: from 640 px the palace and School shelves share a row (1fr and 2fr, one and two photographs); from 1200 px their photographs are 150 px, and the homes shelf is one full row of eight, so no cell stands blank. Names and sub-captions are 13 px. Each picture's credit is listed under the cabinet by object.
- **D3 (dough).** The sentence resting on Wikipedia's "Tragacanth" (34) is cut. The gum card's dispute now carries the Polymers review (92, bfef711b) as a third reading of the plant, both in the summary line and in "Sources differ on the plant". `"hide": true` is set on the Tragacanth entry; the page no longer cites it.
- **D4 (colour, and Fig. 1).** The raw pastes' colours now rest on ATSDR's toxicological profiles and the ILO-WHO International Chemical Safety Cards:
  - copper(II) oxide: new fact 8a3b9ebd (ATSDR copper), in Figs. 1 and 18;
  - manganese dioxide, chromium(III) oxide, cadmium sulfide: ATSDR was added by `propose_source` to the held facts 4d2c3a03, 0035a316 and eb98a4ff (new facts were refused by NOVELTY as restating them);
  - ferric oxide: new fact 1577930f (ICSC 1577); the raw iron swatch is now one reddish brown, and the strip, table, desc and script say "reddish brown to black";
  - red lead: new facts ba94899a (ATSDR lead and ICSC 1002: bright red heavy powder) and ae139859 (ICSC 1002: its hazards), in Fig. 23's card and drawing;
  - vermilion: new fact 8d7e64ce (ATSDR mercury: vermillion is a name of mercuric sulfide, bright scarlet-red), in Figs. 20, 22 and 23; its hazard (CAMEO's c0915c78) is now 4931ed63 (ATSDR's mercury profile and ToxFAQs) in the same three figures, whose legends now say "named a health hazard";
  - Fig. 18's and Fig. 1's captions name ATSDR and the safety card, not Wikipedia or CAMEO;
  - Fig. 20: zinc's hazard ring rests on 09af307a (ATSDR zinc, metal fume fever, a fact the health lane published) instead of CAMEO; 2f711506 (CAMEO zinc oxide) is dropped, since 89ee3b80 already puts zinc oxide in the glaze;
  - Fig. 24: 5dbaa3c3 (CAMEO's cadmium hazard) is dropped; 62143026 already names cadmium a hazard.
  - Hidden in `source-classes.json`: CAMEO's copper oxide black, manganese dioxide, iron oxide red, red lead, vermilion and cadmium yellow, Wikipedia's chromium(III) oxide and tragacanth. Cadmium yellow still carries the health chapter's 5dbaa3c3 alone, so the stitch keeps it there with a warning until the health lane re-cites it.
  - New sources classed as B government or intergovernmental records, with bylines: ATSDR tp132, tp151-c4, tp7-c4, tp5-c4, tp46-c4, tp13-c4 and the mercury ToxFAQs (titled in `source-titles.json`; its record's title was "What is mercury?"); ICSC 1002 and 1577.

## Facts

| Key | Fact | Outcome |
|---|---|---|
| bp-fix7-101 | 8a3b9ebd: ATSDR copper(II) oxide, steel-grey to black, black to brownish-black powder | published |
| bp-fix7-102 | ATSDR manganese dioxide, black | refused, NOVELTY; ATSDR added to 4d2c3a03 instead |
| bp-fix7-103 | ATSDR chromium(III) oxide, green | refused, NOVELTY; ATSDR added to 0035a316 instead |
| bp-fix7-104 | ATSDR cadmium sulfide, light yellow or orange | refused, NOVELTY; ATSDR added to eb98a4ff instead |
| bp-fix7-105 | 8d7e64ce: ATSDR mercuric sulfide, vermillion, scarlet-red | published |
| bp-fix7-106 | ba94899a: ATSDR and ICSC red lead, bright red | published |
| bp-fix7-107 | ae139859: ICSC lead tetroxide hazards | published |
| bp-fix7-108 | 1577930f: ICSC ferric oxide, reddish brown to black | published |
| bp-fix7-109 | ICSC potassium nitrate | refused, NOVELTY (aab6367f holds it); CAMEO's potassium nitrate stays |
| bp-fix7-110 | 4931ed63: ATSDR classes mercuric sulfide as inorganic; mercury can affect the nervous system and kidneys | published |

## Left for the lead

- `--dye-red-lead` is #E0522B, an orange-red taken from CAMEO's words. ATSDR and the safety card say bright red and red; a redder value would match them.
- The site grades the ICSC cards C (an unknown host, the URL as title). They are ILO-WHO intergovernmental records; the page classes them B.
- `pictures.md` does not list the five new pictures.
- CAMEO still carries potassium nitrate (aab6367f, Fig. 20) and, in the health chapter, zinc oxide and cadmium yellow until the health lane re-cites them.

## Still short of Ajrakh, said plainly

- Fig. 4 has eleven photographs of seventeen objects; six are names only.
- The raw colours rest on US and intergovernmental safety records, not on a paper analysing Jaipur's own pastes; no such paper was found.

## Tokens and minutes

20:15 to 20:55 by the machine's clock, about 40 minutes. About 300,000 tokens in context at the end (an estimate; the harness does not report it to the lane).
