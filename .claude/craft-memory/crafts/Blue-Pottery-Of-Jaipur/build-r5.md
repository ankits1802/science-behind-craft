# Fix lane r5: the chapter defects of review round 5

Branch `craft-lane/bp-r5`, from `deploy/craft/Blue-Pottery-Of-Jaipur` at ae30eb41. The round 5 review was read from the lead's checkout (`review-round5.md`); the branch's own `review.md` still holds round 4.

Figure numbers are round 5's. The stitch passes with every chapter: 449 cited sentences, 92 sources, 77 numbered figures. Nothing was rendered here (no local browser), so every layout below is reasoned from the CSS and must be confirmed by the next CI render.

## Defect by defect

- **D2, fixed.** Fig. 1's chain captions are no longer SVG text. They are an HTML list in four equal columns under the drawing, at the caption token (12 px) at every width, so they wrap inside their own column and cannot run into each other. The four glyphs sit at the centres of the four columns, so each caption stays under its step. The drawing's viewBox lost its caption band (`0 0 328 58`). The list is `aria-hidden`, because the drawing's description already speaks every step.
- **D5, fixed for the differ card; attributed for Fig. 10.**
  - The differ card "Which plant gives *katira*?" no longer cites Wikipedia. I proposed one fact from a peer-reviewed review, and it was published: `bfef711b-88b4-4d0a-a9f1-2863fd3cff87` (Dogra and others, *Polymers* 2025, doi 10.3390/polym17233163, graded A, CC BY): *Astragalus gummifer*, a thorny perennial shrub of the family Fabaceae, is the botanical source of the gum known as tragacanth gum, gond katira or gum katira. It replaces `a2e4b991` in the card's sentence, and its verbatim quote and locator replace the Wikipedia reading.
  - Fig. 10's gloss of *goond* (`feb11e35`) is stated by no better source I could find: the held katira review (PMC9460252) never names tragacanth's Hindi name, and the *Polymers* review does not gloss *goond*. The sentence now says plainly whose gloss it is: "Wikipedia's article on tragacanth says *goond* means glue or tree sap in Hindi…". Wikipedia's "Tragacanth" stays in the source list for that one sentence.
- **D7, fixed.** From 1200 px Fig. 16's four tools are two rows of two cards. Each photograph stands in a mount of one fixed height (300 px), contained whole, with its text beside it. The longest text, the fine brushes with their squirrel-tail sentence, is about 255 px at 1440, so every card is the mount's height. Below 1200 px the cards keep the phone layout (photograph beside text), which also ends the cramped four columns of 124 px at 768 to 1199.
- **D11, fixed.**
  - The cause: Fig. 42's two hatched legend swatches filled with `url(#fig-arrival-differ)` and `url(#fig-arrival-none)`, patterns defined inside the phone drawing (`svg.ar-narrow`). From 1200 px that drawing is `display: none`, and a pattern inside an undisplayed SVG paints nothing, so the swatches rendered empty only at 1440. Each swatch now carries its own pattern (`fig-arrival-kdiffer`, `fig-arrival-knone`).
  - The same fault was latent in Fig. 27 (fire, `fig-one-firing`): its wide drawing's glaze shapes filled with the phone drawing's pattern, so the glaze stipple vanished from 1200 px. The wide drawing already defined `fig-one-firing-wglaze`; a rule now points its `.glz` at it. I swept every chapter for a paint used outside its own SVG whose defining SVG is ever hidden; these two were the only ones.
  - The blank under the hypothesis note (about 650 × 280 px): Bremner's Multan photograph moved from the margin into the main column. From 1200 px the passage is a grid, the two paragraphs beside the 240 px plate, so the column holds text and picture together and the margin holds only its notes. Below 1200 px the plate follows the paragraphs, as before.
  - The blank under Fig. 44's third niche (about 310 × 100 px): from 640 px the niches of a row stretch to one height, and from 1024 px the first row's three pictures share one 260 px box, contained whole. The Rambagh courtyard, the one landscape picture of that row, no longer ends 100 px short.
