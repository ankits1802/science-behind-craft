# Fix lane r4-minor: the chapter defects of review round 4

Branch `craft-lane/bp-r4-minor`, from `deploy/craft/Blue-Pottery-Of-Jaipur` at 21fc59ac. The round 4 review was read from the lead's checkout (`review-round4.md`); the branch's own `review.md` still holds round 3.

Figure numbers below are round 4's. The stitch passes with every chapter: 448 cited sentences, 91 sources, 77 numbered figures.

## Defect by defect

- **D2, fixed.** Fig. 1's "Why black turns blue" is now drawn under the two plates: a black swatch (cobalt tetraoxide, a black solid, ATSDR `399af8a9`), the glass network with cobalt ions dissolved in it (`c50cbcd2`), one Co²⁺ among four oxygens (`02d27601`), and the deep blue swatch (`ab3382a7`). The cited sentence and the links to Figs. 18 and 19 sit beside it from 1024 px. Both new facts are in the figure's `data-facts`.
- **D3, fixed.** Fig. 4's eleven line pictograms are now drawn objects at the photographs' size (96 px, on the same sunk ground): each has a white body, cobalt and turquoise painting, shading and a cast shadow. Each is marked "drawn", and the credit says they follow no one piece. No unused picture of these objects exists in `img/`, and a picture already shown elsewhere cannot be shown twice, so the V&A martaban stays in Figs. 21 and 45. From 1200 px the palace shelf (2) and the 1905 shelf (3) share one row, and the homes shelf runs in seven columns, so the 620 × 230 px blank and the homes shelf's 500 px gap are gone. One cell of the second homes row stays empty (13 objects in 7 columns).
- **D4, fixed in part.** The floating madder hatch square in Fig. 3's "before" section now sits under the paint label, with the words "which gum: differs". The "ground coat" label moved down to make room. The phone key says the same. The legend wrap at 360 px is D26, the lead's.
- **D5, fixed.** Fig. 6's fuller's earth card now says what the earth is: a non-plastic clay that, unlike bentonite, does not swell, because it holds calcium where bentonite holds sodium (Indian Bureau of Mines, `d1a6fcf9`). The maida sentence follows it.
- **D6, fixed.** Fig. 15 draws the unfired cobalt paste black in `--dye-cobalt-oxide-black`, and its legend reads "cobalt tetraoxide is a black solid". The hatch pattern, the description and the script's status line change with it, and `399af8a9` (ATSDR) joins its facts. Fig. 27 made the same claim ("the sources give no colour for the unfired paste"), so its unfired band is now black too.
- **D7, fixed in part.** Fig. 13's viewBox now starts just above the mould (`24 96 284 168`, from `24 30 284 234`). The rolling pin, the drying sun, the koochi and the regmaal were moved into the band above the mould or over the tipped shell, so nothing is lost and about 30 units of blank remain where 110 were. The legend swatches are D26, the lead's.
- **D8, not fixed.** Figs. 18, 20 and 23 still rest on CAMEO and on Wikipedia's "Chromium(III) oxide". No held fact gives these colours or compounds from PubChem, ATSDR or a journal. I tried the gates' reader: PubChem refuses it (a browser check), PubChem's JSON is refused by content type, ATSDR's chromium profile is too large (19 MB against a 16 MB cap) and its manganese profile timed out. Wanted, from a readable official or journal source: the colours of chromium(III) oxide, manganese dioxide, iron(III) oxide, cadmium sulfide and copper(II) oxide, and the hazards of vermilion, red lead and zinc oxide.
- **D9, fixed.**
  - Fig. 27: from 1200 px a second drawing sets the two tickets side by side (viewBox 664 × 130), filling the panel; the phone keeps them stacked.
  - Fig. 29: the "572 °C, the quartz step" label now sits above its line at the right, clear of the 500 °C gridline.
  - Fig. 31: Techno File is gone. I proposed one fact from Shepard alone, and it was published (`54a19232`): steam trapped by too rapid firing shatters pottery, so thorough drying is essential. It replaces `f90a3953`, whose quotes included Techno File, in the figure's dek, labels, table and facts. The title now states Shepard's claim. The gauge drawing stays.
