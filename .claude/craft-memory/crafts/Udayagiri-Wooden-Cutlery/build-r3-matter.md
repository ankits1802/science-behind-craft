# Fix lane "matter", review round 2: chapters 3, 4, 5 and 8

Branch `craft-lane/uday-r3-matter`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 99c711b5, 2026-12-05.

**Files:**
- `chapters/03-woods.html`, `04-cells.html`, `05-water.html`, `08-surface.html`;
- `figures/fig-water-calendar.js`, `fig-surface-raise.js`, `fig-surface-kitchen.js`;
- `img/credits.json`, the three *Erythroxylum* micrographs (500 and 960, relabelled), and the new `carissa-spinarum-wood-specimen` (500 and 960).

**Checks:**
- The stitch passes with `--fetch --strict` and the five kin crafts: 603 cited sentences, 113 sources, 66 numbered figures, 25 scripts.
- `node --check` passes on all the lane's scripts.
- In the four chapters: no comments, no raw `<` in text, no hex colours; braces, `div`, `p`, `span` and `a` all balanced.
- Rasterised at 328 px with sharp and read:
  - Fig. 19's ring;
  - Fig. 34's drawing;
  - the three micrographs with their new labels (also at 640).
- No browser was run. The 1440 balance of Figs. 14, 31, 32 and 33 and of the two openers is estimated from the round-2 screenshots, not seen.

## Defects, by number

- **D8, more candidate woods.**
  - **Found:** a reference board of *Carissa spinarum* wood from the CIRAD wood collection (Commons, public domain, from Gallica), cropped below its stamp. It is now the third specimen in Fig. 8, beside the carvers' block and devadari's heartwood. It is grey streaked with orange-brown, which matches Gamble's description in the same figure.
  - **Searched again, with nothing usable:**
    - *Wrightia tinctoria* wood: Commons, Openverse, a scholarly search, and the CC BY Zenodo review of South Indian handicraft woods, whose only image is of statues. CIRAD holds only other *Wrightia* species.
    - *Gardenia* wood: Commons and Openverse. CIRAD holds only other Rubiaceae.
    - Neem wood: Commons and Openverse.
      - *Azadirachta indica* on Commons has bark and trunks, but no wood, timber, log or plank. The "neem wood" hits are a temple idol and toys.
      - The CC BY neem papers held by the page (BioResources 2019, Akpan) have no specimen photographs.
  - InsideWood was not used.
  - Fig. 8 now says it in one line: "No open-licence photograph of the wood of Wrightia tinctoria, of the Gardenias or of neem was found; Gamble's words for them are below."
- **D9.** In Fig. 9, devadari and palabarki's dashed box now stands outside the arrow's frame, in the column headed "Off the arrow", above neem. The frame is headed "Placed by the sources, softer to harder" and holds only nardi, bikki and kaldi.
- **D10.** The list of woods is told once, in Fig. 2's lead.
  - Fig. 7's dek now reads "The GI application lists the carvers' woods without botanical names…" (still `ce3b3769`).
  - Fig. 9's board is no longer "the five woods": it is a ranking, with the two unranked woods and neem off the arrow.
- **D11, the micrograph tags.**
  - **Painted out:** the article's letter tags, their arrows, the panel letters and the scale-bar lettering, from all three sections. A neighbour-averaging fill was used, and `credits.json` records the change.
  - **The page's own labels, 12 px:** HTML boxes on leaders, for the features the text names.
    - Cross-section: vessel, tylosis, dry gum, radial group.
    - Radial face: fibres, ray, vessel.
    - Tangential face: vessel, fibres, ray, tylosis.
  - **Scale bars:** each 0.1 mm bar is redrawn at its measured length (65, 68 and 80 px at 960) with a 12 px label.
  - **Placement:** the labels sit over the painted patches. Where no label sits, the patch shows as a faint blur.
- **D12, Fig. 19: the fallback.**
  - **What was tried.** No shrinkage per per cent of moisture is held for the carvers' woods, and none in the Wood Handbook's held facts (`6191fa2d` gives only the ratio of the directions). I proposed the Handbook's linear rule (equation 4-9, with a fibre saturation point of 30 per cent) as `uday-r3-matter-001`. NOVELTY refused it as "too general to teach a reader anything about this craft".
  - **So the moisture bars are the figure.** The title is now "The wood's year…". The spoon is a small key in the centre, labelled "drawn the same each month".
  - **The note says it plainly:** no source held gives how much the carvers' woods shrink or swell per per cent of moisture, so no change in the spoon's size is drawn. No dimension is invented.
- **D13, Fig. 14's blank stretch.**
  - **Cut:** the district's jute card (`0278093a`). It repeated Fig. 18's lead (`395886b4`).
  - **Merged:** the GI and telephone-interview cards into one, "The other accounts, after the rest", each paragraph keeping its `data-k` light.
  - **Expected:** a gap of about 90 to 110 px, down from 260. The district lane stays in the drawing, and the script's spoken line no longer retells the jute.
