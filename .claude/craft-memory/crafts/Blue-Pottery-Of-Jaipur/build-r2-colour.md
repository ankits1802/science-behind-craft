# Fix lane r2-colour: the answer, the dough and the colour, after review round 2

Branch `craft-lane/bp-r2-colour`, from `deploy/craft/Blue-Pottery-Of-Jaipur` at 715ef2bd. Chapters `01-answer.html` (the review's chapter 02), `03-dough.html` (04) and `05-colour.html` (06), with their figure scripts. Stitch passes with `--with Nizamabad-Black-Pottery`: 496 cited sentences, 110 sources (115 before), 80 numbered figures. `node --check` passes on every script touched. No browser was run; the CI render is the test.

## The defects, by number

**D2 (Fig. 1 renders black). Fixed.** The plate was one `<g id="fig-dough-not-clay-plate">` in `<defs>`, drawn three times by `<use>`, and coloured by `--co` and `--cu` set on `.raw` and `.fired`, the parents of the `<use>`. In Chromium the clones in a `<use>` shadow tree are matched against the referenced element in `<defs>`, which has no `.raw` or `.fired` ancestor, so `var(--co)` was invalid at computed-value time, `fill` became unset, found no fill on any ancestor, and took its initial value: black. The three plates are now drawn inline (painted, fired, and the painted veil over the fired one), with no `<use>` and no local custom property. Each fill is a direct rule on a real ancestor class: `.raw .pl-co { fill: var(--dye-cobalt-oxide-black) }`, `.fired .pl-co { fill: var(--dye-cobalt) }`, `.fired .pl-cu { fill: var(--dye-copper-turquoise) }` and so on. The tokens are on `:root` in `frame.html`, so every `var()` resolves. At rest the right plate shows deep blue outlines and leaves and a turquoise ground; the left plate is the painted state, dark by design.

**D14 (Fig. 18 renders black). Fixed.** Same cause: eight tile parts in `<defs>`, 24 `<use>` copies coloured by `--px` set through `[data-ox]` on the `<use>`. Every part is now inline in each of the three tile copies, wrapped in `<g data-part data-ox>`. `--px` and `--line` are now set on real ancestors (the `[data-ox]` group and the `.t-raw` or `.t-fired` group), so ordinary inheritance carries them to the shapes. This is the very pattern the figure's own toolbar and strip swatches already used (`<g class="t-raw"><rect class="pt-fill" data-ox="cobalt">`), and round 2 saw those swatches filled, so the CI render already proves it for this markup. The fired manganese fill no longer passes `url()` through a custom property: a direct rule sets `fill: url(#fig-oxide-lab-mn)`. The script now finds `[data-part]` instead of `use[data-part]`. No other `<use>` is left in the three chapters.

**D3 (chapter 1's lead repeats the masthead). Fixed.** The lede no longer gives the absence of clay, the recipe or the moulds. It says what the masthead does not: Shepard's account of what makes a clay workable (yield point and extensibility, 38e26ced), that fuller's earth, the clay the statement of case names, is itself non-plastic by the Indian Bureau of Mines (d1a6fcf9, fd9035ea), and that the dough therefore cannot be hard-pressed on the wheel (20f22ef7, CBSE manual).

**D9 (Fig. 7 cut at 360). Fixed.** The `fig-scroll` with its 610 px minimum is gone. Below 768 px the seven cores are drawn as rows laid on their sides (`svg.dr-rows`, 328 wide), each with its name and parts above it, Elsewhere and Jaipur as two groups; from 768 px the upright cores (`svg.dr-cols`) are drawn to the panel, up to 900 px. Nothing lies past the panel at any width. The patterns live in a zero-size `svg.dr-defs` that is never `display: none`, so the legend and both drawings can reach them at every width (a pattern inside a `display: none` SVG has no layout object in Chromium and paints nothing).

**D10 (Fig. 7 in grey hatches, equal bands, pointer entries). Fixed.**
- Quartz is drawn in `--dye-quartz-white`, glass as clear shards and the clays in dark earth lines, as Fig. 6 draws them. No fact names a colour for the glass or for fuller's earth, so neither gets a fill.
- The four sources that give no parts are no longer equal bands. Each is cross-hatched (the hatch grammar's "no reading") with a dashed edge and one chip for each ingredient it names, in its order. The legend and caption say so.
- The three pointer entries now carry facts of their own: the School of Art's felspar and starch coat from the Jeypore Museum handbook (ce7d65e3), the statement of case's list of ingredients (fd9035ea) and the workshop's mixing and resting (36090219).

**D11 (Fig. 8's label over the drawing). Fixed.** "a wall rises, and holds" sat on the wheel head under the wall. It is now one line centred above the wall.

**D15 (Fig. 22 cut at 360). Fixed.** Below 640 px the matrix is replaced by the four glazes as rows (`ol.gl-phone`), each listing what it holds, with the madder edge and the element on each toxic ingredient. From 640 px the table shows as before, and it fits the panel there.

**D16 (chemistry told from encyclopaedias). Fixed for this chapter.**
- Fig. 19 drops its first panel: the spinel structure of cobalt(II,III) oxide from Wikipedia, and CAMEO's eighth-century sentence. It now rests on the Co<sup>2+</sup> speciation paper (02d27601, f9538052) for the title, dek and fired panel, on the Ilkhanid glaze study (c50cbcd2) for the fire, and on the Techno File column (42c0da78, cc232bcf) named as such. The thousand-cell grid becomes its third panel, with Wikipedia's 0.025 to 0.1 per cent named as Wikipedia's.
- Cut: the lead-tin yellow paragraph (CAMEO and Wikipedia on a European pigment), the lead paragraph (Digitalfire's PbO and frit leaching), Wikipedia's definition of a frit and Digitalfire's frit softening, and Wikipedia's 2 to 3 per cent of copper oxide.
- Kept short and attributed: Digitalfire's frit remelting (Fig. 22's dek), Digitalfire's thick-glaze cracking (Fig. 25), CAMEO's red lead and vermilion and Wikipedia's derivation of *sindoor* (Fig. 23). Fig. 18's caption says its colours as painted are the oxides as Wikipedia and CAMEO describe the powders, because no craft source states them.
- Fig. 1's painted colours have the same source, said once in its caption.

**D17 (element symbols at 11 px). Fixed.** Fig. 20's symbols are now `--text-ui` (14 px) at every width, through `--k`. Its two hatch patterns moved into a zero-size shared SVG: the legend's "sources differ" swatch referenced the phone table's pattern, which is `display: none` from 640 px and so painted nothing there.

**D48 (clay science in Fig. 8). Fixed.** Fig. 8 no longer cites 6fa4cd5d, so Wikipedia's "Clay" (source 9ca8854f) is off the page. Shepard's plasticity facts now carry a drawn panel beside the wheels: two plates of wet glass that slide but are hard to pull apart (b47451a8), with water lowering the yield point (16f3a493). The illitic-clays paper (f16c27e5) was never in Fig. 8. It is cited by 7a6778e6 in `06-fire.html`, another lane's chapter.

**D51 (pointers), in these chapters. Fixed.** Every pointer is gone or replaced by a fact:
- Fig. 7's three pointer entries (D10).
- Fig. 8's two-line pointer list (removed).
- Fig. 9's "Unfired" entry, now 449add2d, and its "Jaipur" entry, now the 80 per cent sentence itself (a3012896).
- Fig. 6's gum entry, now 941b0fef, moved from Fig. 10's card.

**D53 (facts told over and over), in these chapters. Fixed.**
- **The recipe.** It is told once, in Fig. 6's dek, where it is drawn. Chapter 1's lede and the dough lede no longer give it. Fig. 1's grain field counts it, and Fig. 7's workshop core draws it beside the other recipes.
- **One firing against two.** Fig. 1 no longer says it: its title, dek and label now give only the firing's 750 to 850 °C and five hours.
- **The 80 per cent of the quartz kept after firing.** Fig. 1 no longer tells it. It is told in Fig. 9, which draws it as eight of ten grains kept. The fire chapter still tells it (another lane; see below).

**D54 (narrow figures at 1440), in these chapters. Fixed.**
- **Fig. 6.** Its scoops and its parts list, with their photographs, sit side by side from 1024 px.
- **Fig. 7.** It is drawn to the panel (D9).
- **Fig. 8.** Shepard's glass plates sit beside the wheels.
- **Fig. 9.** Its states sit beside the field.
- **Fig. 19.** Its three panels are set in three columns.
- **Figs. 23 and 24.** The two pigment figures are paired side by side from 1200 px.
- **Fig. 25.** It is drawn up to 720 px.
- **Fig. 26.** Its tiles and records sit side by side from 1024 px.

**D52 (page 485 px wide at 360).** I found nothing in these three chapters laid out past the edge once Figs. 7 and 22 stopped depending on sideways scrolls. Two segmented controls were wider than 296 px and clipped their last button: Fig. 6 (now "Workshop" and "Statement of case") and Fig. 9 (now "Unfired", "Filaments" and "Fragments"). The lead's diagnostic has not named an offender to me.

## Figures changed, and what they draw

| Fig. | id | Form now | Facts drawn |
|---|---|---|---|
| 1 | fig-dough-not-clay | two inline plates, painted and fired, plus the fifty-grain field | d17e84b4 f4cf5943 99edc42b f48a60ce ab3382a7 38f34785 a994d92a 3fe08915 |
| 6 | fig-dough-parts | fifty scoops beside the five parts with their photographs | d17e84b4 cdf7a5b7 fd9035ea aa1baa13 |
| 7 | fig-dough-recipes | seven cores, upright from 768 px and laid on their sides on a phone; listed-only sources cross-hatched with chips | 1f0eb304 d73dee22 ecd171d3 81ae4418 a78353ef aa1baa13 fd9035ea d17e84b4 |
| 8 | fig-not-thrown | four bodies at the wheel beside Shepard's wet glass plates | a78353ef 20f22ef7 b47451a8 16f3a493 3ea8378f |
| 9 | fig-grains-held | the stonepaste field beside its four states | 449add2d ad627cd0 ff5e0bec 3f949c33 5cc01e35 a3012896 |
| 18 | fig-oxide-lab | inline tile, painted and fired, with the paint lab | unchanged |
| 19 | fig-cobalt-blue | three panels: in the fire, fired, one cell in a thousand | c50cbcd2 42c0da78 cc232bcf 02d27601 f9538052 5de05845 |
| 20 | fig-palette-elements | as before; symbols 14 px; shared patterns | unchanged |
| 22 | fig-glaze-recipes | glazes as rows on a phone, the matrix from 640 px | unchanged |
| 23, 24 | fig-sindoor, fig-two-yellows | paired from 1200 px | unchanged |

## Sentences written or rewritten

- **Chapter 1's lede:** 38e26ced; d1a6fcf9 with fd9035ea; 20f22ef7.
- **Fig. 1's dek:** f4cf5943.
- **The dough's lede:** 2f9e8ac5 (moved from the paragraph after Fig. 7, which is gone) and 4424190d (moved from the paragraph after Fig. 6).
- **Fig. 6's dek:** d17e84b4.
- **Fig. 6's gum entry:** 941b0fef.
- **Fig. 7's entries:** ce7d65e3, fd9035ea and 36090219.
- **Fig. 8's panel:** b47451a8 and 16f3a493.
- **Fig. 9's entries:** 449add2d and a3012896.
- **Fig. 19:** 02d27601 (dek); 42c0da78 with cc232bcf, attributed to Techno File; 5de05845, attributed to Wikipedia.
- **Fig. 22's dek:** 303eb3ed, attributed to Digitalfire.
- **Fig. 23's cards:** 627a5973 and a2b55e05, attributed to CAMEO; e7b476c2, attributed to Wikipedia.
- **Fig. 25's dek:** f64dffb8, attributed to Digitalfire.

## Where these chapters still fall short of Ajrakh

- Fig. 1 is a schematic plate. Ajrakh's Fig. 1 is a played vat with a balanced equation. This page's oxides have no reaction a source balances, so the figure shows the change of colour and not a mechanism.
- The colours as painted still come only from Wikipedia and CAMEO. No craft or peer-reviewed source held states that the cobalt paste is black before firing, so Figs. 1 and 18 depend on encyclopaedias for half of what they draw.
- Fig. 19's fired panel still leans on a Techno File column for four-fold against six-fold cobalt and for the yellow absorbed. The speciation paper confirms the tetrahedral form but says nothing of pink six-fold cobalt silicate.
- Fig. 7's phone layout and the Fig. 22 phone list are new and unseen: no render has checked them.

## For the lead and other lanes

- `06-fire.html` still tells the 80 per cent (a3012896) in a sentence. It is now told in Fig. 9, so the fire lane can point to Fig. 9.
- `04-making.html` tells 36090219 (mixing and resting the dough). Fig. 7's workshop entry now tells it too, because it moved out of the dough lede. One of the two can go.
- The illitic-clays paper (D48) is cited by 7a6778e6 in `06-fire.html`.
- A fact from a craft or peer-reviewed source stating the unfired colour of the cobalt and copper pastes would let Figs. 1 and 18 drop CAMEO and Wikipedia. None is held or queued that I found.

## Facts still waiting

None. Every sentence cites a published fact, and no figure needs a queued one.

## Tokens and minutes

About 230,000 tokens of context, one session, no subagents. About 30 minutes by the clock (02:15 to 02:45).
