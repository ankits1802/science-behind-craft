# Fix lane r3-body: review round 3, chapters 01 to 07 and 09 to 12

Branch `craft-lane/bp-r3-body`, from `deploy/craft/Blue-Pottery-Of-Jaipur` at 0db2d6f1. Chapters: `01-answer`, `02-pot`, `03-dough`, `04-making`, `05-colour`, `06-fire`, `07-why-jaipur`, `09-history`, `10-market`, `11-health`, `12-what-if`. Figure numbers are round 3's.

Stitch passes (`--with Nizamabad-Black-Pottery`): 430 cited sentences, 94 sources (106 in round 3), 75 numbered figures. `node --check` passes on every script touched. No browser was run; nothing here is measured on a render.

## Defects, by number

- **D2 (Fig. 1).** Fixed in part. A line under both columns now gives the reason, from a held journal fact: most glaze colours come from metal ions dissolved in the glassy matrix, with copper and cobalt the principal ions in the Ilkhanid glazes studied (c50cbcd2). It links to Fig. 19, where the cobalt ion is drawn, and to Fig. 18. No equation is drawn, because no fact gives one. Under reduced motion the control is now hidden: both states are already drawn side by side, so it had no job. With motion on, the plate still plays, with its one Pause, as the player rule asks. The same sentence is also Fig. 19's first panel caption. The reviewer asked for this line in Fig. 1, so it is now told twice, once in each place.
- **D1, as it touches Figs. 1, 3, 11 and 18.** Fixed for cobalt. I proposed a fact from ATSDR's Toxicological Profile for Cobalt, Table 4-2 (399af8a9): cobalt tetraoxide black, cobalt(II) oxide grey. The gates published it in this session. It replaces Wikipedia's "Cobalt(II,III) oxide" (99edc42b) for the paste's black in all four figures, and Figs. 1 and 18 name ATSDR in their notes. Copper oxide's brownish-black still rests on CAMEO (f48a60ce). Run stitch with `--fetch`: `citations.json` is not committed here.
- **D3 (Fig. 3).** Fixed. Below 640 px each panel numbers its four layers 1 to 4 at the leaders. A key under the drawing names them, so no label runs into the next or past the edge. From 640 px the full labels show as before. Legend: the frame's D26 fix applies, and the chapter has no rule of its own on it.
- **D4 (Fig. 4).**
  - The blank right third is fixed. From 768 px the source buttons sit above the shelves, and the shelves take the whole panel.
  - The Albert Hall credit is now caption size, as the field credit is.
  - The paragraph after the figure no longer retells the GI's list or the other two lists (948ff840, 2ac1c746, e03f8fc0). The figure still draws them. Only NIFT's sentence on domestic demand remains.
  - **Not fixed:** 11 objects are still line pictograms. This lane may not write `img/`, and no unused picture shows a tile, fountain, menu-holder, martaban, flower vase, tea pot, button, lamp shade, tray or jewellery box. The pictures lane needs slots for them.
- **D5 (Figs. 6 and 9).**
  - Fig. 6: from 1024 px the figure is a grid. The scoops sit on the left with the controls, key and legend under them, and the material cards fill the right, so the blank under the scoops is filled.
  - Fig. 9 no longer draws on Wikipedia's "Fritware" (5cc01e35 removed from its facts). Mason and Gonnella and the Ilkhanid study carry it.