- **D19, Fig. 31's blank stretch.**
  - **Cut** from the side: "What each pass changes" (`016a0691`) and "Too much paper, too little file" (`c7b86c6b`). These are the report's model and defect list, which D42 counts among the proposals.
  - **Moved** to Fig. 32: the paper-machine sentence (`8520fb63`), which is about raised fibres.
  - **Expected:** the side now runs about level with the spoon and lenses at 1440.
- **D20, Fig. 32.**
  - **Cut:** the Bornean bars, their legend, the Kempili and Ubar card (`a61229b4`), the ASTM sentence (`743bfb28`), the note, the "Bored" button and its script line.
  - **The side now holds** the carvers' own case:
    - the paper machine takes off raised fibres (`8520fb63`);
    - the report says "raised grain" is the machinists' term, not to replace the artisans' own (`897eb7ea`, newly cited);
    - the legend for the dashed planed surface.
  - **Title:** "Water and the cut surface: wetting raises crushed grain, and sanding takes it off".
- **D21 and D42, Fig. 33.** The four paragraphs "Oils and paints not yet recorded" are cut:
  - `05082276`, the coconut oil's form not recorded;
  - `58e9e445`, the coconut-oil study;
  - `06ed85a8`, the neem-oil warning;
  - `8e9642e7`, the pigments.

  The "Bare against oiled" card moved under the drawing, so the two columns stay level.
- **D22.** The 98 per cent is told once, in the card "Wood, after 12 hours" (`c9f67f3b`). The drawing's tag now reads "far fewer recovered", and the desc and the script's spoken line drop the number.
- **D39, credits.**
  - **The film still** in Fig. 8 has the one-line credit "Still: the Centre's 2026 workshop film, IIT Kharagpur".
  - **The fork photograph** opening chapter 8 has "Photograph: the Centre, IIT Kharagpur, 2026; piece by Smt. Shaik Rahimummisa". The maker moved from the caption to the credit.
  - **The paper's six-author credit** is now one short linked line, "Sundharamoorthy and others, Pharmacognosy Research, 2023, CC BY 4.0", in three places:
    - the end grain;
    - the heartwood pieces;
    - once for all three micrographs.

  The Pictures list keeps every full credit.
- **D40, the openers.** In chapters 4 and 8 the opener's photograph moved from the margin into the main column, under the lede, with its caption beside it from 640 px: the end grain (220 px square) and the fork handle (356 px). The margin keeps only the notes.
- **D42, the boxes.**
  - **Removed:** chapter 5's "Open questions: the soak and the drying" and chapter 8's "Open questions: a spoon at the table". Their CSS went with them.
  - **Left:** one uncited sentence in each chapter's last prose spread, linking `#not-measured` ("What nobody has measured"). That id does not exist until the people lane lands chapter 14's card. The link is a plain anchor, not a figure reference, so the stitch does not check it.

## For the lead and the people lane

- **Box facts now uncited:**
  - chapter 5: `e4ae4f60`, `0988f5e7`, `675575d9`, `fb603e0d`, `3018e8ff`;
  - chapter 8: `c9715ada`, `55cf4b18`, `6fc1cb00`, `d33ff90c`, `a86ff01d`.
- **Fig. 33's cut proposals:** `05082276`, `58e9e445`, `06ed85a8`, `8e9642e7`. They were inside the figure, not in the box, so the people lane may want one of them in the card's chapter 8 row.
- **Also uncited:** `016a0691`, `c7b86c6b`, `a61229b4`, `743bfb28` and `0278093a` (a duplicate of `395886b4`).
- **`pictures.md`.**
  - New: `carissa-spinarum-wood-specimen`.
  - Changed: the three *Erythroxylum* micrographs, with their tags painted out.
- **Weight.**
  - The Carissa board adds about 17 KB at 500 and 103 KB at 960, both lazy.
  - The re-encoded micrographs are about 20 KB lighter at 960 and level at 500.
  - The net is about +100 KB on a full scroll, against D41's page-wide overrun.
- **Proposal refused:** `uday-r3-matter-001`, the Wood Handbook's linear shrinkage rule, on NOVELTY ("too general"). If the lead can get a craft-tied shrinkage fact published, Fig. 19's spoon could then change by month.

## Where these chapters still fall short

- No photograph of the wood of *Wrightia*, the Gardenias or neem exists in an open licence that was found. Agra photographs all its stones.
- Fig. 19's spoon is a fixed key, not a changing spoon, because no shrinkage rule is held.
- The painted-out tag patches show as faint blurs where no label covers them.
- Not seen in a browser:
  - the 1440 balance of Figs. 14, 31, 32 and 33;
  - the two moved openers;
  - Fig. 8's three-across specimens.

## Tokens and minutes

About 32 minutes (10:29 to 11:01 local, 5 December 2026). About 300k tokens of context, roughly 60k of them screenshots and rasters, and about 45k output tokens (estimate). Opus, one lane, no subagents.

KalaVigyan calls:
- one `read_source` and one quote check of the Wood Handbook's chapter 4;
- one `propose_facts` and one `get_proposal` (refused);
- five `search_sources`.

Commons API queries for CIRAD xylarium specimens, done slowly after a rate limit.
