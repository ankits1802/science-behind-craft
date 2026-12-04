# Agra Marble Inlay: storyboard

The design of a hand-built monograph for Agra Marble Inlay (slug `Agra-Marble-Inlay`), to beat Sanganeri Hand Block Printing, the best page live, and Blue Pottery of Jaipur, over the Kutch Ajrakh floor. It holds the craft's story, sixteen chapters and every figure: the one fact or quantity each shows, the facts or dataset behind it or the gap still to research, its form, what the reader does with it, how it reads at 360 px and on paper, and why the form beats a stock chart. The research it needs is in `research-gaps.md` beside this file, and the four research lanes and their targets are in `research-brief.md`.

Written 2026-12-03 by the storyboard lane. Reading only: nothing was proposed over MCP.

## How to read this file

- **Fact ids** are the first 8 characters of a KalaVigyan fact id, for example `99637fdd`. `get_page` with `parts: ["brief"]` lists every fact; `get_facts` with `craft_slug: "Agra-Marble-Inlay"` and `ids` gives one whole, with its quotes.
- **Gaps** are named **G01** to **G73**, each with its entry, its field and its shortlisted sources in `research-gaps.md`. **R1** to **R10** are the repairs in that file's section 2, and **E1** to **E14** the colour records in its section 6.
- **(cond.)** marks a figure whose central data is an open gap. Each says what it becomes if the research finds nothing. Nothing is drawn from memory.
- **Research** lines read: **Held** (every fact drawn is published), **Gap** (it waits on the named gaps, and says what it draws until they land), **Weak** (a held fact rests only on a web page or an encyclopaedia, and its repair is named).
- **Forms** are SVG, canvas, three.js or film, written by hand into the page from Sanganeri's frame and stitch (lesson 9). None is a library kind composed over MCP.
- **Colours** of depicted materials are specimen tokens in `<style id="kv-page-tokens">`, each with the fact that quotes its colour (lesson 12; section 6 of `research-gaps.md`). Data take chart tokens, maps take map tokens, and indigo is kept for controls. Lapis blue is a material, never a control.
- **Pictures** come from every good source, the field team's 21 photographs beside them ("Pictures, slot by slot").
- **At 360 px**: phone first, 44 px targets, text at 12 px or more, every grid `minmax(0, 1fr)` with `min-width: 0` children (lesson 22), no sideways page scroll. **At 1440 px**: no main column left blank beside the margin; narrow figures share a row. **On paper**: the still at rest, its words kept as text.

## The rules this design obeys from the first draft

Each rule below comes from Sanganeri's reviews (`build-brief.md`, "Rules from Sanganeri's reviews") or the lessons, and each is answered here by design, not left to a fix lane.

| Rule | How this storyboard keeps it |
|---|---|
| **The traced motif** (lesson 23; Sanganeri r2 D6, D15, D35) | One inlaid flower is traced once, early, from one licensed piece (P3, gap G67): every petal, leaf and stem as its own closed path, one path per stone piece. Figs. 1, 3, 8, 16, 25, 27, 29, 61 and 64 to 70, and the story panels (Fig. 80), copy those paths. No stock daisy, no rosette clip art, no heart. Where no fact gives the flower's size, the figure says "not to scale". |
| **Facts told once** (lesson 24) | "Where each central fact is told", near the end, gives each central fact one figure. Elsewhere it is a word and a link. The hardness of each material is drawn only in Fig. 1; the acid response of each stone only in Fig. 9; the GI's stages only in Fig. 25; the GI's names and dates only in Fig. 53. |
| **No icon tables** (Sanganeri r1 D15, D26, D41, D52, D58) | Stones are photographed specimens or drawn as their own texture; tools are the field team's photographs; products are museum objects. No grid of identical glyphs anywhere. Counts are said in a sentence or drawn as the real thing at its number. |
| **No blank column** (r1 D2, D8, D21, D51, D52, D68) | Each figure's "1440" line says what fills the panel. Narrow figures pair in one row: Figs. 6 with 7, 10 with 12, 14 with 15, 33 with 34, 37 with 38, 41 with 42, 58 with 61. A margin holds notes and at most one small picture per spread. |
| **No pointer figures** (r1 D27, D46) | No figure or cell reads "told in Fig. N". A figure that would only point is folded into the one it points to. |
| **No encyclopaedia carries a fact** (r1 D24, D75; r2 D47) | Four Wikipedia records and six general-web pages carry held facts today. Repairs R4 and R5 re-source each one to the GI journals, G&G, GSI, UNESCO, ASI or a paper; a fact that rests on Wikipedia alone is not drawn. Section 2 of `research-gaps.md` lists them by fact. |
| **Readable at rest** (r1 D9, D16, D31, D47, D67) | Labels at 12 px or more at 360; a label never sits on a fill or a rule; it sits in a light label box or on a leader. |
| **Phone layouts** (r2 D22, D39, D42) | At 360 a label-and-text row becomes the label above the text; a wide table becomes one card per row; every ledger in this file says its phone form. |
| **Translations** (lesson 25; Sanganeri round 4) | The page reads in English, Hindi and Urdu (Fig. 77), each translation carrying the English's citations, counted once. Urdu matters here: the craft's name, *parchin kari*, is Persian, and the GI and Direct Create describe a workforce many of whose members read Urdu (G58). Native terms appear in Devanagari or Nastaliq only where a reviewed source prints them (G71). |
| **Every good picture used** (ground rule 7; lessons 6, 7, 11) | 26 slots are filled from museums, Commons, Flickr and the field set; 17 of the 21 field photographs are placed in chapters, and the four left out are second views of an object already placed ("Pictures, slot by slot"). |
| **Black and dark materials in dark mode** (Blue Pottery r6 D9; Sanganeri r4 D5) | Black marble, onyx and palawa carry a light keyline and a lifted fill in dark mode, never an empty gap. |
| **No colour through `<use>`** (lesson 13) | Every stone's fill is drawn inline in its token. |

## The craft's own story

Agra's inlayers today cut hard, coloured stones and set them into Makrana marble so closely that the stone seems to have grown out of it. The Taj Mahal is where the technique reached its peak and where the marble's fame comes from; it is the craft's history and its pattern book, never its subject.

1. **Hard stones in a soft bed.** The GI names the stones: agate, turquoise, cornelian, jasper, mother of pearl, malachite and lapis lazuli, with black marble, set in marble in Agra (`7ac200e6`), the same list with bloodstone called "unique to Agra" (`b1acb5a4`), and coral and gold or silver foil for accents (`31d19827`, `bbecd041`). Their colours are the GI's: carnelian bright reddish-orange for floral patterns (`3db396d3`), jasper red, yellow, green and brown for earthy tones (`d597da6d`), malachite green with swirling patterns (`4198b3f8`), lapis vivid blue (`6c9163b3`). The bed is Makrana's white marble, "hard, durable and white" and a royal stone for the Mughals (`08175e7e`), or black or Boroda green marble or soapstone (`a493fc67`, `4cd54950`). The GI calls Indian marble "one of the hardest materials to work" (`8002a791`). Yet by scratch hardness, mineralogy will very likely put calcite below the quartz stones that dominate the GI's list (G01). That gap between the stones and their bed decides every step: what cuts what, what grinds what, and what must be fitted to what.
2. **Two trades.** Sadakars do the basic cutting and carving, aided by machines; Pachikars do the inlay, with an expertise like cutting and polishing jewellery stones (`648a6726`). The machines are country-made, for cutting, grinding, buffing and polishing, but curvilinear designs still need the chisel and the hammer (`89af04fa`).
3. **The sequence.** A master artist divides the panel with geometric tools and draws the design at 1:1 (`a8bcabbf`). The drawing is traced on brass and cut into a template for every piece (`a640c825`). The colour scheme and the stones are chosen by shade (`22c17098`) and sourced (`4cd54950`). The design is traced on the base with a sharp tool (`a89dde1f`), or drawn in henna (`3993227a`, `22d69abc`). Each stone is shaped on an emery wheel (`5d8f2ca5`), on the hand-driven *saan* and *kamaani*, held in the fingertips against a wheel turned by a cane rod with a leather band (`99637fdd`). Grooves are chiselled so each piece fits perfectly (`e948191f`). The stones are glued in, "traditional methods like charcoal or modern methods like araldite" (`786eb00e`), left to dry (`a790ddb8`), then ground with graded grits and rubbed with pigments and wax (`63b5ec3e`), and polished with a powder on moist muslin and finally zinc powder (`f011cc7e`).
4. **Stone first, or groove first?** The sources disagree on the order. In the GI's account the design is traced on the base before the stones are cut (`a89dde1f`, `5d8f2ca5`). In Core77's, each shape is ground to fit its neighbours first; then the plate is painted with henna, the pieces laid on it and their outlines scratched in, and only then are the grooves carved (`1e102bac`, `22d69abc`). In G&G's, the pattern is drawn in henna and the space carved before the pieces fill it (`3993227a`, `fbe2f6dc`).
5. **A flower of many pieces.** A single flower or leaf is often many stones put together (`5e0d9efc`); Direct Create counts as many as 40 pieces for one flower, a week's work (G26). The pieces are a few millimetres (`0f5ef5be`). The fit must leave no gaps (`1e102bac`), the joins almost invisible (`fbe2f6dc`), so that the stone seems to have grown out of the marble (`135aa2f9`).
6. **The glue, in four accounts.** A paste of sugar cane, beeswax, honey, lemon juice, marble dust and lentils (Core77, `aba7d260`); charcoal or araldite (the GI, `786eb00e`); "pressed into place and fixed with a burning charcoal" (Global InCH, `786eb00e`); "organic glue" (G&G, `fbe2f6dc`); a trade secret (Outlook Traveller, `94289d1d`).
7. **The marble.** Makrana's is calcitic, one of only two calcitic marbles in India (`2a54db1a`), over 98 per cent calcium carbonate (`40e688ca`), its grains interlocked for strength, hardness and translucency (`e4a35710`), absorbing 0.04 per cent water (`934c34aa`), with no free silica (`0275c9d0`), and white for centuries where marbles with more iron and magnesium turn grey, black or yellow (`b071dd95`). It is quarried 20 to 75 m deep at Makrana in Nagaur district (`4aa03b59`, `abfd1a93`), nearly 400 km from Agra (`7a7ac3b4`), from folded bands of the Ajmer Formation (`4bcd764d`, `35da5ddb`), and the quarrying scores a major injurious impact on its land (`8912c10f`, `c8b379c8`).
8. **The air.** The marble that makes the craft is attacked by Agra's air: acid gases turn calcite to gypsum (G14), and carbon and dust turn the Taj's marble brown (G16). A clay pack draws the stain out (G18). The Supreme Court drew a trapezium round the Taj and moved the industries out (G62). Three of the inlay's own stones (malachite, mother of pearl, coral) are carbonates like the marble; the quartz stones are not (G15, G21).
9. **From mausoleum to souvenir.** The technique reached its peak under the Mughals, especially after the Taj Mahal was built (`ed8a1a72`). Its origin is disputed: Italian artists, Persian experts or an independent Indian tradition (`d3d10f8b`, `c9def5c9`, `acb33fef`, `0d75e092`). As royal patronage waned, artisans made table tops and boxes for Europeans (`9da916fd`); after the British conquest, travellers bought souvenirs and "a whole industry came to life" (`a24c1ff1`); by about 1860 to 1870 Agra's craftsmen made table tops and chess boards for tourists (`fe227967`). Today: table tops, plates, chess boards, coasters, vases, elephants and Taj replicas (`c8590876`), over 2000 designs (`2ac7b867`).
10. **A GI renamed twice.** Application 216, "Agra Marble Inlay Work", filed in 2010, was withdrawn (`e12e3c4a`). Application 661, "Agra Stone Inlay Work", was filed on 30 September 2019 by the Handicrafts Exporter's Association (`fe96ae8a`), advertised on 26 November 2024 (`e6c93e6a`) and registered as "Agra Stone Inlay Craft", certificate 659, on 27 March 2025, valid to 29 September 2029 (`05fb6857`). The bed carries its own GI: Makrana Marble, application 405 (`9f2fbdcd`, quote to repair, R3).
11. **The people.** Many young artisans leave a labour-intensive trade that pays little (`8178037a`). Skills passed to men, within the family (`5323d9a8`). The craftsmen are believed to descend from the Taj's builders (`e4a2c671`, a hypothesis), while Havell's records make the Taj's inlayers Hindus from Kannauj (`c55b9542`). The fingers that hold the stone to the wheel are abraded by it (`7611b34d`). The quartz stones' dust is silica (G41), where the marble's is not (`0275c9d0`).

### The page checklist's three lists

- **Mechanisms:**
  - scratch hardness ordering what cuts what: steel on calcite, emery and diamond on quartz (G01 to G03, with `ce42ae67`, `5d8f2ca5`, `f2b5ac95`);
  - abrasive wear, steep with the ratio of abrasive to surface hardness (G06), and the graded grits that shrink the scratch (`63b5ec3e`, G07);
  - a bow drive turning a wheel back and forth (`99637fdd`, G05);
  - adhesion by a thermoplastic set with heat (charcoal) against a thermoset that cures (araldite) (`786eb00e`, G19);
  - light scattered among birefringent calcite grains, so thin marble glows (`e4a35710`, G08);
  - structural colour in nacre (G10);
  - colour from transition metals and a sulphur radical in the stones (G21);
  - calcite's anisotropic thermal expansion loosening grains (G11);
  - acid attack on carbonates and sulphation to gypsum (G14, G15);
  - deposition of light-absorbing carbon and dust (G16);
  - adsorption into a clay pack (G18);
  - respirable crystalline silica from grinding quartz stones (G41).
- **Ambiguous terms, each glossed where it first appears:**
  - parchin kari, parchinkari, pachhikari, pacchikari, pachchikari (`7129567d`, `41402286`; scripts G71);
  - pietra dura, *commesso di pietre dure* (`f8b99ddc`, `7796af95`);
  - Pachikar, parchinkar, parachinkar (`648a6726`, `3993227a`, `e948191f`); Sadakar (`648a6726`);
  - *saan* and *kamaani* (`99637fdd`; glosses G71);
  - *tanki*, *chheeni*, *hatora*, *barma*, *prakaar* (`ce42ae67`, `121bdb9c`, `839974ce`);
  - cornelian or carnelian; onyx or black marble for the calligraphy (`12942a0a`, `6fa8edd2`);
  - selam, alabaster ("Italian marble"), gorara or gorahari, palawa or palewa (`53f449b6`, `eaf666c2`, `8d059e27`, `6993e008`, `d1a52953`);
  - "hot" and "cold" stones, the GI's own words for how a stone treats the artisan (`eaf666c2`, `d1a52953`);
  - araldite (G19); emery (G04);
  - "hard": scratch hardness, toughness and workability are three different things (G01, G02, G11);
  - Makrana, Makrana region, Parbatsar (`abfd1a93`);
  - Agra Marble Inlay Work, Agra Stone Inlay Work, Agra Stone Inlay Craft (`e12e3c4a`, `fe96ae8a`, `05fb6857`);
  - Itimad-ud-Daulah, I'timad al-Daula, Itmad-ud-Daula.
- **Signature fact:** the stones are harder than their marble bed, so the marble is chiselled to receive pieces that only an abrasive can shape, and the whole surface is then ground flush until the joins vanish (`7ac200e6`, `08175e7e`, `5d8f2ca5`, `e948191f`, `63b5ec3e`, `135aa2f9`, with G01). This is Agra's counterpart to Ajrakh's vat moment: the reader finds that the "hardest material to work" is among the softest things in the flower, if G01 confirms what mineralogy references give.

## The chapters and their order

The order follows the work's own logic: what the object is, what it is made of (the stones, then the marble and where it is quarried), how it is made and the physics and chemistry of cutting and fixing, then why Agra, what Agra's air does to marble, history, the market and the GI, the people and their health, the what-if, kin, reading and sources. Ajrakh's order is not copied. The stones and the marble each get a chapter because the craft is the meeting of the two; Makrana gets a chapter because it is a different district from the craft's, with its own geology and its own cost.

There is no field-photograph chapter: the field set is 21 photographs of tools, and every one that shows something is placed in the chapter that needs it (Figs. 24, 25, 28, 30, 31). The reviewer should not expect a drawer at the end.

