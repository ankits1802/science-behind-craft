# Fix lane: chem (round 1 defects in the masthead, the answer and the chemistry)

Lane `chem`, branch `craft-lane/sng-fix-chem`, from `deploy/craft/Sanganeri-Hand-Block-Printing` at `3a2a7d2b`. Files: `chapters/masthead-picture.html`, `chapters/01-answer.html`, `chapters/05-chemistry.html`, `figures/fig-chem-one-bath.js`, `figures/fig-sun-bleach.js`, `img/` (four new files and two `credits.json` entries). Stitch passes with the six kin crafts: 687 cited sentences (713 before), 130 sources (143), 87 numbered figures (90). `node --check` passes on every script touched. Drawings were rasterised in scratch with `sharp` (light theme) and checked for collisions; nothing was seen in a browser.

## Defects, by number (review chapter NN = file NN-1)

- **D1** Masthead now shows V&A 4497(IS), a Sanganer wrapped garment of about 1855 to 1879: red and black sprigs on white with the red end band, cropped close (IIIF region of image 2015HM9573) so the black stems and leaves read. New picture, not the Fig. 7 files, so no picture repeats. Credit `va-wrapped-garment-4497-is`, `changes: "cropped"` (the V&A terms read in full say nothing against cropping).
- **D2** The crop is 8:9 (960 × 1078), so at 1440 the plate runs to about the height of label and lede, where the 3:2 plate left about 330 px blank.
- **D4** Fig. 1's sprigs are now the traced buti (below), and two magnified insets of one sprig, about 80 px tall at 360, sit under the cloth, one on each side of the front; their grounds follow the state buttons.
- **D5** "The answer, part by part" is now seven lines, one per claim of the masthead and Fig. 1, each naming its figure: blocks and florals (Figs. gi-clauses, three-blocks), the one bath (lab), the red (red lake, lake formulas), the black (iron tannin), the white (bleach), the underside (printed-through), after the white (pleated tank, green layers). The chapter list is gone; the rail already has it.
- **D21** `fig-sun-bleach` rebuilt across the full panel: controls (Sprinkle with dung water, Lay it in the sun, pH below 5 / 5 to 10 / above 10); two fibre-scale sections on the river bed, the print (nine cotton fibres coated with the red lake; water stands in beads) and the bare ground (the same fibres with loose alizarin rings in alizarin's colour at the chosen pH; a film of dung water; fibres swell); in sun while wet the loose rings break into colourless fragments and the fibres go white, while the lake holds. Sun on a dry ground changes nothing and says so in words. Each readout is tagged with what it was found on (calico, cotton at Madras, water, solution at pH 12, paper, textile fibres in general). chem-deep's fading board is folded in beneath ("What has been measured, and on what"), so each measurement is told once; `fig-fade-measured` no longer exists and Fig. 1 links to the bleach figure.
- **D22** `fig-chem-one-bath` rebuilt as a lab: one buti traced from V&A 4497(IS) (a close IIIF crop, traced by eye into paths: black stem, arms, leaves and foot as the rekh; ten red cups with their unprinted veins as the datai). The two blocks are drawn with their faces inked, syahi on the rekh and geru-speckled begar on the datai, and the copper tonbri below. Five steps the reader presses (strike the rekh, strike the datai, age and wash, dye in the tonbri, lay in the sun); a strike shows the block landing (no motion under either switch). "Strike the datai off its mark" shifts the datai, so after the bath the red falls where the alum went, partly outside the black. Rests on the last step.
- **D23** The ledger's steps are now sections 92 units tall (about 92 to 100 px) through three spots, fibre at the foot, harda over it, paste on top; alum in the fibre drawn as rings, with its legend entry.
- **D24 / D75** in these files: cut 12d287e0 and 97a35822 (T. chebula, tannic acid), 6a8af4f7 (jaggery), 1c14a62d (blockprinting.org), 0b9f7bcc and 4eeb1774 (alum formulas; the alum dispute now rests on the GI, 7d469d47, against the Glasgow study, 04783749), 8e48953e, 50e31a09, 42ef95b8 (indigo white, with its figure), cd9ee2cf (curcumin), afcb6ddf (punicalagin), 04aa2b0f (sodium nitrite). b4425a40 (iron gall ink) replaced by 6cea059d (BMC Chemistry), b135b1a6 (Bagru's syahi turns black in air) and 76c28e36 (Ajrakh's GI), in Fig. 1 and the iron figure. The curcumin row is now the 2025 laboratory study on cotton (5253681c, c232584e, f2e5b434). NIST's purpurin record added to a33a4729 by `propose_source` (ADDED). The alizarin, purpurin and ochre sentences now say only what NIST or the PLOS paper states.
- **D25** Fig. 30 (dabu cracks) keeps only its cracking physics; the two recipes, the sawdust and the gum-and-mud line are cut (the recipes stay in chapter 4's Fig. 18).
- **D26** The icon figure (four bowls and a 95% bar) is folded into two cited paragraphs with the guar plate in the margin.
- **D27** Every cabinet drawer now holds a photograph: haldi (turmeric, moved from the yellow plates), naspal (new, a pomegranate cut to show its rind, Ivar Leidus, CC BY-SA 4.0), al (Morinda, moved from the red-roots row), harda (haritaki, moved from the iron row). No "Pictured with" cells remain.
- **D28** Dhawai: the two-bar chart is gone. The figure draws what the GI states: alizarin bags and dhawai flowers boiled together in the tonbri, and two cloths from the bath, "without dhawai: patches and staining" and "with dhawai: the required hue", both labelled as the GI's words, not a measured cloth. The HPTLC values are a sentence; the Woodfordia plate sits in the figure.
- **D29** The unidentified field photographs are dropped from this chapter (yellow lumps, dried rind, dried flowers, the four-plate row at the end). The harda sack is kept, labelled by its own Devanagari label, inside the iron figure.
- **D30** `fig-indigo-white` cut; one cited sentence on the leuco form (3aa18c50, journals) opens "After the white".
- **D31** Labels in the fortnight pot, the red lake and the bleach sections are set at 13 px (text-label) through the fit factor, above the 12 px floor.
- **D32** The prose after the bleach (Swiss printers, sun lamps, chlorine 1847, arsenites, chintz washing) is cut, and the pre-vat prose loses the Japanese pH and the Impart encyclopaedia line.

## Facts

- Proposed: `sng-fix-chem-001` (purpurin on NIST; refused, a 20-character quote), `sng-fix-chem-002` (resent; refused by NOVELTY, since a33a4729 already names it). The NIST record went instead onto a33a4729 with `propose_source`, which passed at once.
- Newly cited in these chapters (all published): 2e1f9663, 377bf212, 3aa18c50, 5253681c, 76c28e36, 7d469d47, b135b1a6, b8c767ef, bf2a22d2, c232584e, dcc162e2, e618526a, f2e5b434, fdb49bc4, 6cea059d (Fig. 1).
- Waiting: none.

## Still short, said plainly

- a0ddd4f9, a33a4729 and fb309445 still list a Wikipedia quote beside NIST or the PLOS paper, so the sources list keeps those Wikipedia entries; the gates refuse a NIST-only restatement as not novel. Dropping the Wikipedia quotes from the held facts is a site change (lead).
- Fading on cotton, free against alum-bound, is still measured by no source here; the bleach figure says so, and draws the clearing as two end states with nothing between.
- The buti trace is by eye from one photograph; which of the museum cloth's parts each block printed is inferred from colour and marked Inferred.
- No 3D, no balanced equation in the rebuilt figures (none is published).
- The chapter is shorter (three figures and seven field plates fewer) but still long at 360.
- Other chapters still cite facts cut here (6a8af4f7 and 1c14a62d in chapters 12, 13 and 15; 0b9f7bcc in 15). The D'Source buta picture formerly in the masthead is now unused on the page; D6 suggests the market chapter.

## Tokens and minutes

About 15:00 to 16:10 by the machine's clock, about 70 minutes. About 330,000 tokens in context at the end (estimate; the harness does not report it to the lane).
