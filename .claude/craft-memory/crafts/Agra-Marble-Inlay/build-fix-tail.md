# Fix lane "tail": D51 to D59

Branch `craft-lane/agr-fix-tail`, from `deploy/craft/Agra-Marble-Inlay` (2b699bfe), with 2dd8d4b0 merged in (the answer, work, history and market fixes, and the retraced flower). Built 2026-12-04. The stitch passes with `--fetch` and the seven kin crafts as `state.md` gives them. No new fact was proposed: the embedding service is down, so every fix rests on facts already published.

Files: `chapters/12-people.html`, `13-what-if.html`, `14-kin.html`, `15-reading.html`, `16-differ.html`, `figures/fig-differ.js`, eleven new `img/*-square-144.jpg` and their entries in `img/credits.json`.

## Defects, by number

- **D51** (Fig. 54, `fig-ppl-body`). The stick-figure body and the two-rectangle wheel are gone. The figure is now a hand at the wheel, drawn after Alain Secretan's photograph of an Agra inlay artisan at a small wheel (CC BY-NC-SA 2.0, credited under the figure): the wheel on its bench beside its stone post, the bow rod to the spindle, the right hand reaching in with its four fingers on the wheel's face, and each fingertip marked in madder where Core77 says the grindstone abrades the skin and Seth and Bhatnagar list broken fingertips. The other issues the study lists stay in the dek's cited sentence and the table, whose column now says which are drawn and which listed. New title.
- **D52** (Fig. 55, `fig-ppl-dust`). Bench by bench, Agra first. Agra's 2011 marble factory study is drawn as two breaths on one litre ruler, each bar a full forced breath (FVC) with its first second (FEV1) darker, the marble factory smokers above the Bareilly controls, so the bar chart of four cylinders is gone. Khambhat's silica ruler follows under its own head, "Khambhat · agate grinding, Gujarat", and says on the figure that it was measured there, not in Agra. The bars of silicosis and TB rates are gone (they were Khambhat's alone); the rates stay in the notes, every note headed by its bench. The gypsum ruler, which held limits and no measured value, is gone; the NIOSH note now says why gypsum bears on Agra, citing 53f449b6 and e0dd505a (Agra's handicrafts are made partly from alabaster, which the GI calls a gypsum-type stone), and links the beds figure (`fig-beds`). Agra's notes come first.
- **D53** (Fig. 52, `fig-ppl-trades`). The two blank octagons became two benches. Sadakars: a hand grips an angle grinder, its outline traced from the field team's photograph (`field-angle-grinder-99b65d7eeeba`), whose head cuts a groove along the edge of a white marble top. Pachikars: a hand holds a fine tool to the inlaid flower on the same top, an upright wheel and bow beside it. The time ruler (AIACA) stays beneath. A caption says the grinder is drawn from the photograph and the hands are drawn, not traced.
- **D54** (Fig. 53, `fig-ppl-line`). The two voice cards left the side column and stand as a two-column row under the cord, so at 1440 the cord and the list of accounts are about the same height and neither column runs blank.
- **D55** (Fig. 56, `fig-what-if`). The consequence cards are three to a row from 1024 px (about 300 px each at 1440), two from 640 px, and 136 px beside the text on a phone, framed. Each change is marked boldly: the steel, drying and pen-knife cards zoom on their piece and ring it with a dashed madder ring; the gap's lines, the grit's grooves, the rain's pits and Sirohi's dulling are drawn heavier in the cards than on the lab's top. The flower is now D1's retraced one (see below).
- **D56** (Fig. 57, `fig-kin-ladder`). One vertical Mohs ladder in Fig. 1's form (talc to diamond, the rungs named), five lanes: Varanasi's talc at 1, soapstone at 2.5 and the knife at 5.5 with "not soapstone" above it; Cambay's agate as a band from 6.5 to 7; and Konark, Mamallapuram and Mysuru as brackets from softest at the foot to hardest at the top, in a cross-hatched "no reading" lane with no rungs, because no Mohs number is cited for them. The order chips are gone.
- **D57** (Fig. 59, `fig-words`). Eleven glossary stones carry a 72 px thumbnail cut square from Fig. 8's and Fig. 10's photographs and the alabaster specimen: carnelian, jasper, agate, turquoise, malachite, lapis lazuli, mother of pearl, coral, bloodstone, onyx and alabaster, each a plate with its caption and credit. The stitch refuses a picture shown twice, so each is its own cropped file (`<key>-square-144.jpg`, 144 px for sharp screens) with its own credit entry, `changes: "cropped"`. Makrana marble has no thumbnail: the page holds no close photograph of the marble that another figure does not need.
- **D58** (Fig. 60, `fig-story`). The white cartoon gloves are gone: nine drawn hands, each with its four fingers, joints, knuckles and nails and a forearm, in three grips (pinching a piece, holding a tool, pressing flat), set where the gloves were. The bench is drawn in `--rule`, not `--rule-strong`. Below 640 px the panels stack one under another; the sideways strip and its scroll region are gone. The dek says the hands are drawn in three grips and none is a portrait.
- **D59** (Fig. 62, `fig-differ`). Each of the 34 cards shows its question, its cited sentence and its first reading; the other readings and the "drawn in" link sit in a `<details>` whose summary says how many ("2 more readings, and where it is drawn"), so they open on a press, by keyboard (Enter, Space) and by screen reader (a native disclosure). The filters still work. From 1024 px they are shown open (`::details-content` where the browser has it; the script also opens them), and in print every reading shows.

## The retraced flower (D1)

D1 landed while this lane ran (2dd8d4b0). The lane took the lead's piece-by-piece map from that commit (each old piece path to its new one, same frame) and carried it into the what-if (166 paths, the lab and every card) and the story panels (80 paths: the sketch, the brass holes and templates, the grooves, the set flower). The trades figure's flower, which was in another frame, is now the same ten new pieces. No old flower path is left in these five chapters. The what-if's blank, knife and lifted petal were placed for the old pieces and still sit on the new ones, checked by a rendering of the cards.

## How the drawings were made

No browser: each SVG was rasterised with sharp (librsvg) in the scratchpad and looked at, in light and dark. The tracing tools (silhouette by colour, edges, tones) are in the session's scratchpad, not the repository. Tracing the photographs' hands by colour gave silhouettes too ragged to read as hands, so the hands are drawn with a small generator (each finger a jointed, tapering shape with its nail and creases, one outline round the whole hand), posed after the photographs. Only the grinder's outline is traced.

## Sentences cited

One new: 53f449b6 e0dd505a in the dust notes. No sentence was removed; the dust figure's notes were reordered and their heads renamed by bench.

## Where these chapters still fall short

- The hands are drawn, not traced: better than gloves, still a drawing's hands. A comic panel by the team (Gemini or ChatGPT) would beat them.
- No photograph held shows a Sadakar at work, so the Sadakar's grip is drawn, not taken from a photograph; the grinder is the field team's.
- The breath bars are still bars, drawn as breaths with their first second marked; Agra has no other measured dust value.
- The differ board at 360 is still long (34 cards, each with its sentence and first reading), though far shorter than before.
- Nothing was rendered in a browser: the CI render must check the cards' rings, the kin lane labels at 12 px and the folded differ cards at 360.

## Facts still waiting

None requested; nothing could be proposed while the embedding service is down.

## Tokens and minutes

About 300,000 tokens of context at the end of the run (images and file reads included) and about 45 minutes.