| # | Chapter (rail name) | Its question | Figures |
|---|---|---|---|
| 1 | The answer (Answer) | What makes Agra inlay: why are the stones set in a softer stone, and how does that decide the work? | 1 |
| 2 | The work (The work) | What does the GI say Agra stone inlay is, what is it called, what is it made into, and what does fine work look like? | 6 |
| 3 | The stones (Stones) | Which stones, what are they made of, why are they coloured, and where did they come from? | 6 |
| 4 | The marble (Marble) | Why Makrana marble: what is it, why does light pass into it, and what does Agra's year do to it? | 5 |
| 5 | Makrana (Makrana) | Where does the marble come from, how is it quarried, how much is left, and what does taking it cost the land? | 5 |
| 6 | How it is made (Making) | What happens, in what order, by whose hands and with what tools? | 5 |
| 7 | Abrasive, bow and glue (Cut and fix) | How is a stone harder than steel shaped, ground flush and held in its groove? | 7 |
| 8 | Why Agra (Why Agra) | Why is the work done in these lanes of this city? | 3 |
| 9 | Marble against air (Air) | What does Agra's air do to calcite, who measured it, and what did the courts order? | 6 |
| 10 | History (History) | Where did the technique come from, and how did it pass from mausoleum to souvenir? | 8 |
| 11 | Market and the GI (Market) | What is registered, who buys, and what does the trade lose to cheaper copies? | 5 |
| 12 | The people and their health (People) | Who does the work, how is it passed on, and what does it do to the hands and lungs? | 6 |
| 13 | What if (What if) | Change one thing on one table top: what goes wrong? | 7 |
| 14 | Kin crafts (Kin) | Which crafts share its stones and its science? | 2 |
| 15 | Reading tools (Reading) | How to read, hear, test and cite the page, in English, Hindi and Urdu | 8 |
| 16 | Sources (Sources) | Where the sources differ, and every source numbered once | 3 |
| | **All** | | **83** |

Of the 83, 11 are the site's own tools (Fig. 72, the concept atlas; Figs. 73 to 80, the reading tools; Figs. 82 and 83, the source list and the credits); **72 are bespoke**, the differ board (Fig. 81) among them. 12 bespoke figures are conditional on an open gap (cond.), and 10 more name a smaller fallback. If every conditional search failed, 8 would be dropped (Figs. 18, 43, 44, 56, 57, 62, 63, 70) and 2 would fold into neighbours (Figs. 34, 50), leaving 62 bespoke figures, above Ajrakh's 48. The figure count is level with Sanganeri's (78 bespoke planned, 80 numbered as rendered); this page must beat it on ideas and research, not on count (see "Shortfalls foreseen").

---

## 1. The answer

The masthead and one figure.

**Masthead paragraph.** Five sentences answer "What is Agra stone inlay?", each cited:
1. Agra's inlayers set agate, turquoise, cornelian, jasper, mother of pearl, malachite and lapis lazuli into white Makrana marble (`7ac200e6`, `08175e7e`).
2. Sadakars cut and carve the marble with machines; Pachikars shape each stone on an emery wheel turned by hand with a bow, to a brass template (`648a6726`, `99637fdd`, `a640c825`).
3. Grooves are chiselled into the marble so that each shaped stone fits perfectly, and the stones are fixed with glue, by charcoal in the old way or araldite in the new (`e948191f`, `786eb00e`).
4. Ground with graded grits and rubbed with pigments and wax, a fine piece looks as if the stone grew out of the marble (`63b5ec3e`, `135aa2f9`).
5. The work reached its peak after the Taj Mahal was built, and was registered in 2025 as the geographical indication Agra Stone Inlay Craft (`ed8a1a72`, `05fb6857`).

Beneath it, "The answer, part by part" sends each sentence to the figure that draws it (Figs. 8, 29, 33, 32 and 53), as running text, not a figure.

**Plate P1, masthead.** One piece of today's Agra inlay, close enough to see white marble, the coloured stones and a join ("Pictures, slot by slot", P1). The masthead label gives the name in English, with पच्चीकारी and پرچین کاری only once a reviewed source prints them (G71). It carries the GI line (application 661, certificate 659, `05fb6857`), the place (Nai Ki Mandi and Taj Ganj, `67c4eb1c`) and the grade line, which follows each source's work (lessons 17, 18).

### Fig. 1. Harder than its bed: one flower, its stones and its tools on the hardness ladder