- **D6 (Figs. 15 and 17).** Fig. 15's legend is one entry, so the frame's D26 fix covers it. Fig. 17 (D28): from 1200 px the day strip takes three fifths of the panel, with its toggle, legend and table beside it.
- **D7.**
  - Fig. 19 now rests on c50cbcd2, 02d27601 and f9538052 (the Ilkhanid paper and the Co2+ speciation study). Panel 2 draws tetrahedral Co2+, the efficient colouring form, beside a cobalt-blue swatch. The Techno File reading (yellow absorbed, pink in six-fold) is gone, and with it the six-oxygen toggle and the figure's script. Panel 3, Wikipedia's 0.025 to 0.1 per cent, is gone.
  - Fig. 22's dek is now the held fact that borax lowers the melting point (76a21c5a), moved from the prose before it, in place of Digitalfire's frit sentence.
  - Fig. 23 no longer cites Wikipedia's "Sindoor" (e7b476c2).
  - Fig. 25 no longer cites Digitalfire's glaze thickness (f64dffb8). The thick coat is matte, as D'Source says, and the crack and bare patch are gone.
  - **Not fixed:** Fig. 23's red lead and vermilion still rest on CAMEO (627a5973, 25ebc148, a2b55e05, c0915c78), as do Figs. 18, 20 and 24 in part. No held fact from a better source names those pigments.
- **D8 (Fig. 20).** Fixed. In the full table each symbol sits 3 units higher and its role bar 0.6 lower, leaving a clear gap. The phone table already had about 6 px. A symbol on a hatched cell (Hg) now has a halo in `--raised`.
- **D9 and D24 (Figs. 29, 30 and 31).**
  - Fig. 30 now rests on Shepard alone for the step (9d68830f): sharp, at about 572 °C, a 2 per cent volume change that may shatter a piece on cooling. Gone are the Young's modulus paper and Digitalfire (7a6778e6), Wikipedia's "Quartz inversion" (b92be4ee) and Wikipedia's "Quartz" (984c0242). With them go the 500 to 600 °C zone and the 870 °C line.
  - Shepard's sentence moved from the prose before Fig. 30 into its dek, so it is told once. The strain marks now flash as the slider crosses 572 °C, not across a zone no held source gives.
  - Fig. 29 marks 572 °C after Shepard, in place of 573 °C after Wikipedia. Its label "4–5 h, no temperature" moves above its box, clear of the axis's zero.
  - Fig. 31 no longer cites Digitalfire's water smoking (431721a6) or "Firing: what happens" (aad73272), and loses the "a thousand times" label. It rests on f90a3953 (Shepard, with Techno File beside him in the same fact) and Shepard's water smoking (38f651d1). Its note no longer points to another figure.
- **D10.** Fixed.
  - The ore's names are told once, in Fig. 34. The prose under "An ore named for Jaipur" now gives only the mine and the trade: Babai, how the ore was crushed and panned, and how it was pounded and exported.
  - Middleton's and Gill's sentences go. The *sehta* and enamel clauses are cut from the prose, and the enamel line is cut from Fig. 34's Britannica entry.
  - The IMD paragraph after Fig. 35 is cut. Its rain and heat are what the roof draws. Its one new fact, humidity lowest in April and highest in August, is now a caption in Fig. 35.
- **D13 (Figs. 42 and 46).**
  - Fig. 42's six line-icon niches are gone. The numbered photographs are now drawn as arched niches in CSS, a raised card with an arched top.
  - Niche 4 no longer cites Wikipedia's "Blue pottery of Jaipur" (d5e77abe). The statement of case's blue-tiled fountains are already told in the pot chapter, so the niche keeps its photograph and caption, and its table row credits the statement of case.
  - Fig. 46's "1850" is centred on its tick, so it no longer runs into "1900".
  - Round 2's remaining items:
    - the Albert Hall flasks stack one to a row below 640 px and sit three across from 640 px;
    - Bremner's Multan photograph now sits beside Fig. 40, three fifths to two fifths from 1200 px, so it no longer stands alone in the column with the margin blank beside it.
- **D14 (Figs. 47, 48 and 53).**
  - Fig. 48's ring is larger (r 84), and "authorised users" sits in a 42-unit band with 16 units between its lines.
  - The "other areas and countries" label moves up clear of the ring, and the infringement arrows stop at its edge.
  - Fig. 47: from 1200 px the ruler fills the left half and its key, legend and notes the right.
  - Fig. 53: from 1200 px a second drawing sets its three sections (income, debt, problems) side by side across the panel, about 1000 by 214. The phone drawing is unchanged.
