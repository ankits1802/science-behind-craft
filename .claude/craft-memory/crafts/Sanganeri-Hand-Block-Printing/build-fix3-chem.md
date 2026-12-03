# Fix lane: chem3 (round 3 defects D1, D5 and D6)

Lane `chem3`, branch `craft-lane/sng-fix3-chem`, from `deploy/craft-lane/sng-base` at `e78d5b0c`. Files: `chapters/01-answer.html`, `chapters/04-making.html`, `chapters/05-chemistry.html`, `figures/fig-red-lake.js`; `figures/fig-lake-reaction.js` deleted. Nothing in `img/` changed.

The stitch passes with the six kin crafts: 740 cited sentences (749 before), 117 sources (117), 75 numbered figures (80), 26 figure scripts (27). `node --check` passes on every figure script. The new ring drawing was rasterised in scratch with `sharp` in all four states and looked at; nothing was seen in a browser.

No fact left the page. The page cited 514 fact ids in sentences before this lane and cites the same 514 after; no fact that was only drawn is now neither drawn nor told.

## Defects, by number (review chapter NN = file NN-1)

- **D1.** Fig. 1's left label is now "In the tonbri" (was "In the copper tonbri"), so at 360 it ends about 40 units short of "On the river bed". The drawing's description still names the copper vessel.
- **D5.** The yellow's fixing is told once, in Fig. 34.
  - Fig. 34's "Alum, briefly" now holds the GI's copper vessel and the yellow's fugitiveness (2743f258), then the few minutes and the dark (be5c6c47 with 0c67eab6, whose quote be5c6c47's own quote contains).
  - Fig. 17 keeps the five people. Its alum-vessel drawing and its two sentences (2743f258, 0c67eab6) are gone; a line links Fig. 34. Its table is now the five people. With its second column gone, the figure is one centred column, 640 px at most, so nothing stands blank beside it.
  - Fig. 14's stage 12 card keeps its one sentence, "Fitkari rangai fixes the yellow afterwards with alum, a post-mordant", and its materials are now "Alum, fitkari".