- **Shows, at rest:** one inlaid flower (the traced motif, P3) on a slab of Makrana white, and beside it a vertical ladder of scratch hardness.
  - Each material of the flower sits on the ladder at its rung, as a chip cut from the flower itself: carnelian and the other quartz stones, lapis lazuli, turquoise, malachite, mother of pearl, and the marble (G01). The marble's chip carries the GI's words "one of the hardest materials to work" (`8002a791`), so the reader sees where the hardest-to-work stone actually sits.
  - The tools sit on the same ladder as brackets: the steel chisels the GI names, *tanki* and *chheeni* (`ce42ae67`); the emery wheel of the *saan* (`5d8f2ca5`, `99637fdd`; emery's corundum, G04); and diamond, for the diamond-tipped chisel Outlook Traveller reports (`f2b5ac95`, G03). The field team's cutting blades are never called diamond unless G13 finds their maker's specification saying so. Each bracket reaches down over everything that tool can scratch.
  - Beneath the flower, one petal in section: the groove chiselled in the marble (`e948191f`), the stone sliver ground to its template (`a640c825`), the glue line (`786eb00e`) and the face ground smooth (`63b5ec3e`, `201daf78`). The sliver's thickness is drawn only if G27 gives it; otherwise the section says "thickness not to scale".
- **Form:** SVG. The flower is the traced motif, each piece filled inline in its stone token (E1 to E10), never through `<use>` (lesson 13). The ladder runs from 1 to 10, its rungs labelled with each material's name in a light label box on a leader, never on the fill. A second ruler beside it, folded at rest, draws the same materials at their measured hardness (G02), so the reader sees that the ladder's steps are not equal: the last step, corundum to diamond, is longer than all the others together if G02 confirms what Broz and colleagues measured.
- **Reader:**
  - Three tool buttons: Chisel, Emery wheel, Diamond. Pressing one lights, on the flower itself, every piece that tool can cut and dims the rest, and opens its cited sentence: the chisel lights the marble and whatever else G01 places below steel, the emery lights every stone, diamond lights all. The thing a reader would not guess: the steel chisel cannot touch the carnelian that it sits beside.
  - "Ladder or measured": a two-way switch unfolds the measured ruler.
  - At rest no button is pressed, and all three brackets are drawn, so the still holds the whole answer.
  - Nothing moves by itself; reduced motion changes nothing.
- **360 / paper:** the flower on top at full width; the ladder beneath it laid horizontally, 1 on the left and 10 on the right, chips above the line and tool brackets below; the petal's section under the ladder; the three buttons as a 44 px segmented control. On paper: the flower, the horizontal ladder with all three brackets, the section.
- **1440:** the flower and the vertical ladder side by side across the panel, the section and the measured ruler below them at full width.
- **Research:** Held: the stones, the marble, the tools, the stages (`7ac200e6`, `08175e7e`, `8002a791`, `ce42ae67`, `5d8f2ca5`, `99637fdd`, `f2b5ac95`, `e948191f`, `786eb00e`, `63b5ec3e`, `a640c825`). Gap: every number on the ladder (G01, G02, G03, G04), the sliver's thickness (G27), the colour records (E1 to E10). No rung is drawn until G01 holds it. Lesson 4 binds: a mineralogy source gives a fact about its mineral, and the figure ties it to Agra only through the GI's own list of stones and tools.
- **Why this form:** Ajrakh's Fig. 1 shows one change, green to blue; Sanganeri's shows one cloth split by the sun. Agra's answer is an order: what is harder than what, and therefore which tool meets which stone. Set on the object itself, the ladder turns a table of numbers into the reason for the craft's sequence, and the measured ruler shows that the ladder lies about distance, which no stock bar chart of Mohs numbers would show.

---

## 2. The work

What the GI says Agra stone inlay is, what the work is called, what it is made into, and what fine work looks like.

**Opener P2.**

### Fig. 2. The GI's work, clause by clause, on one table top

- **Shows:** the GI's definition of the work, each clause pinned where it shows on one table top:
  1. a marble base and semi-precious stones, a technique dating to the Mughal era (`c4e605e2`);
  2. carving, inlaying, engraving and sculpture together (`8002a791`);
  3. the inlay of agate, turquoise, cornelian, jasper, bloodstone, mother of pearl, malachite and lapis lazuli, "unique to Agra" (`b1acb5a4`);
  4. floral, geometric and nature-inspired patterns (`34e069bd`);
  5. the real skill in floral and geometrical lattices, not in the tiny Taj replicas (`37398927`);
  6. reflecting the pietra dura of the Taj Mahal and Fatehpur Sikri (`5c06dcde`);
  7. a sequence perfected in the 17th century and largely unchanged for over 400 years (`bae7a480`).
- **Form:** an annotated specimen: the table top is the V&A's Agra table top of about 1860 to 1870 (P2, 1104-1874, `fe227967`) shown whole at 768 px or less (lesson 27), with seven numbered leaders. Pressing a clause outlines its region (a 2 px ink-1 outline, never a fill) and opens its quoted words. Clause 2 names the four arts in the GI's words; the figure claims which of them this table top shows only where its museum record says so.
- **Reader:** the seven clauses as a numbered toolbar; at rest every leader is drawn.
- **360 / paper:** the table top above, the clauses below as a numbered list. **1440:** the table top across two thirds, the clauses beside it. On paper: the specimen with numbered callouts and the list.
- **Research:** Held. A modern Agra table top would be a stronger specimen than an 1870 one (P2, alternative); the V&A piece is chosen because its record dates and places it.
- **Why this form:** a GI is a definition a buyer must recognise on a real object. Pinning each clause to a real Agra table top teaches recognition, which a list of clauses cannot.

### Fig. 3. A flower, taken apart

- **Shows:** a single motif made of different stones put together (`5e0d9efc`); as many as 40 pieces for one flower, shaped and inlaid in a week (G26); pieces only a few millimetres across, ground from thin sheets (`0f5ef5be`); each shaped individually, which is why it is slow (`5d8f2ca5`).
- **Form:** the traced flower (P3) as an exploded drawing in SVG: every piece lifted off the marble along its own short ray, numbered, named by its stone. A count line reads the pieces drawn, against the sources' "as many as 40". The empty grooves stay drawn in the marble under the lifted pieces.
- **Reader:** a slider closes the explosion: the pieces fall into their grooves one by one in the order the reader chooses (petals, leaves, stem). Pressing a piece names its stone and opens its sentence. At rest: half exploded, so both the pieces and the grooves show.
- **360 / paper:** the flower at full width, the pieces' list in two columns below. On paper: the exploded still and the list.
- **Research:** Held for the many pieces and the slowness. Gap: G26, the 40 pieces and the week (Direct Create's quote sits inside `5e0d9efc` but not in its sentence; R6 proposes it as its own fact, and a stronger source is sought). Gap G67, the traced flower.
- **Why this form:** "many pieces" is a count, and a count of pieces in a flower is best read off the flower taken apart. The grooves left behind show that every piece has its own place in the marble.

### Fig. 4. As if it grew out of the marble: the join under a lens

- **Shows:** the mark of fine work, the stone seeming to grow out of the marble (`135aa2f9`); stones grooved so the contact between them is almost invisible (`fbe2f6dc`); each shape fitting without gaps (`1e102bac`); the hues and shades of the stones making leaves and flowers appear almost real (`b98424d8`).
- **Form:** a magnifier over a high-resolution photograph of an inlaid flower (P4). Three fixed lens powers show the same join at reading distance, at arm's length and at the photograph's full resolution. The lens never adds detail the photograph does not hold.
- **Reader:** drag the lens along a join; the three powers switch with a 44 px control. At rest: the lens sits on a petal's tip at the middle power, with its join visible.
- **360 / paper:** the photograph full width, the lens a fixed inset below it. On paper: the photograph with the three lens views beside it.
- **Research:** Held. A measured joint width in Agra's work (none found) would let the lens carry a scale; without it the lens carries none, and says so.
- **Why this form:** "almost invisible" is a claim about seeing. Only the reader's own eye, moving closer, tests it.

### Fig. 5. What Agra makes, set at one scale

- **Shows:** the products the sources name: table tops, plates, chess boards, coasters, flower vases, decorative elephants and Taj replicas (`c8590876`), with the GI's pen stands, votive holders and animal gifts (`c8590876`); selam soapstone pieces limited to 10 to 12 inches by its softness (`d1a52953`).
- **Form:** real objects, never silhouettes: each a museum or open photograph (P5) cut out and set at one scale where its record gives a size, standing on one floor line. An object no record measures is set apart on a shelf labelled "not to scale". Selam's 10 to 12 inch limit is drawn as a dashed height line across the floor, and every object above it is one that soapstone could not make.
- **Reader:** press an object for its record, its maker's date and its source. At rest every object is captioned.
- **360 / paper:** the measured objects in one scrolling row inside `.fig-scroll` (positioned, lesson 15), the unmeasured shelf beneath. On paper: both rows.
- **Research:** Held for the list and selam's limit. Gap: G47 (sizes of Agra objects in museum records) and P5 (open photographs of today's coasters, plates, elephants and replicas).
- **If the research fails:** the V&A's Agra table top at its recorded size and the list in words.
- **Why this form:** the craft has shrunk from walls to coasters (Fig. 51 tells when); here the reader sees what it makes now, at its true sizes, and where the soft stone stops.

### Fig. 6. Flowers of paradise, cut today

- **Shows:** flowers central to the Taj Mahal's decoration because they stood for the flora of Paradise (Koch, `029a956d`); real flowers among the craftsmen's inventions: lilies like martagon lilies, tulips, poppy blossoms, buds and calyxes (`c0d8791b`); the Taj's floral ornament inspiring an industry of inlaid souvenirs (`7996925f`); today's floral, geometric and nature-inspired designs, over 2000 of them (`34e069bd`, `2ac7b867`). Giraldo-Cañas assigned the Taj's stone flowers to plant taxa (G68).
- **Form:** a herbarium sheet: each flower named by a source is set as an inlaid flower (a photograph crop, P17) beside a public-domain botanical plate of the plant (P22), with its taxon where G68 gives it. One row is today's: an Agra piece's flower beside the Taj flower it follows, only where a source ties them (G69).
- **Reader:** press a flower to open its plate, its taxon and its sentence.
- **360 / paper:** one flower per card, inlay over plate. **1440:** a sheet of four pairs.
- **Research:** Held for the flowers and the symbolism. Gap: G68 (taxa; BOTANY), G69 (today's repertoire). This is the BOTANY field's first figure.
- **If the research fails:** the pairs without taxa, and no "today" row.
- **Why this form:** a flower cut in stone is a botanical claim. Setting it beside the plant lets the reader judge how close the stone came to the living thing, which Koch's and UNESCO's words (`b98424d8`) only assert.

### Fig. 7. Pietra dura, parchin kari, pachhikari: one technique, five names

- **Shows:** pietra dura, Italian for "hard stone" (`f8b99ddc`); *commesso di pietre dure*, "composition of hard stones", in Florence (`7796af95`); parchin kari, literally "driven in" (`41402286`); pachhikari or parchinkari, the art of inlaying coloured or semi-precious stones into a stone base (`7129567d`); the Pachikars and Sadakars who do it (`648a6726`).
- **Form:** a typographic plate. Each name is set in its own script where a reviewed source prints it (Latin; Devanagari and Nastaliq, G71), with its literal meaning, its language and its source, and a thin line from each name to the trade or the place that uses it.
- **Reader:** press a name to hear it (the site's Listen voice) and open its sentence.
- **360 / paper:** one name a block. **1440:** the plate beside Fig. 6 in one row.
- **Research:** Weak: `41402286` and `7129567d` rest partly on Wikipedia; R4 re-sources them to Impart, G&G or Koch, and drops the Wikipedia quote (`hide` in `source-classes.json`, lesson 26). Gap: G71 (scripts).
- **Why this form:** the names carry the technique's history: a stone's hardness in Italian, the act of driving in in Persian. A plate gives each its root and its users, which a glossary entry scattered through the page would not.

---

## 3. The stones

Which stones, what they are made of, why they are coloured, and where they came from.

**Opener P6** (a tray of the stones, if a single licensed photograph shows them; otherwise the chapter opens on Fig. 8).

### Fig. 8. The GI's palette, stone by stone

- **Shows:** each stone the GI names with its colour and its use, in the GI's words: agate green, blue, purple and yellow; turquoise sky blue; cornelian orange and red; jasper red and yellow (`7ac200e6`); carnelian's bright reddish-orange in floral patterns (`3db396d3`); jasper's red, yellow, green and brown for earthy tones (`d597da6d`); malachite's deep, swirling green (`4198b3f8`); lapis's vivid blue, used in royal palaces and tombs (`6c9163b3`); coral's red or pink for accents (`31d19827`); mother of pearl (`7ac200e6`); black marble (`7ac200e6`); bloodstone (`b1acb5a4`); gold or silver foil for edges, borders and highlights (`bbecd041`).
- **Form:** a specimen tray of photographed stones (P6): each a cut or polished specimen at one scale, its name, its GI colour words and its use beneath. The specimens are real photographs, not swatches. The tray's colours become the page's stone tokens (E1 to E10).
- **Reader:** press a stone to see its piece light in the traced flower (a small inset of Fig. 1's flower, the only repeat of it, drawn small) and to open its sentence.
- **360 / paper:** two specimens a row. **1440:** a tray of six across, two rows, the inset flower in the margin.
- **Research:** Held for every colour and use. Gap: P6 (open specimen photographs, one per stone); E1 to E10.
- **Why this form:** a palette is a set of real materials. A tray of the stones themselves teaches the reader to know carnelian from jasper, which named swatches cannot.

### Fig. 9. The acid test: four of the materials fizz

- **Shows:** a drop of dilute acid on each material: calcite (the marble), malachite and aragonite (mother of pearl and coral) are carbonates and give off carbon dioxide; the quartz stones (agate, carnelian, jasper, onyx, bloodstone), turquoise and lapis do not (G15, G21). The reaction CaCO3 + 2H⁺ → Ca²⁺ + CO2 + H2O is written once, under the marble.
- **Form:** a lab in SVG: a row of polished specimens from Fig. 8's tray drawn as flat chips, a dropper above. Each chip's formula sits under it (G21).
- **Reader:** drag the dropper over a chip: bubbles rise from the carbonates and the drop beads on the rest. At rest: every chip already carries its drop, bubbles drawn on the four that fizz, so the still holds the answer.
- **360 / paper:** chips in two rows of five. On paper: the rest state with all drops.
- **Research:** Gap: G15 (calcium carbonate and acid; the carbonate test), G21 (each stone's formula). Each fact is about its mineral; the page ties them to Agra only through the GI's list (lesson 4).
- **Why this form:** this is the fact that joins three chapters: the glue's lemon juice (Fig. 33), Agra's acid air (Fig. 40) and the what-if (Fig. 67). A drop on each chip shows it once, plainly, where a table of formulas would not.

### Fig. 10. Why each stone has its colour

- **Shows:** what colours each stone: copper in malachite and turquoise, iron in carnelian and red jasper, a sulphur radical in lapis lazuli, and none in white calcite (G21); the GI's own claim that Makrana stays white because it has negligible iron and magnesium (`b071dd95`).
- **Form:** a light-and-absorption figure: white light enters each specimen from the left as a spectrum band; the band leaving the stone is drawn with the absorbed part cut out at the wavelengths the source gives, and the colour left over is the stone's. Each stone's colour-causing element or ion is drawn at its site in a small structure fragment.
- **Reader:** press a stone to see its absorption; a "white calcite" chip shows a band passing through whole.
- **360 / paper:** one stone a row, spectrum in and out. On paper: all rows.
- **Research:** Gap: G21 (chromophores and absorption bands from a mineralogy or spectroscopy source). Without measured bands, the figure draws only the cited element and the colour, with no spectrum.
- **Why this form:** colour is subtraction from white light. Drawing the band that goes in and the band that comes out teaches that, where a colour swatch shows only the result.

### Fig. 11. Mother of pearl: colour without a pigment

- **Shows:** nacre is aragonite in thin layers, and its colours come from light interfering between them (G10); mother of pearl is in the GI's list (`7ac200e6`), as "shell".
- **Form:** a section of nacre platelets drawn to their cited thickness (G10), two light rays reflecting from successive layers and recombining. Above it, a polished chip of mother of pearl whose sheen shifts with the viewing angle.
- **Reader:** tilt the chip with a slider (or the device, where allowed); the colour returned shifts as the path difference changes, computed from the cited thickness and labelled as computed. At rest: the chip at one angle, with the colour band for three angles printed beside it.
- **360 / paper:** chip above, section below. On paper: the three-angle band and the section.
- **Research:** Gap: G10 (platelet thickness and the interference mechanism, a peer-reviewed source on nacre).
- **If the research fails:** the section and the chip without a computed colour shift.
- **Why this form:** structural colour is a geometry. Only the section and the tilt show where the colour comes from.

### Fig. 12. Five beds, from soapstone to marble

- **Shows:** the bases the GI names and how it describes each:
  - selam, "white, soft, cold and not harmful", limited to items of 10 to 12 inches (`d1a52953`);
  - alabaster, "Italian marble", white, soft and smooth "as gypsum type", but "hot and harmful" (`eaf666c2`);
  - gorara or gorahari, harder than selam and alabaster, polishing from grey to bright pink and green to black, "harmful" (`8d059e27`);
  - palawa, a black stone, hard against other soapstones, with heavy and harmful dust (`6993e008`);
  - Makrana marble, "hard, durable and white" (`08175e7e`), with black and Boroda green marble (`a493fc67`).

  What each is as a mineral and how hard (talc, gypsum and the rest; G23, G01).
- **Form:** five slabs stacked like a geological column, each photographed (P8) and cut to a band, its GI words beside it in quote type, its mineral and hardness to the right. The GI's "hot" and "cold" are set as the GI's own words, never translated into temperature.
- **Reader:** press a slab for its sentence and its mineral.
- **360 / paper:** one slab a card. **1440:** the column beside Fig. 10 in one row.
- **Research:** Held for the GI's words. Gap: G23 (what each local stone is), G01 (hardness), P8.
- **Why this form:** the bed decides the price, the size and the risk to the worker. A column of real slabs carrying the GI's own judgements shows that choice; it is also where the cheaper copies of Chapter 11 begin.

### Fig. 13. Where the stones came from, then and now

- **Shows:** the Taj Mahal's stones brought from far places: China, Tibet, Afghanistan, Sri Lanka (Ceylon), Turkey, Russia (`6aead77b`), and from Rajasthan: yellow Jaisalmer limestone, Khatu rainbow sandstone (`6f330134`), Makrana (`7a7ac3b4`); and where today's Agra workshops get their stones (G24).
- **Form:** a map of Asia on Natural Earth with India under the Survey of India outline. Each source region is drawn as a hatched area in its stone's colour, with an arc to Agra. A two-way switch, "for the Taj" and "for Agra today", lights each era's arcs; regions named by both stay lit in both.
- **Reader:** press a region for its stone, its source and its era.
- **360 / paper:** the map with a list of regions below, one per row. On paper: both eras, with dashed arcs for the Taj's and solid for today's.
- **Research:** Weak: `6aead77b` rests on the EGU presentation and Wikipedia (R4). Gap: G24 (today's sources).
- **If the research fails:** the Taj's map only, titled as the Taj's.
- **Why this form:** provenance is distance. The switch shows whether the craft still reaches as far as its monument did, a question no earlier page has put to its own materials.

---

## 4. The marble

What Makrana marble is, why light passes into it, and what Agra's year does to it.

**Opener P9.**

### Fig. 14. Calcite, not dolomite: two marbles in a land of dolomite

- **Shows:** Makrana's and Sirohi's are the only calcitic marbles in India; all others are dolomitic (`2a54db1a`); Makrana's is over 98 per cent calcium carbonate, with less than 2 per cent of magnesium oxide, iron oxide, silica, alumina and sulphur (`40e688ca`); calcium oxide 50 to 56 per cent and magnesium oxide 0.90 to 1.77 per cent (`1ab01cb9`); white varying to grey or pink with its impurities (`ca0f0e28`); white for hundreds of years where marbles richer in iron and magnesium go grey, black or yellow (`b071dd95`).
- **Form:** two crystal drawings, calcite's rhomb and dolomite's, each with its formula (G21 for dolomite), and between them a hundred-gram block of Makrana marble cut into its stated parts by mass, the impurity sliver drawn at its 2 per cent. A small map of India's marble districts (G31) marks Nagaur (LGD 110) and Sirohi (LGD 115) as the two calcitic ones. The three shades of `ca0f0e28` are three polished chips beside the block (E11).
- **Reader:** press the impurity sliver to open its five named oxides; press a district for its marble.
- **360 / paper:** block, then crystals, then map. **1440:** shared with Fig. 15.
- **Research:** Held for the composition and the GI's claims. Gap: G31 (the distribution of India's marbles, IBM), G21 (dolomite), G17 (a mineral-chemistry source for why iron and magnesium discolour marble, beyond the GI's own claim).
- **Why this form:** "calcitic" is a mineral and a share. A block divided by mass beside the two rhombs makes the 98 per cent concrete, and the map shows how rare it is.

### Fig. 15. Grains that interlock, and a drop of water

- **Shows:** the close interlocking of Makrana's grains gives it strength, hardness and translucency (`e4a35710`); its water absorption is 0.04 per cent, the lowest of the calcitic marbles (`934c34aa`); it is harder and more resistant to abrasion than Greek and Italian marbles, and easy to work, with no free silica (`0275c9d0`).
- **Form:** a thin section of Makrana marble at its published scale (P9, G12, G29), its grain boundaries traced as a second layer. Beside it, a drawn table top of a stated mass with the water it would take up at 0.04 per cent, labelled as computed.
- **Reader:** toggle the traced boundaries over the micrograph; change the table top's mass to see the computed water.
- **360 / paper:** micrograph above, the computation below. **1440:** paired with Fig. 14.
- **Research:** Held for the claims. Gap: G29 and G12 (a published micrograph, grain size and the porosity of other marbles for comparison).
- **If the research fails:** a drawing labelled "schematic, not Makrana's own grains", the computation kept.
- **Why this form:** interlocking is a texture. The micrograph shows it; the computation makes 0.04 per cent mean something on a real object.

### Fig. 16. Light in the marble: why a thin slab glows

- **Shows:** Makrana's interlocked grains give it translucency (`e4a35710`); light entering marble is scattered many times and absorbed little, so it travels millimetres before it leaves (G08, measured coefficients); the inlay stones differ: carnelian and agate let light through, lapis, malachite and jasper do not (G09).
- **Form:** a canvas lab. A slab of marble with a lamp behind it; the light leaving the front face is computed from the cited scattering and absorption coefficients for the chosen thickness, and labelled as computed. Set into the slab, a carnelian and a lapis piece from the traced flower, each drawn translucent or opaque as G09 states.
- **Reader:** a thickness slider at the cited values; a "lamp in front, lamp behind" switch. At rest: three slabs of different thickness side by side, lit from behind, so the still shows the fall-off.
- **360 / paper:** the three slabs in a row above the slider. On paper: the three slabs.
- **Research:** Held for translucency. Gap: G08 (Jensen and colleagues' measured coefficients for marble, or a stone-science source), G09.
- **Why this form:** translucency is a depth. Only a lit slab whose glow falls off with thickness shows how deep the light goes, and the two set stones show why some flowers glow and others do not.

### Fig. 17. One grain, two images: calcite's double refraction

- **Shows:** calcite bends light by two different amounts, so a clear calcite crystal doubles what lies under it (G08, its two refractive indices); every grain in the marble is such a crystal, turned its own way, which is why light scatters at the grain boundaries rather than passing straight through (G08).
- **Form:** a clear calcite rhomb drawn over a line of text from this page ("Agra"); the text is doubled by the cited offset for the rhomb's drawn thickness, computed and labelled. Below, a cluster of grains, each with its optic axis drawn as a short line in its own direction, and one ray bending at each boundary.
- **Reader:** drag the rhomb over the text and turn it: the second image circles the first. At rest: the rhomb at one angle with both images drawn. Reduced motion: the turn steps in four fixed angles.
- **360 / paper:** rhomb over text, grains below. On paper: both.
- **Research:** Gap: G08 (refractive indices, birefringence; a mineralogy reference, and a source that links birefringence to marble's translucency). If no source makes the link, the grains panel is dropped and the rhomb stands as calcite's own property.
- **Why this form:** the reader can test double refraction with a finger. The doubled word makes "birefringence" something seen before it is named.

### Fig. 18. Marble in Agra's year (cond.)

- **Shows:** calcite expands with heat by different amounts along and across its axis, which over repeated heating loosens the grains of marble and can bow thin panels (G11); Agra district's year: mean monthly temperature from 14.2 °C in January to 33.9 °C in June, the warmest month's maximum 40.1 °C and the coldest month's minimum 8.1 °C (`/api/map/districts/118`, CHELSA 1981 to 2010, read 2026-12-03).
- **Form:** one calcite grain drawn at the centre of a year dial. As the month hand moves, the grain stretches along one axis and shrinks along the other by the strain computed from the cited coefficients and the month's temperature, magnified and labelled "magnified, computed". Around the dial, each month's temperature from the district data.
- **Reader:** drag the month hand. At rest: January and June drawn as two outlines over each other.
- **360 / paper:** the dial at full width. On paper: the two outlines and the month ring.
- **Research:** Dataset held (Agra district 118). Gap: G11 (calcite's coefficients and the decohesion mechanism). No source ties this to Agra's inlay, so the caption claims only the physics and the district's temperatures, never damage in Agra.
- **If the research fails:** dropped; the district temperatures are used only in Fig. 34.
- **Why this form:** this replaces a climate chart that would say nothing about the craft. One grain under the district's own year says what heat does to calcite.

---

## 5. Makrana

Where the marble comes from, how it is quarried, how much is left, and what taking it costs the land. A different district from the craft's (Nagaur, LGD 110), so its place figures never stand in for Agra's.

**Opener P11.**

### Fig. 19. From Makrana to Agra, and to eight other cities

- **Shows:** Makrana, in the Makrana and Parbatsar tehsils of Nagaur district (`abfd1a93`), at the eastern margin of the Thar Desert with an ancient history of marble mining (`8b333576`), the oldest of India's marble towns by The Hindu's account (`b7798c9f`); the Taj's marble brought from there, nearly 400 km (`7a7ac3b4`); Makrana marble used in buildings, monuments, sculpture and handicrafts, and sold in Jaipur, Delhi, Agra, Kolkata, Ajmer, Banaras, Gaya, Allahabad and Haridwar (`aa51dc34`); the IUGS's Global Heritage Stone Resource, the first in Asia (`adb28084`).
- **Form:** a map on the site's relief, Rajasthan and Uttar Pradesh with the Survey of India outline. Makrana's marble leaves as nine arcs to its nine named markets, Agra's drawn heavier. The Nagaur and Agra districts carry their LGD outlines.
- **Reader:** press a city for its sentence; press Makrana for its heritage-stone record.
- **360 / paper:** the map, a list of the nine markets below. On paper: the same.
- **Research:** Held. Weak: `adb28084` rests on Wikipedia, the EGU presentation and the Hindustan Times (R4: re-source to the IUGS list or the nomination paper, G29). Gap: G36 (how the marble travels).
- **Why this form:** the craft's bed comes from another state. One map shows the road and that Agra is one market among nine, which neither a distance bar nor a sentence does.

### Fig. 20. Folded bands: the marble's shape underground

- **Shows:** the deposits belong to the Ajmer Formation of the Kumbhalgarh Group of the Delhi Supergroup (`4bcd764d`); the bands formed by tight isoclinal folding (`35da5ddb`); five prominent bands delineated from satellite imagery by the GSI (`7002c5bb`), six bands over 20 km in the GI journal (`14e85d7e`); 800 mines and quarry licences along about 13 km of strike from Matabhar to Bilu-Mored (`516d51c6`), open pits stretching more than 22 km (`12d9a03a`).
- **Form:** three.js block diagram of isoclinal folds with a drawn SVG still at first paint (Blue Pottery r1 D7). The top face is the GSI's map of the bands and quarry belt (G30); the reader cuts the block along the strike to see how folded layers reach the surface as parallel bands. The two counts, five and six, are drawn as the GSI's bands with the GI's count as a dashed label ("the GI journal counts six"), never as a seventh band.
- **Reader:** drag to turn; a slider moves the cut. Reduced motion: four fixed cuts.
- **360 / paper:** the still at 1:1 with the slider below. On paper: the still and its top-face map.
- **Research:** Held for the formation, folding and counts. Weak: `35da5ddb`'s 1450 Ma quote is Wikipedia's (R4; G29 re-sources the age). Gap: G30 (the GSI's map figure).
- **Why this form:** "isoclinal" is a shape. A block the reader cuts shows why one folded seam surfaces as several parallel bands, and why the sources count them differently.

### Fig. 21. Into the pit

- **Shows:** quarries 20 to 75 m deep, the marble dug and blasted and cut with steel saws (`4aa03b59`); quarrying by the rope and bucket method along the strike and dip of the bands (`8eb6f182`); open pits worked by traditional labour-intensive methods when the Taj was built (`12d9a03a`).
- **Form:** a cross-section of one quarry to scale, its walls following the dipping band, with the 20 m and 75 m depths as ledges, a rope-and-bucket hoist at the lip and a person drawn at scale at the bottom.
- **Reader:** a depth slider from 20 to 75 m moves the floor; the person stays at scale.
- **360 / paper:** the section tall and narrow, scale bar beside it. On paper: both depths.
- **Research:** Held.
- **Why this form:** depth is the quarry's fact, and only a section at scale shows a person at the bottom of 75 m.

### Fig. 22. How long will Makrana last? One document, two answers

- **Shows:** the 2014 GI journal for Makrana Marble gives production as about 6.5 million tonnes a year (`b0281261`) and, elsewhere, as about 6.5 lakh tons a year (`27b8859b`); reserves as 55 million tonnes (`1d78f13c`) and, elsewhere, "more than 5.5 million tons of deposit presently available" (`9d282686`); IBM's figures, where they arbitrate (G31).
- **Form:** the reserve drawn as one block of marble; each production figure as a slice cut from it, a year's worth, at true proportion. The two readings stand side by side with the Sources-differ hatch. Under each pairing, the years the reserve would last, labelled as computed and marked Inferred, from four combinations of the two production and two reserve figures.
- **Reader:** choose a production reading and a reserve reading; the block shows how many slices it holds.
- **360 / paper:** the two blocks stacked, each with its slices. On paper: the four combinations in a small table.
- **Research:** Held for the four figures. Gap: G31 (IBM or Rajasthan DMG to arbitrate).
- **Why this form:** a tenfold disagreement inside one government document is the fact. Drawing slices from a block shows what each reading means for the quarry's life, which two numbers in a sentence hide. No earlier page has drawn a dispute within a single record.

### Fig. 23. What the quarrying costs the land, and the quarrymen's lungs

- **Shows:** the GSI's 1997-98 environmental impact matrix for Makrana's mining without mitigation, total score −3875, "major injurious impact" (`8912c10f`), its rows and cells (G30); washouts from waste and slurry dumps contaminating soil and groundwater near the dumps (`c8b379c8`); Rajasthan's marble slurry (G37); respiratory disease among Makrana's marble workers (G43), and the state's pneumoconiosis policy (G64).
- **Form:** the GSI's Table-4 redrawn as its own grid, activities against environmental components, each cell holding the GSI's score as a number with a tint (a facsimile of the record, not a heatmap of invented values), its total in the corner. Beside it, a section through a slurry dump on the land, the washout drawn into the soil and the water table as `c8b379c8` states, to no depth scale. A third panel, the workers' finding, drawn only if G43 holds.
- **Reader:** press a row to read its activity's cells.
- **360 / paper:** the grid as one card per activity row. On paper: the full grid.
- **Research:** Held for the total and the washouts. Gap: G30 (Table-4's cells), G37, G43, G64.
- **If the research fails:** the total, the washout section and no worker panel.
- **Why this form:** the GSI scored the damage cell by cell. Showing its own grid keeps every number its source's, and the slurry section shows where the damage goes.

---

## 6. How it is made

What happens, in order, by whose hands and with what tools.

**Opener P12.**

### Fig. 24. The design: a rosette built with a divider

- **Shows:** a master artist plans each design, dividing the panel into systematic sections with traditional geometric tools and making a final sketch at 1:1 (`a8bcabbf`); the divider, *prakaar*, draws concentric circles for geometric patterns (`839974ce`); the field team's divider (P14, `field-3bf395f7ea86`).
- **Form:** a construction lab in SVG: the reader builds a geometric border or rosette traced from an Agra piece (G67; failing that, the CC0 six-pointed star of Itimad-ud-Daulah, P17b), step by step with a drawn divider: circles, divisions, the lines that join them. The field team's divider photograph stands beside the construction, cropped to the tool on its grid.
- **Reader:** "Next step" and "Back" through the construction; each step's sentence names what the divider does. At rest: the finished construction with its construction lines faint.
- **360 / paper:** the construction square at full width, the photograph below. On paper: the finished construction with every line.
- **Research:** Held for the design stage and the divider. Gap: G67 (a geometric border on an Agra piece to trace).
- **Why this form:** the GI calls the craft's real skill "floral and geometrical lattices" (Fig. 2). Building one with the divider teaches how a compass alone divides a circle, which a picture of a pattern never does.

### Fig. 25. One table top through the GI's stages

- **Shows:** the GI's stages, in its order, on one drawn table top, with who does each:
  1. the design at 1:1 (`a8bcabbf`), the colour scheme and tonality, stones chosen by shade (`22c17098`);
  2. the drawing traced on brass and cut into templates by a specialist (`a640c825`);
  3. base and inlay stones sourced to suit the design; the base white or black marble or soapstone (`4cd54950`);
  4. the design traced onto the base with a sharp tool (`a89dde1f`);
  5. the stones cut and shaped on an emery wheel, time consuming because each part is shaped alone (`5d8f2ca5`);
  6. grooves cut with a chisel so the shaped stones fit perfectly (`e948191f`);
  7. the stones inlaid with glue (`786eb00e`);
  8. left to dry so they are properly pasted (`a790ddb8`);
  9. ground and polished through graded grits, then rubbed with pigments and wax (`63b5ec3e`);
  10. hand polished with a powder on moist muslin; the final polish with zinc powder (`f011cc7e`).

  Sadakars at the machine stages and Pachikars at the inlay stages (`648a6726`), as a lane along the bottom.
- **Form:** the stage figure, at rest showing all ten states of one table top in a row of drawn panels, each panel the same table top (the traced flower) after its stage: blank slab; template sheet; chosen stones; traced outline; cut pieces; empty grooves; set stones; drying; ground smooth; polished. Under the panels, a photo row places the field team's photographs at their stages: the engraving tools at stage 4 (`field-753506913837`), the tipped chisels at stage 6 (`field-498a55690641`), the hand and piece at the polishing wheel at stage 9 (`field-905553c37177`), and the Commons demonstration photographs where they show a stage (P13).
- **Reader:** press a panel to enlarge it with its sentence and its photograph; the Sadakar or Pachikar lane lights. A "the order, as the GI gives it" note links Fig. 26 for the other sources' orders.
- **360 / paper:** the panels as a vertical strip, two per row, each with its sentence; the photo row interleaved at its stage. **1440:** two rows of five, the photo row beneath. On paper: all ten.
- **Research:** Held.
- **Why this form:** the GI's sequence is a single object changing. Ten panels of one table top keep the object constant, so each stage's change is the only difference, as Ajrakh's stage player did for cloth; the photo row ties the drawings to Agra's own tools.

### Fig. 26. Stone first, or groove first? Three sources' orders

- **Shows:** three sources' orders of the same work, aligned:
  - the GI: trace the design on the base, cut the stones, cut the grooves, inlay (`a89dde1f`, `5d8f2ca5`, `e948191f`, `786eb00e`);
  - Core77: grind each shape to fit without gaps, cover the plate with henna, lay the pieces and scratch their outlines, carve the grooves, glue, smooth with a grindstone shard that also removes the henna, wax (`1e102bac`, `22d69abc`, `201daf78`, `aba7d260`);
  - G&G: the parchinkar draws the pattern in henna, carves the space, fills it with thin polished pieces with organic glue, grooved to fit (`3993227a`, `fbe2f6dc`); a bow saw coated with abrasives fashions the slivers (`d04e2883`).
- **Form:** a sequence alignment: three horizontal tracks, one per source, each step a labelled block in the source's words; lines join the same step across tracks, and where the order crosses, the lines cross. The crossing is the figure's point.
- **Reader:** press a step to open its quote and locator; press a source to light its track.
- **360 / paper:** three stacked lists, steps numbered, with the matching step's number in the other lists beside each. On paper: the alignment.
- **Research:** Held. Weak: Core77 is a design magazine (C); its order is shown as Core77's, never as the craft's. Gap: an Agra source on the order, so that a fourth track can be added (G58, G60).
- **Why this form:** where sources disagree about order, a timeline of one of them hides the other two. An alignment shows exactly where they cross: whether the stone is fitted to the groove or the groove to the stone.

### Fig. 27. The template and the piece

- **Shows:** the whole drawing traced on a brass sheet and cut by a specialist into templates of every component (`a640c825`); the craftsman matching each shape to its template (`a640c825`, Direct Create's quote); each shape ground individually to fit precisely (`1e102bac`).
- **Form:** the traced flower's template sheet drawn as brass, every piece cut out as a hole; beside it a stone piece being brought to its hole. The edge mismatch is drawn magnified in a circular inset.
- **Reader:** drag a piece onto its template; a "grind" control removes the excess in three passes until the inset shows the edge meeting the brass.
- **360 / paper:** the sheet above, the piece and inset below. On paper: the sheet and the three passes.
- **Research:** Held. Weak: the second quote of `a640c825` is Direct Create (C); the GI's own quote carries the sentence.
- **Why this form:** a template is a tool for fit. The reader fitting one piece learns what the brass is for faster than from a sentence.

### Fig. 28. The bench, then and now: the GI's tools and the field team's, on one inch

- **Shows:** the GI's traditional tools: the cold chisel, *tanki*, and the flat chisel, *chheeni* (`ce42ae67`); the hammer, *hatora* (`121bdb9c`); the pen drill, *barma*, and the divider, *prakaar* (`839974ce`); the hand-driven *saan* and *kamaani* (`99637fdd`); country-made machines for cutting, grinding, buffing and polishing (`89af04fa`); water jet cutting and work to CAD drawings (`2550dff1`). Beside them, the field team's tools photographed in Agra in November 2026, each on an A3 sheet with a one-inch grid.
- **Form:** a specimen drawer of the field photographs themselves, each cropped to its tool with its grid left visible and scaled so the grid squares match, so the tools stand at true relative size (a scaling of pictures, not a cited value). Where the GI names a tool of the same kind, its name and sentence hang on the drawer's label, marked "matched by eye", never as the field team's identification. The drawer holds:
  - the angle grinder (`field-99b65d7eeeba`);
  - the four-inch marble cutting blade (`field-c53e73be3c07`);
  - a packet of small marble cutting discs with their mandrel (`field-12a4f4c3f04e`);
  - a cutting wheel (`field-3a69826e2e20`);
  - two strip blades (`field-682506e36dd1`);
  - the flat hammer (`field-7c976955e9a7`);
  - a sculpting tool (`field-f79bfc2b469d`);
  - two engraving tools (`field-627a259f748f`);
  - four tipped chisels (`field-e4ad28b846c5`).

  The bench grinder, the blade's close-up and the rating plate go to Fig. 31; the divider to Fig. 24; three close-ups to Fig. 25's photo row.
- **Reader:** press a tool to open its photograph whole in the Lightbox, with its caption and the GI's matching sentence.
- **360 / paper:** two columns of crops with a shared one-inch bar. **1440:** five across, two rows. On paper: the drawer with its bar.
- **Research:** Held for the GI's tools. A photograph is never cited for a measurement (the lead's decision for Sanganeri, 2026-11-28): no dimension is written beside a tool unless a record gives it. Gap: G28 (a source on which machines Agra's workshops now use).
- **Why this form:** the field set is a kit of today's tools on a scale; a drawer at one scale makes them comparable and lets the GI's older names sit beside them without claiming the field team's identification.

---

## 7. Abrasive, bow and glue

How a stone harder than steel is shaped, ground flush and held in its groove, in the sources' own terms.

**Opener P15** (the field team's bench grinder in its room, `field-620745c0e8da`, if Fig. 31 does not take it).

### Fig. 29. The saan and the kamaani: a wheel turned by a bow

- **Shows:** lapidaries shape the stones on a hand-driven tool, *saan* and *kamaani*, the tiny pieces held in the fingertips against an emery wheel rotated by hand "with great precision" by a cane rod with a leather band (`99637fdd`); the bow-driven wheel and how it turns, back and forth with each stroke (G05); bow-driven lapidary wheels elsewhere: Khambhat's bead grinders and Florence's lapidary lathe (G05).
- **Form:** a mechanism drawing in SVG: the cane bow, its leather band wrapped once round the wheel's spindle, the emery wheel, a fingertip holding a petal against the rim. A stroke of the bow turns the wheel one way, the return stroke the other, drawn as two arrows.
- **Reader:** drag the bow: the wheel turns with it and reverses on the return; the petal's edge loses a sliver toward its template line at each pass. At rest: the bow at mid-stroke, both arrows drawn. Reduced motion: two stills, stroke and return.
- **360 / paper:** the mechanism at full width, a labelled list below. On paper: the still with both arrows.
- **Research:** Held for the tool and its parts. Gap: G05 (the bow drive's mechanism, and any measured speed), G71 (what *saan* and *kamaani* mean, from a reviewed source).
- **Why this form:** a bow drive is a motion, and its reversal is what a reader would not guess. Working the bow makes it plain.

### Fig. 30. What grinds what: the abrasive must be harder

- **Shows:** abrasive wear falls steeply when the abrasive is not clearly harder than the surface, by about a factor the tribology literature gives (G06); emery is corundum with iron oxides (G04); diamond is harder than corundum (G03); a bonded cutting wheel from an Agra workshop (`field-6d2fa4f0e937`).
- **Form:** a grinding lab at grain scale in SVG: one abrasive grain dragged across a stone surface, ploughing a groove whose depth follows the cited wear relation for the chosen pair, labelled as computed. Below, a curve of relative wear against the hardness ratio, drawn from the cited relation, with the chosen pair's point on it. The abrasives offered: quartz sand, emery's corundum, silicon carbide, diamond; the surfaces: Makrana's calcite and carnelian (hardness from G01, G02).
- **Reader:** pick an abrasive and a stone; the grain ploughs or skids, and the point moves on the curve. At rest: emery on carnelian (ploughing) and quartz sand on carnelian (skidding) drawn side by side.
- **360 / paper:** the two grains stacked, the curve below, the pickers as two segmented controls. On paper: the rest pair and the curve.
- **Research:** Gap: G06, G04, G03, G01, G02. The field photograph shows a wheel only; it is never read for its grit.
- **If the research fails:** the two grains with the cited hardness rule in words and no curve.
- **Why this form:** "use a harder abrasive" is a ratio with a threshold. A curve with the reader's own choice on it shows the threshold, which no earlier page has drawn.

### Fig. 31. From the bow to the motor

- **Shows:** today's machines beside the bow: the field team's electric bench grinder and polishing machine in a workshop room (`field-620745c0e8da`); the angle grinder's rating plate (`field-ac0a724c3d05`), its rated speed and disc size taken from the maker's published specification, not read off the photograph (G13); the four-inch cutting blade's segments and discoloured hub, close up (`field-c5e1b32c3ae4`), its abrasive named only from its maker's specification (G13); the bow-driven wheel's speed where G05 gives one; country-made machines (`89af04fa`); the marble chiselled with a diamond-tipped chisel and the stones cut on a hand-operated machine (`f2b5ac95`).
- **Form:** two wheels drawn at their true diameters, the bow's and the angle grinder's, each with an arrow whose length is the rim speed computed from the cited diameter and rotational speed and labelled as computed. The three photographs stand in a row beneath.
- **Reader:** press a wheel for its sources; a "one second" control traces how far a point on each rim travels in a second, computed.
- **360 / paper:** wheels stacked, photographs in a row of three. On paper: both wheels and the photographs.
- **Research:** Gap: G13 (the grinder's specification), G05 (the bow wheel's speed). Held: `f2b5ac95` (Outlook Traveller, C; R5 re-sources it).
- **If the research fails:** the photographs and the cited machines in words, and no speeds.
- **Why this form:** the change from bow to motor is a change of speed. Two rims at true size with their computed reach show its scale, where a sentence would say only "faster".

### Fig. 32. Grit by grit: how a surface goes flush and bright

- **Shows:** grinding and polishing in stages with graded grits of hard stone, then continuous rubbing with pigments and wax (`63b5ec3e`); hand polishing with a traditional powder on soft, moist muslin, the final polish with zinc powder (`f011cc7e`); a grindstone shard smoothing the face after inlay and removing the henna, then a layer of wax (`201daf78`); polishing compounds kept as trade secrets (`7cb0890c`, R2); grit sizes by a standard (G07); where marble and harder stones are ground together, the softer wears faster and the harder can stand in relief (G06).
- **Form:** a surface profile under a lens, drawn as a cross-section line across one join: marble on the left, carnelian on the right. Each grit stage redraws the profile with scratches of the cited size for that grit; after the last grit, wax fills the troughs. A relief step at the join is drawn only if G06 gives it.
- **Reader:** step through the grits; each step's name is its standard size. At rest: four profiles stacked, coarse to polished, so the still holds the sequence.
- **360 / paper:** the four profiles stacked full width. On paper: the same.
- **Research:** Held for the stages. Weak: `7cb0890c` rests on a seller's website (R2: retract or re-source). Gap: G07, G06, G20 (what zinc powder and the other compounds do).
- **Why this form:** polishing is the shrinking of scratches. A profile that shrinks grit by grit shows it, and the join on the profile shows why the craft grinds the stone and the marble together.

### Fig. 33. What holds the stone: five accounts of the glue

- **Shows:** the five accounts the page holds, each in its source's words:
  - a paste of sugar cane, beeswax, honey, lemon juice, marble dust and lentils, still in use (Core77, `aba7d260`);
  - glue, by traditional methods like charcoal or modern methods like araldite (the GI, `786eb00e`);
  - the stone "pressed into place and fixed with a burning charcoal" (Global InCH, `786eb00e`);
  - "organic glue" (G&G, `fbe2f6dc`);
  - an exact recipe hard to find, a trade secret (Outlook Traveller, `94289d1d`).

  And what the named materials are: beeswax and resins melt when heated and set as they cool; araldite is an epoxy that sets by a chemical reaction between resin and hardener (G19).
- **Form:** one groove in section, its glue line drawn at the middle. Beside it, five cards, one per account, each with its source, grade chip and quote, and each naming the materials in its own words. Pressing a card fills the glue line with that account's materials, drawn as the material (a wax layer, a resin, a cured epoxy), never as icons.
- **Reader:** press a card. At rest: the GI's card pressed, with charcoal and araldite as two halves of the line.
- **360 / paper:** the section on top, cards stacked. **1440:** paired with Fig. 34.
- **Research:** Held for the five accounts. Weak: three of the five rest on C sources; the GI's is the strongest. Gap: G19 (the traditional mastic in pietra dura practice; araldite's chemistry). Lemon juice is an acid and marble dust is calcite: Fig. 9's acid test is the place that draws what acid does to calcite; this card only links it.
- **Why this form:** a recipe disputed by five sources is a set of readings, not a fact. Cards that each fill the same glue line show the disagreement on the object it concerns.

### Fig. 34. The glue's thermometer (cond.)

- **Shows:** a thermoplastic glue softens above its softening or melting point and sets again as it cools, so heat (the burning charcoal of `786eb00e`) both lays it and can lift it; a cured epoxy does not soften back (G19, with cited softening and melting points for beeswax, shellac and colophony); Agra district's warmest month maximum, 40.1 °C, and its monthly means (`/api/map/districts/118`).
- **Form:** a vertical thermometer from 0 to 100 °C. Each cited glue material is a band at its cited softening range; araldite is a bar that does not end. Agra's warmest-month maximum is a line across all of them, and the monthly means are twelve ticks on the left edge. Beside it, a stone in its groove that loosens when the reader's chosen temperature passes the glue's band.
- **Reader:** drag the temperature; choose the glue. At rest: the charcoal's heat drawn above the bands, Agra's summer line below them.
- **360 / paper:** thermometer at full height, groove beside it. **1440:** paired with Fig. 33.
- **Research:** Dataset held. Gap: G19 (softening and melting points, and a source that says which material Agra's or the Mughal glue was). The figure claims nothing about Agra's glue failing; it places the cited materials against the cited climate.
- **If the research fails:** folded into Fig. 33 as one sentence on thermoplastic and thermoset, without the thermometer.
- **Why this form:** this is the only place the site's Agra climate data says something about the craft. A thermometer with the glue's bands and the city's summer on one scale shows the margin at a glance.

### Fig. 35. The orange that guides the chisel: henna on marble

- **Shows:** a master artist, the parchinkar, draws the pattern in henna on the marble (`3993227a`); in Core77's account the plate is covered with henna paint, the pieces laid on it and their outlines scratched in, the orange colour guiding the carving of the grooves (`22d69abc`); the henna removed in the smoothing (`201daf78`); henna is *Lawsonia inermis* and its dye is lawsone (G70, G22).
- **Form:** three panels on a marble chip: the henna layer, the scratched outlines through it, the grooves cut and the henna gone. Beside them, the henna plant as a botanical plate (P16) and lawsone's structure drawn from PubChem's record.
- **Reader:** step through the three panels.
- **360 / paper:** the three panels stacked, plant and molecule below. On paper: all.
- **Research:** Held for the use. Gap: G70 (BOTANY: the plant), G22 (lawsone; why it stains).
- **Why this form:** the craft uses a dye to draw on stone. Three panels show what the orange is for, and the plant and the molecule say what it is, filling the BOTANY field with a material the craft really uses.

---

## 8. Why Agra

Why the work is done in these lanes of this city.

**Opener P17.**

### Fig. 36. The lanes, the river and the monuments

- **Shows:** Nai Ki Mandi, Taj Ganj and the areas around the Taj Mahal, the main areas known for inlay on stone (`67c4eb1c`); inlay practised in Agra and around Fatehpur Sikri (`44e15787`); Fatehpur Sikri in Agra district (`610da101`); the Taj Mahal on the right bank of the Yamuna (`41824093`); other localities and clusters (G34).
- **Form:** a map of Agra district (LGD 118) on the site's relief and rivers (HydroRIVERS), the city enlarged in an inset at street scale (OpenStreetMap, ODbL, dataset D5). The inlay localities are drawn as hatched areas; the inlaid monuments (the Taj, Itimad-ud-Daulah, the Agra Fort, Sikandra, Fatehpur Sikri) as small photograph discs of their inlay (P17), never as icons.
- **Reader:** press a locality for its sentence; press a monument for its inlay photograph.
- **360 / paper:** district map, then the city inset, then a list of localities. On paper: both maps.
- **Research:** Held for the GI's localities. Gap: G34.
- **Why this form:** the GI names lanes, and lanes need a street map. Putting the monuments' own inlay beside the workshops shows that the city's pattern book stands a walk away.

### Fig. 37. Why here, in the sources' own words

- **Shows:** the sources' reasons, each in its words, with its grade chip taken from the page's source list (Sanganeri r4 D2):
  - the craft centred on Agra, reaching its peak under the Mughals and after the Taj (`ed8a1a72`);
  - Agra a renowned centre for inlaying marble since Shah Jahan's reign (`ed8a1a72`, the V&A's quote);
  - the craftsmen believed to descend from the Taj's builders (`e4a2c671`, a hypothesis);
  - travellers after the British conquest wanting memorabilia (`a24c1ff1`);
  - the Taj's floral ornament inspiring an industry (`7996925f`);
  - the products serving an international clientele and tourism (`28db3a64`).
- **Form:** a ledger: one row per reason, its quote, its source, its chip, and whether a measurement stands beside it (G56 for visitors, G53 for the trade); a row without a measurement says so.
- **Reader:** press a row for its source.
- **360 / paper:** one card per row. **1440:** shared with Fig. 38.
- **Research:** Held. Gap: G56, G53.
- **Why this form:** "why here" is answered by claims of different strength. A ledger that grades each and says which are measured keeps them apart honestly.

### Fig. 38. A pattern book on the river: inlay Agra can walk to

- **Shows:** the inlaid monuments within the city and their inlay: the Taj's spandrels (`72be7ec3`) and cenotaph screen (`dd6ea1de`), Itimad-ud-Daulah's floral motifs in mother of pearl and stones (`7937ffed`), the Agra Fort's Diwan-i-Khas, Sikandra's gate, Fatehpur Sikri (`5c06dcde`); the GI saying Agra's work reflects the Taj's and Fatehpur Sikri's pietra dura (`5c06dcde`).
- **Form:** a strip of photograph crops (P17), one per monument, each set beside a piece of today's Agra work that follows it where a source ties them (G69), so the reader compares a monument's flower with a souvenir's.
- **Reader:** press a pair to open both records.
- **360 / paper:** one pair per card. **1440:** shared with Fig. 37.
- **Research:** Held for the monuments. Weak: `7937ffed` rests on Wikipedia and Live History India (R4). Gap: G69.
- **If the research fails:** the monument strip alone.
- **Why this form:** a living pattern book is the city's reason to keep the craft. Pairs of then and now show it, where dates on a ruler (Fig. 46 holds them) would not.

---

## 9. Marble against air

What Agra's air does to calcite, who measured it, and what the courts ordered: chemistry, ecology and policy on one thread.

**Opener P18.**

### Fig. 39. The map the court drew

- **Shows:** the Taj Trapezium Zone and its extent (G35); the Supreme Court's judgment of 30 December 1996 in M.C. Mehta v. Union of India, ordering the industries round the Taj to change to natural gas or relocate, and its later orders (G62); the authority set up in 1999 (G62); the Mathura refinery and the industries named (G38); the inlay lanes inside the zone (`67c4eb1c`, Fig. 36's places).
- **Form:** a map of the trapezium over the five districts it covers (Agra 118 and Bharatpur 91 known; Mathura, Firozabad and Hathras by their LGD codes, G35), the Taj at its apex. Each order is a layer the reader steps through by date: industries as points that change from coal to gas or leave the zone as each order says.
- **Reader:** step through the orders; press an order for its paragraph in the judgment's own words.
- **360 / paper:** the map with a list of orders below, dated. On paper: the final state and the dated list.
- **Research:** Gap: G35, G62, G38. No fact is held yet.
- **If the research fails:** the zone's outline and the 1996 judgment alone.
- **Why this form:** the court's remedy was spatial: a shape round a monument and who must leave it. A map whose layers change with each order shows the remedy itself, which Sanganeri's court timeline did not attempt.

### Fig. 40. Acid on calcite

- **Shows:** sulphur dioxide in the air becomes sulphuric acid, which turns calcite into gypsum, taking up more volume and trapping soot into a black crust (G14); carbonic acid in rain dissolves calcite slowly (G15); the inlay's carbonates react and its quartz stones do not (Fig. 9's finding, linked).
- **Form:** a reaction drawn at the surface of the marble in section: SO2 arriving, water film, sulphuric acid, the calcite surface turning grain by grain to gypsum, the gypsum layer thickening by the cited volume change and holding dark particles. The balanced equations are printed beneath, from the source.
- **Reader:** a humidity control and an SO2 control step the surface through four drawn states; at rest all four states are drawn as a strip.
- **360 / paper:** the four states stacked. On paper: the strip and the equations.
- **Research:** Gap: G14, G15.
- **Why this form:** sulphation is a change in the stone's own substance. Drawing it at the surface, grain by grain, shows why the damage is a crust and not a stain.

### Fig. 41. Brown on white: what discolours the Taj's marble

- **Shows:** Bergin and colleagues' measurements at the Taj: deposited light-absorbing carbon (black and brown carbon) and dust as the cause of discoloration, measured on marble samples set on the monument (G16); Lal and colleagues on the burning of refuse and dung cakes (G16).
- **Form:** a row of marble coupons, each tinted by the cited contribution of each particle type to the colour change, as measured; the reader toggles particle types off and sees the cited coupon colour that remains. Under each coupon, its particle type drawn under a microscope from the paper's description.
- **Reader:** toggle black carbon, brown carbon and dust.
- **360 / paper:** coupons stacked with their toggles. **1440:** paired with Fig. 42.
- **Research:** Gap: G16 (Bergin 2015, Lal 2016; values read from the papers, not the abstracts).
- **Why this form:** the paper's finding is that colour is the sum of particles. Coupons that lose a particle type at a time show each one's share, in the colour itself.

### Fig. 42. The clay pack

- **Shows:** the Archaeological Survey of India's mud pack treatment, a clay (fuller's earth, *multani mitti*) applied to the marble, left to dry and washed off (G63); what fuller's earth is and why it takes up dirt (G18).
- **Form:** three panels in section: the stained surface with particles; the clay layer over it, particles drawn moving into the clay as it dries; the clean surface after washing. Beside them, the clay's mineral structure (G18) with its surface drawn holding particles.
- **Reader:** step through the panels.
- **360 / paper:** panels stacked. **1440:** paired with Fig. 41.
- **Research:** Gap: G18, G63 (ASI reports or Parliament answers, not newspapers).
- **Why this form:** a clay pack is a transfer from stone to clay. Three panels show where the dirt goes.

### Fig. 43. The air over Agra, year by year, on a white coupon (cond.)

- **Shows:** the annual means of sulphur dioxide, nitrogen dioxide and particulate matter measured at Agra's monitoring stations by the Central Pollution Control Board (D3, G38), against the national ambient standards (G38).
- **Form:** a row of white marble coupons, one per year; each coupon carries dots in proportion to that year's particulate mean, and a faint etch tint whose depth follows the year's SO2 mean, both scaled from the data and labelled "drawn in proportion to the annual mean". The standard is a coupon of its own at the row's end. No line chart.
- **Reader:** press a year for its three values and its station.
- **360 / paper:** coupons in a grid of five a row. On paper: the grid with values printed.
- **Research:** Gap: D3 (CPCB data, its licence), G38.
- **If the research fails:** dropped; Fig. 41 carries the air's effect.
- **Why this form:** the data are about marble, so they are drawn on marble. A coupon per year lets the reader see a decade of air on the material it attacks.

### Fig. 44. What the zone asks of a workshop (cond.)

- **Shows:** what the Taj Trapezium rules and orders require of stone-working units and workshops inside the zone, if any (G62, G65).
- **Form:** a ledger of the rules that apply to a small stone workshop, each in the order's words, with its date and authority.
- **Research:** Gap: G62, G65.
- **If the research fails:** dropped, and Fig. 39's caption says that no order naming stone workshops was found.
- **Why this form:** it tells the reader whether the court's thread reaches the craft's own benches, in the rules' own words.

---

## 10. History

Where the technique came from, and how it passed from mausoleum to souvenir. The Taj Mahal is here as history; the chapter ends on today's objects.

**Opener P20** (a public-domain painting of a Taj pietra dura panel, San Diego Museum of Art, 1834).

### Fig. 45. Whose technique? A family tree with disputed parents

- **Shows:** each claim of origin, as its source makes it:
  - the ancient Roman technique revived in Rome in the 1550s (`863778bb`, the V&A's record), perfected in Florence as *commesso di pietre dure* (`7796af95`);
  - Italian gifts of inlaid objects to the Mughals (`e3a22d46`);
  - European artists bringing the technique to work on the Taj (`d3d10f8b`);
  - Shah Jahan bringing it with experts from Persia (`c9def5c9`);
  - imported under Jahangir (`36e75d77`, a hypothesis);
  - developed independently in India and entering Mughal monuments in the 16th century (`acb33fef`);
  - Humayun credited with introducing inlay (`df0caecf`); the Qila-i-Kuhna mosque of 1540 among the earliest (`aed940b5`);
  - scholars divided: Italian teachers, or local artisans already skilled with softer stones (`0d75e092`);
  - the 1648 Orpheus panel, Italian or Italian-inspired, in Shah Jahan's throne wall at Delhi, among 318 other panels (`0745f8be`).
- **Form:** a genealogy: parchin kari as the child at the bottom, each claimed parent above it, joined by a line drawn solid where its source states a link and dashed where the source calls it a belief or a hypothesis, each line labelled with its source and grade. The Orpheus panel hangs as a dated object between the Italian and Mughal branches.
- **Reader:** press a line to open its quote; a switch shows only the A and B sources' lines.
- **360 / paper:** the tree as an indented list, each claimed parent with its line's source. On paper: the tree.
- **Research:** Held. Weak: `df0caecf`, `aed940b5`, `2ecf0f1c` rest on Live History India alone (R5, G52: re-source to ASI or Koch).
- **Why this form:** the dispute is about parentage. A tree with solid and dashed lines shows which links are stated and which believed, where a timeline would line them up as if all were facts.

### Fig. 46. Agra's inlaid tombs, by their dates

- **Shows:** Itimad-ud-Daulah's tomb, commissioned by Nur Jahan for her father (`74325fa9`), the first Mughal structure built entirely of white marble (`f42e22ab`), a transition from Akbar's red sandstone (`22bc1b0f`), dated 1622 to 1628 (`6eceb241`) or 1621 to 1627 (`8396daa5`); the Taj Mahal, begun in 1630 (`ebdc66bb`), 1631 (`a4e31ecd`), 1632 (`e232a0ab`) or 1633 (`ec77412d`), the mausoleum completed in 1648 and the complex in 1653 (`e232a0ab`); parchin kari used then only in the tombs of the emperor's family (`bb8a5f96`).
- **Form:** a ruler from 1615 to 1660 with each tomb as a horizontal bar of its building years, its photograph (P17) at its start; where sources give different years, each reading is its own thin bar with its source, hatched as Sources-differ.
- **Reader:** press a reading for its source.
- **360 / paper:** the ruler vertical, readings as stacked bars. On paper: the same.
- **Research:** Held. Weak: `6eceb241` rests in part on Wikipedia (R4).
- **Why this form:** four start years for one building are four readings, and a ruler shows how close they lie. The dates are drawn here only (Fig. 38 holds the places).

### Fig. 47. Who made the Taj's inlay, and where they came from

- **Shows:** inlayers, stone-cutters, carvers and calligraphers requisitioned from the whole empire, Central Asia and Iran (`3ef62ad1`); more than 20,000 craftsmen and workers (`e276e973`); the parchin kari craftsmen mostly from Kannauj, and Hindus, by records Havell cites (`c55b9542`); Agra's craftsmen believed to descend from them (`e4a2c671`); the legend that the most skilled lost a hand (`bbc715a3`, "it is said").
- **Form:** a map of the routes to Agra: arcs from the regions named, Kannauj drawn as a place, each arc labelled with its source. The 20,000 is a sentence, not a crowd of figures. The legend sits in a separate band titled as a legend, in quote type, with its source's own "it is said".
- **Reader:** press an arc for its quote.
- **360 / paper:** the map and a list of routes. On paper: the same.
- **Research:** Held. Weak: `3ef62ad1` partly Core77, carried by UNESCO; `e276e973` partly Wikipedia (R4).
- **Why this form:** the question is where the hands came from. A map of origins answers it; the legend is kept apart so it is never read as history.

### Fig. 48. The Taj's stones, as listed in 1825

- **Shows:** Voysey's first detailed description of the Taj's inlaid stones, 1825 (`210336e5`; the list itself, G49); over 40 gem materials referenced in the literature (`210336e5`) against 28 types (`cdfceceb`); carnelian the most significant in Islamic culture (`0bb19a4b`); jade and chlorite perhaps for the Prophet's favourite green (`8920db4d`, a hypothesis); green plasma jasper, limestones, striped marble and clay slate perhaps for looks alone (`3f3c9f53`, a hypothesis); the Koranic inscriptions in black onyx (`12942a0a`) or black marble (`6fa8edd2`).
- **Form:** a facsimile of Voysey's list (P22) set as a ledger, each stone with its specimen chip from Fig. 8 where the stone is the same and its later names. The two counts and the two calligraphy stones are marked with the Sources-differ hatch.
- **Reader:** press a stone for its readings.
- **360 / paper:** facsimile, then the ledger as cards. On paper: both.
- **Research:** Held for the counts and meanings. Weak: `cdfceceb` rests on Wikipedia and Outlook Traveller (R4). Gap: G49 (Voysey's text, archive.org).
- **Why this form:** the earliest list is a primary record. Showing it beside the later counts lets the reader see where 28 and 40 might come from.

### Fig. 49. Painted for travellers, 1834

- **Shows:** paintings of the Taj's pietra dura panels made in 1834 and now in the San Diego Museum of Art (G48): their size and date from the museum's record, set beside photographs of the same panels today where they can be matched (P20, P17).
- **Form:** each painting at its recorded size, true size where printed, beside the panel's photograph.
- **Reader:** a slider wipes from painting to photograph.
- **360 / paper:** painting above photograph. On paper: side by side.
- **Research:** Gap: G48 (the museum's records); the match of painting to panel is the reader's to make unless a source states it.
- **Why this form:** these are trade objects too: images of the inlay sold to travellers. Painting beside stone shows what the painters saw and kept.

### Fig. 50. Stones taken, stones restored (cond.)

- **Shows:** before Curzon's restoration was completed in 1908, security was lax and some pietra dura stones were stolen (`604fcd37`); vandals took many valuable stones from a cenotaph (`bb8a5f96`); the ASI's restoration records (G51).
- **Form:** a public-domain photograph of a panel with losses (P23b), its missing pieces outlined, beside its restored state.
- **Research:** Held for the thefts. Gap: G51, and a public-domain photograph that shows losses.
- **If the research fails:** folded into Fig. 46 as one cited sentence.
- **Why this form:** a loss is seen as an empty groove; a photograph of one shows it.

### Fig. 51. From a wall to a coaster: the craft's objects by size and date

- **Shows:** the decline of Mughal patronage in the 18th century and table tops and jewellery boxes for European buyers (`9da916fd`); after the British conquest, souvenirs and "a whole industry" (`a24c1ff1`); about 1860 to 1870, small portable artefacts, table tops and chess boards for tourists (`fe227967`); today's coasters, plates and replicas (`c8590876`).
- **Form:** a chart of objects, not marks: each dated object is its photograph (P23), placed at its date along the bottom and at its size on a logarithmic height axis, from a monument's wall to a coaster. The axis is labelled in centimetres and metres, the scale stated.
- **Reader:** press an object for its record.
- **360 / paper:** the chart scrolls inside `.fig-scroll`; a list of objects with dates and sizes below. On paper: the chart.
- **Research:** Held for the periods. Gap: G47 (dated and measured Agra objects in museums).
- **Why this form:** the craft's history is a change of scale and buyer. Objects at their dates and sizes show the shrink in one look. No earlier page has plotted its own objects by size against time.

### Fig. 52. Two schools of hard stone: Florence and Agra

- **Shows:** Koch's judgement that the complexity, subtlety and elegance of Shah Jahan's lapidaries far surpasses the Italians' (`9a1d86f9`); Florentine *commesso* (`7796af95`); a Florentine pietra dura table top (P21, CC0) beside an Agra table top (P2's V&A piece, or another).
- **Form:** the two table tops side by side at one scale, each with one flower enlarged and its pieces outlined from the photograph.
- **Reader:** press a flower to count its outlined pieces.
- **360 / paper:** stacked. On paper: side by side.
- **Research:** Held for the judgement. Gap: G46 (the Florentine object's record).
- **Why this form:** Koch's judgement is about workmanship on real objects. Setting a Florentine and an Agra piece at one scale lets the reader look for themselves.

---

## 11. Market and the GI

What is registered, who buys, and what the trade loses to cheaper copies.

**Opener P19.**

### Fig. 53. One craft, three names, two indications

- **Shows:**
  - application 216, "Agra Marble Inlay Work", filed on 2 September 2010 by the Marble Udyog Hastha Silp Vikas Samithi and withdrawn (`e12e3c4a`);
  - application 661, "Agra Stone Inlay Work", filed on 30 September 2019 by the Handicrafts Exporter's Association (`fe96ae8a`), facilitated by the Textiles Committee (`27363d59`), advertised as accepted in GI Journal 196 of 26 November 2024 for classes 19 and 21 (`e6c93e6a`);
  - registered as "Agra Stone Inlay Craft", certificate 659 of 27 March 2025, valid to 29 September 2029 (`05fb6857`);
  - the bed's own GI, Makrana Marble, application 405, filed on 9 April 2013, certificate 233 of 30 March 2015 (`9f2fbdcd`, quote to repair, R3).
- **Form:** a typographic record: the three names stacked, each struck through at the date it was replaced, on a 20-year rail from 2010 to 2030. The Makrana GI runs on a second rail beneath, so the reader sees that a table top's bed and its inlay carry two indications. The registration's validity is drawn as the rail's bright segment.
- **Reader:** press a name or a date for its record.
- **360 / paper:** the rails vertical. On paper: the same.
- **Research:** Held. Misfiled: all five GI facts sit under ECONOMICS; R1 refiles them under POLICY (lesson 3). Gap: G61 (authorised users, inspection).
- **Why this form:** this GI's story is its name, changed from marble to stone to craft, and its two layers. A struck-through name on a rail shows both, which a record card would not.

### Fig. 54. Who buys, and where the pieces go (cond.)

- **Shows:** demand at home and in western countries, an international clientele and the tourist industry (`28db3a64`); travellers' souvenirs (`a24c1ff1`, linked to Fig. 51); exports (G53); visitors to the Taj (G56).
- **Form:** a flow from Agra's lanes to its buyers, each band's width a cited value (exports by destination, domestic sales, tourist sales), with any band no source measures drawn dashed at no width and labelled "not measured".
- **Research:** Held for the claims. Gap: G53, G56.
- **If the research fails:** the claims as a short ledger, no flow.
- **Why this form:** a market is where the goods go. A flow with measured widths shows it; dashed bands keep the unmeasured honest.

### Fig. 55. The real thing and the copy (cond. in part)

- **Shows:** the bases a buyer may be given in place of marble: alabaster sold as "Italian marble" (`eaf666c2`), selam soapstone (`d1a52953`), gorara (`8d059e27`); imitation stones, resins and machine cuts in the trade (G55); the tests a buyer can make, as a source states them (G55); the hardness of each base (Fig. 12, linked).
- **Form:** two table tops side by side under a lens, one marble with stones, one a copy as a source describes it. Under them, the tests as stated by the source, each drawn as its result on both pieces.
- **Research:** Held for the bases. Gap: G55.
- **If the research fails:** the bases only, linking Fig. 12, and a sentence that no source on copies was found.
- **Why this form:** a copy is recognised on the object. Two pieces under one lens, tested the same way, teach recognition.

### Fig. 56. What a piece earns (cond.)

- **Shows:** a piece's price and how it divides among the marble, the stones, the hours of each trade and the seller (G54); the labour-intensive work and poor returns that drive young artisans away (`8178037a`).
- **Form:** a table top cut into areas proportional to the cited shares of its price, each area drawn as its material or its trade's hands at work (a photograph crop), with the days each trade spends where a source gives them.
- **Research:** Gap: G54.
- **If the research fails:** dropped; `8178037a` moves to Fig. 58.
- **Why this form:** the price of a piece is a division of one object. Cutting the object itself shows who gets what.

### Fig. 57. The artisans asked: a survey at its real size (cond.)

- **Shows:** a survey of Agra's inlay artisans and their concerns (Seth and Bhatnagar 2016, G59), drawn at its sample size.
- **Form:** each respondent as a short line of type, grouped by answer, so the count is read in rows of names (or numbers where names are withheld), never as dots or icons.
- **Research:** Gap: G59.
- **If the research fails:** dropped.
- **Why this form:** a sample at its real size says how many people stand behind a percentage.

---

## 12. The people and their health

Who does the work, how it is passed on, and what it does to the hands and lungs.

**Opener P24** (a consented portrait or a photograph of the work's hands from an open source; otherwise a designed opener, lesson 6).

### Fig. 58. Sadakars, Pachikars and the hands between

- **Shows:** the two categories of artisans, Sadakars cutting and carving with machines and Pachikars doing the inlay (`648a6726`); the master artist who plans the design (`a8bcabbf`); the brass-template specialist (`a640c825`); the lapidaries at the *saan* and *kamaani* (`99637fdd`); the polishing specialists (`7cb0890c`, R2); the cooperative a writer visited, each an individual artist, profits shared equally (`4eed4949`); young artisans leaving a labour-intensive trade (`8178037a`).
- **Form:** an axonometric of a workshop's stations, labelled "a drawing of the stations the sources name, not the plan of one workshop", each station showing its hands at their task: fingertips at the wheel, the chisel and hammer, the divider over the sketch, the brass and the snips.
- **Reader:** press a station for its trade and sentence.
- **360 / paper:** the drawing pans in its frame; a list of stations below. **1440:** paired with Fig. 61.
- **Research:** Held. Misfiled: `648a6726` (PROCESS) and `4eed4949` (ECONOMICS) belong under SOCIETY (R1). Gap: G58.
- **Why this form:** the work is divided among hands. Stations show who depends on whom.

### Fig. 59. A trade passed down: who, to whom, and who leaves (cond. in part)

- **Shows:** the Taj's inlayers passing their skills on, but only to men, within the family (`5323d9a8`); Agra's craftsmen believed to descend from them (`e4a2c671`), and the craftsmen predominantly Muslim (`e4a2c671`, Direct Create's quote); records that made the Taj's inlayers Hindus from Kannauj (`c55b9542`); today's families, apprenticeship and women's work (G58).
- **Form:** a lineage drawn as a hand passing a stone sliver along a line of generations, each link labelled with its source. Where a source names a family, it is drawn; where none does, the line is a single link with its quote.
- **Research:** Held for the claims. Gap: G58, G60.
- **Why this form:** "passed down within the family, to men only" is a rule about a line of people. A lineage shows the rule and where it breaks.

### Fig. 60. The dust of the hard stones

- **Shows:** agate, carnelian, jasper and onyx are quartz, and grinding them makes respirable crystalline silica, a known cause of silicosis among agate workers (G41, from studies of Khambhat's agate trade, about its own workers); Makrana marble has no free silica (`0275c9d0`); the GI's soft stones: alabaster "hot and harmful" (`eaf666c2`), gorara "harmful" (`8d059e27`), palawa with "heavy and harmful dust" (`6993e008`), selam "not harmful" (`d1a52953`); the hazards of talc and gypsum dust (G44); any study of Agra's inlay workers' lungs (G42).
- **Form:** a microscope field per material: the dust of each stone drawn as particles at the cited respirable size, the silica particles in one colour and the carbonate and sulphate particles in another, each field captioned with its source. Beside the fields, the occupational limit for respirable crystalline silica as a drawn cube of air with the cited mass (G41).
- **Reader:** press a field for its sentence; a switch shows only the materials Agra's GI names.
- **360 / paper:** fields two a row, the cube below. On paper: all.
- **Research:** Held for the GI's claims and the marble. Gap: G41, G42, G44. Lesson 4 binds: the page states what the Khambhat studies found about Khambhat's workers, and never claims Agra's rates unless G42 finds an Agra study.
- **Why this form:** the hardness gap reappears in the lungs: the soft bed is the safe dust and the hard stones are the hazard. Particles side by side show it, where a body map would not say which stone did what.

### Fig. 61. Fingertips at the wheel

- **Shows:** tiny pieces held in the fingertips against the emery wheel (`99637fdd`); shapes only a few millimetres in size (`0f5ef5be`); the grindstone abrading the skin of the fingers (`7611b34d`); other strains of the work (G42).
- **Form:** a hand at true size, printed at 100 per cent, holding a petal of the cited size against the rim of a wheel, the rim drawn at the true diameter where G05 or G13 gives it. The abraded fingertip is drawn in section, skin layers labelled from a cited source if G42 gives one, otherwise as text only.
- **Reader:** an "at true size" note for screens; press the fingertip for its sentence.
- **360 / paper:** the hand at full width. **1440:** paired with Fig. 58. On paper: true size.
- **Research:** Held. Weak: `7611b34d` is Core77 (C); G42 seeks a health source.
- **Why this form:** a few millimetres held to a turning wheel is a matter of scale. At true size on paper, the reader's own fingers judge it, as Sanganeri's gauge made the page an instrument.

### Fig. 62. In the artisans' words (cond.)

- **Shows:** Agra's inlayers speaking, from interviews in papers, reports or reviewed recordings (G60).
- **Form:** voice cards in quote type, each with speaker, year and source; no card is followed by a paraphrase of itself.
- **Research:** Gap: G60.
- **If the research fails:** dropped, and the chapter says plainly that no published Agra artisan's words were found.
- **Why this form:** testimony belongs in the speaker's words.

### Fig. 63. How many hands? (cond.)

- **Shows:** the number of inlay artisans and units in Agra, each count with who counted and when (G53, G59).
- **Form:** a ledger of counts, "who counted what", one row per count.
- **Research:** Gap: G53, G59.
- **If the research fails:** dropped.
- **Why this form:** counts from different sources are different measurements; a ledger keeps each with its counter.

---

## 13. What if

### Figs. 64 to 70. One table top, seven changes

- **Shows:** the traced table top at rest on one change, and seven changes drawn small beneath it, each with only its cited consequence:
  - **Fig. 64, the lab (rest state): cut a carnelian petal with a steel chisel.** The steel cannot scratch it (Fig. 1's ladder, G01, G03); the petal is drawn untouched and the chisel's edge marked.
  - **Fig. 65, leave a gap in the fit.** Each shape must fit without gaps (`1e102bac`) so the joins are almost invisible (`fbe2f6dc`): the gap drawn as a dark line round one petal.
  - **Fig. 66, skip the drying.** The stones must be left to dry to be properly pasted (`a790ddb8`): one piece drawn lifting at its edge, captioned only with the GI's words.
  - **Fig. 67, spill lemon juice or acid on the top.** The carbonates (marble, malachite, mother of pearl, coral) react and the quartz stones do not (Fig. 9, G15): the reacting pieces drawn dulled.
  - **Fig. 68, stop at the coarse grit.** Graded grits are needed (`63b5ec3e`): the surface drawn with the coarse grit's scratches (G07).
  - **Fig. 69, use alabaster for the bed.** Soft and "hot and harmful" (`eaf666c2`); softer than marble (G01): the bed drawn scratched by a fingernail test, only if G55 or G01 states it.
  - **Fig. 70, heat a thermoplastic glue past its softening point.** (cond. on G19) A piece drawn loose in its groove.
- **Form:** Fig. 64 is the table top at 1:1 with its seven switches; Figs. 65 to 70 are six small panels, each the same table top with its one difference drawn and its sentence. Combinations layer only cited consequences. None says "told in Fig. N".
- **360 / paper:** the table top on top, the six panels two to a row, switches beneath. **1440:** the table top beside a three-by-two grid. On paper: all seven.
- **Research:** Held for 65, 66 and 68's rule; gaps G01, G03, G07, G15, G19, G55 for the rest. Fig. 70 is dropped if G19 holds no softening point.
- **Why this form:** as Sanganeri's what-if did, one object at rest on a change keeps every contrast on the same thing. Here the changes come from three sciences (hardness, chemistry and adhesion), which no earlier what-if mixed.

---

## 14. Kin crafts

### Fig. 71. Hard stone and soft stone across four crafts

- **Shows:** the materials of KalaVigyan's kin stone crafts, each from its own page's facts (G73): Agates of Cambay (the carnelian and agate Agra inlays), Varanasi Soft Stone Jali Work (soft stone), Mysuru Stone Carving and Konark Stone Carving; where each sits on the hardness ladder (Fig. 1's rungs, linked, drawn small); the tools each page names.
- **Form:** one small horizontal ladder per craft, its materials as chips at their rungs and its tools as brackets, all four ladders aligned so the reader reads down a rung across crafts. Each chip links its kin page's figure.
- **Pictures:** P25 (Khambhat carnelian from the Agates of Cambay page's pictures, if licensed there).
- **360 / paper:** ladders stacked. On paper: the same.
- **Research:** Gap: G73 (read the four kin pages' facts with `get_facts`); kin sources counted apart (Sanganeri r4).
- **If the research fails:** the Agates of Cambay ladder alone, linking the rest.
- **Why this form:** the same ladder across four crafts shows what Agra shares with a bead-maker and a jali-carver: who works above the steel line and who below.

### Fig. 72. The same science, named in other monographs

The site's concept atlas, across every monograph that names hardness, calcite, silica dust, abrasives, epoxy, or acid attack on stone, with the craft that names each most. Not one monograph only (Blue Pottery r6 D11).

---

## 15. Reading tools

Figs. 73 to 80, the site's own:
- Fig. 73, "How to read this page": every numeral opens a source on a live sentence, with the grade rubric the source list prints;
- Fig. 74, listen;
- Fig. 75, check yourself: at least 16 questions, each a blank from a cited sentence, among them "Which tool can cut carnelian?" and "Which four materials fizz in acid?";
- Fig. 76, ask next;
- Fig. 77, the language switch: English, Hindi and Urdu, with the label Sanganeri's page carries (machine translation checked by a second reading, not yet by a person who reads the language); craft terms in Devanagari and Nastaliq only from reviewed sources (G71);
- Fig. 78, the student version, with the glossary of the ambiguous terms above, each glossed as its source glosses it, each stone with its specimen photograph at 72 px;
- Fig. 79, cite this page;
- Fig. 80, the story panels: one table top's week in eight panels, drawn in code until the team draws them with Gemini or ChatGPT (ground rule 6), the flower traced from P3.

---

## 16. Sources

### Fig. 81. Where the sources differ

- **Shows:** each disagreement as a card quoting every reading in its source's words, with its locator and a link to the figure that draws it. It opens on the most telling one: is marble hard? The GI calls Indian marble "one of the hardest materials to work" (`8002a791`) and the Makrana GI calls it harder than Greek and Italian marbles (`0275c9d0`), against its place on the scratch ladder (G01), with the note that workability, toughness and scratch hardness are different measures (G02, G11). Then:
  - stone first or groove first (Fig. 26);
  - what the glue is: five accounts (Fig. 33);
  - the Makrana production: 6.5 million tonnes or 6.5 lakh tons a year, in one journal (Fig. 22);
  - the reserves: 55 million tonnes or 5.5 million tons (Fig. 22);
  - the bands: five or six, over 13, 20 or 22 km (Fig. 20);
  - the Taj's stones: 28 types or over 40 (Fig. 48);
  - the calligraphy: black onyx or black marble (Fig. 48);
  - the Taj begun in 1630, 1631, 1632 or 1633 (Fig. 46);
  - Itimad-ud-Daulah: 1621 to 1627, or 1622 to 1628 (Fig. 46);
  - who brought the technique: Italians, Persians, or no one, since it grew in India (Fig. 45);
  - who the Taj's inlayers were: Hindus from Kannauj, or the ancestors of Agra's Muslim craftsmen (Figs. 47, 59);
  - the stones' sources then and now (Fig. 13);
  - the names of the work (Fig. 7);
  - the Taj's discoloration and its causes, if the papers differ (Fig. 41).

  Target: 24 or more, as the research lands.
- **Form:** the bespoke board of cards, each with the Sources-differ hatch between its readings; at 360 every card keeps its frame, heading and quote style (Blue Pottery r3 D21).

### Fig. 82. Every source, numbered once

The site's source list: each work numbered once (`source-works.json`), titled truly (`source-titles.json`), graded by its work under the rubric the reading tools print (lessons 17, 18), kin sources counted apart. From the first build, no encyclopaedia carries a fact a stronger source states (R4; `"hide": true` in `source-classes.json`, lesson 26), and every museum picture is served at the size its museum allows (lesson 27).

### Fig. 83. Pictures and data

The site's credits, naming only datasets a figure draws: the Agra (118) and Nagaur (110) district data, HydroRIVERS, OpenStreetMap for Fig. 36's inset, the CPCB series if Fig. 43 holds, Natural Earth and the Survey of India outline.

---

## Where each central fact is told

| Fact | Drawn in | Elsewhere, only named |
|---|---|---|
| Each material's scratch hardness and which tool cuts it | Fig. 1 | Figs. 12, 30, 64 and 71 use one rung each, linked |
| Which materials react with acid | Fig. 9 | Figs. 33, 40 and 67 link it |
| Why each stone is coloured | Fig. 10 | Fig. 8 shows the colours, not their cause |
| Makrana's composition and calcite | Fig. 14 | Fig. 40 begins at the surface |
| Translucency | Fig. 16 | Fig. 15's claim sentence only |
| The GI's stages | Fig. 25 | masthead sentences 2 to 4; Fig. 26 aligns the other sources' orders |
| The glue | Fig. 33 | Fig. 25 stage 7 names it; Fig. 34 draws the materials' temperatures |
| Agra's temperatures | Fig. 34 (and Fig. 18 if it holds) | nowhere else |
| The GI's names and dates | Fig. 53 | masthead line |
| The monuments' places | Figs. 36, 38 | Fig. 46 holds their dates |
| The Taj's dates | Fig. 46 | nowhere else |
| The Taj's stones | Fig. 48 | Fig. 13 maps their origins only |
| The products | Fig. 5 | Fig. 51 places them in time |
| The workforce's trades | Fig. 58 | Fig. 25's lane names them |
| Silica in the dust | Fig. 60 | Fig. 23's quarry panel concerns Makrana's workers |

## Research behind the figures

As of 2026-12-03, before any research lane has run.

| State | Figures |
|---|---|
| **Held:** every fact drawn is published | 2, 3 (but G26), 4, 7 (after R4), 21, 25, 26, 27, 28, 33, 37, 45, 46, 47, 53, 58, 61, 65, 66 |
| **Held in part; a gap adds a layer** | 5 (G47), 6 (G68, G69), 8 (P6, E1 to E10), 12 (G23, G01), 13 (G24), 14 (G31, G17, G21), 15 (G29, G12), 16 (G08, G09), 19 (G36), 20 (G30), 22 (G31), 23 (G30, G37, G43, G64), 24 (G67), 29 (G05, G71), 31 (G13, G05), 32 (G07, G06, G20), 35 (G70, G22), 36 (G34), 38 (G69), 48 (G49), 51 (G47), 52 (G46), 59 (G58, G60), 60 (G41, G42, G44), 64, 67 to 69 |
| **Gap open: central data not yet held** | 1 (G01 to G04, the ladder's numbers), 9 (G15, G21), 10 (G21), 11 (G10), 17 (G08), 30 (G06, G04, G03), 39 (G35, G62, G38), 40 (G14, G15), 41 (G16), 42 (G18, G63), 49 (G48), 71 (G73) |
| **Conditional (cond.)** | 18, 34, 43, 44, 50, 54, 55, 56, 57, 62, 63, 70 |
| **Weak: a held fact rests on a C source or an encyclopaedia** | 7, 13, 19, 20, 26, 27, 31, 32, 38, 45, 46, 47, 48, 61 (repairs R2, R4, R5) |
| **Colour records needed** | E1 to E14 (Figs. 1, 3, 8, 9, 10, 11, 12, 14, 25, 64 to 70) |
| **Site tools** | 72 to 80, 82, 83 |

**The signature figure waits on research.** Fig. 1's ladder holds no number today. G01 to G04 are the science lane's first task; until they land, Fig. 1 can be built with its flower, section and tools, but not its rungs.

**Totals against the bar.** Ajrakh: 68 sources, 348 cited sentences. Blue Pottery: 84 sources of its own, 449 sentences. Sanganeri: 97 sources of its own (36 A, 48 B, 13 C) and about 650 cited English sentences from 679 published facts. Agra holds 155 facts from 28 source records, about 27 works, of which one is a peer-reviewed paper (G&G 2019), four are Wikipedia articles and ten are general-web pages. **That is a quarter of Sanganeri's facts and a little over a quarter of its sources.** To beat it, the research phase must bring about 540 new accepted facts and about 103 new works, graded A or B wherever the work allows (`research-brief.md`, Targets).

## Pictures, slot by slot

The owner, on 2026-11-28: "Field repository was there to aid, not to be the sole bearer." Licences under ground rule 7: public domain, CC0, CC BY, CC BY-SA and non-commercial licences with their credit; a no-derivatives picture shown whole. V&A images at no more than 768 px on the longest side (lesson 27). Every picture recompressed before review (lesson 30). No picture appears in two slots.

| Slot | Candidate, or the search that will find it | Source and licence | Why it is the strongest for the slot |
|---|---|---|---|
| **P1** masthead | (a) Commons, Biswarup Ganguly, "Marble Inlay Demonstration - U P Handicrafts Complex - Fatehabad Road - Agra 2014-05-14 4221" (6016×4000), cropped close to the piece if it shows stones in marble; (b) a CC0 Agra inlay object from the Met, Cleveland or LACMA (search "Agra inlay", "pietra dura India"); (c) a new field photograph of a finished piece, face on, with consent | (a) CC BY 3.0; (b) CC0; (c) Field Repository | The masthead must show the object close: white marble, coloured stones, a join (Sanganeri's and Blue Pottery's reviewers praised a close object). Look at (a) before choosing; it is Agra and today. |
| **P2** "The work" opener and Fig. 2 | V&A 1104-1874, table top, Agra, about 1860 to 1870 (`fe227967`'s record) | V&A non-commercial, ≤768 px | The GI's clauses pinned on a dated Agra piece. |
| **P3** the traced motif (Figs. 1, 3 and every drawn flower) | A close photograph of one inlaid flower from an Agra piece: a V&A 1104-1874 detail, or a licensed photograph of a modern Agra piece; else Commons, Dan Searle, "Flowers in Marble, the Taj Mahal" (CC BY-SA 2.0, 2566×3870) | V&A non-commercial; CC BY-SA 2.0 | One flower traced once (lesson 23); an Agra object is preferred to the Taj. |
| **P4** Fig. 4 | Commons, Adam Jones, "Detail of Marble Carving and Inlay - Mausoleum - Taj Mahal" (2736×3648); Flickr, gregor_y, "Inlay Detail, Taj Mahal" (CC BY-SA 2.0, 1024×768); a high-resolution open photograph of a modern Agra piece | CC BY-SA 2.0 | The lens needs real resolution at a join. |
| **P5** Fig. 5 | V&A 1104-1874 at its recorded size; Met or LACMA Agra objects; Commons photographs of today's coasters, plates, elephants and replicas | V&A non-commercial; CC0; CC BY-SA | Real objects at one scale, no silhouettes. |
| **P6** Fig. 8 | One open specimen photograph per stone: carnelian, agate, jasper, onyx, bloodstone, malachite, lapis lazuli, turquoise, mother of pearl, coral (Commons mineral collections; Rob Lavinsky/iRocks, CC BY-SA 3.0) | CC BY-SA | Real stones teach recognition. |
| **P7** Fig. 11 | Commons, nacre close-up (iridescent shell) | CC BY-SA | The sheen the figure explains. |
| **P8** Fig. 12 | Commons photographs of soapstone, alabaster and Makrana marble slabs (search) | CC BY-SA | The five beds as materials. |
| **P9** "The marble" opener and Fig. 15 | A Makrana marble micrograph from an open-access paper (G29); else a polished Makrana slab photograph | CC BY (paper) | The grains the GI describes. |
| **P10** Fig. 17 | Commons, Iceland spar doubling text | CC BY-SA or public domain | Double refraction seen. |
| **P11** "Makrana" opener | A Makrana quarry photograph (Commons and Flickr searches found none yet; search "Makrana quarry", "Makrana mines", Openverse) | to find | The quarry itself; if none, a designed opener (lesson 6), never another quarry's picture. |
| **P12** "How it is made" opener | Commons, Biswarup Ganguly, 4220 (the second of the pair; the other goes to P1 or P13) | CC BY 3.0 | Work in progress in Agra. |
| **P13** Fig. 25 photo row | `field-753506913837`, `field-498a55690641`, `field-905553c37177`; Ganguly 4221 or 4220 if not at P1 or P12 | Field Repository; CC BY 3.0 | The tools at their stages, and the only field photograph of a piece being worked. |
| **P14** Figs. 24 and 28 | `field-3bf395f7ea86` (Fig. 24); `field-99b65d7eeeba`, `-c53e73be3c07`, `-12a4f4c3f04e`, `-3a69826e2e20`, `-682506e36dd1`, `-7c976955e9a7`, `-f79bfc2b469d`, `-627a259f748f`, `-e4ad28b846c5` (Fig. 28) | Field Repository | The only tools photographed on a measuring grid. |
| **P15** Figs. 30 and 31 | `field-6d2fa4f0e937` (Fig. 30); `field-620745c0e8da`, `field-ac0a724c3d05`, `field-c5e1b32c3ae4` (Fig. 31) | Field Repository | Today's wheel, plate and blade. |
| **P16** Fig. 35 | Commons, *Lawsonia inermis* plant and leaves | CC BY-SA | The plant behind the orange. |
| **P17** "Why Agra" opener and Figs. 6, 36, 38, 46 | Commons: Zorka Sojka, "India Taj Mahal (06)" and "(08)" (CC BY-SA 4.0); Philip Nalangan, "Itimad-ud-Daulah Agra 04" (CC BY 4.0); Rohit Sharma, "Diwan-i-Khas in Agra Fort" (CC BY-SA 4.0); G41rn8, "Agra ni13-03", Sikandra gate (CC BY-SA 4.0); Nina Garman, "Six-sided Star Pattern of Inlay on the Exterior of the I'timad-ud-Daulah" (CC0, SVG; P17b for Fig. 24's fallback) | as listed | Each monument's own inlay, close. |
| **P18** "Marble against air" opener | An ASI or open photograph of the Taj's marble under a mud pack, or of discoloured marble (search; newspapers' photographs are not open) | to find | The treatment or the stain itself. |
| **P19** "Market" opener | GI Journal 196's page for application 661, if its terms allow; else an open photograph of an Agra shop's stock | to check; CC | The registration as published, or the trade. |
| **P20** "History" opener and Fig. 49 | San Diego Museum of Art, Edwin Binney 3rd Collection: "Painting of a pietra dura panel from the Taj Mahal" (1990.1501) and "A pietra dura panel" (1990.1383), 1834, via Commons | public domain | The inlay as painted for travellers. |
| **P21** Fig. 52 | (a) V&A 449-1869, the table top whose record carries `863778bb` (its place to be read from the record: it is not to be called Agra's); (b) a Florentine pietra dura table top from the Met, the Rijksmuseum or Cleveland | V&A non-commercial; CC0 | The Italian school on one object, already a source of the page. |
| **P22** Figs. 6 and 48 | Public-domain botanical plates (Besler's *Hortus Eystettensis*, *Curtis's Botanical Magazine*) of lily, tulip and poppy; Voysey 1825 (archive.org) | public domain | Plates and the primary list. |
| **P23** Fig. 51 (and P23b, Fig. 50) | Dated Agra objects: V&A, Met, BM records; a public-domain photograph of the Taj's inlay with losses before 1908 | V&A non-commercial; CC0; public domain | Objects at their dates and sizes. |
| **P24** "People" opener | A consented portrait from the field team (G60), or an open photograph of an Agra inlayer at work; until then a designed opener | Field Repository; CC | A chapter about people needs their faces, by consent. |
| **P25** Fig. 71 | A licensed photograph of Khambhat carnelian from the Agates of Cambay page | as held there | Kin by stone. |
| **P26** reading tools | Each glossary stone's 72 px thumbnail from P6 | as P6 | The glossary shows the stone. |

**Field photographs placed: 17 of 21.** Left out, each a second view of an object already placed: `field-2763cf3d01ff` (the angle grinder again, horizontal), `field-6df14a6d26af` (the four-inch blade again), `field-28811fa0a8cd` (the disc packet again), `field-22f267d29bdd` (the strip blades close, the grid view placed). None of the 21 shows a finished piece, a stone, a person or a workshop beyond its tools; the field set cannot fill P1, P6 or P24.

## Ajrakh and the best pages, by role

Ajrakh as live; Blue Pottery as it passed in round 7; Sanganeri as it passed in round 4 (its live page). "Beats" is a design claim for the independent reviewer to judge (lesson 19).

| # | Agra | Ajrakh's chapter in the same role | Blue Pottery's | Sanganeri's | How Agra means to beat all three |
|---|---|---|---|---|---|
| 1 | **The answer.** One flower, its stones and tools on the hardness ladder, with its section and a measured ruler | Fig. 1, the vat dip: green to blue, its equation | Fig. 1: dark paint fired blue, fifty grains of dough, the ion in the glass | Fig. 1: one cloth split by the sun's front, three colours, three mechanisms | The answer is an order on the object itself, and the reader finds that the "hardest" material is among the softest. Its buttons do something the rest state does not show, and the measured ruler corrects the ladder, a self-correction no Fig. 1 has made. |
| 2 | **The work.** GI clauses on a dated Agra table top; a flower taken apart; the join under a lens; products at one scale; flowers and their plants; five names | A fact table, a specimen photograph, four swatch cards | GI claims on a 3D vase, four layers, a range shelf, motifs | GI clauses on one cloth, printed through, a gauge, offset rows, flowers on a world map, garments at one scale | Every object is a real piece; the exploded flower and the lens are new forms; the names plate gives the technique's languages. Level with Sanganeri in kind, ahead in the object chosen (a dated record). |
| 3 | **The stones.** Specimen tray; the acid test; why each colour; nacre's structural colour; five beds; origins then and now | Material cards inside chemistry | Colour: the tile lab, the periodic table, copper's fan | The dye cabinet, three roots, dhawai | A mineral chapter with three sciences (acid, absorption, interference) on real specimens; none of the three pages has drawn a colour without pigment or the acid test across a palette. |
| 4 | **The marble.** Calcite against dolomite; grains and water; a lit slab; calcite's double image; Agra's year on one grain | None | The body: fifty scoops, cores, plasticity, a micrograph | The block, the instrument | The first page to put the physics of light in its material (scattering and birefringence) in labs the reader works. Blue Pottery's body chapter is its nearest rival. |
| 5 | **Makrana.** Nine markets; folded bands in 3D; the pit at scale; one record, two answers on reserves; the GSI's grid of damage | "Why Kachchh": choropleth, the Suran maps, ground map | The land: quarries, provenance on relief, reserves | Why Sanganer: ground in section, borewell draw | A dispute inside one government record drawn as slices of a block, and a GSI matrix redrawn cell for cell: neither appears on any page. |
| 6 | **Making.** A divider construction; ten stages on one table top with a photo row; three sources' orders aligned; template fit; the field drawer | The stage player, 11 stages | One vase through ten stages, the mould-and-ash lab, the wheel, tools | 13 stages on one length; calendar; three dated accounts | The alignment of three orders is new; the divider construction teaches a skill by doing; the drawer keeps today's tools beside the GI's names. |
| 7 | **Abrasive, bow and glue.** The bow drive; what grinds what (the hardness-ratio curve); bow to motor; grit by grit; five glues; the glue's thermometer; henna | Four reaction players, molecules, a fibre in the vat | The fire: one firing, the dome, 573 °C | The chemistry: two labs, a dispute in the molecule, the bleach that chooses | Physics of cutting and fixing, which no page has: a wear curve with the reader's own pair on it, rim speeds from cited specifications, a glue's softening against the city's summer. |
| 8 | **Why Agra.** The lanes and monuments on a street map; reasons graded; monuments paired with today's pieces | Why Kachchh | Why Jaipur: places by spelling, the palette map, the roof's year | Why Sanganer: water, sun, ground | Shorter than all three (three figures), deliberately: Agra's place story is its pattern book and its air, which Chapter 9 carries. **Said plainly: this chapter alone does not beat Sanganeri's.** |
| 9 | **Marble against air.** The court's map by order; acid on calcite; brown on white from measured particles; the clay pack; a decade of air on coupons | The river died and the iron rose | Health and risk | The river and the courts | Chemistry, ecology and policy on one thread about the craft's own material. Sanganeri's river chapter is its rival; this one draws the court's remedy as a map and the measured stain on marble. |
| 10 | **History.** A family tree with disputed parents; the tombs' readings on a ruler; routes of the Taj's inlayers; Voysey's list; paintings for travellers; restoration; wall to coaster; Florence and Agra | One timeline map | The road of the blue on two maps, five dates on a ruler, the School's register | Twelve ages on a ruler, arrival arcs, dated cloths at one scale | Objects plotted by size against date is new; the genealogy draws belief and statement differently. **Risk:** five of eight figures concern the Taj; the reviewer may find the chapter tilts to the monument. Fig. 51 ends it on today's objects. |
| 11 | **Market and GI.** Three names on two rails; who buys; the real and the copy; what a piece earns; the survey | Two bars, GI card, GI timeline | Two GI marks on a clock, a hundred into the kiln, look-alikes | GI clock, survey at its size, the sari's price | Two indications on one object (bed and inlay) is new. **Short today:** four of five figures are conditional; without G53 to G59 this chapter is weaker than Blue Pottery's and Sanganeri's. |
| 12 | **People and health.** Stations of the trades; a lineage; the dust of the hard stones; fingertips at true size; voices; counts | A dot chart and the Khatris' words | People: communities, a survey, a master's life; health: body map, lead | Stations, names, voices, empty places | The silica figure ties health to the craft's central physics. **Short today:** no artisan's words, no count, no portrait; it beats Ajrakh, and beats Sanganeri only if G58 to G60 land. |
| 13 | **What if.** One table top, seven changes from three sciences | A lab, three toggles | One vase, seven changes | One cloth, six switches that combine | Level in form with Blue Pottery and Sanganeri; ahead in mixing hardness, chemistry and adhesion on one object. |
| 14 | **Kin.** Four crafts' ladders aligned; the shared-science atlas | Kin cards, concept atlas | The split pot, the ten-page thread map | One buti on four grounds, six shared mechanisms | One ladder read across four crafts is a new kin form; it depends on G73. |
| 15 | **Reading.** Explainer with rubric, listen, 16 questions, ask, three languages, student version with stone thumbnails, cite, story panels | Listen, three questions, cite, Hindi and Urdu, student version, story panels | Eleven questions, glossary, no languages | Sixteen sentences in three languages, 39 terms, eight panels, sixteen questions | Sanganeri's depth, with the stones themselves in the glossary. |
| 16 | **Sources.** A board of 24 or more disputes opening on "is marble hard?"; every source once, graded by work from the first build | "Experts differ"; 68 sources | 26 disputes; 108 sources | 26 disputes; 118 sources | Disputes inside the science (hardness), inside one record (Makrana's figures) and in process order. Must reach 110 or more works of its own to beat Sanganeri. |
| | **Field** | Media: illustrations, a video, a film | Field drawers, 32 objects | The kit's recipe card, transcribed | No field chapter: every field photograph is placed in a chapter. The reviewer may count this as a missing role; the placed drawer (Fig. 28) is its answer. |
| | **Research** | 68 sources, 348 sentences | 84 sources, 449 sentences | 97 own sources, about 650 English sentences, 679 facts | **Short today by three quarters.** The lanes must reach about 695 facts and 110 or more works of its own. |

## New ideas no earlier page had

Not Ajrakh's, not Blue Pottery's (a tile fired, a periodic table, a body chapter, the disputes board, one vase with seven consequences, the road on two maps, provenance on relief, the GI against its validity dates) and not Sanganeri's (the bleach that chooses, cloths that dated themselves, the empty plant, Europe's bleach-greens against Sanganer's, a gauge to print, a dispute inside a molecule, a recipe card transcribed).

1. **The hardness ladder as the craft's logic, corrected by its own measured ruler (Fig. 1).** The object, its tools and an ordinal scale in one figure, and a second ruler that shows the scale's steps are unequal. No page has drawn a scale and then shown the reader where it misleads.
2. **What grinds what: the hardness-ratio curve (Fig. 30).** The reader picks an abrasive and a stone and finds the point on a cited wear curve. No page has drawn a quantitative rule of a tool's action.
3. **Light inside the material (Figs. 16 and 17).** A lit slab computed from measured scattering coefficients and a calcite rhomb doubling the page's own words. No page has put the optics of its material in the reader's hands.
4. **The acid test across a palette (Fig. 9).** One drop on every material separates carbonates from silicates, and the finding runs through the glue, the air and the what-if.
5. **Colour without a pigment (Fig. 11).** Nacre's structural colour from its layer thickness.
6. **A dispute inside one record (Fig. 22).** Two production and two reserve figures from one GI journal, drawn as slices of one block, with the quarry's life under each reading.
7. **Stone first, or groove first? (Fig. 26).** Three sources' orders of the same work aligned, their crossings drawn.
8. **The glue's thermometer (Fig. 34).** The cited glue materials against the city's own summer from the site's district data: the only use of climate data on any page that bears on a material in the object.
9. **From a wall to a coaster (Fig. 51).** The craft's objects by size against date on a log axis.
10. **Two indications on one object (Fig. 53).** The bed's GI and the inlay's GI on parallel rails.
11. **The dust of the hard stones (Fig. 60).** The hardness gap restated in the lungs: the soft bed carries no free silica, the hard stones are quartz.

## Figures by kind of form

| Form | Count | Figures |
|---|---|---|
| Labs and simulations the reader works | 19 | 1, 3, 9, 11, 16, 17, 18, 24, 27, 29, 30, 34, 64 to 70 |
| Specimens and objects, at one scale, true size or annotated | 13 | 2, 4, 5, 8, 12, 14, 15, 28, 49, 50, 52, 55, 61 |
| Sections, cutaways and micro views | 9 | 21, 23, 32, 33, 35, 40, 42, 58, 60 |
| three.js with a drawn SVG still | 1 | 20 |
| Maps on the site's base | 5 | 13, 19, 36, 39, 47 (and Fig. 14's district inset) |
| Light and spectrum figures | 2 | 10, 41 |
| Charts drawn as the craft's own objects | 6 | 22, 31, 43, 51, 54, 56 |
| Rulers, rails and alignments | 4 | 26, 45, 46, 53 |
| Ledgers, plates, cards and facsimiles | 10 | 6, 7, 37, 38, 44, 48, 57, 59, 62, 63 |
| The stage figure | 1 | 25 |
| Kin ladders | 1 | 71 |
| The differ board | 1 | 81 |
| The site's own tools | 11 | 72, 73 to 80, 82, 83 |
| **All** | **83** | |

No figure is a rain series, a temperature stripe, a 100 per cent bar, a waffle, a box plot or an icon grid. The two figures that carry numbers over time (43 and 51) draw them on marble coupons and as the objects themselves.

## The wow list

1. **Fig. 1, harder than its bed.** Press "Chisel" and the steel lights only the marble: it cannot touch the carnelian beside it. Unfold the measured ruler and the last rung stretches past all the others.
2. **Figs. 16 and 17, light in the stone.** A slab glows from behind and dims as it thickens; a calcite rhomb dragged over "Agra" makes two.
3. **Fig. 9 with Fig. 40, the acid test and Agra's air.** One drop on each stone: the marble, malachite, mother of pearl and coral fizz; the quartz stones do not. Then the same chemistry at the Taj's surface, grain by grain to gypsum.
4. **Fig. 22, one record, two answers.** The same journal gives Makrana eight years or eighty.
5. **Fig. 26, stone first or groove first.** Three sources' orders, crossing where they disagree.
6. **Fig. 51, from a wall to a coaster.** The craft's objects shrink across four centuries on one axis.

## Shortfalls foreseen

Said plainly, before the research and build spend anything (ground rule 10):

1. **Research is a quarter of Sanganeri's.** 155 facts from about 27 works against 679 facts from 97. The lanes' cap of 80 proposals per lane per wave gives at most 320 proposals a wave; reaching about 695 facts needs two waves per lane, and the lead's approval for the second (`research-brief.md`).
2. **The science is unheld.** PHYSICS, CLIMATE and BOTANY hold nothing; CHEMISTRY holds three facts, all about Makrana's composition. Fig. 1, the signature, has no rung number yet. Every mineralogical fact will come from a source that never names Agra; by lesson 4, the page joins them to the craft only through the GI's own lists of stones, tools and stages.
3. **The sources are weak.** One peer-reviewed paper (G&G 2019); four Wikipedia records; ten general-web pages, one of them a seller's site (Agra Marble Crafts, "Admin") carrying six facts, five of them duplicates of the GI's; Core77, a design magazine, carries the glue recipe, the henna method, the cooperative and the finger abrasion alone.
4. **The Taj's gravity.** About 45 of the 155 facts concern the Taj Mahal, and almost none concern today's workshops: no count of artisans, no wage, no price, no named artisan, no voice. The design keeps the Taj to Chapters 2 (as pattern), 3 (as provenance) and 10 (as history), but if the people-and-market lane finds little, Chapters 11 and 12 will be the page's weakest and will not beat Sanganeri's or Blue Pottery's.
5. **The field set is all tools.** 21 photographs of tools, one of a piece being polished; no stone, finished object, workshop or person. The page's objects rest on museum and Commons pictures; P1, P11, P18 and P24 are still unfilled.
6. **The glue is unknown.** Five accounts disagree, and none names the traditional glue's chemistry from a primary or scientific source. Figs. 34 and 70 may fall.
7. **The air thread rests on research not yet started.** No fact on sulphation, the Taj's measured discoloration, the clay pack or the TTZ judgments is held. Chapter 9 is the page's most important new chapter and is entirely gap today.
8. **Why Agra is thin by design.** Three figures; the reviewer may fail it against Sanganeri's nine. If so, the answer is Chapter 9's air and the monuments' pattern book, not filler.
9. **The figure count is level with Sanganeri's, not above it.** 72 bespoke against its 78 planned; 62 if every conditional search fails. The page must win on ideas and research.
10. **No field chapter.** A reviewer comparing role by role may mark a missing field role; the drawer in Fig. 28 and the photo rows in Figs. 25 and 31 carry the field set instead.
11. **Translations of craft terms.** No reviewed source yet prints पच्चीकारी, سان or کمانی; until G71, Hindi and Urdu terms stay in Latin transliteration with the reading note.

## Build notes

- **Path:** hand-built into `frontend/public/monographs/agra-marble-inlay/` from Sanganeri's frame, chapter README and stitch (lesson 9), chapters stitched by `stitch.mjs`. Nothing is assembled through `propose_page`, `edit_draft` or `compose_component`.
- **Trace the motif first** (lesson 23): before any chapter, one lane traces P3's flower into one figure (Fig. 1's), with one closed path per stone piece, and every later figure copies those paths.
- **Fetch the pictures before the chapters** (lesson 11): P1 to P26, V&A images at 768 px or less (lesson 27), all recompressed with mozjpeg at about quality 72 (lesson 30).
- **three.js:** only Fig. 20 needs WebGL; it loads near the viewport and rests as its SVG still. Fig. 17's rhomb and Fig. 11's nacre are SVG.
- **Every number** a figure shows is a cited value or a value from `/api/map/districts/118` or `/110`. Computed values (water taken up, rim speeds, years of reserve, strain, path differences) are labelled as computed and marked Inferred.
- **Stone colours** are drawn only from their records E1 to E14; until a record holds, the stone is drawn in outline with its name.
- **Black materials** (black marble, onyx, palawa) carry a light keyline and lifted fill in dark mode.
- **Sources** are numbered once and graded by work from the first build; the masthead's grade line and the reading chapter's rubric say the same thing (lessons 17, 18, 26, 28).
- **Order of build:**
  1. once the repairs lane has refiled and re-sourced (R1 to R6): Chapters 2, 6 and 10's held figures (2, 3, 4, 7, 25, 26, 27, 28, 45, 46, 47, 53, 58, 61), and Fig. 1's flower, tools and section without the rungs;
  2. once the science lane's first wave settles: Fig. 1's ladder, Chapters 3, 4 and 7, and the what-if;
  3. once the place lane's first wave settles: Chapters 5, 8 and 9;
  4. once the people-and-market lane settles: Chapters 11 and 12;
  5. last: 14, 15 and 16, which read the rest.