- **D10, fixed.**
  - The "A palette with addresses" passage no longer retells Fig. 33. Its prose is now Hendley's judgement that the materials lay within easy reach (`cd68cf8e`, formerly the dek).
  - Hendley's Khetri sentence is the dek, and the 1895 Handbook, the Journal of Indian Art and the saind sentences sit in the figure's caption, beside the map that draws them.
  - Fig. 34's bar labels read "cobalt 28%" and "arsenic 44%", with "by weight" in the heading, so they fit their segments at 360.
  - The legend swatches are D26.
- **D11, fixed in part.**
  - Fig. 38's grey tape strips are gone from every sheet, and its four "a word, and no plant" entries are designed cards. Each card has a "No plant named" kicker, the word in display type and the sources' words.
  - Saaji's card names the review's plants in words, under "From a review of the halophytes of hot arid rangelands, not a Jaipur source".
  - Not done: drawing those halophytes, since no held source describes their form, and the banyan's botanical name, since no held fact gives one.
- **D12, fixed.**
  - Fig. 39 is gone. The khejri sentence and its "sources differ" note on the counts stay in the prose of "Wood for the fire".
  - The figure's dek, the baseline study's firewood hazard (`c544956c`), joins the Moir paragraph.
  - Quiz question 10 (khejri density) is dropped and the quiz renumbered to 11, with its table and count.
  - The differ board's khejri card is dropped: 26 cards, "Land and kin" 1.
  - Fig. 41's leaching section is unchanged.
- **D13, fixed.**
  - Fig. 43 is now a wide figure, with a second drawing from 1200 px whose ruler runs the panel's width. Bremner's Multan photograph moved to the margin of the passage above it, which held no picture.
  - The V&A Jaipur vase and Delhi water bottle now sit under Fig. 48's 1905 catalogue, beside Fig. 47's register, filling that column. The register names the Delhi potters, and the vase is a School-era Jaipur piece. They still follow Fig. 46 directly.
  - Fig. 45: niches 3 and 4 swapped places (Rambagh third, the tilework fourth) and were renumbered, table included. Each row now pairs pieces of like height, which removes the blank under the Rambagh niche.
  - At 360: Fig. 48's "20 in" is set on two lines, and Fig. 43's hypothesis box is widened to its words.
- **D14, fixed.** Fig. 56's mean scores now sit beside their markers on the row's own line, not above it, so "3.71" and "3.65" no longer meet. Both the phone and wide drawings changed. Fig. 55's four stacked leader labels are 18 to 19 units apart, where they were 14, and the day's-pay block moved down 16. The legend swatches are D26.
- **D15, fixed in part.** No held source better than CAMEO states the cadmium yellow or zinc oxide hazards. The baseline study's cadmium sentence names a different harm. So Fig. 63 keeps them, plainly attributed: the rows read "CAMEO's record", the description says so, and a caption names CAMEO, the Museum of Fine Arts, Boston's encyclopedia. In Fig. 60 each pair of dumbbell values is set outward, away from its partner, so "50% 64.28%" and the rest no longer crowd. The legend swatches are D26.
- **D16, fixed in part.**
  - Fig. 69's tree is a three-column grid from 1200 px. Kripal Singh Shekhawat's two short lines and Ramnarayan Prajapati's deep line share the first row, and the Leela Bordia note and the Jamna Prasad and Sawan Singh tree fill the two columns under the short lines. The connectors are kept.
  - The pair of Figs. 66 and 67 is now 1 : 2, so the dot grids get the wider column and the two figures come out near the same height.
  - Fig. 70's labels sit higher, and the pins lower, so "Garima" clears its stem.
  - Fig. 67's dashed "no answer" dots are ink-2 at 1.2 px, so they read in dark.
  - Fig. 68: the duplicate Shilp Guru fact `b6b3fc98`, which quoted Wikipedia, is dropped for the Deccan Herald's `13e88898`. The register names ICAF, DAG and the Deccan Herald, not Wikipedia, and "15 February, in Jaipur" (Wikipedia's alone) is gone.
  - Still open: the birth year 1922 rests on `12ac7cb5`, whose quotes include Wikipedia's beside ICAF's and DAG's, so Wikipedia stays in the source list. A cleaner ICAF and DAG fact was refused by the novelty gate as already held.
