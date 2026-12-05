# Build lane "open": masthead, chapter 1 (answer) and chapter 2 (work)

Lane `craft-lane/uday-open`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 1da6c47a, 2026-12-05. Files: `chapters/masthead-picture.html`, `chapters/masthead-lede.html`, `chapters/01-answer.html`, `chapters/02-work.html`, `figures/fig-grain-turn.js`, `figures/fig-gi-set.js`. Stitch passes with these in place (30 cited sentences, 12 sources, 6 numbered figures, 2 scripts); `node --check` passes on both scripts. Facts from `citations.json` fetched 2026-12-05 about 00:50 local (373 facts).

## The traced handle (lesson 23): copy these paths

- **Source:** `img/workshop-filigree-cutout-handle-wooden-spoon-1dep8t-960.jpg` (Smt. Shaik Aliya's spoon, the masthead), traced by hand at 3x to 6x zoom with a grid, checked by overlaying the trace on the photograph. Outline 150 points, 23 openings (`o1` to `o23`), smoothed as Catmull-Rom curves.
- **Where:** `chapters/01-answer.html`, `#fig-grain-turn-whole`, the group `<g class="uh-trace" data-trace="workshop-filigree-cutout-handle-wooden-spoon-1dep8t">`:
  - `.uh` is the whole spoon's outline (bowl and handle);
  - `.uh-hole` is each opening, `data-k="o1"` to `"o23"`.
  - The enlarged views (`#fig-grain-turn-pair`) carry the pierced end only: `.uh` there is the outline cut at x = 150 (an open path; the cut is drawn as `.gt-break`).
- **Coordinates (native units):** the spoon lies along +x with its bowl tip at x = 0 and its end at x = 275.8; y runs from -27.1 to 26.4, the axis at y = 0. One unit is 4 px of the 960 px photograph; the photograph's 3.7° tilt is taken out (axis from photo (485, 113) to (557, 1214)); the photograph's left side is +y. Place it with `transform="translate(x y) scale(k)"`: Fig. 1 uses k = 1.08 (whole) and 2.36 (pierced end); Fig. 4 (`#fig-range-six`) uses 0.9355 (six inches).
- **To fill it:** never through `<use>` (lesson 13). Either `fill-rule="evenodd"` on one path of the outline plus all holes (`#fig-range-six`), or a rect clipped by a `clipPath` holding that combined path with `clip-rule="evenodd"` (`#fig-grain-turn-sc`, `#fig-grain-turn-hc`). Stroke with `vector-effect: non-scaling-stroke` so the line weight holds at any k.
- Copies on the page: Fig. 1 (three) and Fig. 4 (one). Every other lane that draws a handle copies from `#fig-grain-turn-whole`.

## Page tokens the lead should add to `kv-page-tokens`

My figures use these with fallbacks (`var(--raised)`, `var(--ink-3)`, `var(--ink-1)`), so they draw now; with the tokens set, the wood stays light in dark mode and its ink stays dark (lesson 37).

| Token | Suggested | What it is | Fact that names the colour |
|---|---|---|---|
| `--dye-uday-white-wood` | `#EFD9BD` (sampled from the masthead spoon's handle) | the carved wood | `566737aa` (files leave it "white"), `0c0b43b5` ("white and clean" when peeled) |
| `--dye-uday-grain` | `#9A7650` | grain lines drawn on that wood | ink on a light material (lesson 37) |
| `--dye-uday-cut` | `#3A2A1E` | cut edges, leaders and tips drawn on that wood | ink on a light material (lesson 37) |

## Figures built

| Page no. | Id | Form | Facts drawn or cited |
|---|---|---|---|
| Fig. 1 | `fig-grain-turn` | **The signature.** Three SVG views of the traced spoon: the whole spoon lying in its dashed block with the grain drawn along it; then its pierced end enlarged twice, grain along (100%, the reference) and grain across (a tenth, Q/P = 0.1), a leader on the same strip between two openings in each. A toolbar of four drawn members (straight, 1 in 10, 1 in 5, across) turns the grain under the lower view; each button shows its slope and its cited strength. Grain is an SVG pattern, rotated by `patternTransform`. At rest: along above, across below; nothing moves. Table of the four values. | `5ee0fe6a` (81%, 55%), `0e5ebcf1` (Q/P 0.1), `91eb6efc`, `a39e29f2`, `802082af` |
| Fig. 2 | `fig-gi-set` | The 4-piece set photograph with three numbered pins and highlight shapes; a toolbar marks each clause on the set (Agra's pattern). | `95f157ed`, `53f663cf`, `93980e88`, `344ebff4`, `9ec93075` |
| Fig. 3 | `fig-patterns` | Two vocabularies of pattern names set as type (the district's four, an artisan's five), the Centre's statement that names are not tied to looks, and a pattern book of six pierced handles, each photograph cropped by CSS to its handle (3.2:1 strips). | `0dbbc60a`, `74033904`, `26de051f`, `ad34326f`, `b4b88b83` |
| Fig. 4 | `fig-range` | A drawn inch ruler: the 6½-inch blank (dashed block with grain) and the traced spoon drawn at exactly 6 inches inside it, with dimension lines; beside it the range in nine photographs of the Centre's pieces (cutlery and dishes, three makers), and a table. | `46a61185`, `b2f41077`, `e04c285d`, `d390b281` |
| Fig. 5 | `fig-bench` | Typographic plate: the GI's twelve tool names, numbered as the GI numbers them, regrouped under the GI's own glosses (two hammers, three files, two in English, two unexplained); beside it the 2026 words. | `d1c99545`, `fba6f49b`, `f3769a5f`, `49cfaada` |
| Fig. 6 | `fig-lens` | One handle under a lens: the heart-jali spoon cropped to a strip with three framed spots, and three close views (CSS background crops of the same file, a sixth of its width each): slits ending in round holes, curved slits round a diamond, the second heart beside a dark spot. Static, complete at rest. | `69d7fbdb` |

The storyboard's Fig. 5 (the GI's emblem) is **not built**: no logo picture is held in `img/` and no fact describes the logo (G84, G85). Its slot is left out.

## Sentences cited (30)

- Masthead lede: `82f85416 ddd0f010` (what the craft is, its wood from the Durgampalli hills); `0a1bb0ff` (pallis of nardi and bikki, servers of kaldi); `089f864a` (carving on the handle, drilled to the pattern, filed); `af628651` (once men's, now mostly women's).
- Chapter 1 lede: `0e5ebcf1`, `91eb6efc`, `a39e29f2`. Fig. 1: dek `5ee0fe6a`; note `802082af`.
- Chapter 2 lede: `e8c87621`, `1ad69dd5`. Fig. 2: dek `95f157ed`; `53f663cf`, `93980e88`, `344ebff4`, `9ec93075`. Fig. 3: dek `0dbbc60a`; `b4b88b83`, `26de051f`, `74033904`, `ad34326f`. Fig. 4: dek `46a61185`; `b2f41077`, `e04c285d`, `d390b281`. Fig. 5: dek `d1c99545`; `fba6f49b`, `f3769a5f`, `49cfaada`. Fig. 6: dek `69d7fbdb`.
- Every fact was read whole with `get_facts` before its sentence was written.

## Pictures used (19 of the 21 workshop photographs)

Masthead `1dep8t`; Fig. 2 `11xxwg`; Fig. 3 `1smumk`, `1pziuk`, `162wk9`, `1bgb08`, `1fa8ur`, `1wn77k`; Fig. 4 `1orguo`, `1rz6rc`, `19igbg`, `1px_es`, `1hnkv1`, `1l19p3`, `1u4166`, `19uujb`, `1wftso`; Fig. 6 `1llm0x`. Left for other lanes: `1okwyp` (the floral-crown fork at an angle). Not used: `1_tkcz` (100 px) and `1hlv9j` (133 px), too small to show. No credit entry was changed; the handle strips and lens views are CSS crops of the files as held.

## Facts still waiting (proposal keys from `research-making.md`)

- `uday-make-005` (GI: motifs mainly Persian): when it lands, re-cite the chapter 2 lede's Persian sentence (now `e8c87621`, Incredible India) to the GI (Sanganeri r2 D47).
- `uday-make-039` (GI: designs of Persian and Muslim culture): Fig. 3.
- `uday-make-036` (GI: the vanki for contours; files and nails for geometric patterns): moves *vanki* in Fig. 5 out of "not explained".
- `uday-make-035` (GI: details with uli, golkadi, vanki, dabba, kathi, chani and nail, layer by layer) and `uday-make-037` (holes by drilling machine, golkadi and kathi): Fig. 5 and Fig. 6.
- `uday-make-028` (GI: no varnishes or chemical paints): a fourth clause for Fig. 2 if the surface chapter does not take it.
- `uday-make-026` (GI: small pieces of nardi, bikki and devadari; big of devadari or kaldi; differs from the district): belongs to the woods chapter's Fig. 13, not here.
- Gaps no research filled: G32 (how the carvers lay the grain; `91eb6efc` says it is undocumented), G34 (tool marks of drilling and filing), G62 (a pattern's name tied to a photograph), G63 (the names' meanings; Platts was read, nothing proposed), G64 (sizes of pieces), G82 and G83 (meanings and scripts of the craft's words), G84 and G85 (the emblem).

## Where this falls short of Ajrakh's and Agra's matching chapters (said plainly)

- **Fig. 1 states a prediction, not an observation.** No source says how Udayagiri's carvers lay the grain, so the figure draws what the slope-of-grain table predicts for a handle laid along it and says so; Ajrakh's and Agra's first figures drew what their crafts are recorded doing. The strengths are the Wood Handbook's for a member in bending, not measured on Udayagiri wood.
- **No continuous dial.** The storyboard's 0° to 90° dial and its "at 30° the handle has lost most of its strength" need values between the cited ones; the Hankinson curve's equation is not quoted whole in a fact, so only the four cited states are drawn. Grain is drawn as lines (direction only), not as cells: no published fact describes the cells' shape.
- **No drill holes drawn.** The storyboard's "drill, then file" layer needs the holes' places and sizes, which no source gives; Fig. 1's title keeps "drilled and filed" from the GI's words, and the close views of Fig. 6 show round-ended slits without calling them drill holes. The making chapter's Fig. 28 owns the sequence.
- **Chapter 2 has five figures, Agra's six;** the emblem is missing. Figs. 3 and 6 are static (no toolbar); Agra's lens moved. Fig. 4's gallery is photographs at no common scale, because no record gives sizes; only the six-inch order is drawn to scale.
- **No script names.** Telugu and Urdu forms of the woods, tools and patterns are not on the page (G83); every name is in Latin letters as the sources print them, and none is assigned to a language.
- **Press sources still carry three sentences:** `46a61185` (Outlook Traveller), `d390b281` (Gulf News), `e8c87621` (Incredible India), and `69d7fbdb` (aiacaonline). The first and last have no GI or paper equivalent held; `e8c87621` waits on `uday-make-005`.

## For the integration lane (lesson 36)

- Fig. 1 cites `5ee0fe6a` and `0e5ebcf1`: the grain chapter's Fig. 32 (Hankinson's rule) should draw the rule and link to Fig. 1 for these numbers, not restate them (lesson 24). `802082af` (the goruli used with care) is in Fig. 1; the making chapter should link, not retell.
- Fig. 5 cites the GI's tool list (`d1c99545`, `fba6f49b`) and the 2026 words (`f3769a5f`, `49cfaada`): the making chapter's Fig. 26 (the bench) should add each tool's job and link here for the names. `91747c2b` (the order of bagda, nice, golkari, knife tool and sandpaper, which glosses *nice*) is published and left for Fig. 25 or 26.
- The masthead cites `089f864a`; chapter 2 does not repeat it.
- Figure cross-links written: Fig. 3 and Fig. 4 to `#fig-grain-turn`; Fig. 6 to `#fig-gi-set`.

## Rules from Sanganeri's and Agra's reviews, as kept here

- No blank column: every figure is two columns from 1024 px with both sides of similar height (Fig. 1 views beside the toolbar and note; Fig. 2 photograph beside clauses; Fig. 4 ruler and sentences beside a three-column gallery; Fig. 5 plate beside the 2026 words); Fig. 6 is one column, a strip over three views.
- No pointer cells, no icon tables, no stock chart; labels 12 px at 360 (SVG `.lab` with `data-fit`), none on a fill: every label sits on the figure ground with a leader, and leaders change to the material ink where they cross the wood (lesson 37).
- Every grid is `minmax(0, 1fr)` with `min-width: 0` children (lesson 22); no raw `<` in text; no comments; braces and tags balance (stitch passes).
- No encyclopaedia cited.

## Cost

About 35 minutes of wall time (00:24 to about 01:00 local, 2026-12-05). About 260k tokens of context read and about 45k output tokens (estimate). One `get_facts` read per batch of facts (five calls), no fact proposed, no polling.
