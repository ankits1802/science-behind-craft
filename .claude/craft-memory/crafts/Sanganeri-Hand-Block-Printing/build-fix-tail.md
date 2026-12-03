# Fix lane "tail": chapters 10, 11, 12, 14 and 15 after review round 1

Sanganeri Hand Block Printing. Branch `craft-lane/sng-fix-tail`, from `deploy/craft/Sanganeri-Hand-Block-Printing` at `3a2a7d2b`. One agent, no subagents, 2026-12-03. The review numbers chapters with the masthead as 01, so its chapters 11, 12, 13, 15 and 16 are files 10, 11, 12, 14 and 15. Chapter 13, reading, is another lane's and was not touched.

## Files

- `chapters/10-what-if.html`, rewritten; `figures/fig-one-cloth.js`, new.
- `chapters/11-people.html`, rewritten.
- `chapters/12-kin.html`, edited.
- `chapters/14-field.html`, rewritten.
- `chapters/15-differ.html`, edited; `figures/fig-differ.js`, the masonry layout removed.
- `img/`: six new pictures (below) and their entries in `img/credits.json`.

Stitch with the six kin crafts passes (718 cited sentences, 144 sources, 85 numbered figures, 29 scripts). `node --check` passes on both scripts.

## Defects, by number

- **D25.** The what-if no longer redraws the tank, the pleats or the dip. Changes 5 and 6 draw only their consequence on the cloth (patches across the border; the stripe a pale sky blue) and link to `fig-pleated-tank` for the why.
- **D44.** The differ card "Who pays for the treatment plant?" keeps its three quoted readings but no longer draws the splits; it links to `fig-who-pays`.
- **D53.** The income split is not redrawn in People: `fig-women` is gone, and the survey figure's note links to the market's `fig-mkt-wages`. The age of the 34 women and "paid enough" are drawn once, as bars in `fig-survey`. The market chapter's caption still says both in words; that is the market lane's.
- **D54.** One figure, `fig-one-cloth`: one drawn Sanganeri cloth (red flowers outlined in black on the field, a green border with a blue stripe). At rest it is the cloth without tapai, its field ground in `--dye-sng-tinge`. Seven toggles act on the same cloth and combine: 1 harda skipped (a lens on one flower, the bare cotton holding fewer mordant ions; colours left as made, and it says why), 2 paste too thin (outlines spread, red flushed past them), 3 no dhawai (patches on the ground, in outline), 4 tapai skipped (rest state), 5 pleats closed (patches across the border), 6 one dip (the stripe pale sky blue under the yellow), 7 too long in the alum (the dabu over the stripe breaking off). Below it, eight small cloths at rest: as made, and each change alone, each with its cited sentence. Built on Blue Pottery's `fig-one-vase` pattern: toolbar of `aria-pressed` toggles with arrow keys, a reset, a status line, `data-on` layers drawn inline (no `<use>`).
- **D55.** The cloth is drawn across the panel, up to 760 px wide, with the switches under it, and every consequence is drawn on the cloth itself.
- **D56.** `fig-voices` is now "In the printers' own words": nine verbatim quotations from five speakers, each a published fact: Rahul, a printer (two, ETV Bharat 2026); Shahrukh, an artisan (two, ETV Bharat 2026); an unnamed artisan (two, India Water Portal 2015); Om Prakash, a screen printing unit owner (two, India Water Portal 2015); Usman, a block engraver (India Water Portal 2015). The researchers' and others' sentences (Kara 2025's consensus, Dhall and Vats, Pramod Kumar, Kothari, the love song) moved out of the cards into a cited prose passage after the figure. The field team's voices hold no Sanganer quotation: `/api/crafts/Sanganeri-Hand-Block-Printing/field-voices` returns 0 quotes, and the 31 field photographs carry no words. No study held quotes a Sanganer printer verbatim beyond these.
- **D57.** `fig-hands`: every station has a picture from `img/` in one column at 360 px, two from 640 px, four from 1200 px. Stations 2, 3 and 4 are photographs, 5 a photograph, 1, 6 and 8 D'source's drawings of Sanganer's steps, each captioned by what it shows. Station 7 (five people for the yellow) has no picture anywhere: it is a flat drawing of the cloth held taut and half rubbed yellow, no figures of people, captioned as drawn from the GI's account.
- **D58.** `fig-survey`: one stacked bar per answer, men and women separately, each share labelled beside its swatch (faith, settled in Jaipur, schooling, paid enough, the women's age), plus a note cell. Two columns from 768 px, so no cell stands alone.
- **D59.** `fig-body` moved to kin, retitled as what block printing asks of any printer's body; its caption says the study names no town. The id is kept because the reading chapter and the differ board link it.
- **D60.** New `fig-kin-buti`: one buti drawn four times on the grounds the cited facts name: Sanganer white, red and black (`e20651c4`); Bagru off-white or cream, red and black, the black's reddish tinge said in words (`e3dc7783`, `5e2ee059`); Bagh red and black alternately on white (`efc97a55`, `832b539e`); Kutch Ajrakh red, white and black on indigo (`9aa50f92`, `dc7ece8f`). Each links to its craft page.
- **D61.** Every kin card has a picture: Bagru, Bagh and Ajrakh are the buti cards above; Dabu (black mud paste on white), Machilipatnam (its five colours) and Akola (alizarin red and indigo, with `2e02d611` added) carry drawn swatches. `fig-kin-steps` has a drawn row: "Harda first", each cell a swatch of the harda-treated cloth in the colour its source names. Its "The ground" row is gone, since the buti now draws the grounds.
- **D65.** The field chapter is now the printed recipe: the photograph, the text above the table transcribed and translated, and the table drawn as a table, each cell in the sheet's Devanagari with an English line beneath. The dek says plainly that KalaVigyan read it from the photograph and that it is a transcription, not a cited fact; a note says the names are romanised by us, glossed only where everyday, and that row 5's "flower" for harda and "kept" for boiling are transcribed as printed. The six unidentified objects (reddish sticks, red powder, a paste, a bucket, gloves, the rod) are dropped.
- **D66.** The dek says what the team photographed and where each identified thing is shown (blocks, tray, the harda sack, the dyestuffs). The photo and the transcribed paragraph share the left column, the table the right, so neither stands empty at 1440.
- **D67.** Quoted readings on the differ board are set at the body-small size (16 to 17 px) in ink-1; the byline at 13 px.
- **D68.** The board is two even grid columns from 1024 px, each row's cards stretched to one height, so neither column ends before the other. The script no longer lays out a masonry.
- **D75.** Four Wikipedia facts left the differ board: jaggery's sucrose (`6a8af4f7`, so the card is cut: one reading left is no dispute; the board is now 25), aluminium sulphate (`0b9f7bcc`, replaced by the GI application's own "aluminum zulphate", `1c5f82bf`), the Dravyavati's 57.5 km (`36d557c5`) and Sanganer's GI in 2010 (`35f72942`). No fact in these five chapters now rests on Wikipedia.

## New facts proposed and published (keys `sng-fix-tail-*`)

| Key | Fact | Speaker, source |
|---|---|---|
| 001 | `27417d23` | Shahrukh: cotton and muslin most in demand. ETV Bharat, 2026 |
| 002 | `af6a38fb` | Shahrukh: merchants import plain fabric to print here. ETV Bharat |
| 003b | `a14dcefd` | Rahul: printing behind ordinary house fronts. ETV Bharat |
| 004 | `ca4c058c` | Rahul: the true colour shows after washing. ETV Bharat |
| 005 | `efdc3214` | Om Prakash: block printers too turned to synthetic dyes. India Water Portal |
| 006b | `70c9fef7` | Om Prakash: small polluters cannot afford treatment. India Water Portal |

003 and 006 were refused by the tool for quotes over 300 characters and re-sent split as 003b and 006b. All six published at once (grade C for ETV Bharat, B for India Water Portal).

## Pictures added to `img/`

From D'source, CC BY-NC-SA 4.0: `washing-cloth-tank-drawing`, `cloth-dried-in-sun-drawing`, `washing-after-printing-drawing`, `printing-outliners-and-fillers` (Sanganer Block Printing, Baral, Divyadarshan and Lija); `mixing-colour-in-tubs`, `teak-block-butis-carved` (Block Printing - Sanganer, Baral, Crasto and Kumar). `dyeing-water-tub`, already in `img/` and unused, is now station 5.

No longer placed, files and entries left for the lead: `field-reddish-sticks-ad9dad855d95`, `field-red-powder-0cdcaf8df7f0`, `field-steel-bowl-paste-0971612355f4`, `field-bucket-3c21250fe5a4`, `field-gloves-efc51e2f02a6`, `field-long-handled-tool-9abe8f980aeb`, and the older `field-dyestuffs-468b2927384e`.

## Where these chapters still fall short, said plainly

- **People.** Five of eight stations show a drawing or a stand-in, not the step itself: stations 1 and 8 are D’source’s drawings of the washes; station 5's photograph is cement tubs, not the copper vessel; station 6's drawing hangs the cloth, where tapai lays it flat; station 7 has no picture at all. The printers quoted speak to reporters, not to the field team, and the two ETV Bharat speakers give first names only.
- **Field.** One object, the recipe, against Blue Pottery's 32 objects in twelve drawers. The sheet's booklet is unidentified, and its values are a transcription, not cited facts.
- **Kin.** Bagru's cream is drawn in `--dye-harda-cream`, the creamish yellow record, because no Bagru colour record exists; the lead may add a `--dye-bagru-cream` with `e3dc7783`. The buti is Sanganer's shape on every ground, and the figure says so.
- **What-if.** Change 2 rests on a general printing-paste study (`5077ed85`, lyocell knit), not on Sanganer. Change 1 draws no colour change, because no source gives one. Nothing here is rendered locally; CI must show whether the lens, the halos and the crust read at 360 px.
- **Differ.** 25 disputes, one fewer than round 1, after the Wikipedia jaggery reading went.

## Tokens and minutes

About 30 minutes (15:28 to 15:58 by the machine's clock) and roughly 400,000 tokens of context, most of it the skills, the review and the chapters' markup.
