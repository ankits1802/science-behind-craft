# Build lane: open (masthead, 01-answer, 02-work)

Bamboo Root Carving of Tripura. Lane run 2026-12-06, 03:01 to about 04:00 IST, one agent, no subagents. Branch `craft-lane/brc-open`, worktree `C:/dev/IIT/kvb-open`, merged with `deploy/craft/Bamboo-Root-Carving` at a7debea0 (the keeping lane and the root colour tokens).

Files: `chapters/masthead-picture.html`, `chapters/masthead-lede.html`, `chapters/01-answer.html` (section `answer`), `chapters/02-work.html` (section `work`), `figures/fig-answer.js`, `figures/fig-mast-act.js`, `figures/fig-work-pieces.js`.

Stitch: `stitch.mjs --fetch --strict` stops only on the fourteen chapters other lanes still owe; without `--strict` it passes with these chapters, the keeping chapter and 283 published facts. `node --check` passes on the three scripts. No comments in any file.

## The traced piece (lesson 23): copy these paths

Fig. 1 traces Shri Kartik Shil's Tribal Elder with Upward Root Hair (`workshop-tribal-elder-with-upward-root-hair-bust-1umpkz`, the masthead photograph) from its 960 px file. The photograph itself is placed once, in the masthead; Fig. 1 holds only the tracing.

- **Group:** `<g class="rt-trace" data-trace="workshop-tribal-elder-with-upward-root-hair-bust-1umpkz">` in `chapters/01-answer.html`, inside `svg#fig-answer-pair`.
- **Units:** the 960 px photograph's pixels divided by 4. The piece spans x 35 to 230 and y 15 to 347 (hair tips to the neck's foot). Place it with `transform="translate(tx ty) scale(s)"`; Fig. 1 uses `translate(166.2 15.8) scale(0.68)` in a 328-wide viewBox.
- **Its parts**, each a `<g>` with `data-z` for lighting:
  - `.rt-neck` (`data-z="culm"`): `.rt-body` the neck's outline, `.rt-grain` its lengthwise streaks, `.rt-line` the rim at its foot.
  - `.rt-face` (`data-z="rhizome"`): `.rt-body` the head's outline, `.rt-feat` forehead lines, brows, eyes, nose, mouth, chin and ear, `.rt-grain` the moustache's strokes.
  - `.rt-roots` (`data-z="roots"`): `.rt-mass` the hair's outline (fill only), `.rt-knot` the ringed stub at the upper left, `.rt-r.rt-r1` the 115 long strands, `.rt-r.rt-r2` the 164 short ones, `.rt-spike` the two long roots standing above the mass, `.rt-stub` and `.rt-core` the fourteen cut ends of thicker roots.