- **D17, fixed.**
  - The kin chapter's line of four text links is now three kin cards at the chapter's end. Nizamabad has a swatch of its smoked black with its silver inlay, and Khurja one of Jaipur's white body with its cobalt. Sanganeri and Pokaran share one card, as one sentence ties them. Each card has its tie as a kicker, the page link, and one cited sentence: `f12eb825`, `58828d4d` (moved out of Fig. 74, whose grid still draws it), and the RUDA sentence `058d7bce` (moved from its own passage).
  - "The same science, in Nizamabad's monograph" lists six ideas both pages name: quartz, glass, zinc, an oxide made in the fire, the bhatti and the surahi. Each has Nizamabad's cited sentence (`bcd07913`, `fb2d41a3`, `2f9e0e27`, `b88239b9`, `abb5d206`, `979c8fb3`), its word set bold, and the figure here that draws Jaipur's side.
  - Only Nizamabad is held through `--with`, so no other monograph is counted.
- **D18, fixed in part.**
  - The reading chapter opens its tools with "How to read this page", as Ajrakh does: a demonstrated two-source sentence (`a994d92a`) on the turmeric rule, keys a to d for the numerals, the quote, the locator and the grade, and links to the source list and to "Cite this monograph".
  - The khejri question is gone (D12).
  - No language switch was added: no reviewed native-script name exists.
- **D19, fixed.**
  - The two unpainted soap cases are their own drawer, "Soap cases, unpainted", with a note: their field records call them plain grey-white and unpainted, with no oxide painted on them.
  - The wall-hooks drawer has a note: two knobs are cobalt, and the mushroom, the bird and the houses are painted in other colours, their field records describing each by its look alone. The records say nothing more on why they belong.
  - The grid evens out: twelve drawers, with the hand-shaped stands in a full row of three, the painted soap cases in six, and the half-width drawers in pairs. The title reads "twelve drawers".
- **D20, fixed.** The differ board's range-chart hatch is 1.8 px at full opacity, where it was 1.25 px at 85 per cent, so it reads on the dark panel. Its labels carry the raised halo.
- **D28, fixed** as above: Fig. 4 (D3), Fig. 27 (D9), Figs. 43, 45 and 48 (D13), and Figs. 67 and 69 (D16).
- **D26, not touched.** The lead owns legend swatch placement. No legend was restyled; Fig. 15's legend changed only its words and fill.

## Facts

- **Published this lane:** `54a19232` (Shepard: steam trapped by too rapid firing shatters pottery).
- **Refused:** an ICAF and DAG life-dates fact for Shekhawat (novelty).
- **Newly cited here:** `d1a6fcf9`, `02d27601` and `c50cbcd2` (drawn), `c544956c` (moved), `f12eb825`, `bcd07913`, `fb2d41a3`, `2f9e0e27`, `b88239b9`, `abb5d206`, `979c8fb3` and `a994d92a`.
- **Dropped:** `f90a3953`, `b6b3fc98`, `f7185cc9`, `0a2645de`; `281edf42` from the quiz and the board.
- **Still wanted for D8:** PubChem, ATSDR or journal statements of the colours and hazards listed above.

## Where it still falls short

- **Unseen.** Nothing was rendered here (no local browser). The 1440 layouts of Figs. 4, 13, 27, 43, 45, 47–48, 66–69, 38 and the kin and field chapters are reasoned from the CSS, and the next CI render must confirm them.
- **D8.** CAMEO and Wikipedia still carry part of the colour chemistry.
- **Fig. 4.** Its objects are drawn, not photographed.
- **Fig. 68.** Its birth year still carries a Wikipedia quote.

## Spend

About 30 minutes of the machine clock (04:34 to 05:20) and about 400,000 tokens.