- **D6.** Fig. 26's two models are folded into Fig. 27's cards, and the chapter is cut from about 42,300 to about 29,500 px at 360. Figure by figure:
  - **Figs. 26 and 27 → one figure, id `fig-red-lake`.** It keeps that id because `15-differ.html` links `#fig-red-lake`; Fig. 1 now links it once.
    - The first card carries the "close the ring" switch, now four states: None, 1 and 9, 1 and 2, Both (rests on Both).
      - It is drawn in the cards' own language: numbered oxygens, filled when bound and open when free.
      - The dotted hydrogen bond shows only with no ring closed, since 5b71394d says it must be broken or weakened for a complex.
      - This drawing replaces the old "how to read each card" key, and the key's sentence sits beside it.
    - Fig. 26's sentences moved as follows:
      - 90f34ea2, 5b71394d, bab624f0 and 990c0e7a are the first card's notes.
      - Model A (c4727f5f) opens the "1 and 9" group.
      - Model B (0e3c101d, now naming its five-member ring) opens the "1 and 2" group.
      - 1c6762bc joins the Turkey red NMR row.
    - Fig. 26's "Sources differ" sentence is gone: its two facts are told in their groups, which are the dispute.
    - The table gains the two models' rows.
  - **Fig. 25, the lake in the glass**, is folded into two sentences before the lake figure: 849b7acc (alum, AlK(SO₄)₂, and the lake pigment) and cf3708b6 (Hummel's precipitate, one sentence where there were three). Its four-step player and its script are gone.
  - **Fig. 19, the fibre ledger**, is cut. Its before-the-white rows retold Fig. 23 step by step, and its after-the-white rows retold Figs. 31 to 33. Its one sentence, c6241627 (the red on the alum, the weak stain on the bare ground), is now in Fig. 23's "One bath" note.
  - **Fig. 35, why the black eats the cloth**, is folded into a paragraph after the fortnight pot.
    - Seven sentences became five: 3a88c78f; f31a93bc; 97aeba1b with 6bd8955f (one paper); a0bf1103 with 6401aedc (one Met quote); 1b4d7689.
    - The pH scale and the Met fragment plate are gone.
  - **Fig. 36, the GI's dye cabinet**, is folded into its one sentence (ef5b0ebc), in the closing paragraph with 690a9cf7 and 049cada8. Its eight plant photographs are gone with it. ebe0cb7f is still told on the al card of Fig. 28.
  - **Fig. 28, the red roots** (kept, because the differ chapter links it):
    - each card's colourant list flows on two or three lines instead of five rows;
    - the two plates beside it, Rubia cordifolia and Roxburgh's Oldenlandia, now stand side by side at every width, at one height.
  - **Prose cut because it explains no Sanganer step or is told elsewhere:**
    - the uncited line announcing the chapter's two parts;
    - Ajrakh's kut (76c28e36), told in the kin chapter;
    - the 1881 to 1882 coverlet on a green ground in Fig. 33 (76a314a8), told in the history chapter (4e48eb17, the same object) and in the differ chapter;
    - the pointer line to Fig. 13's gum.
  - **Captions tightened**, every "Inferred" and "not to scale" note kept: Figs. 20, 22, 23, 24, 28, 29, 30 (both), 31, 32, 33 and 34.
  - **Kept whole**, as the brief asks, the figures the review praised: Figs. 20 to 24, the lake formulas (now with Fig. 26 folded in) and Fig. 30.
  - Fig. 33 is now an even split at 1024 px and up, because its side lost a note.

## Length at 360, counted by sentences and figures

- **The estimate.** It counts, at 328 px:
  - each line of text by its type size and measure;
  - each drawing by its viewBox;
  - each plate by its shape;
  - each toolbar by its rows;
  - each closed table, source line and figure frame.

  It gives 41,400 px for the chapter as round 3 reviewed it, against the review's measured 42,300, so it reads about 2 per cent low.
- **The chemistry:** about 41,400 → 28,900 by the estimate, so about **42,300 → 29,500 px** on the review's scale, a cut of about 12,800 px (30 per cent).
- **Still long, said plainly:** that is about 3,000 px above Ajrakh's 26,500. What is left is:
  - the praised figures: Fig. 30 alone is about 5,000 px and the merged lake figure about 5,400;
  - sentences whose facts the page tells nowhere else.

  Cutting further means dropping one of those, which the brief rules out.
- **The making chapter:** about 330 px shorter, from Fig. 17.

## Left for the lead

- **Pictures now shown nowhere on the page**, with their `img/` files and credits untouched:
  - the eight cabinet plants: `butea-monosperma-palas-flowers`, `safflower-flowers`, `harsingar-flowers-in-jar`, `indigofera-tinctoria-neel`, `turmeric-rhizomes`, `pomegranate-fruit-rind`, `morinda-citrifolia-fruit` and `haritaki-fruits`;
  - `met-fragment-30-112-25`;
  - `guar-cluster-bean-pods`, from round 2.

  The field chapter's recipe of fourteen plants may want some of them.
- Figure numbers from Fig. 19 on fall by up to five, so the next review should match figures by title.
- `#fig-lake-formulas`, `#fig-lake-reaction`, `#fig-fibre-ledger`, `#fig-black-eats` and `#fig-dye-cabinet` no longer exist. No other chapter linked them.

## Still short of Ajrakh's chemistry

- It is still about 3,000 px longer at 360, as above.
- It has no balanced equation, because none is published for these reactions. The lake figure says so.

## Facts

- **Cited for the first time:** none. Every sentence cites facts already on the page.
- **New wordings:**
  - 2743f258 in Fig. 34;
  - be5c6c47 with 0c67eab6;
  - 0e3c101d with "a five-member ring", from its quote's "five-membered chelate cycle";
  - 849b7acc and cf3708b6 as one sentence each;
  - 97aeba1b with 6bd8955f;
  - a0bf1103 with 6401aedc.

  Each was read against its quotes in `citations.json`.
- **Proposed:** none. **Waiting:** none.

## Tokens and minutes

19:47 to about 20:15 by the machine's clock, about 30 minutes. About 290,000 tokens in context at the end; the harness does not report the count to the lane, so this is an estimate.