- **How it was traced:** outlines and features by hand on gridded crops of the photograph, checked by overlay; the hair's 279 strands follow the photograph's own strand directions (a structure-tensor orientation field of the 960 px file, evenly spaced streamlines, clipped to the hair's outline). So the strands are traced directions, not invented hair.
- **Styles** (lesson 37: the root stays light in dark mode, so its lines keep their own ink): `.rt-body`, `.rt-mass`, `.rt-stub` fill `var(--dye-brc-root)`; every line `var(--dye-brc-cut)`; `.rt-spike` `var(--dye-brc-root-dry)` because it lies on the ground; all strokes `vector-effect: non-scaling-stroke` (body 1.1px, r1 0.9px, r2 0.6px, features 1px).
- **The plant beside it:** `<g class="pl-plant">` in the same units, drawn turned over (roots up): `.pl-roots`, `.pl-rhizome` (rhizome proper and its obconical neck), `.pl-culm` (the cut culm's stump). Fig. 1 draws it twice: turned over beside the piece, and upright in the soil (`scale(0.36 -0.36)`).
- **Ten silhouettes** of all ten workshop pieces (Fig. 2) are in `chapters/02-work.html`, `svg.wp-svg`, in the 500 px photographs' pixels: `.wp-roots` (outline, roots kept), `.wp-hair` (root strokes), `.wp-body` (carved surface), `.wp-fig` (figures in relief), `.wp-feat` (features), `.wp-culm` (the masks). Lanes drawing Durga, Shiva or Shiva and Parvati can take their outlines from there.

## Figures built

| Fig. | id | Form | Facts drawn or cited |
|---|---|---|---|
| masthead | `pic-brc-tribal-elder`, `fig-mast-act` | The Tribal Elder photograph, 4:5 below 1024 px and 3:5 from 1024 px (CSS crop from the top, file untouched, eager, `fetchpriority="high"`); five cited sentences; "The answer, part by part", 14 rows; Save, Cite this answer, Listen | f8e26923 (twice), 39fba173, 3a7c2eb3, fea2b549 |
| 1 | `fig-answer` | Signature. "In the garden": the bamboo's base in a soil section, culm cut just above the ground, the rest dashed ("cut and sold"), rhizome proper and obconical neck to a dashed mother rhizome, roots, a dashed line round what is dug. "Dug, turned over, and carved": the same base turned over beside the traced head, three numbered leaders joining roots and hair, rhizome and head, the culm's stump and the neck. A toolbar lights one part in both drawings and its row; three rows with the cited sentences; a "Read from the photograph" note. Complete at rest, theme-safe, no motion but a guarded opacity fade. | lede 10e9e07e + c50c93d4, f6067161; dek 6fb56279; rows 9b06e749, acaf99e9; `data-facts` 10e9e07e f6067161 6fb56279 acaf99e9 9b06e749 |
| 2 | `fig-work-pieces` | All ten workshop pieces traced as silhouettes at one height, roots kept drawn as strokes, carved surfaces plain, features traced; grouped by what each keeps: hair (Elder, Durga, Shiva and Parvati), halo (Hanuman, Krishna, Radha and Krishna), fringe and hood (Shiva, Shiva with the snake), none: a length of culm (two masks). Toolbar filters by carver. | dek 29324471 |
| 3 | `fig-work-halo` | Hanuman (halo) and Shiva with the snake (hood) photographs, numbered pins, a key beside each, a reading note | dek f625c57e |
| 4 | `fig-work-masks` | The two culm masks, pins on the node's ring as brow and headband, the knob, the long nose | dek f7628dd7 |
| 5 | `fig-work-sizes` | A ruler 0 to 16 inches, three brackets (5-6, 6-8, 14-16 in), an arrow "the smaller, the dearer"; rows cite each size; table of all 3 | 4618f05e, a002513a, b1ef7e91 |
| 6 | `fig-work-motifs` | Arjun Das's Krishna with the flute and Kartik Shil's Radha and Krishna, pins on halo, plume, flute, rays, crown, fringe; the carvers' words on motifs | dek a149d90c; e2044c7f, 11ffe0bd |

Photographs placed (each once): the Tribal Elder (masthead), Hanuman and Shiva with the snake (Fig. 3), the two masks (Fig. 4), Krishna and Radha Krishna (Fig. 6). Left for other lanes, as the storyboard assigns them: Durga (Fig. 29), Shiva (Fig. 12), Shiva and Parvati (Fig. 31). Change from the storyboard: Hanuman moved from Fig. 1 to Fig. 3 because Fig. 1 traces the masthead piece, as the lead asked; Krishna moved from Fig. 3 to Fig. 6 because it, not Radha Krishna, shows a crown plume and halo clearly.

**Checked at 328 and 1440, light and dark**, rasterised with `sharp` with the page and site tokens resolved and `--k` set as the frame sets it: `fig-answer-pair` and `fig-answer-garden` at 296 px (k 1.108) and 540 / 340 px, `fig-work-sizes-ruler` at 296 and 560, the ten silhouettes at 120 and 140 px high. Labels render at 12 px; no label sits on a fill; the root keeps its own ink in dark. HTML layout (grids, rows, pins) is not rasterised: no local browser.

## Sentences cited (21)

- Masthead (5): f8e26923 ×2, 39fba173, 3a7c2eb3, fea2b549.
- Chapter 1 (5): 10e9e07e + c50c93d4, f6067161, 6fb56279, 9b06e749, acaf99e9.
- Chapter 2 (11): cd6dbdfb, 6ef53b9c, 29324471, f625c57e, f7628dd7, b1ef7e91, 4618f05e, a002513a, a149d90c, e2044c7f, 11ffe0bd.

**Homes, for the integration lane.** These facts live here; other chapters should link, not retell: 10e9e07e, c50c93d4, f6067161, 6fb56279, acaf99e9, 9b06e749 (Fig. 1); 29324471, cd6dbdfb, 6ef53b9c, f625c57e, f7628dd7, 4618f05e, a002513a, b1ef7e91, a149d90c, e2044c7f, 11ffe0bd (chapter 2); f8e26923, 39fba173, 3a7c2eb3, fea2b549 (masthead). Likely collisions: f6067161 with the harvest lane's Fig. 26 (the dig); 9b06e749 with the making lane's preparation step; f625c57e and 3a7c2eb3 with the form lane's Fig. 28; acaf99e9 and 6fb56279 with the barak lane's Fig. 9 (it keeps 77d2dc8f, the buds, and d69924ca, the clump's spread). None of those chapters existed when this lane stitched.

**The masthead index links** `#barak`, `#inside`, `#age`, `#harvest`, `#form`, `#making`, `#keeping`, `#land`, `#history`, `#market`, `#people`, `#what-if`: the slot keys. A lane that chose another section id breaks its row.

## Where these chapters fall short, said plainly

- **Fig. 1's orientation is the page's reading.** No source cited says which way up a carver sets the root, or which part of the plant becomes which part of a piece (G50). The GI application says only "roots with stem" and "rhizomes ... given shape according to their form". The figure and its note say so. Against Ajrakh's Fig. 1, which shows a change happening dip by dip with a balanced reaction, this answer is an identity drawn at rest: nothing moves, and the reader's act is lighting a part.
- **The plant is a sympodial bamboo as a review describes it**, not a measured barak rhizome (G04), and not to scale. Barak's own rhizome is not held.
- **No lens on the face's freckles.** No published fact ties the carved face's dots to cut vascular bundles; the storyboard's lens is left to chapter 4.
- **Fig. 2** draws the pieces at one height, not to scale: no size of any of the ten pieces is held (G66).
- **Figs. 3, 4 and 6 are photographs with numbered readings.** The readings are this page's, marked as such; no source describes these pieces. Ajrakh's and Udayagiri's matching chapters carry more cited sentences per figure.
- **Fig. 5 is a plain ruler**, not at true size, with no piece standing on it, for want of sizes (G66).
- **No traced ornament.** The storyboard's creeper-leaf border was to be traced from Radha Krishna (P8); at 960 px neither Krishna shows a creeper border or barfi diamonds. Fig. 6 says so. No ornament path exists for other lanes to copy.
- **Thin in sentences:** 21 cited sentences across masthead and two chapters, against Udayagiri's 17 in its work chapter alone.
- **Chapter 2 has no opener picture** (Agra's rule): it opens on its lede and the ten traced pieces.
- **The masks are drawn in the root's colour:** there is no culm token. A culm token needs a fact that states the culm's colour.
- **Column balance** is estimated, not measured: the masthead's 3:5 photograph against five sentences and a 14-row index; Fig. 1's left column (garden, toolbar, reading note) against its pair drawing. The CI render must confirm both end level at 1440.

## Facts waiting, by key

- **G50:** `brc-mf-056` (Sil et al., rhizomes shaped according to their form) not published; the GI fact 10e9e07e now carries the same words. No source yet says which end of a root becomes the top of a head.
- **G66:** the ten pieces' sizes, a request to the Centre; no key.
- **G04:** barak's own rhizome; nothing found by the bamboo-science lane.
- **G05 lens:** `brc-bs-038` (bundle parts) refused as general.
- **Fig. 6:** `brc-mf-047` (motifs come part by part) not published.
- **Fig. 4:** `brc-ph-026` (small masks from offcuts sell well) not published; 22aeb58a and fa26d141 (small masks) are published but left to the form lane's Fig. 32. 63cee92a (buyers change masks' designs, never the root carving's) is published and fits Fig. 4 or the market lane's Fig. 60; not used here.
- **Masks' bamboo:** 5ccfad09 (barak's node ring and 20-40 cm internodes) is published, but no source says the masks are barak, so it is not used.

## Defects answered, by number

- **Sanganeri r1.** No blank column (D2, D8, D21, D51, D52, D68): Fig. 1 and the masthead are laid out in two columns designed to end level (to be confirmed in CI). No pointer cells (D27, D46): none; a caption sentence listing where photographs sit was cut. No icon tables (D15, D26, D41, D52, D58): Fig. 2 draws each real piece's own traced outline. Labels 12 px (D9, D16, D31, D47, D67) and not struck through (D35-D37, D43): every SVG label is a `data-fit` `.lab`, checked at 296 px; leaders carry a ground halo; no label sits on a fill. A fact told once (D25, D39, D44, D53): each fact cited once in these files. No encyclopaedia (D24, D75): none cited; the Gaatha fact 7ee83305 is not used. Pictures show what captions claim (D1, D6, D12, D49): captions name the piece and its maker only.
- **Sanganeri r2.** Traced, never stock (D6, D15, D35): the head, the plant and the ten silhouettes are traced or drawn from cited parts; no stock flower or face. Web facts (D47): none. Phone layouts (D22, D39, D42): rows stack; a photograph sits beside its key at 360. Dark mode (D10-D28): the root's fixed colours with their own ink.
- **Agra.** No placeholders; the trace is one and copied (the ten silhouettes reuse its outline for the Elder); no pointer cells; pictures sized to their frames; no blank column; labels at 12 px; ink kept on the light material in dark mode. Opener picture: see shortfalls.
- **Udayagiri r1.** D1 and D2 (masthead): five sentences, a 14-row index, Save, Cite this answer and Listen; the photograph's crop chosen to end level. D3 (point at rest): Fig. 1 shows the three parts joined at rest. D72: as above. D73: no proposals anywhere. D74: no disclaiming photograph; only the Centre's ten. D75: no clip art. D76, D77, D79: labels checked at 296 and at desktop widths. D78: chapter titles two lines at 1440; figure titles at most two lines at 360; no "...: Fig. N" sentences.
- **Udayagiri r2.** D39: one-line credits ("Photographs: the Centre, IIT Kharagpur, 2026; pieces by ..."). D40: neither opener sets a margin picture beside blank text. D42: no open-questions box; the "Read from the photograph" notes are observations, and nothing links `#not-measured` yet.

## For the lead

- `--dye-brc-root` and `--dye-brc-cut` are used as the lead set them; `--dye-brc-root-dry` draws roots that lie on the figure's ground (visible in both themes). A culm token would let the masks and the plant's stump take the culm's colour; samples from the workshop photographs: wall mask #BF7437, headdress mask #CE8149 (varnished culm, under the room's light), but no fact yet states a culm's colour.
- `index.html` and `citations.json` were regenerated locally by stitch and are not committed.

## Tokens and minutes

About 60 minutes of wall time (03:01 to about 04:00 IST). Tokens: about 250,000 of context at the end; cumulative input across turns several million, mostly cached. One `get_facts` call (12 facts); every other quote read from `citations.json` after `--fetch`.