- **D12, fixed.** Fig. 55's wide drawing (from 1200 px) now sets its labels, axis figures and kickers at the label token, 13 px, where the drawing's scale allows, and never below 12 px. The size is capped at the user-unit size the phone drawing already uses, so labels cannot crowd more than they do at 360 px. Even if the frame's `--k` were unset, the labels render at 12 px or more at every width from 1200 px.
- **D18, fixed.** Key d of "How to read this page" now prints the rubric the source list will print, word for word, with the list's grade marks: A, a peer-reviewed journal article or conference paper, a statute or regulation, or a standard; B, a government or intergovernmental record, a university, research-institute or design-school publication, a museum record, a scholarly book or historical primary, or a reference work by a named publisher; C, the general web, Wikipedia and news among it; D, unknown. It says that the page classes each work by what it is.
- **D19, fixed.**
  - Wall hooks: the note now cites Ceramics Monthly's list of the Jaipur colours (`38f34785`: copper for turquoise, chromium for green, cobalt for dark blue and black, iron for brown, cadmium for yellow, manganese for purple), and says that the bird's brown and the yellow petals are among them, and that the mushroom's pink is not.
  - Unpainted soap cases: the note now says that, with no oxide painted on them, they show the bare body, without the colours that stage 8 of Fig. 11 paints on.
  - The grid: from 1024 px the drawers sit on a six-column grid. The three two-photograph drawers (unpainted soap cases, pen stand and coasters, which moved up beside them) share one row in thirds, and the bowl and dish drawer is a full row of four. No row leaves an empty cell. From 768 to 1023 px the coasters drawer takes a full row.
- **D24, fixed for both.**
  - Fig. 40 is now a wide figure in its own spread. From 1200 px a wide drawing reads left to right: the kiln with its pieces, an arrow carrying the cracked and colourless pieces to the heap ("discarded, as waste that is completely non-recyclable", `9c0b0a89`), rain on the heap, and the leached colours entering the soil ("can be potentially hazardous", `7505d92a`). It draws no value beyond those two facts. Below 1200 px the phone drawing is unchanged.
  - Fig. 66: from 1200 px the survey is drawn as eight small multiples, two by four, one for each question, with the same 200 dots, labels and emphasis as the switch's eight views. The switch hides at that width, because every view is on screen. The multiples are static HTML, generated from the dots' own `data-p` positions, so they read without script. By my estimate Fig. 66's column now ends within about 130 px of Fig. 65's, where it was 480 px short. The pair now sits side by side only from 1200 px; at 1024 to 1199 Fig. 65 was squeezed into about 190 px.

## Found, and left to the lead

- **The legend overlap (D23) has one cause in the chapters.** The five figures D23 names (Figs. 3, 15, 62, 63 and 66) are exactly the five whose chapter CSS sets `#fig-X svg { width: 100%; … }`. That selector carries an id, so it beats the frame's `.fig-legend li > svg:first-child { width: 22px }`. The absolutely positioned swatch then spans its whole label, and its mark is drawn in the middle of the words ("On• artisan"). The rules are `02-pot.html` line 36 (`#fig-pot-layers svg`), `04-making.html` line 130 (`#fig-wheel-circle svg`), and `11-health.html` lines 78 and 100 (`#fig-routes svg`, `#fig-cobalt-forms svg`).
  - For Fig. 66 alone I narrowed the rule to `#fig-two-hundred .fig-body svg`, because I rewrote that figure's SVG rules for the multiples. That adds no legend style; it only stops the chapter overriding the frame. Revert it if the frame's fix needs otherwise.
  - I did not touch the other four, as the brief asks.

## Facts

- **Published this lane:** `bfef711b-88b4-4d0a-a9f1-2863fd3cff87`, the *Polymers* 2025 review on tragacanth's source. Stitch needs `--fetch --with Nizamabad-Black-Pottery` to hold it. `--fetch` without `--with` fails on the kin chapter's Nizamabad sentence.
- **Newly cited here:** `bfef711b` (differ card), `38f34785` (wall-hooks note; already cited in other chapters).
- **Dropped:** `a2e4b991` (Wikipedia "Tragacanth") from the differ card. `feb11e35` stays, attributed.

## Where it still falls short

- **Unseen.** Every fix above is reasoned, not rendered: the 1440 heights of Figs. 16, 44, 65 and 66 and the history spread, Fig. 40's new wide drawing, and Fig. 1's captions at 360. The next CI render must confirm them. Fig. 40's wide drawing is new, hand-placed art with nothing to check it against.
- **Fig. 10** still cites Wikipedia for the *goond* gloss, now plainly attributed.
- **Fig. 40** still rests on one sentence of the baseline study for the leaching (round 5's D10, not this lane's). The wide drawing fills the row; it does not add research.
- **Fig. 66's multiples** add about 83 KB of HTML (1,600 static dots), which compresses well but adds to the page weight of D25.
- **Fig. 76's drawers** at 1024 px and wider: the pen stand and coasters thirds end about one note shorter than the unpainted soap cases beside them.

## Spend

- Minutes: about 25 by the machine clock, from branch to push.
- Tokens: about 150k of context, by estimate; no subagents.
