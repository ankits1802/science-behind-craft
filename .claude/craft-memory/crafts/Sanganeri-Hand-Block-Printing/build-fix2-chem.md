# Fix lane: chem2 (round 2 defects in the answer and the chemistry)

Lane `chem2`, branch `craft-lane/sng-fix2-chem`, from `deploy/craft/Sanganeri-Hand-Block-Printing` at `c26a765f`. Files: `chapters/01-answer.html`, `chapters/05-chemistry.html`, `figures/fig-one-bath.js`, `figures/fig-green-layers.js`. Nothing in `img/` changed.

Stitch passes with the six kin crafts: 833 cited sentences (878 before), 124 sources (127), 81 numbered figures (82). `node --check` passes on every figure script. The four redrawn drawings were rasterised in scratch with `sharp` (light, and Fig. 23 dark) and looked at; nothing was seen in a browser.

## Defects, by number (review chapter NN = file NN-1)

- **D2.** Crookes's mordant sentence (ff9ecd6b) stays as the answer's first sentence. The chemistry now opens on its own question, why cotton needs a mordant at all: 0041db53, 6a93b391, e21e8809. 8021a8c8 and 0b36a8d4 left the lede (both retold the masthead's 0b36a8d4).
- **D3.** Fig. 1's "Why each colour" is now one cited line per colour beside its drawing, each with its link: red d82d1fca → Figs. 26 and 27; black 7f178718 → Fig. 20; white e618526a → Fig. 30. Crookes's dung, the hydroxyl radicals, the wetting and the colour shift are told only in Figs. 26 and 30. d82d1fca, 7f178718 and e618526a left Figs. 26, 20 and 30, so each is still told once. The answer map loses its red, black and tapai lines, which the rows now link; the caption loses its typed "Chapter 5".
- **D4.** Fig. 1's drawing labels are 13 px (text-label through the fit factor). The insets moved 12 units apart so "one sprig, drawn larger" fits between them, and the script hides the front labels a little earlier.
- **D6 (Fig. 22) and D15.**
  - Fig. 22 is redrawn on the traced buti: three pieces of harda-cream cotton, the black already struck, the cups as clear begar (dashed edges), then speckled with geru, then red on the bath's tinge.
  - Fig. 29 (dhawai): the two hearts are now two cloths out of the bath with the traced buti. Without dhawai the cups carry pale patches and the ground stained blotches; with it, an even red.
  - Fig. 33 (green): the ellipses are now a length of the border, as in Fig. 67: indigo all over, dabu over the middle stripe (with cracks while it lies), yellow over the rest, so the outer bands go green and the stripe stays blue. Its status text and table speak of bands and stripe.
  - I first folded Fig. 22 into Fig. 23 (its states are Fig. 23's steps 2 and 4). I kept it because `15-differ.html` links `#fig-invisible-alum` and the stitch refuses a link to a missing figure.
- **D12.** The guar paragraph and the guar pod plate are cut from the chemistry. One line links to Fig. 13 for the gum and why the trade calls a print natural.
- **D14.**
  - The geru sentence is re-cited. fb309445 (Hohle Fels and Wikipedia's "Ochre") is gone from the page. Fig. 22's dek is 15efec41, the npj Heritage Science study of a Jaipuri workshop's geru.
  - Alizarin (a0ddd4f9, Fig. 24's dek and Fig. 26's facts): every word is in NIST's quotes ("Alizarin - Formula: C14H8O4"; "1,2-Dihydroxyanthraquinone"). The fact also lists two Wikipedia "Alizarin" quotes. For the lead.
  - Purpurin (bf2a22d2 GI and a33a4729): every word is in NIST's quote ("1,2,4-Trihydroxyanthraquinone"). a33a4729 also lists Wikipedia "Purpurin (dye)" and "Alizarin". For the lead.
  - No other fact holds either compound without Wikipedia (round 1 found the gates refuse a NIST-only restatement as not novel).
- **D16.**
  - Fig. 20: the side keeps the toolbar, swatch and harda plate; its four notes run below the drawing in two columns.
  - Fig. 29: the drawing is larger (two cloths), and the side drops the GI sentence that chapter 04 tells (bcec349f).
  - Fig. 34: the side drops two sentences chapter 04 tells (35a58e7c, e8fd65b4) and the rating sentence, which is now the dek. It links Fig. 17 for the five people.
  - Fig. 28: the two pictures sit in columns proportional to their shapes, 1.333 : 0.725, so both stand at one height from 640 px.
  - Fig. 23 is now an even split, and its side lost two retold sentences.
- **D17.** In Fig. 23 each block gets wood grain, and the rekh's inked face a rim in ink-2 (light in dark mode), so the syahi face reads on the navy panel. The tonbri is a filled vessel with its liquor, bags, stand and fire. The block body is `var(--dye-sng-wood, var(--raised))`.
- **D47 in these chapters.**
  - Cut: 4ca4088b and cc912cde (Jain and Hada only).
  - 690a9cf7 now says only what the IISJOA paper says.
  - Fig. 21's dek now says only the GI's clause (37a66d9a, "a fermented solution of iron with jaggery and gum"). Its desc and table no longer credit the GI with the fortnight.
  - Still resting on the web alone, with no GI or paper holding the same:
    - the fortnight (37a66d9a, Jain and Hada);
    - Gaatha's 8 to 12 days (bd12e979) and 8 to 10 days in the sun (631e3ec3);
    - the geru in begar (aec30ec0, in Fig. 1's first state and Fig. 22's data).
  - I read the GI application with `read_source` for "geru" and "days": it states neither. Nothing proposed.

## Also cut, because another chapter tells the same fact (searched by fact id, and by quote where obvious)

- Fig. 19's nine stage sentences (chapters 02 and 04 tell each). The rows keep the drawing, the stage name and one line of what it leaves; the dek is c6241627, and the caption links Fig. 14.
- 3262298b and 9c6eb171 before Fig. 20 (the GI's order of work, and the Met's iron acetate, told in Fig. 35).
- Fig. 20's dek c7d060e8 (the answer's lede); now 10de71ed.
- 74729582 and cc7485df in Fig. 23 (chapter 03, and the answer's lede by the same Met quote).
- Fig. 33's dek c433c075 (chapter 04); now a7007cbb.
- Fig. 36, today's fix, whole: its dek and three notes retold chapter 04 (35da3bc4, dfb1a1a4, 050c9715). Its own reading, the wastewater's pH (049cada8), is now a sentence before Fig. 37.
- Fig. 37's two drawer sentences (b45637e8 repeats Fig. 31's indigo plant; 9a328631 repeats chapter 04).

## Left for the lead

- Add `--dye-sng-wood` to `kv-page-tokens` for the block body. Its fact is 7122c93b, shisham heartwood "golden to dark brown"; the blocks are shisham, gurjan, mango, teak and ardu (e56fb467). Until then the body falls back to `--raised`.
- Drop the Wikipedia quotes from a0ddd4f9 and a33a4729 (D14).
- `img/guar-cluster-bean-pods-*` is now shown nowhere on the page.
- Repeats that stay because the other telling is in a later lane's chapter:
  - chapter 10 retells 6a93b391, 997943d7, a207a83e, b26fd5c7, 28fcd8a6 and be5c6c47;
  - chapters 11 and 12 retell 40cb8eb2, 37a66d9a, bd12e979, 631e3ec3 and 76c28e36;
  - chapter 03 retells aec30ec0 after the answer.
  - Fig. 30's dek 8554c29f repeats the masthead lede.

## Still short, said plainly

- The chemistry is shorter by one figure, the guar block and about 25 sentences: my estimate is 4,000 to 5,000 px less at 360, so about 42,000 px. It is still the longest chapter. Fig. 32 (dabu cracks) and Fig. 37 (cabinet) were the next candidates to fold, but three chapters link Fig. 32, and round 1 asked for Fig. 37's photographs.
- Fig. 33 is now plain bands; it shows the layering, not a motif.
- The wood colour waits on the lead's token.
- No 3D or balanced equation was added; none is published.

## Facts

- Newly cited here (all published): 15efec41, c6241627 (as a dek), 10de71ed (as a dek), a7007cbb (as a dek), c232584e (as a dek), e618526a (in Fig. 1).
- Proposed: none.
- Waiting: none.

## Tokens and minutes

17:54 to about 18:20 by the machine's clock, about 30 minutes. About 260,000 tokens in context at the end (an estimate; the harness does not report it to the lane).
