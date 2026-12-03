# Fix lane "tail2": chapters 10 to 15 after review round 2

Sanganeri Hand Block Printing. Branch `craft-lane/sng-fix2-tail`, from `deploy/craft/Sanganeri-Hand-Block-Printing` at `c26a765f`. One agent, no subagents, 2026-12-03. The review numbers chapters with the masthead as 01, so its chapters 11 to 16 are files 10 to 15.

## Files

- `chapters/10-what-if.html`, `figures/fig-one-cloth.js`
- `chapters/11-people.html`
- `chapters/12-kin.html`
- `chapters/13-reading.html`
- `chapters/14-field.html`
- `chapters/15-differ.html`
- `img/`: `bagru-woman-printing-500.jpg` and `-960.jpg`, with their entry in `img/credits.json` (CC0, Anildiggiwal, Wikimedia Commons).

Stitch with the six kin crafts passes: 837 cited sentences, 123 sources, 81 numbered figures, 28 scripts. `node --check` passes on `fig-one-cloth.js`, `fig-differ.js` and `fig-quiz.js`. No local render: CI must show the new drawings.

## Defects, by number

- **D6, Fig. 67 (what-if cloth).** Its 18 sprigs and the eight small cloths' 40 are the buti traced from V&A 4497(IS), copied from Fig. 23's paths (`svg.ob-main`): stem, arms and leaves in syahi (the `rekh` path, stroke 24), the ten flower cups in begar. Each is drawn inline, never through `<use>`. At this size the cups' two slits are below a pixel and are left out; the outline of every cup is Fig. 23's. "Paste too thin" now spreads the black lines and flushes the red past the cups (CSS stroke widths on the same paths) in place of the old halos. The caption says the sprig is drawn not to scale and links Fig. 23.
- **D6 and D35, Fig. 72 (four grounds).** One traced buti, slits kept, on each ground: Sanganer white and Bagru cream with syahi and begar; Bagh with its cups red and black in turn; Ajrakh madder cups on a lime-white sprig on indigo. Not to scale, said in the caption.
- **D6, Fig. 78 (story panels).** All 91 stock flowers are the traced buti: cups red after the bath, pale geru before it, absent where the datai has not yet struck. Panel descriptions and the dek say so.
- **D30, People's half.** Jain and Hada's job workers, Kathju and Kashyap's 53.1 and 41.2 per cent, and the 2025 study's "not paid enough, no children in the craft" are gone from People. One line links to Figs. 61 and 64, and another to the market chapter's opening. Their places are taken by facts told nowhere else: three in four men have another family member printing (`aa0ecb27`), units so small every worker knows the employer (`05e80fb7`), and the GI's line that stakeholders pass the skill on (`b764f2ef`). The chapter title now says the workshops are small, not that the work is job work.
- **D31.** Change 1, harda, is out of the toolbar and off the large cloth; it stays last among the small cloths, unnumbered, with its sentence and a line saying why it is not a switch. The six switches are renumbered 1 to 6 on the toolbar, the discs, the small cloths and the table. The dek no longer repeats the tapai signature sentence (`1683035f`); it says what the cloth shows at rest.
- **D32.** Fig. 68 now has six stations, each with who does the job, its picture and a link to its stage in Fig. 14, and nothing retold: the dhobis (stage 1, link to Why Sanganer), the Chhipas who mix colour (stage 3, `f85e6802`, now cited only here: the what-if lede was moved off it), two printers in small units (stage 3, `05e80fb7`, and Rahul's words on printing behind ordinary house fronts, `a14dcefd`), the dyer (stage 6), the chhipa on the river bed (stage 7, link to Fig. 74), five people for the yellow (stage 11, link to Fig. 17). The Kharadis' station went: their woods and chisels are Figs. 9 and 10, and their name is Fig. 69. Dhulai's station went: no source names who does it.
- **D33.** Fig. 71 keeps four quotations told nowhere else (Shahrukh twice, Om Prakash twice), two columns from 768 px. "Amazing shine", "since the 14th and 15th century" and the fear of closure are gone; Rahul's two quotations moved, one to station 3 and one to the what-if lede. Kothari's songs, Pramod Kumar's last family and Dhall and Vats' night striking are gone from People.
- **D34.** Station 4's cement tubs are replaced by the copper-vessel drawing of Fig. 78's panel 6; station 5 is Fig. 78's panel 7, the cloth flat on the river bed; station 6 is Fig. 17's drawing of the five round the cloth. Each is copied inline with its own ids and its styles rescoped under `#fig-hands`.
- **D36.** Mathur's sentence (`83031700`) is told once, as Fig. 72's dek; the lede opens on the Rajputana Gazetteer. The pink Bagru sari is replaced by a CC0 photograph of a woman printing at Bagru on cream lengths.
- **D37.** Fig. 73 keeps seven steps where the crafts part: harda, the iron black and the red bath drawn as swatches (Bagru's red in `--dye-alizarin-red`, Ajrakh's black in `--dye-kut`, its red in `--dye-madder`), then after the red, the resist, the indigo vat and the river in each kin craft's sentences. Each Sanganer cell is a swatch or a name with a link to the figure that tells it; no Sanganer sentence is retold. Dropped: the red mordant, the yellow, the blocks, who prints, the GI.
- **D38.** The student version's hidden translations are `display: none`, so they reserve no height; the shown one is inline.
- **D39.** At 360 the glossary's term sits above its gloss at full width; two columns from 640 px.
- **D40.** The eight unnamed kit photographs are folded into one line naming what else the kit holds, said to match no row of the card by eye. Only the rind (row 6) and the twigs (row 10) stay pictured.
- **D41.** Fig. 81 is cut to one line after Fig. 80 naming the rod, gloves, bowl and bucket and saying none bears on printing or dyeing.
- **D42.** Below 640 px each recipe row is a card: number, then the local name across, then part, grams a litre and time side by side, each labelled. The table returns from 640 px.
- **D43.** Twenty quotations on the differ board mark the scan's errors: each garbled word replaced by its spelling in square brackets ("[thermal] heat", "[perfectly] white", "aluminum [sulphate]", "[paste] ([clay-lime]-gum-[insect] eaten [wheat] mixture)", "Sawai [Jai Singh]"), a stray page header shown as "[…]", and words that cannot be read with certainty kept with "[sic]" ("S^ng^nit [sic]", "za worters from Swat [sic]") or "[a word the scan garbles]". The source panel keeps the matched scan text. The dek says so.
- **D44.** The board is two CSS columns from 1024 px, each card unbroken, so every column flows on its own and no card is stretched.
- **D45.** The rain card's chart is gone; the card links Fig. 41.
- **D47, these chapters.** Cut: the practitioner's syahi sentence (`1c14a62d`, source 108) with Fig. 73's Sanganer cells; Jain and Hada's substitutes (`4fd58283`) from the field lede, replaced by Lewis (`76089451`), told nowhere else; Jain and Hada and India Water Portal's job workers (`04aa47e5`), the dhobis (`f61cea41`) and Gaatha's tapai (`631e3ec3`) from People. Re-cited: quiz question 13 now asks the GI application's 40:30:30 (`6b4ef494`) in place of India Water Portal's High Court split (`ebfcfab0`). Kept, because no GI, GI journal or paper held or read states the same (`read_source` on the GI application finds no Namdev, no Khatri, no syahi days, no tapai days): Namdev (`c1949b28`), the Khatris' arrival (`14e54404`), Gaatha's syahi days (`bd12e979`) and tapai days (`631e3ec3`) in Fig. 74, Akola's Lal Titri (`2e02d611`), the glossary's rekh, chirai and datai (`76c52386`), buti, buta, jhal and bel (`369762cb`), jaal (`a99d9d8d`), tapai "to warm" and ghat. The speakers' own words from India Water Portal (Om Prakash twice) have no other source. The clothing brand's blog (83) carries nothing in these chapters.

## Facts proposed

None. Every replacement is a fact already published.

## Where these chapters still fall short, said plainly

- **People.** Three of six stations show a drawing reused from another figure, not a photograph of the people at that step, and only two stations carry a cited sentence; the rest give who, the picture and the link. No source says how many work at each step or how each is paid, except the sari's three kaarigars, which the market tells. Fig. 69 (names) still repeats four history facts (Khatri arrival, Indian Textile Journal's four-fifths, Farrukhabad carvers, Cheepas mastering it from infancy) and the market's survey frame; the review did not flag them, and they are left.
- **Weight.** The traced buti is heavier than the stock flower: the what-if chapter grew from 72 to 102 KB, reading from 193 to 246 KB, people from 41 to 86 KB (the copied river-bed panel holds 24 sprigs). The paths repeat exactly, so they compress well, but the first-load and scroll weights must be read from the next render.
- **Kin.** Bagru's red is drawn in the page's `--dye-alizarin-red`, a record set for alizarin on alum, not a Bagru colour record; Bagru's black is drawn in syahi with its reddish tinge in words.
- **What-if.** The traced cups at 0.06 scale are about 2 to 3 px at 360; whether "paste too thin" reads at that size needs the render.
- **Field.** One object pictured with its row, the recipe, against Blue Pottery's drawers of objects.
- **Glossary.** Five glosses still rest on Jain and Hada or Gaatha alone, because no held GI or paper states those meanings.

## Tokens and minutes

About 25 minutes by the machine’s clock (17:54 to 18:19) and roughly 450,000 tokens of context, most of it the skills, the review, the chapters' markup and the fact reads.