- **D15 (Figs. 60 and 61).**
  - Legends: the frame's D26 fix. No chapter rule overrides it.
  - Fig. 61 no longer cites Wikipedia's "Cobalt(II,III) oxide". Its black heap and blue tile are gone, and the title no longer says which oxide colours pottery.
  - A bracket now joins the two oxides, cobalt(II) oxide in Group 2B and cobalt(II,III) oxide in Group 3. A note cites the CBSE manual and the statement of case: both say only "cobalt oxide", and no source says which. That note replaces the line that only pointed.
  - Fig. 61 now draws cobalt(II,III) oxide in `--dye-cobalt-oxide-black` and labels both oxides with ATSDR's colours (399af8a9). It names black in its legend. Grey has no material token, so it is given in words.
  - **Not fixed:** Fig. 60 still cites CAMEO's cadmium yellow and zinc oxide.
- **D26.** No chapter of mine sets its own layout on `.fig-legend`; the legends take the frame's flow. Fig. 3's in-drawing labels are fixed as D3.
- **D28.** Figs. 4, 6, 17, 47 and 53 as above. Fig. 66 belongs to another lane.
- **D29.**
  - Fig. 16: the list "pictured elsewhere" is now "The workshop's other tools, and the work each does". Each of the five entries gives the tool's work from the figure's facts, with no figure pointer.
  - Fig. 39, leg 6: its pointer to Fig. 33 is gone; its cited sentence stays.
  - Fig. 39, leg 10: it now cites the two brothers from Achnera (ac36d1cd). Fig. 41's second telling keeps the names and Churaman's 1866 post, so each place says a different part of the fact.
  - Fig. 61's last line: see D15.
- **Chapter 12 (what-if).** No defects in round 3; it is untouched.

## Sentences

- New:
  - Fig. 1's reason (c50cbcd2);
  - Fig. 30's dek (9d68830f, moved from the prose);
  - Fig. 22's dek (76a21c5a, moved from the prose);
  - Fig. 35's humidity caption (3e2e2c9e, moved from the cut paragraph);
  - Fig. 61's note (3eed6f17 3fe08915);
  - leg 10 of Fig. 39 (ac36d1cd, the brothers' origin) and Fig. 41's second telling (ac36d1cd, the names and 1866).
- Cut: 99edc42b (replaced by 399af8a9), d5e77abe, 7a6778e6, b92be4ee, 42c0da78 with cc232bcf, 5de05845, 303eb3ed, f64dffb8, e7b476c2, 90a028ed, c26ab054, 8ce2c004, 500ed034, 948ff840, 2ac1c746 and e03f8fc0. The last three are still drawn in Fig. 4.

## Short of Ajrakh, plainly

- The chemistry still leans on CAMEO for the pigments' raw colours and hazards (Figs. 18, 20, 23, 24, 60) and on Wikipedia for chromium(III) oxide in Fig. 18. Ajrakh's chemistry rests on PubChem and journals. Until official or journal facts land for each pigment, this stays below Ajrakh's sourcing.
- Fig. 19 lost its interaction and its third panel. It is now two drawn panels, honest but thinner than Ajrakh's reaction players.
- Fig. 4 still draws 11 objects in line.
- Every layout fix (Figs. 6, 17, 47, 53 and 40 with Bremner, and the niches) is unrendered. CI must show it at 1440 and 360.

## Facts still waiting

- None of mine is waiting. Proposal a73acb4f (ATSDR, cobalt oxides' colours) published as 399af8a9 and is used.
- Wanted, not proposed: official or journal facts for:
  - copper(II) oxide's colour (Fig. 1);
  - red lead and vermilion (Fig. 23);
  - cadmium yellow and zinc oxide (Figs. 20, 24, 60);
  - manganese dioxide and chromium(III) oxide (Fig. 18).

  ATSDR's profiles and the NTP monographs are the likely sources.

## Use

About 330,000 tokens of context and about 30 minutes by the clock (03:25 to 03:55), one session, no subagents.
