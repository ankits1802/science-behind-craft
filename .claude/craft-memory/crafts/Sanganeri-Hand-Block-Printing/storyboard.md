# Sanganeri Hand Block Printing: storyboard

The design of a hand-built monograph for Sanganeri Hand Block Printing (slug `Sanganeri-Hand-Block-Printing`), to beat the best page live, Blue Pottery of Jaipur, and the Kutch Ajrakh bar under it. It covers the story, the chapters and every figure: what each shows, the research it rests on, its form, what the reader does with it, and how it reads at 360 px, at 1440 px and on paper. The research it still needs is in `research-gaps.md` beside this file; what the research lanes have sent so far is in `research-process.md`, `research-place.md`, `research-people.md` and `research-repairs.md`.

Written 2026-11-28 by the storyboard run. Revised 2026-12-03, after Blue Pottery of Jaipur's six review rounds and against the research lanes' first batches. Reading only: nothing was proposed over MCP.

## What the revision of 2026-12-03 changed

- **The bar.** The page must beat Blue Pottery of Jaipur as it passed in round 6 (100 figures, 449 cited sentences, 84 sources graded by work), not only Ajrakh. The section "What the reviewer passes and fails" sets out what six rounds taught.
- **The opening.** Fig. 1 no longer plays six states in a loop. At rest it shows one cloth split by the sun's front: red and black from one bath on a tinged ground, and the same cloth white after tapai. Its three mechanisms (the lake, the tannate and the bleach that spares the print) are drawn in the panel, and its controls each do something the rest state does not show.
- **Stock charts replaced** by figures drawn for their facts:
  - Fig. 35's scatter became fourteen pans on a fire;
  - Fig. 40's 45 years of rain bars became the block's borewell draw, 272 for every 100;
  - Fig. 41's warming stripes became two bleach-greens, Europe's by night and Sanganer's by day;
  - Fig. 42's sun discs became the sun's path over the river bed;
  - Fig. 46's periodic-table cells (Blue Pottery's idea) became the nallah bridge by bridge;
  - Fig. 47's well map became the wells under that same section;
  - Fig. 49's three 100% bars became coin trays on four dated documents;
  - Fig. 51's cube beside a silhouette became the treatment plant drawn to scale;
  - Fig. 60's waffle became the register by locality;
  - Fig. 61's 100-person grids became the 32 units the study asked;
  - Fig. 64's small multiples became a table of who counted what.
- **Pointer figures and pictograms removed:**
  - Fig. 22's fourth step pointed to Fig. 1. It now has its own drawing.
  - Fig. 44's rows pointed to other figures. They now carry the sources' own words and measures.
  - Fig. 54, a master timeline that retold Figs. 50, 52 and 59, became the octroi register of dated cloths.
  - Fig. 7's garment silhouettes became real garments from museum records, at one scale.
  - Fig. 57's families row of icons went, and Fig. 76's matrix became one buti printed four ways.
- **The what-if** rests on a changed cloth (no tapai) with all seven outcomes drawn small at rest, each with its own cited sentence.
- **New ideas no earlier page had.** Five are named in "New ideas" near the end.
- **Research behind each figure.** Every figure has a **Research** line: held, queued (with the lane's key) or a gap still open. A summary table follows the chapters. The "quote to add (G04)" notes are gone: the repairs lane found every listed fact already quoted.
- **Facts not to use:** `3ec568cd`, `daccd00a`, `53b936f9`, `9de0da7e` and `8a41cd5f` are reported for retraction. No figure draws a green cloth out of the indigo vat: no source holds that change.
- **Pictures.** Ground rule 7 allows non-commercial licences, so V&A and British Museum images are usable with their credit. P1, P2, P3, P16 and P18 are re-chosen, and P23 and P24 are added. All 22 earlier slots are kept.
- **Chapter 5** reads in two parts, "Before the white" and "After the white", inside one chapter.
- **New tables:** where each central fact is told (once), the research by figure, and each chapter against Blue Pottery's and Ajrakh's in the same role.

## How to read this file

- **Fact ids** are the first 8 characters of a KalaVigyan fact id, for example `1683035f`. `get_page` with `parts: ["brief"]` lists every fact of the page. Read a fact whole with `get_facts`, `craft_slug` set and `ids` given.
- **Queued facts** are named by the research lane's idempotency key, for example `sng-process-014`. They are proposals in the gates' queue, not published facts. A builder never cites one until the lead's settle pass shows it published (build brief, "Facts").
- **Gaps** are named as **G12**: a fact, quantity or dataset not yet held, with its entry in `research-gaps.md`. **E1** to **E6** are colour records the design system needs.
- **(cond.)** marks a figure whose central data is still an open gap. Each says what it becomes if the research finds nothing. Nothing is drawn from memory.
- **Research** lines read: **Held** (every fact it draws is published), **Queued** (it waits in part on the named proposals, and says what it draws until they land), **Gap** (open), and **Grade C** where a general-web source still carries part of it.
- **Forms**: SVG, canvas, three.js or film, written by hand into the page as Ajrakh's and Blue Pottery's were (skill `kalavigyan-craft-monograph`; the frame and stitch copied from Blue Pottery, lesson 9). None is a library kind composed over MCP: the owner rejected that route on 2026-11-28.
- **Colours** are specimen tokens (`--dye-*`, `--dip-*`) for depicted materials, kept in `<style id="kv-page-tokens">` with the fact that quotes each colour (lesson 12), chart tokens for data and map tokens for maps. Indigo is kept for controls.
- **Pictures** come from every good source, field photographs beside them, never instead of them (ground rule 7). Every slot is in "Pictures, slot by slot".
- **At 360 px**: phone first, 44 px targets, text at 12 px or more, no sideways page scroll. **At 1440 px**: the figure fills its panel or shares the row with a neighbour; the main column never stands blank beside the margin. **On paper**: the still at rest, with its words kept as text.

## What the reviewer passes and fails

Learnt from Blue Pottery of Jaipur's six rounds (`review-round1.md` to `review-round5.md`, `review.md`), with the round and defect where it was said. Every figure below was checked against this list.

- **A weak opening:** a masthead paragraph that does not give the mechanism (r1 D1); a shop shelf where one close piece would show body and surface (r1 D3); a Fig. 1 resting on grey dots with nothing in colour (r1 D4); a Fig. 1 that shows what changes but not why (r3 D2). A control that has no visible job at rest fails too (r3 D2). It passed once the panel held the change in colour, at rest, with its mechanism drawn beneath (r5, r6).
- **A stock chart:** a stack of box plots, rain bars, river lollipops and soil bars for districts (r1 D37); rain and temperature trends with p-values, and soil texture, that do not say why the craft is here (r2 D20); craft events pinned on weather stripes, implying a link never claimed (r1 D40).
- **A pointer figure:** outcomes that read "Told in Fig. N" (r1 D63); half a comparison in pointers (r1 D71); a figure made only of links (r2 D40); a heading over one sentence that only points (r2 D27). The rule (D85): give each figure something of its own, or fold it in.
- **Icons:** line pictograms where a real object exists, flagged in all six rounds (Fig. 4's shelves); an index of icons (r1 D43, r2 D24); three identical blank jars (r1 D61); four identical clusters of dots that say only "50 each" (r1 D67); a strip of glyphs that cannot be counted (r1 D57).
- **Thin research:** encyclopaedias (Wikipedia, CAMEO, Digitalfire) carrying the science, flagged every round (r1 D2 to r6 D4); botany as a list of candidates (r1 D45); a chart about a tree no source ties to the kiln (r2 D25, r4 D12); another material's chemistry (kaolinite on a page with one part of clay in fifty, r1 D5).
- **A blank panel:** a 3D figure with no drawn still that rendered empty (r1 D7); fills that resolved to black through `<use>` (r2 D2, D14); empty boxes where a named colour belongs (r1 D19); dashed placeholder frames (r4 D11); a main column blank for 250 to 650 px beside the rail (r1 D86); figures drawn in a third of their panel (r2 D54); black swatches that read as empty in dark mode (r6 D9).
- **Repetition:** the recipe told three times in three screens (r2 D53); paragraphs retelling the figure beneath them (r2 D33, D38).
- **Phone faults:** colliding labels; legend swatches above or over their words (r3 D26 to r5 D23); text under 12 px (r6 D1, D7).
- **Sources:** file paths and sentences as titles; one work under several numbers; authors that are domains; grades that follow the host, not the work (r1 D80 to r5 D20). It passed when every grade followed the work by the rubric the page prints, and the reading chapter taught the same rubric (r6).
- **What it praised:**
  - ideas no page had: a tile painted and fired, a periodic table of the craft's elements, a chapter on the body, the board of disputes, one vase with seven drawn consequences, the road of the blue on two maps, provenance on relief with national reserves, and the GI records read against their validity dates;
  - figures that carry their own numbers;
  - museum objects set beside the leg of the story they illustrate;
  - a differ board that quotes every reading with its locator and links to the figure that draws it.

## What the owner rejected, and how this differs

The page composed over MCP (layout v11) set Sanganer's facts into library kinds. Those were a stage player, three reaction players, a dip player, three 3D molecules, swatch cards, two what-if toggles, a timeline, a timeline map, a map layer and a "sources differ" list. Two coded figures and seven shared Jaipur climate charts, tables and maps came with them. All of them sit in the library under the `sanganeri-hand-block-printing/...` and `shared/climate/jaipur-...` labels (`list_components`).

Those components showed true facts in shapes any craft could have had. This design starts from what only Sanganer has:
- a white ground the printers make last, in the sun, by a bleach that spares the print;
- one red bath that gives two colours;
- a GI that defines the cloth clause by clause;
- cloths that dated themselves with the state's octroi seal;
- a river known by five names, which became a sewer, then a court case, then a treatment plant built for eighty times the water it gets;
- flowers in the motifs that the printers never saw growing.

## The craft's own story

1. **A white the printers make last.** The GI application gives white as the base colour and delicate florals as the motifs (`6d513a7e`). The white is not the cloth's own:
   - harda turns the scoured cloth creamish yellow (`4de37203`);
   - the alizarin bath over-dyes the ground to an off-white or yellow tinge that dulls the print (`997943d7`, `0db7cb78`, `c6241627`);
   - tapai, sun bleaching on a river bed sprinkled with cow dung and water (`3e760c08`), whitens the ground again through "the interaction of alkali (of cow dung) and thermal heat (sun ray)" (`8554c29f`).

   The GI calls tapai the most typical part of Sanganeri production, unique to it (`1683035f`). Why the sun takes the stain and leaves the print is now being researched: alizarin photodegrades faster in alkali (`sng-process-014`, `015`), damp speeds fading (`017`, `018`), and the mordanted print wets less readily than the white, so a clearing bleach acts on the white (`007`). This is Sanganer's signature, its counterpart to Ajrakh's vat moment.
2. **One bath, two colours.** Two mordants are printed:
   - *syahi*, iron fermented with jaggery (`37a66d9a`, `a94112c6`), which goes black at once on harda's tannin, so the outline block carries it and the next printer can register the filler (`144839e7`, `74729582`);
   - *begar*, alum, transparent until a pinch of *geru* red ochre is added to show where it went (`aec30ec0`).

   One alizarin bath in a copper *tonbri* over a wood fire, the dye tied in *potli* bags (`40cb8eb2`) and steadied with *dhawai* flowers (`a207a83e`), gives red on alum and black on iron (`0b36a8d4`).
3. **Blue, yellow and green after the white.** Dabu, a mud resist of kali mitti, lime, wheat and gum (`729e31e1`, `d69ff912`, `ef1fcc90`), is printed and dusted with sawdust (`25c1cb11`). The cloth goes into an indigo vat kept alive with indigo, lime and jaggery (`edfe93ea`), folded like sari pleats that the dyer opens under the liquor (`b26fd5c7`). The first dip is pale sky blue (`28fcd8a6`). Turmeric and pomegranate rind are rubbed on by five people (`e8fd65b4`) and fixed with alum in a copper vessel (`2743f258`). Yellow over blue makes green (`c433c075`), as on a V&A Sanganer cotton of about 1850 (`a7007cbb`).
4. **The block.** Kharadis turn blocks of shisham, gurjan, mango, teak and ardu (`e56fb467`). They carve them in six named steps (`2b3a1000`) with steel chisels (`3b1160f1`). A design has an outline block (*rekh*), a second outline (*chirai*) and a filler (*datai*), with as many blocks as colours (`76c52386`). A design may have 10 colours or more, with a pan for each (`95eded92`). The printer strikes on a padded table (`e66eee6b`), charging the block from a tray pad of jute and cotton (`49ce1601`). The field team photographed 8 blocks and the tray, its frame, a brush and a scraper on an inch grid.
5. **The GI's cloth.** Wooden hand blocks and no other device (`791528fb`). Repetitive designs of buti, buta or jhar (`cb45edae`). Over a hundred traditional designs (`a8f0525c`). The print shows equally vividly on the underside (`c6348c1c`). The work belongs to the Chhipa community (`5c9867b9`).
6. **Flowers from elsewhere.** Watt lists the iris, the imperial pendant lily, the rose and the polyanthus, flowers "not likely to have been seen" by Rajputana's printers (`82676991`). Impart adds the tulip and the narcissus, "not grown in the area" (`147a6e11`), and the cabbage rose through the East India Company trade (`12e50d75`). The GI names the sari's lotus, rose, poppy, water lily, narcissus, marigold, sunflower and chrysanthemum (`sng-people-026`). The offset rows of floral motifs go back to Mughal court designs (`190f6711`).
7. **Cloths that dated themselves.** Printed cloths paid the Jaipur state's octroi until 1947, and the stamp dates them: a head-dress of 1799, dupattas of 1853 and 1906 (`sng-people-011`, `021`, `023`, `024`). With the 1703 papers (`94222d75`), these are the dated record.
8. **One river, five names.** The Imperial Gazetteer's Aman-i-Shah, whose waters were "held to possess some peculiar properties favourable to the dyeing process" (`d8e46253`, `d6f80df0`). The Dravyavati, once perennial with a dozen dams, which the 1981 downpour broke and which became the Amanishah nala (`1e2f1cb1`, `dce4cb54`). The Saraswati of Incredible India and of Jain and Hada (`9c6878c6`, `5d839663`). The Dhoondh of Impart (`4e582670`), perhaps the Dhund the Dravyavati runs into (`sng-place-031`). The nallahs whose water gives the cloth "amazing shine" (`dbb52bb2`).
9. **The river in court, and the empty plant.** Effluent from the units reaches the Amanishah Nallah (`83b3965f`) and percolates into groundwater: eleven samples polluted, iron in almost all (`7443d6e6`). A PIL was filed in 1994 (`7132809e`). Three different splits of the treatment plant's cost were recorded:
   - 40:30:30 in the GI application (`6b4ef494`);
   - 25:25:50 in the High Court's 2003 order (`ebfcfab0`);
   - 25:25:50 the other way round in the association's 2015 position (`24059c23`).

   The units refused to move 42 km to Chitroli (`b6ed4310`). The High Court held to its closure order in 2015 (`00ae1bfc`). A common plant opened in February 2019 and does not run; it receives 0.15 of its 12.3 million litres a day (`sng-place-022`, `023`). In 2023 the National Green Tribunal set Rs 100 crore of interim compensation (`sng-place-021`).
10. **Arrivals.** The printers arrived from Gujarat and Kathiawar (`416d915f`, `83e3c82e`), from Malwa (`478df306`, a hypothesis), and from Andhra and Gujarat at Sawai Jai Singh's invitation (`345de1ff`). Block carvers came from Farrukhabad in the 1970s (`5be8238b`). Khatri screen printers came from Mirpur and Sind around 1960 (`14e54404`).
11. **Market and imitation.** Watt (1903) called Sanganer "the very metropolis" of calico printing (`89bf2531`), yet found "dilapidated hovels" (`75259b4f`) and designs imitated at "a tithe of the old prices" (`0238afb7`). The same complaint returns in 1908 (`ebc6fc75`), in the GI application and in 2025 (`3cfb1c11`). Half the 32 units surveyed knew of the GI, and 96.9% did not use it to sell (`afe409cc`, `sng-people-001`). None of the artisans asked wanted their children to follow them (`872da988`).

### The page checklist's three lists

- **Mechanisms:**
  - tannin taken up by cellulose (`aa19437e`, `10de71ed`);
  - iron with tannin giving black, Fe(II) to Fe(III) (`b4425a40`);
  - the jaggery-iron liquor fermenting, its pH falling over a fortnight (`sng-process-032` to `035`);
  - alizarin with aluminium as a lake, its binding site disputed (`d82d1fca`, `c4727f5f`, `f2da8e02`; `sng-process-024` to `028`);
  - one dye on two mordants (`0b36a8d4`);
  - the unmordanted stain photo-oxidised by sun in alkali and damp, the print spared (`8554c29f`, `0b6fedc6`; `sng-process-007`, `014`, `015`, `017`, `018`);
  - a mechanical clay resist cracking as it dries (`756e697b`, `4ba8fd46`);
  - indigo reduced and re-oxidised (`fd1b84c3`, `42ef95b8`);
  - a fugitive yellow post-mordanted (`2187c6ff`);
  - yellow overprinted on blue for green (`c433c075`);
  - paste viscosity against wicking (`81b254f7`, `1730da23`);
  - iron-catalysed degradation of cellulose (`3a88c78f`);
  - today's acid and nitrite fixing (`35da3bc4`).
- **Ambiguous terms, each glossed where it first appears:**
  - begar, also beggar or "begar paste";
  - syahi, also syahee, and kasim in the studies of the same liquor;
  - harda, harde or myrobalan;
  - tapai, sun bleaching;
  - dabu, also dhabu or dhabu datai;
  - chhapai or chapai;
  - rangai, neel rangai, fitkari rangai and ghan ki rangai;
  - tonbri or tamda, the copper vessel, on a bhatti;
  - potli;
  - Chhipa, Chippa, Chhippa, Chhipi or Cheepa;
  - buti, buta, jhal or jhar, bel, jaal and bhant;
  - Aman-i-Shah, Amanishah, Dravyavati, Saraswati, Dhoondh and Dhund;
  - "natural" and "chemical" print;
  - octroi.
- **Signature fact:** the white ground is made last, by sun and cow dung's alkali on the river bed, after one alizarin bath has made red on alum and black on iron (`1683035f`, `8554c29f`, `0b36a8d4`).

## The chapters and their order

The order follows Sanganer's own logic. First what the cloth must be, by the GI. Then the instrument that makes it (the block), the sequence, and the chemistry of its colours, in two parts either side of the white. Then the place whose water and sun made it, and the same water's ruin. Then history, the market and the law, and last the people. Ajrakh's order is not copied: Sanganer gets a chapter for the block, because the field team photographed blocks and tools, and a chapter for its river in court.

| # | Chapter (rail name) | What the reader must come away with | Figures |
|---|---|---|---|
| 1 | The answer (Answer) | Red and black from one bath; the white comes last, from the sun, which spares the print | 1 |
| 2 | The cloth (The cloth) | What the GI says a Sanganeri print is, its motifs at true size, who wore it, and flowers from elsewhere | 6 |
| 3 | The block (Block) | How blocks are made, registered and struck | 6 |
| 4 | How it is made (Making) | Thirteen stages on one length of cloth, and where the days go | 5 |
| 5 | The chemistry (Chemistry), in two parts: before the white, after the white | Why each colour holds, and why each wash and bleach is done | 17 |
| 6 | Why Sanganer (Why Sanganer) | Water, sun and ground, as the sources tell them and as they measure now | 9 |
| 7 | The river and the courts (River and courts) | How the printers' water became effluent, who was ordered to pay, and the plant that stands empty | 7 |
| 8 | History and trade (History) | How old it is, who came, the cloths that dated themselves, who praised and who imitated | 6 |
| 9 | Market and GI (Market and GI) | The registration, its users, its reach and the price of hands | 8 |
| 10 | What if (What if) | Seven steps changed, on one cloth | 6 |
| 11 | People and voices (People) | Who does each job, what the work is called, and what they say | 4 |
| 12 | Kin crafts (Kin crafts) | Jaipur's printers on one flower, and the science shared across the site | 2 |
| 13 | Reading tools (Reading) | The site's own tools, the language switch among them | 8 |
| 14 | Field photographs (Field) | The Jaipur kit as photographed in June 2026 | 1 |
| 15 | Sources (Sources) | Where the sources differ, every source graded by work, the credits | 3 |
| | **All** | | **89** |

Of the 89, 11 are the site's own reading and source tools; 78 are bespoke. 11 bespoke figures are conditional on an open gap (marked (cond.)). 31 more wait in part on queued facts and say what they draw until those land ("Research behind the figures").

---

## 1. The answer

The masthead and one figure.

**Masthead paragraph.** Five sentences answer "What makes a Sanganeri print?", each cited:
1. A white ground and delicate florals, printed by hand with wooden blocks (`6d513a7e`, `791528fb`).
2. The outline is printed in syahi, iron fermented with jaggery, which shows black at once on harda-treated cloth; the filler in begar, alum, clear but for a pinch of geru (`144839e7`, `74729582`, `aec30ec0`).
3. One alizarin bath in a copper vessel gives red on the alum and black on the iron, and tinges the ground (`0b36a8d4`, `c6241627`, `997943d7`).
4. On the river bed, sprinkled with cow dung and water, the sun whitens the ground again: tapai, the GI's most typical step (`3e760c08`, `8554c29f`, `1683035f`).
5. Only then do dabu, indigo and turmeric add blue, yellow and green (`d69ff912`, `edfe93ea`, `c433c075`).

Beneath it, "The answer, part by part" sends each sentence to the figure that draws it (Figs. 2, 11, 22, 26 and 29). This is running text, not a figure: Blue Pottery's reviewer called its version a sharper index than Ajrakh's sections (r1).

**Plate P1, masthead.** One Sanganer cloth close enough to see the white ground, the black outline and the red, from any source ("Pictures, slot by slot", P1). The masthead label gives the name in English, plus Devanagari only when a reviewed source gives it (**G63**). It also carries the GI line (application 147, `f3957ca7`), the place (`8fcaa43f`) and the grade line, which follows the work of each source (lessons 17 and 18).

### Fig. 1. One bath makes the red and the black; the sun makes the white

- **Shows, at rest:** one length of cotton printed with a syahi-begar buti repeat, split across by the sun's front.
  - Left of the front, the cloth out of the copper bath: red where begar went, black where syahi went, the ground tinged off-white or yellow (`0b36a8d4`, `c6241627`, `997943d7`).
  - Right of it, the same cloth after tapai: the red and black unchanged, the ground white (`8554c29f`, `1683035f`).
  - Above the cloth, two small insets: the copper tonbri with its potli bags over the left half (`40cb8eb2`), the river bed with its cow-dung water over the right (`3e760c08`).
  - Under the cloth, the mechanism in three lines, each starting from its colour chip:
    - **Red:** aluminium from the begar and alizarin form a lake of alizarin, aluminium and calcium (`c4727f5f`, `d82d1fca`). No balanced equation is drawn, because the lake's structure is still debated (`sng-process-025`); Fig. 23 draws both models.
    - **Black:** iron from the syahi meets harda's tannin as ferrous tannate, and the air turns it to the darker ferric tannate, black at once (`b4425a40`, `144839e7`).
    - **White:** alizarin with no mordant, on bare cotton kept wet and alkaline by the cow-dung water, is oxidised in sunlight to colourless fragments (`8554c29f`, `e21e8809`; `sng-process-014`, `015`, `019`). The mordanted print wets less readily, so the bleach acts on the ground (`sng-process-007`).
  - Along the bottom, the ground's three colours as swatches: harda's creamish yellow, the bath's off-white or yellow tinge, tapai's white (`4de37203`, `997943d7`).
- **Form:** SVG on a woven-cotton texture. The buti is traced from field block `field-2e7dd5aa0221` (traced only; the photograph is placed in Fig. 8). Every fill is drawn inline in its specimen token, never coloured through `<use>` (lesson 13). The front is a soft, irregular edge, with wet and dry patches near it where the water was sprinkled.
- **Reader:**
  - A three-stop rail: Printed, Out of the bath, After the sun. At rest the front sits between the second and third stops, so both halves show.
  - Dragging the front moves the clearing across the cloth. The red and black never change under it, which is the one thing a reader would not guess.
  - "Printed" shows the cloth before the bath: syahi already black, begar a faint geru ochre (`aec30ec0`), the ground harda cream.
  - Each stop's caption is a cited sentence. Nothing moves on its own, so reduced motion changes nothing.
- **360 / paper:** the cloth fills the width at 4:3, the insets above its corners. The three mechanism lines stack beneath at 12 px or more, then the rail with 44 px stops. On paper: the split cloth, the three lines and the swatches.
- **1440:** the cloth spans the panel. The mechanism lines and swatches run beneath it at full width, so no part of the panel stands empty.
- **Research:**
  - **Held:** the red, the black, the tinge, and the GI's "alkali and thermal heat".
  - **Queued:** the white's why (`sng-process-007`, `014`, `015`, `019`) and the lake's dispute (`025`). Until they are published, the white line states only `8554c29f` and `e21e8809`, and the red line omits the dispute.
  - **Colour records:** E1 (the tinged ground), E3 (deep black), E6 (geru), and the alizarin red on alum (Ajrakh's madder-red token, to confirm with a Sanganer fact).
- **Why this form:** Ajrakh's Fig. 1 shows one change, green to blue, with its equation; Blue Pottery's shows one, black to blue, with its ion. Sanganer's answer is three colours from two mordants and a bleach that chooses. A cloth split by the sun's front shows all three at rest, carries all three mechanisms in the panel, and lets the reader find for themselves that the sun spares the print.

---

## 2. The cloth

What the GI says a Sanganeri print is, its motifs at true size, who wore it, and where its flowers came from.

**Opener P2.**

### Fig. 2. Seven clauses, one cloth

- **Shows:** the GI application's definition, clause by clause, on one cloth:
  1. white base (`6d513a7e`);
  2. delicate floral motifs (`6d513a7e`);
  3. wooden hand blocks and no other device (`791528fb`);
  4. repetitive buti, buta or jhar (`cb45edae`);
  5. printed equally vividly on the underside (`c6348c1c`);
  6. tapai, the typical step (`1683035f`);
  7. by the Chhipa community (`5c9867b9`).
- **Form:** an annotated specimen in SVG: a hanging length of drawn cloth with seven numbered leader lines. Pressing clause 5 turns the cloth over with a CSS 3D flip to show its back; the back is drawn in SVG, so it shows without the flip. Pressing clause 3 shows a block's silhouette over its impression.
- **Reader:** the clauses are a toolbar of seven toggles. Pressing one highlights its region on the cloth (a 2 px ink-1 outline, never a colour fill) and opens its quoted words. At rest, every leader line is drawn.
- **360 / paper:** the cloth above, the clauses below as a numbered list, pressable and linked. **1440:** the cloth across two thirds of the panel, the list beside it. On paper: the specimen, numbered callouts and the list.
- **Research:** Held.
- **Why this form:** the GI is a legal definition a buyer must recognise on a real cloth. Tying each clause to where it shows teaches recognition, which a fact table cannot.

### Fig. 3. Printed through: why the back is as vivid as the face

- **Shows:** the print shows equally on the underside (`c6348c1c`). Jain and Hada credit the blocks' perfect impression for it (`c6348c1c`, second quote). The mordant paste penetrates the fibre while the cloth ages for at least 3 to 4 days, and longer is better (`718e86c0`, `82c80046`). The cloth was the fine mulmul (`866fa179`).
- **Form:** three.js. A square of drawn cloth turns in the reader's hand, face and back. A section lens zooms into three warp and weft threads, where the paste is drawn on the surface on day 0 and through the yarn by day 4. The drawing shows no measured depth: the depth comes from the cited "penetrates into the fibre structure" alone.
- **Still:** an SVG of the face, the back and the section at day 4 is drawn at first paint and stands alone if WebGL fails, as it may in CI (Blue Pottery r1 D7).
- **Reader:** drag to turn. A day slider has only the cited marks: day 0, "3 to 4 days", and "longer is better". It stays still under reduced motion.
- **360 / paper:** a 1:1 canvas, with the lens below the cloth. On paper: the face, the back and the section at day 4.
- **Research:** Held. **G21** (optional): a measured penetration or a cross-section micrograph of a mordant-printed mulmul would let the lens show a real profile.
- **Why this form:** "equally vivid on the underside" is a claim about two faces and the thickness between them. Only a turnable cloth with a section shows both.

### Fig. 4. Buti, buta, jhal, bel at their real size

- **Shows:** the Chhipa's four words for motifs, as small motif, big motif, bunch and border (`369762cb`), drawn to cited sizes:
  - buta not bigger than 3 by 5 inches (`a5e16a06`);
  - bel 2 to 4 inches wide (`a99d9d8d`);
  - Watt's sprays 2 to 3 inches (`d28399ed`);
  - a buti very small, up to 20 to a block (`41ead7a7`);
  - jaal, "not very popular", drawn faint (`a99d9d8d`).

  Over 400 bhants (`2c1a173d`) and over 100 traditional designs (`a8f0525c`) appear as a count line.
- **Form:** an SVG specimen sheet in true inches, using CSS physical units when printed, with an inch and centimetre ruler along two edges. Each motif is an outline in syahi black, traced from a field-photographed block where one fits (Fig. 8) and otherwise from the cited class.
- **Reader:** an inch or cm toggle, and a "Show at true size" note for screens. Pressing a word reads its cited definition.
- **360 / paper:** a single column with a 4-inch ruler. **1440:** the sheet across the panel with the words in its margin. On paper, it prints at 100% and every motif is its real size.
- **Research:** Held. **G25** (optional): motifs measured on museum objects would add drawn specimens beside the cited classes.
- **Why this form:** "delicate" is a size. Drawn at true size, a reader holds a buta's 3 by 5 inches against a hand, and the printed page becomes a gauge. A list of words cannot do that. New to the site (see "New ideas").

### Fig. 5. Offset rows: how one buta covers a cloth

- **Shows:** sprays repeated at fixed distances, usually diagonally, with no border (`d28399ed`). Orderly offset rows from Mughal court designs (`190f6711`). The Jaipur buti printed at carefully measured intervals from a small square block (`e1f5c8bf`). Designs necessarily repetitive (`cb45edae`). A V&A cloth with staggered rows of butis on a yellow ground (`sng-people-018`), and the Penn Museum's alternating rows (`sng-people-035`).
- **Form:** a pattern generator in SVG and d3. One block, traced from field photograph `field-2e7dd5aa0221`, tiles a length of cloth. Two layouts are allowed:
  - straight rows;
  - offset rows, Sanganer's per the V&A.

  A strike counter counts the impressions needed to cover the cloth shown.
- **Reader:** choose the layout and drag the spacing. Choose the cloth: one metre, or the GI's safa of 8 m by 0.9 m (`sng-people-025`), or the Shiva dupatta of 243 by 111.5 cm (`sng-people-022`). The counter counts strikes on the cloth chosen, labelled as computed.
- **360 / paper:** the cloth fills the column, with the controls below. On paper: both layouts, side by side, for one metre.
- **Research:** Held for the rules. Queued: `sng-people-018`, `022`, `025`, `035`. Until they land, the counter covers one metre only.
- **Why this form:** the diagonal appears only when rows are offset. Letting the reader offset them shows why "offset" and "diagonal" in two sources are one rule, and the safa's 8 m shows what a printer's day of strikes covers.

### Fig. 6. Flowers the printers never saw (cond.)

- **Shows:** the flowers named in Sanganer's motifs, each against its native range, with a thread to Sanganer:
  - iris, imperial pendant lily, rose and polyanthus (Watt, `82676991`);
  - tulip and narcissus (Impart, `147a6e11`);
  - the cabbage rose by way of East India Company trade (`12e50d75`);
  - the GI's sari flowers: lotus, rose, poppy, water lily, narcissus, marigold, sunflower and chrysanthemum (`sng-people-026`), and Kamaladevi's stylised sunflowers, narcissuses and roses (`sng-people-028`).

  Mughal imagery gave the butas their slant (`6cc9d7b9`). The figure sorts the flowers into those whose native range reaches Sanganer and those that came from elsewhere, by the ranges alone.
- **Form:** a world map on Natural Earth land (`--map-land-foreign`), with India under the Survey of India outline. Each flower is a small line-drawn botanical plate. Its range is a stippled area in `--chart-series` and its thread to Sanganer an arc. Sanganer is the terracotta place mark.
- **Reader:** press a flower to light its range, draw its thread and open its cited sentence and source. A ranked list beside the map gives the flowers by distance from Sanganer to their nearest native range: a value read from POWO's ranges, never typed.
- **360 / paper:** cards, each with a mini range map, stacked. On paper: the world map with every range hatched and a key.
- **Research:** Gap **G40** (native ranges, POWO or GBIF), **G41** (period plates), **G42** (which species "imperial pendant lily" and "polyanthus" mean) and **G90** (a world base). Queued: `sng-people-026`, `028`.
- **If the research fails:** a herbarium sheet of the flowers with the sources' words only, and no map.
- **Why this form:** the fact is distance. These flowers came from elsewhere, and only a map shows how far. No earlier page has mapped its motifs' origins.

### Fig. 7. Who wore which Sanganeri: garments from the record, at one scale

- **Shows:** each garment the sources describe, with its wearer and, where a source gives it, its size:
  - the safa, white with a black outline and a red underline, 8 m by 0.9 m (`sng-people-025`), syahi-begar black and red on white for turbans and angochha shawls (`e78e8373`);
  - red on white or yellow for temple dupattas and shawls (`b1d89b38`), among them the Shiva dupatta with damaru and dhatura borders, 243 by 111.5 cm (`sng-people-022`);
  - the mali chunnari with one large red circle, and the mina chaddar with small red flower-shaped dots on a dark ground (`cad3b747`);
  - a shawl or wrapped garment with stylised plants in black and red on white and a buta at the hems (V&A IPN.2652, `sng-people-020`);
  - florals on white or soft grounds for the Jaipur court (`6cc9d7b9`);
  - today's saris, ghagharas, salwar suits and furnishings (`0d7aec01`).

  Two sources on who wore which colours: Kamaladevi's delicate shades for the elite and bold for common people (`sng-people-029`), and Kamlesh Mathur's gentry preferring yellow, green and pink, locals red and black (`sng-people-030`).
- **Form:** each garment laid flat as a measured rectangle on one scale, the 8 m safa running the panel's width, printed with only the pattern its source describes. Its museum photograph sits beside it where one exists (P3). A garment no source measures is drawn without a scale bar and says so. No silhouettes and no pictograms.
- **Reader:** press a garment for its sentence, wearer and source. A two-way switch, "for the court" and "for the town", lights the garments each source assigns and quotes it.
- **360 / paper:** the garments stack; the safa is drawn folded into labelled one-metre panels. **1440:** two columns, drawing and photograph side by side. On paper: all at one scale.
- **Research:** Held for the wearers. Queued: `sng-people-020`, `022`, `025`, `029`, `030`. Until they land, the figure draws the held garments without sizes.
- **Why this form:** style follows the wearer, and size follows the use. An 8 m turban beside a 2.4 m dupatta, at one scale, says what a swatch cannot. Real objects beside the drawn ones answer the pictogram fault that Blue Pottery's reviewer named in all six rounds.

---

## 3. The block

The instrument of the craft. Of the 31 field photographs, 14 are of blocks and tools on a measuring grid.

**Opener P4.**

### Fig. 8. Eight blocks on their grid (cond. for sizes)

- **Shows:** the field team's blocks, each photographed on an A3 sheet with a one-inch grid.
- **Form:** a specimen drawer of the photographs themselves. Each is cropped to its block with its own grid left visible around it, and the crops are scaled so that their grid squares match, so the blocks stand at true relative size. That is a scaling of pictures, not a cited value: the reader reads the grid. Dimensions are written beside a block only when a record gives them. Pressing a block opens its photograph whole in the Lightbox.
- **Photos:** `field-7c1e6ed1d558`, `field-2e7dd5aa0221`, `field-0068408f434d`, `field-103c8307e8b6`, `field-a46b3a740c81` and `field-54246650ded2`. The masthead does not repeat any of them.
- **360 / paper:** two columns of crops with a shared one-inch bar. **1440:** four across. On paper: the drawer with its bar.
- **Research:** Gap **G01** and **G02**: measurements enter only as a citable record (the lead's decision of 2026-11-28: a photograph is never cited for a measurement). **G03**: where they were taken; until it is held the caption says Jaipur.
- **If the research fails:** the drawer as described, with no written dimensions.
- **Why this form:** a block's fineness reads only against a scale. The grid photographs already hold that scale, and a drawer at one scale makes the blocks comparable.

### Fig. 9. Six cuts make a block

- **Shows:** the carving sequence (`2b3a1000`):
  1. *ghisai*, smoothing;
  2. *chakai*, the design traced onto a coat of titanium dioxide and adhesive;
  3. *khudai*, carving, "ranging from 2-3 mm to 2 inches";
  4. *dabana*, levelling the background;
  5. *chilai*, smoothing the sides "to match the consecutive printing";
  6. *hatha*, adding the handle.

  The carvers are kharadis with steel chisels of different widths (`3b1160f1`). The woods are shisham, gurjan, mango, teak and ardu (`e56fb467`). A bunta has its motif on the bottom face and a handle on top (`451b36d3`).
- **Form:** three.js. One block is carved in six states, turning slowly. The chisel's cut is drawn as removed volume. Sides go smooth at *chilai*, and a ghost of the next impression butts against the block to show why the sides must be true.
- **Still:** six small axonometric SVG states at first paint, which also serve reduced motion and print.
- **Reader:** a six-step rail. Pressing a step runs its cut once; reduced motion shows the end state. Each step gives its local term, its English and its quote.
- **Pictures:** P5.
- **360 / paper:** the block at 4:3 with the rail below. On paper: the six stills.
- **Research:** Held.
- **Why this form:** carving takes material away in depth, and *chilai* only makes sense in three dimensions where block meets block.

### Fig. 10. Five woods for a block (cond.)

- **Shows:** the five woods of `e56fb467` and the seasoned teak of `e29ffee7`, by air-dry density.
- **Form:** an SVG balance. Five equal end-grain cubes hang from a beam at the heights their densities give, each labelled with its local name, botanical name and density in kg/m³. The figure states density only.
- **360 / paper:** five cubes in a row, with values beneath. On paper: the same.
- **Research:** Gap **G50** (Global Wood Density Database, Zanne et al., CC0), **G43** (botanical names from a source naming them for blocks) and **G44** (whether density matters to carving, which needs its own source).
- **If the research fails:** a row of five named end-grain cubes, each drawn in its wood, with no values.
- **Why this form:** density is felt as weight. A balance makes same-size cubes hang differently, which a bar of numbers would not.

### Fig. 11. Rekh, chirai, datai: one flower in three blocks

- **Shows:** a design uses an outline block (*rekh*), a second outline if needed (*chirai*) and a filler (*datai*), with as many blocks as colours (`76c52386`). The ferrous mordant goes with the outline block because it shows black at once, so another printer can place the filler with begar (`74729582`, `144839e7`). A design may have 10 colours or more, each with its own pan (`95eded92`).
- **Form:** three.js exploded stack. Three carved layers float apart above the cloth, each with its paste: syahi for *rekh*, begar for *datai*. They then fall in register into one flower. A registration guide shows the outline already black before the filler lands.
- **Still:** exploded and closed SVG stills, side by side, at first paint.
- **Reader:** drag to separate or close the layers. Pressing a layer shows its block, its pan and its sentence. Reduced motion shows the two stills.
- **360 / paper:** the stack at 1:1, with the layer names below. On paper: the stills.
- **Research:** Held.
- **Why this form:** registration is invisible in the finished cloth. An exploded stack shows that the flower is three impressions, and why the black one comes first.

### Fig. 12. The tray and the strike

- **Shows:**
  - The colour container holds a frame and layers of jute and cotton fabric that spread the colour and make a pad (`49ce1601`).
  - The printer charges the block from the pad and strikes firmly (`a0bde835`).
  - He prints on a low bench padded with several layers of heavy cloth, which needs great skill to press evenly (`e66eee6b`).
  - Sanganer printers press with the fist on the back of the handle (`b2870436`).
- **Form:** an SVG cutaway through tray, frame, jute and cotton layers and paste. Next to it, a section through the printing table's pad. A "Charge and strike" control lowers the block into the pad, where paste wells up into the relief, then onto the cloth, where the pad yields under the fist.
- **Reader:** press "Charge" and then "Strike". Each runs once; reduced motion shows the end states.
- **Photos:** `field-76cac8b09843` (the plastic tray), `field-dcf7b2ff626c` and `field-3faacc397d8e` (the slat frame), `field-f38fa7b7a041` (brush) and `field-44f9101266e5` (scraper), as a row of plates under the cutaway, each cropped to its subject, with one credit for the row (Blue Pottery r1 D17).
- **360 / paper:** the cutaway full width, then the table section, then the plates two to a row. On paper: both sections and the plates.
- **Research:** Held. The D'Source quotes pass (repairs, A2); D'Source is to be graded by its work, a design-school publication (lesson 18). Gaps: **G01** (the tray's size, drawn unscaled until held), **G05** (what the brush and scraper are for), **G27** (printing pressure, optional).
- **Why this form:** the pad's work happens inside a tray and under a cloth, where no photograph reaches. A section shows it.

### Fig. 13. A line that stays a line

- **Shows:**
  - A well-thickened paste keeps crisp edges (`c9d61925`).
  - High viscosity slows capillary wicking along yarns (`81b254f7`). Low viscosity spreads and flushes (`5077ed85`).
  - Sharpness and retained white ground depend on paste viscosity (`efb477c8`).
  - Guar gum pastes above 0.5% are pseudoplastic, which favours printing (`1730da23`).
  - The trade calls a print "natural" when guar gum thickens it (`4ca4088b`).
- **Form:** a canvas simulation. A printed line sits on a drawn plain weave, and liquid wicks along warp and weft over the seconds after the strike. A thickness control has two cited states, "thinned" and "well-thickened", with the 0.5% guar threshold marked as the only number.
- **Reader:** choose a state and strike. The line spreads or holds. Reduced motion shows the end state of each.
- **360 / paper:** a square canvas with two buttons. **1440:** the two end states side by side across the panel, the live canvas between them. On paper: the two end states.
- **Research:** Held. `53b936f9` (the printers' "haloes") is reported for retraction and is not used.
- **Why this form:** wicking is a process in time along threads. A simulation over the weave shows where a spread line comes from, which a before and after only asserts.

---

## 4. How it is made

### Fig. 14. The long cloth: thirteen stages on one length

- **Shows:** block carving, then the GI's twelve steps in order, each with its local term, what is done, why, the materials, and the colour after:

  | # | Step | Facts |
  |---|---|---|
  | 1 | scouring | `5b2cec22`, `b797c9b0` |
  | 2 | harda and *peela karna* | `bcb661f7`, `d8779b30`, `4de37203` |
  | 3 | *chapai* | `1c5f82bf`, `74729582`, `3262298b` |
  | 4 | *sukhai* | `82c80046` |
  | 5 | *khulai* | `2ce815e3` |
  | 6 | *rangai* | `40cb8eb2`, `a207a83e` |
  | 7 | *tapai* | `1683035f`, `3e760c08` |
  | 8 | *dhabu datai* | `d69ff912`, `25c1cb11` |
  | 9 | *neel rangai* | `edfe93ea`, `b26fd5c7` |
  | 10 | *haldi naspal putai* | `e8fd65b4` |
  | 11 | *fitkari rangai* | `2743f258`, `be5c6c47` |
  | 12 | *dhulai* | `33b4d33a` |

- **Form:** a scroll-driven figure, hand-built. One horizontal length of cloth runs the whole chapter and changes colour as it passes through drawn places:
  - the boiling vessel;
  - the harda trough;
  - the long printing table;
  - the copper *tonbri* on its *bhatti*;
  - the river bed in the sun;
  - the indigo tank;
  - the alum copper vessel;
  - the stone slab in flowing water.

  Places are drawn only as the facts name them. The cloth's colour at each stage is its cited after-colour; a stage with no cited colour shows the colour word "not stated" in type, never an empty box.
- **At rest:** without script, under reduced motion and in print, all thirteen stages show at once as panels, each with its swatch of the cloth after it, what, why and the materials. That is what Ajrakh's stage player shows at rest, and what Blue Pottery's reviewer required (r1 D14).
- **Reader:** it scrolls with the prose. A stage rail at the side takes the reader to any stage. The cloth's state is tied to position, not to time.
- **360 / paper:** at 360 the cloth becomes a vertical strip at the left edge beside stacked stage cards, changing card by card. On paper: thirteen numbered panels.
- **Research:** Held (`3262298b` re-sourced on the GI application, repairs A3). Colour records **E1** to **E4**.
- **Why this form:** Sanganer's ground goes yellow, off-white, white, then blue, yellow and green. A single continuous cloth carried through real places shows that path, and a set of tiles breaks it.

### Fig. 15. Calendar of one cloth

- **Shows:** where the days go, with only the cited durations:
  - traditional scouring: overnight in cow dung and water, then wetted and dried 5 to 6 times a day for 3 to 6 days (`d21611f7`);
  - *Hari Sarana*: 3 to 5 days by the weather (`1881264a`);
  - *sukhai*: at least 3 to 4 days (`82c80046`);
  - yellow set in the dark: at least 3 to 4 days (`be5c6c47`);
  - *dhulai* soak: at least 3 to 4 hours (`33b4d33a`);
  - today's acid and nitrite fix: 20 minutes (`35da3bc4`);
  - syahi: a fortnight in a closed mud pot (`37a66d9a`);
  - dabu: several days of kneading (`a40f2468`);
  - a sari printed by three kaarigars in three days (`50e84b56`).
- **Form:** the days drawn as one length of cloth unrolled along a broken day axis (minutes, hours, days, a fortnight). Waiting (ageing, setting, fermenting) is drawn in outline and work in solid; ranges carry hatched ends. A step without a duration is listed beneath in words, never drawn as an empty bar.
- **Reader:** press a span to read its sentence. Toggle "Then" (the GI and Jain and Hada) or "Now" (Husain 2013).
- **360 / paper:** the cloth runs down the screen. On paper: the same.
- **Research:** Held. Gap **G07** (harda soak, rangai, tapai, the indigo dips).
- **Why this form:** most of the time is waiting, not printing. Outline against solid shows that, which a list of numbers hides.

### Fig. 16. The work, as Watt, the GI and Husain describe it

- **Shows:** three dated accounts in parallel lanes:
  - Watt in 1903: print every colour, cover the blocks' patterns with resist, then paint the background by hand with a cloth mop (`08d45b79`); English bleached cotton printed in strips (`d1e6fbcf`);
  - the GI application of 2008: the twelve steps;
  - Husain and colleagues in 2013: turkey oil, a caustic soda slurry, then bleaching powder (`dfb1a1a4`); acid and nitrite fixing (`35da3bc4`); steaming and ironing (`050c9715`).
- **Form:** an SVG three-lane swimlane. Steps that match are joined across lanes by a thin rule; a step only one source has stands alone, with its own sentence.
- **360 / paper:** three tabs (a SegmentedChoice of three), with the matching steps flagged. On paper: three columns.
- **Research:** Held.
- **Why this form:** the process changed between sources. Aligned lanes show what changed and what lasted.

### Fig. 17. Five people for yellow

- **Shows:** four people hold the cloth at its corners while a fifth dips a loose-woven woollen cloth in turmeric and pomegranate-rind dye and rubs it over the cloth (`e8fd65b4`). The cloth then goes into a copper vessel of diluted alum for a few minutes only, or the dabu comes off (`2743f258`, `be5c6c47`), and is stored folded in the dark for 3 to 4 days (`0c67eab6`).
- **Form:** a top-down SVG choreography: four bodies at the corners, drawn in plan, and the fifth's sponge tracing a path. Then the alum vessel with a dial that shows "a few minutes" as words, because no number is cited, and the dark store.
- **Reader:** it plays once in view with Pause. Reduced motion draws the sponge's whole path as a dotted line.
- **360 / paper:** the square view full width. **1440:** the plan beside the vessel and the store, across the panel. On paper: the path drawn.
- **Research:** Held.
- **Why this form:** this is a choreography of five bodies around one cloth, and only a plan view shows it.

### Fig. 18. Dabu, by two recipes

- **Shows:** two documented recipes:
  - the GI's: kali mitti, lime (*bidhan*), wheat flour and gum in ratios that vary, every family keeping its own (`729e31e1`), with insect-eaten wheat (`d69ff912`, `ef1fcc90`);
  - the Craft Revival Trust's: river-bed silt, a local gum, lime, cane molasses and water, kneaded by stamping for several days (`a40f2468`, `46bb5417`).

  Sawdust is sprinkled to absorb water and add layers of resist (`25c1cb11`). Dabu is used only for indigo patterns and gives no sharp definition (`756e697b`).
- **Form:** an SVG section of a dabu print on cloth: cloth, crust and sawdust. Beside it, two recipe columns. Each ingredient is drawn as its material (silt, lime, flour, gum), not as a blank jar, with its job where a source states it. Sources differ, marked in madder hatch, on molasses against wheat.
- **Photos:** `field-0971612355f4`, a steel bowl and ladle with a grey paste, once identified as dabu (**G05**). Until then it goes to the drawers (Fig. 86).
- **360 / paper:** the section, then the two recipes stacked. On paper: the same.
- **Research:** Held (`ef1fcc90` re-sourced, repairs A3). Gap **G05**.
- **Why this form:** a resist is layers, and a section shows them. Two columns show the sources' difference without settling it.

---

## 5. The chemistry

Why each colour holds and why each wash and bleach is done. Sanganer's own variant of the Textiles family's flagship ("two mordants, one bath, then the vat", `.claude/skills/kalavigyan-interactives/references/flagships.md`), built from Sanganer's facts alone. The chapter reads in two parts either side of the white, as the work does.

**Part A, before the white: Figs. 19 to 26.** **Part B, after the white: Figs. 27 to 35.**

Ajrakh's chemistry chapter has four reaction players with balanced equations and 3D molecules. Blue Pottery's has a tile the reader paints and fires, the ion in the glass, a periodic table of the craft's elements and a glaze matrix. Its last open defect is that encyclopaedias still carry some of its compounds (r6 D4). Every compound here rests on NIST, a journal or the GI. A formula held only on Wikipedia is drawn in words until a better source is held (PubChem cannot be read, repairs A4).

### Fig. 19. Black at once: iron meets tannin

- **Shows:**
  - Harda's tannic acid attracts the mordants (`c7d060e8`).
  - Syahi on harda-treated cloth develops a deep black (`7f178718`), at once, so it goes with the outline block (`144839e7`, `74729582`).
  - Iron joins tannic acid as ferrous tannate, and oxygen in the air turns Fe(II) to Fe(III), the darker ferric tannate (`b4425a40`).
  - Hydrolysable tannins adsorb on cellulose and complex metal ions (`aa19437e`).
  - Harda's tannins are gallotannins, ellagitannins and chebulic acids (`ee4ecf65`, `12d287e0`).
- **Form:** a split figure. On the left, a macro canvas: a syahi line meets harda-cream cloth and darkens as it is drawn. On the right, three.js: a galloyl unit takes an iron ion between its neighbouring hydroxyls, and the ion's key changes from Fe(II) to Fe(III) as O₂ arrives. Atoms use the molecule kit's tokens.
- **Still:** the three steps (Print, Air, Black) as SVG at first paint, the galloyl–iron unit drawn flat.
- **Reader:** a three-step rail: "Print", "Air", "Black". Drag to turn the molecule; it stays still under reduced motion.
- **Pictures:** P8.
- **360 / paper:** the macro view on top and the molecule below. On paper: the three stills.
- **Research:** Held. **Grade C:** tannic acid's formula, "often given as C₇₆H₅₂O₄₆, though it is a mixture" (`97a35822`), rests on Wikipedia alone. It is written in words, not drawn, until a better source is held.
- **Why this form:** this reaction explains a workshop habit (outline first). Ajrakh draws the same reaction as an equation. Pairing what the printer sees with what the iron does links the reaction to that habit, which Ajrakh does not.

### Fig. 20. The fortnight pot: iron and jaggery ferment

- **Shows:**
  - Sanganer's syahi: horseshoe iron and jaggery in cold water, in a closed mud pot, for a fortnight (`37a66d9a`, `a94112c6`); rusted horseshoe nails (`1c5f82bf`); the products are iron(II) salts of fermentation acids (`2dfc7294`, `1c14a62d`).
  - The same liquor as studied under the name kasim, in crafts including Bagru (`sng-process-034`):
    - its pH falls to 3.5 to 4.5 by day 14 and rises to 5.5 to 6.5 by day 30 (`sng-process-032`);
    - microbial activity peaks between days 8 and 22 (`sng-process-033`);
    - cloth printed with it darkens as it ferments, deepest from day 11's liquor for cane jaggery (`sng-process-035`).
  - Jaggery's sugar: "up to 50%" sucrose (Wikipedia, `6a8af4f7`) against about 70 to 85 g of sucrose per 100 g (Rao and Singh 2021, `sng-repairs-001`). Sources differ, and both are shown.
- **Form:** an SVG cutaway of the sealed mud pot inside a 30-day dial. The dial's inner ring carries the pH band at only the cited days. Sanganer's own fortnight is the terracotta mark at day 14. A strip of cloth beside the dial marks day 11 as "deepest", with no colour value beyond the words.
- **Reader:** drag the day hand. The pot's label and the ring follow the cited bands; between cited days nothing is interpolated.
- **360 / paper:** the dial around the pot, full width. **1440:** the pot beside Fig. 21's swatches in one row. On paper: days 0, 14 and 30.
- **Research:** Queued: `sng-process-032` to `035`, `sng-repairs-001`. Until they land, the pot shows day 0 and "a fortnight" only, as the first storyboard did. Marked **Inferred:** that Sanganer's syahi is the liquor the kasim studies measured; no source names Sanganer in them. The repairs lane notes that the GI says black, not the studies' grey-black.
- **Why this form:** a fortnight is the slowest chemistry in the workshop, and the studies show the fortnight ends near the liquor's lowest pH. A dial makes the time a thing you see.

### Fig. 21. Invisible alum, a pinch of geru

- **Shows:** begar is alum (`aec30ec0`). The alum paste is "otherwise transparent", so "a pinch of Geru red ochre" is mixed in "to bring out colour" (`aec30ec0`, Gaatha). Geru is an ochre; ochre is a sediment, clay or rock with iron oxide, and its red is hematite, Fe₂O₃ (`fb309445`, now on Velliky et al. 2018).
- **Form:** a swatch pair with one toggle, "geru in the paste". Off: the block's impression on harda-cream cloth shows only as a damp sheen. On: a faint red-ochre print shows where the alum went (`--dye-red-ochre`, E6). "After the bath" turns both red.
- **360 / paper:** two framed swatches side by side. **1440:** set beside Fig. 20's pot in one row, so neither leaves the panel half empty. On paper: both states.
- **Research:** Held.
- **Why this form:** a small trick of visibility. A toggle shows exactly what the pinch adds.

### Fig. 22. One bath, two colours (the lab)

- **Shows:** Sanganer's rangai.
  - Begar and syahi are printed (`1c5f82bf`, `7d469d47`) and aged at least 3 to 4 days (`82c80046`), then washed in running water (`2ce815e3`).
  - The cloth goes into a large copper *tonbri* heated by wood fire, the alizarin tied in small cloth *potli* bags (`40cb8eb2`), dhawai flowers boiled with it against patches (`a207a83e`).
  - Out of it come red on alum and black on iron (`0b36a8d4`, `b8c767ef`), with a weak stain elsewhere (`c6241627`, re-sourced on the GI).
  - The GI's reason: "the dye reacts with two mordants at two different locations on the same print giving two different shades" (`8021a8c8`).
- **Form:** a lab the reader works, in SVG and canvas.
  1. **Print:** the reader taps *rekh* (syahi) and *datai* (begar with geru) onto a harda-cream buti outline. Syahi goes black at once and begar shows faint ochre.
  2. **Age and wash:** "3 to 4 days", then running water.
  3. **Dye:** the copper tonbri on its bhatti, with potli bags and dhawai flowers. Red appears where the reader's begar went and black where their syahi went, and the ground is tinged.
  4. **Lay it in the sun:** the reader's own cloth is laid on the drawn river bed and sprinkled (`3e760c08`). Its ground clears to white while its red and black stay, misregistration included (`8554c29f`). The why is Fig. 26's; this step shows the result on the reader's own print.
- **Reader:** the result follows the reader's own printing. A misregistered filler shows red outside the black line, which is the consequence `74729582` gives as the reason the outline goes first, and the caption says so.
- **At rest:** a cloth printed in register, dyed and laid in the sun, with the four steps' panels beneath it, so the still shows the whole lab.
- **360 / paper:** each step a full-width panel with 44 px targets; dragging becomes "tap a petal". On paper: the four steps on a cloth printed to the GI's pattern.
- **Research:** Held.
- **Why this form:** this is the flagship mechanism, learned by doing it: one bath gives two colours only where the reader printed.

### Fig. 23. Two models of one red lake

- **Shows:**
  - Alizarin is C₁₄H₈O₄, 1,2-dihydroxyanthraquinone (`a0ddd4f9`, now on NIST). Potash alum is potassium aluminium sulphate (`4eeb1774`).
  - The red lake holds alizarin, aluminium and calcium (`d82d1fca`). ²⁷Al solid-state NMR shows aluminium in six-fold coordination, with a signal at −5 ppm in Turkey red (`f2da8e02`, Wertz 2017).
  - **Model A** (held): alizarin closes six-member chelate rings on aluminium through its 1-hydroxyl and 9-carbonyl (`c4727f5f`).
  - **Model B** (2020): aluminium binds alizarin's catechol, its 1,2-hydroxyls, not the 1-hydroxy-9-keto pair (`sng-process-024`). Wunderlich and Bergerhoff's lake has aluminium binding two alizarins by their ortho-hydroxyls, with calcium completing it (`sng-process-028`).
  - Alizarin reacts extremely slowly with aluminium alone, because the hydrogen bond between its 1-OH and 9-C=O must break (`sng-process-026`). Complexation red-shifts its absorption, which is the red (`sng-process-027`). The lake's structure is still a matter of controversy (`sng-process-025`).
- **Form:**
  - **three.js:** one alizarin beside an Al³⁺, with a switch between Model A and Model B. Each closes its ring on the oxygens its source names, and a calcium ion sits where the Wunderlich and Bergerhoff model places it. No coordinates are drawn beyond what the sources state.
  - **Inset:** an SVG ²⁷Al axis in ppm with the −5 ppm six-fold peak marked, and a madder "sources differ" rule between the two models' names. A digitised trace from Wertz is **G09**; until then, the tick and the quote.
- **Still:** both models drawn flat in SVG, side by side, at first paint.
- **360 / paper:** the molecule above, the inset below. On paper: both models at rest and the inset.
- **Research:** Held for Model A, the lake and the NMR. Queued: `sng-process-024` to `028`. Until they land, the figure draws Model A alone, as before. Gap **G09** (the trace). **Grade C:** Al₂(SO₄)₃ (`0b9f7bcc`) rests on Wikipedia; it is written in words.
- **Why this form:** Ajrakh draws alizarin locking onto aluminium as one settled model. The sources now disagree on which oxygens hold the metal, and a switch between two 3D models puts that dispute in the molecule itself, where a reader can see what differs.

### Fig. 24. Three red roots

- **Shows:**
  - The GI names madder (*Rubia tinctoria*, *Rubia manjista* in the scan) holding alizarin and purpurin, and says synthetic alizarine is used now (`1bfffa58`, `bf2a22d2`).
  - Its dye table lists *Oldenlandia umbellata* (Indian madar) and *Morinda citrifolia* (al) (`309ad924`, `ebe0cb7f`).
  - Indian Rubiaceae reds differ from dyer's madder (`f9616dca`, `15461899`). Which plant dyed a given historic red "cannot be inferred" (`bb61b103`).
  - Each root's colourants: *Rubia tinctorum* textiles mainly alizarin; *Rubia cordifolia* mainly purpurin, munjistin and pseudopurpurin, with little or no alizarin (`sng-process-036`), against a source that finds alizarin in its root and stem (`sng-process-039`); *Morinda citrifolia* morindone, red (`sng-process-037`); *Oldenlandia umbellata* hydroxy- and methoxy-anthraquinones, brown (`sng-process-038`).
- **Form:** a herbarium sheet of the three roots in SVG line drawing. Each has a fingerprint strip of the anthraquinones its sources name, and *R. cordifolia*'s alizarin cell is hatched in madder as sources differ.
- **Pictures:** P9.
- **360 / paper:** one root a row, its strip beneath. On paper: the sheet.
- **Research:** Held for the GI's names. Queued: `sng-process-036` to `039`. Gap **G43** (accepted names). Until the queue lands, the herbarium carries the GI's words only.
- **Why this form:** a herbarium names plants as botanists do. The fingerprint carries the chemistry they differ by.

### Fig. 25. A flower in the red bath: dhawai

- **Shows:** "Alizarine and dhawai ka phool... are mixed in specific ratios in water... to get required reddish hue" (`bcec349f`, `a207a83e`). "A local flower is boiled along with alizarin to avoid patches and staining" (`a207a83e`). *Woodfordia fruticosa* flowers are rich in gallo- and ellagitannins (`sng-process-040`).
- **Form:** the flower's plate beside a swatch pair, "patches and staining" against "the required reddish hue", drawn only as the GI's words describe them, and a strip naming the flower's tannins. The figure says in words that no source yet explains why the flower evens the bath.
- **Pictures:** P10.
- **360 / paper:** plate, pair, strip stacked. **1440:** in one row with Fig. 24's sheet. On paper: the same.
- **Research:** Held for the GI's words. Queued: `sng-process-040`. Gaps **G43** (the accepted name) and **G46** (a source on why it evens the bath).
- **Why this form:** no reader would guess a flower steadies a dye bath. The plate shows the flower and the pair shows its job.

### Fig. 26. The bleach that chooses: why the sun takes the stain and leaves the print

- **Shows:**
  - After a madder bath "the unmordanted parts are always found stained" (O'Neill 1869, `sng-process-001`). Madder gives unmordanted calico "a feeble colour" and mordanted parts "fast brilliant hues" (Crookes 1874, `sng-process-004`). Sanganer's ground is over-dyed off-white or yellow (`997943d7`).
  - Tapai: the river bed, cow dung and water sprinkled as the cloth dries (`3e760c08`), alkali and heat (`8554c29f`).
  - Alizarin changes colour with pH: yellow below 5, red from 5 to 10, purple above 10 (`sng-process-016`).
  - Above its pKa, in alkali, alizarin photodegrades faster, by oxygen radicals (`sng-process-014`, `015`). On cotton the photodegradation is more probably an oxidation (`sng-process-019`): light absorbed, an excited state, then a reaction (`sng-process-030`). In light bleaching a chromophore becomes a reactive peroxide or radical that oxidises it (`0b6fedc6`) to colourless products (`26fe818b`).
  - Damp speeds fading, and fibres swell with moisture, letting air into the reactions (`sng-process-017`, `018`).
  - The mordanted print wets less readily than the white, so a clearing bleach acts more on the white (Crookes, `sng-process-007`).
  - The lake holds, though alizarin still degrades in time: it is among the dyes most resistant to light-induced fading (`sng-process-022`), its stability depends on dye–fibre–mordant complexes (`sng-process-020`), and iron mordants give better lightfastness than aluminium (`sng-process-021`).
  - What dung does. Sources differ:
    - Crookes: in Europe's dung bath it precipitates the mordant oxides and keeps loosened oxide off the whites (`sng-process-008`); normal dung is neutral or alkaline (`sng-process-010`); its phosphate of soda and carbonate of ammonia are probably essential (`sng-process-009`).
    - O'Neill: dung's undigested fibre takes up excess mordant (`sng-process-012`), and a decoction acts powerfully as a deoxidising agent (`sng-process-013`).

    Both describe Europe's dunging, a bath before the dye. Sanganer's dung goes on after the dye, in the sun. The figure says so and marks any link between them **Inferred**.
- **Form:** a magnified SVG section through the cloth on the river bed, in two zones:
  - **the print:** fibres holding the drawn aluminium–alizarin lake, drier;
  - **the ground:** loose alizarin on swollen, wet cellulose under a film of cow-dung water.

  The sun stands above. Below runs an alizarin pH strip with its three cited bands, and a marker where "neutral or alkaline" dung water sits, with no number because the sources give none. When light arrives, the loose molecules in the ground break into colourless fragments, drawn as broken outlines and never as a typed structure. The lake in the print holds. Beneath, the two theories of dung stand side by side with a madder hatch between them.
- **Reader:** three controls, each with a visible job:
  - "Sprinkle" wets the ground zone, while the print zone stays drier (`sng-process-007`);
  - "Sun" clears the ground only while it is wet and lit;
  - a pH slider over the strip shows alizarin's cited colours.

  At rest: one sprinkle and one sun, the ground half cleared. Reduced motion changes nothing, as nothing plays.
- **360 / paper:** the section full width, the pH strip and the dung pair beneath. On paper: the rest state.
- **Research:** Queued: `sng-process-001` to `031` (G10, G11). Held: `3e760c08`, `8554c29f`, `0b6fedc6`, `26fe818b`, `e21e8809`, `997943d7`. Gaps **G07** (tapai's days) and **G12** (its months). Until the queue lands, the figure draws only the GI's alkali and heat and the paper studies' oxidation, and says that the sparing of the print is not yet sourced.
- **Why this form:** Sanganer's signature is a bleach that chooses. Ajrakh names tapano in one caption and never draws why. A fibre-scale section with water, alkali and light as the reader's three controls shows each cause doing its part. No earlier page has drawn it (see "New ideas").

### Fig. 27. Pleated into the tank

- **Shows:**
  - The cloth is "folded neatly like saree pleats and lowered gently into the indigo tank", and the dyer opens each pleat under the liquid, because "any air trapped in the folds or pleats will give patchy dyeing" (`b26fd5c7`).
  - The vat is kept alive with indigo, lime and jaggery (`edfe93ea`). Indigo, C₁₆H₁₀N₂O₂, insoluble, is reduced to soluble leuco-indigo (`c41f6810`, `fd1b84c3`, now on NIST and Aino 2018), which the air oxidises back (`42ef95b8`, `7d40a328`).
  - The first dip is pale sky blue, and dips are repeated for darker blue (`28fcd8a6`).
  - Synthetic indigo granules are now used (`16be2c98`), and dithionite has replaced fermentation in places (`493134d8`, re-sourced on Aino 2018).
- **Form:** three.js cloth in a pit tank, shown in section, in five steps:
  1. lower the pleats;
  2. air pockets show as pale bubbles in the folds;
  3. the dyer's hand opens each pleat and the pockets leave;
  4. lift and air;
  5. dip again, deepening through `--dip-1` to `--dip-4`.

  The cloth out of the vat is never drawn green, and no green-to-blue change is shown: no source holds it (`9de0da7e` and `8a41cd5f` are reported for retraction).
- **Still:** five SVG stills at first paint.
- **Reader:** a five-step rail and a "Leave the pleats closed" switch, which shows patchy bands where air stayed.
- **360 / paper:** the tank at 3:4, rail below. On paper: five stills.
- **Research:** Held. Colour record **E4** (the first dip's "pale sky blue").
- **Why this form:** the pleat is Sanganer's own detail, and air trapped in a fold is three-dimensional. Ajrakh's dip and fibre figures cannot show it.

### Fig. 28. Dabu cracks, indigo veins

- **Shows:**
  - Dabu is a mechanical resist (`04a70247`). The dried crust develops fine cracks as the cloth is handled (`3d999c32`), and dye seeps only through the cracks (`a9e548af`, `d7c75b11`, `f76db589`), leaving the resisted pattern with "crack" lines where dye penetrated (`7986f646`, re-sourced on the Met and the Craft Revival Trust).
  - From desiccation physics: below a critical cracking thickness a film dries without cracking, and crack spacing is of the order of the film thickness (`4ba8fd46`); thicker layers crack fewer and wider (`3144eee5`).
  - Batik's wax cracks the same way (`b2369b0d`).
- **Form:** a canvas desiccation simulation (a spring network), tuned only so that spacing scales with thickness and no cracks form below the critical value. No thickness in mm is drawn unless a source gives dabu's (**G13**). Then a dip, with dye entering along cracks only, and a wash, leaving the pale motif with blue veins.
- **Reader:** a thickness control ("thin", "critical", "thick"), then "Handle the cloth" (runs once), "Dip" and "Wash".
- **At rest:** the three thickness end states after the wash, side by side.
- **360 / paper:** a square canvas, the three end states beneath. On paper: the three end states.
- **Research:** Held. Gap **G13** (optional).
- **Why this form:** the veins emerge from cracking physics. A simulation that obeys the cited scaling shows why thick dabu gives bold veins and thin dabu none.

### Fig. 29. Green is two colours

- **Shows:** to turn the cloth green, the indigo-dyed cloth is printed with dabu to keep some blue, then dyed yellow (`c433c075`, `78a468ac`, `8e9a6eed`). A V&A Sanganer cotton of about 1850 has green from indigo and a yellow, "probably turmeric" (`a7007cbb`).
- **Form:** an SVG overprint with three switchable layers: the indigo ground, the dabu mask and the yellow. Where they overlap, the colour is the product of two specimen colours (`--dip-2` and `--dye-turmeric`), never typed.
- **360 / paper:** full width, toggles below. On paper: three layers and the result.
- **Research:** Held. **E5**: the design system's assent to a product of two specimen colours (the state file allows it, as a source says green is yellow over indigo).
- **Why this form:** green has no dye of its own here. Only layers show it is two.

### Fig. 30. Turmeric runs, alum holds (cond.)

- **Shows:** the yellow from turmeric and pomegranate peel is "very fugitive", so it is post-mordanted with alum, *fitkari* (`2743f258`, `6495241d`, `8fb8b402`), and set in the dark for 3 to 4 days (`2187c6ff`). Curcumin (`cd9ee2cf`). Pomegranate's punicalagin (`afcb6ddf`); its peel holds 28% tannins (`bc0c8803`).
- **Form:** a wash-test strip in SVG. Two yellow swatches, without and with fitkari, go through repeated washes on a grey-scale rating drawn from a fastness study.
- **Pictures:** P11.
- **360 / paper:** two swatches across, washes downward. On paper: the same.
- **Research:** Held for the words. Gap **G14** (grey-scale ratings of turmeric with and without alum on cotton). No fading is drawn without them.
- **If the research fails:** the figure is folded into Fig. 17, whose alum vessel then carries "very fugitive" and the post-mordant in words.
- **Why this form:** fastness is what survives washing, and a strip of washes is the test.

### Fig. 31. Why the black eats the cloth

- **Shows:**
  - Iron-tannate-dyed cotton measured pH 4.08 against 6.85 undyed (`f31a93bc`). Model iron-tannate textiles measured pH 2.65 to 3.91 against 5.36 to 7.46 undyed (`97aeba1b`).
  - The dyed cotton lost tensile strength faster in ageing (`73559ae5`). The causes are acid hydrolysis and iron-catalysed oxidation (`6bd8955f`, `3a88c78f`, `21e41a43`).
  - Black areas of old textiles go first (`7de5eb3a`, `fc171f10`). The Met's 13th to 14th century Indian fragment lost fibre under its iron acetate and myrobalan (`a0bf1103`, `cf336d35`).
- **Form:** an SVG pH ruler from 2 to 8 with the four cited ranges as bars in two series (dyed and undyed), and the Met fragment beneath with its losses called out. The studies are of iron-tannate textiles in general, and the caption says so.
- **Pictures:** P12.
- **360 / paper:** the ruler full width, the fragment below. **1440:** the ruler and the fragment side by side. On paper: the same.
- **Research:** Held. Gap **G61** (the fragment's accession and Open Access status).
- **Why this form:** "acidic" means a place on the pH scale. The ruler shows how far the black moves the cloth, and the fragment shows what that does over centuries.

### Fig. 32. Natural or chemical: the gum decides

- **Shows:** the trade calls a print natural when guar gum thickens the paste and chemical when synthetic gum is used, "though the dye is chemical either way" (`4ca4088b`). 95% of the area's dyes are synthetic (`cc912cde`). Natural dyes are used only for specific orders (`690a9cf7`). Synthetic alizarine and indigo granules (`1bfffa58`, `16be2c98`).
- **Form:** a label decoder: a two-by-two matrix of paste pots, gum (guar or synthetic) against dye (natural or chemical), each pot drawn with its paste. The trade's label on each pot follows the gum only, so in two of the four the label contradicts the dye. A band below shows the 95% share of synthetic dyes.
- **360 / paper:** a two-by-two grid. On paper: the same.
- **Research:** Held.
- **Why this form:** the fact is a naming rule. A matrix exposes it at a glance.

### Fig. 33. Today's fix: acid, nitrite, twenty minutes

- **Shows:** indigo and rapid dyes are fixed by 20 minutes in dilute sulfuric or hydrochloric acid with sodium nitrite, mostly sulfuric for its low cost (`35da3bc4`). Sodium nitrite is NaNO₂ (`04aa2b0f`). Bleaching uses turkey oil and bleaching powder (`dfb1a1a4`). The cloth is steamed in boilers and ironed (`050c9715`).
- **Form:** material cards for sulfuric acid, hydrochloric acid, sodium nitrite, caustic soda and bleaching powder, each with its formula and GHS hazard statements, linked by a flow line to the minutes. Madder marks the real hazards.
- **360 / paper:** cards stacked, flow on the left edge. On paper: the cards.
- **Research:** Held for the process. Gap **G15**: the hazards from `lookup`'s GHS records or ATSDR, never CAMEO or Wikipedia (Blue Pottery r6 D4, D8). PubChem's pages cannot be read (repairs A4). Until held, the cards give formula and use only.
- **Why this form:** these chemicals carry real hazards, and cards with their hazard statements say what the workshop handles.

### Fig. 34. The dye cabinet

- **Shows:** the GI's dye list:
  - palas, flame yellow;
  - safflower, golden yellow;
  - haldi, yellow;
  - neel, blue;
  - al, yellow;
  - harsinghar, orange-brown;
  - *Terminalia chebula*, deep yellow (`ef5b0ebc`);
  - pomegranate, light yellow (`ebe0cb7f`);
  - madar and madder, red (`309ad924`, `1bfffa58`).

  Alongside them: harda (`51c0bfea`), alum (`04783749`) and gum (`0a25aee8`, `7a01f520`).
- **Form:** a cabinet of drawers. Each drawer gives the local name, the botanical name as the GI states it, a swatch where a specimen record exists, and its picture. A drawer with no record shows its colour word in type and its plant drawn in line, never an empty box (Blue Pottery r1 D19).
- **Pictures:** P13.
- **360 / paper:** one drawer a row, each one tap to open. **1440:** three drawers across. On paper: all open.
- **Research:** Held. Gaps **G43** (accepted names) and **G65** (plant photographs).
- **Why this form:** the GI's dye list is a set of materials. A cabinet keeps ten plants legible on a phone and puts the photographed materials in their drawers.

### Fig. 35. Fourteen plants on a fire (cond.)

- **Shows:** the Hindi natural-dye table photographed in the field (`field-cb505496e3b9`). Each row gives a plant part, its grams per litre and its boiling time: harsingar, kusum and kesula flowers, mehndi leaves and seeds, harda, pomegranate rind, onion skin, tea leaves, majuphal, katha and others.
- **Form:** fourteen pans in a row on one fire. Each pan holds its plant part, drawn as a heap whose size is its grams per litre on one scale. Under each pan, a flame ring is drawn as far round as its boiling minutes. The sheet sits beside them as a plate; pressing a pan highlights its row.
- **360 / paper:** pans two to a row. On paper: the row and the sheet.
- **Research:** Gap **G16**: the document must be identified, supplied as a source and its rows proposed as facts. Devanagari names appear only as that source prints them.
- **If the research fails:** the sheet goes to the drawers (Fig. 86) as a document photograph.
- **Why this form:** a recipe holds two quantities per plant, and a pan and its flame hold them the way the dyer does, where a scatter would turn them into dots.

---

## 6. Why Sanganer

Water, sun and ground, as the sources tell them and as they measure now. District values come from the site's own Jaipur data (`/api/map/districts/102`, saved as `place-102.json`); none is typed in. No figure here is a rain or temperature series for its own sake: Blue Pottery cut three such charts after its reviewer found they did not say why the craft was there (r2 D20).

**Opener P14.**

### Fig. 36. One river, five names

- **Shows:** the names the sources give Sanganer's water, each pinned where its source puts it, with its date:
  - **Aman-i-Shah:** Imperial Gazetteer, Sanganer "on the Aman-i-Shah river, 7 miles south of Jaipur city" (`d8e46253`), whose waters were "held to possess some peculiar properties favourable to the dyeing process" (`d6f80df0`, held as a hypothesis).
  - **Dravyavati:** perennial, with a dozen dams (`1e2f1cb1`); it receives storm water from Sanganer (`a2d1ae34`); the "Draviyawati river (Amanisha Nulla)" of the 2015 Times of India (`00ae1bfc`); 47.5 km from the Nahargarh hills to the Doondh (`sng-place-031`).
  - **Amanishah nallah:** Husain 2013 (`83b3965f`), and India Water Portal's artisan: "Washing the fabric in the water from the nallahs here gives it amazing shine" (`dbb52bb2`).
  - **Saraswati:** Incredible India (`9c6878c6`), Jain and Hada (`5d839663`).
  - **Dhoondh:** Impart (`4e582670`). The Dravyavati runs into the Doondh, or Dhund (`sng-place-031`), so Impart's name may be the river downstream. The figure keeps both and asks (**G32**).
- **Form:** a map on the site's base with the Survey of India outline, zoomed to Jaipur and Sanganer, channels drawn from HydroRIVERS. Each name is a label placed where its source places it, with a dated card. Where two sources name one channel differently, both labels are kept, divided by a madder "differ" rule.
- **Reader:** a five-card rail, one card per name, in date order. Pressing a card places its label and quote. At rest all five show.
- **360 / paper:** map square, cards below, labels in screen pixels (decision 0239). On paper: all five with dates.
- **Research:** Held. Queued: `sng-place-031`. Gap **G32** (which channel each name means).
- **Why this form:** the naming is the story. The gazetteer's river of good dyeing water became an environmental paper's nala. Only a map that pins each name and date shows it is one water seen five ways.

### Fig. 37. The city reaches Sanganer (cond.)

- **Shows:**
  - Sanganer, "once considered as outskirts, now it is a part of Jaipur" (`98b0cac4`), and 45.5% of the Jaipur agglomerate's area (`sng-place-037`).
  - Its distance from Jaipur, three ways: 7 miles south (`d8e46253`), 15 km south-west (`98b0cac4`), 16 km (`43ff8191`).
  - The GI's area: mainly Sanganer town and nearby villages (`8fcaa43f`).
- **Form:** a map on the site's base. Built-up Jaipur grows across five epochs until it meets Sanganer. The three cited distances are three rulers from the city, with the measured distance a fourth, labelled as computed.
- **Reader:** an epoch slider. Press a ruler for its source.
- **360 / paper:** square map, slider below. On paper: 1975 and 2020 side by side.
- **Research:** Gaps **G33** (JRC GHSL built-up surfaces for 1975, 1990, 2000, 2014 and 2020, CC BY 4.0) and **G30** (coordinates). Queued: `sng-place-037`.
- **If the research fails:** the rulers only.
- **Why this form:** "now part of the city" is a change in land over time, which only a map with epochs shows. The rulers show why three sources give three distances.

### Fig. 38. Where each cluster's water goes

- **Shows:**
  - The nine printing clusters by name (`sng-place-025`).
  - Where each drains: four clusters to the Dravyavati at Sanga Setu Puliya, Shikarpura Road to the Chandalai dam (`sng-place-026`); Muhana and Diggi-Malpura Road to the Nevta dam, Brahmano Ki Gwar to a cesspool (`sng-place-027`).
  - The wastes go into carrier canals and the Amanishah Nala, whose water is used to irrigate (`sng-place-038`). Fluoride runs high in the canals from Sanganer toward Goner, Bilwa and Nevta (`sng-place-039`). Zinc is over the WHO limit in all five Dravyavati farm soils sampled (`sng-place-040`, Mittal 2024). Heavy metals fall downstream as they accumulate in soil and crops (`88dfd03c`).
  - The river onward: the Dravyavati to the Dhund (`sng-place-031`), then the Morel and the Banas toward the Chambal, Yamuna and Ganga (**G32**). The district record's main river, the "Mashi" (HydroRIVERS 41067217), is not Sanganer's water and is not followed (research-place note).
- **Form:** a map on the site's base, in two scales. First, the nine clusters with each one's drain drawn to its end: the river, a dam or a cesspool. Then a zoom out along the Dravyavati and the rivers it joins, reaches from HydroRIVERS, names only from sources, distances computed and labelled.
- **Reader:** press a cluster to trace its water. "Follow it to the sea" steps reach by reach, with Pause. At rest: all nine traces drawn.
- **360 / paper:** a tall map, cards below. On paper: both scales.
- **Research:** Queued: `sng-place-025` to `027`, `031`, `038` to `040`. Held: `83b3965f`, `a2d1ae34`, `88dfd03c`. Gap **G32** (the names past the Dhund).
- **If the research fails:** the clusters' drains and the Dravyavati to the Dhund, no further.
- **Why this form:** the effluent does not stop at the units. Following each cluster's water to the place it ends shows where a dye bath's waste goes, which a local map hides.

### Fig. 39. The printer's year

- **Shows:**
  - Jaipur district's monthly rain, CHIRPS 3.0 normals for 1981 to 2025: January 6.7, February 6.4, March 5.8, April 3.8, May 19.5, June 57.0, July 211.2, August 234.2, September 101.7, October 14.1, November 3.4 and December 1.7 mm. June to September bring 91 per cent of it.
  - Monthly mean temperature, CHELSA 1981 to 2010: from 14.5 °C in January to 33.4 °C in May.
  - The work the sources tie to season:
    - Hari Sarana takes 3 to 5 days by the weather (`1881264a`);
    - workshops slow in the monsoon (`38754ede`);
    - drying takes "an entire day or longer" in the monsoon against a few hours in summer (`232c57cd`);
    - damp risks colours bleeding (`1779f4b9`).
  - The annual mean, three ways: 565 mm for 1977 to 2006 (`d6ed51dc`), over 625 mm (`7c4dfb61`), and CHIRPS 665 mm for 1981 to 2025.
- **Form:** a clock of twelve months in SVG:
  - rain as wedges, in `--series-rain`;
  - temperature as a ring line, in `--series-heat`;
  - the workshop notes as marks on the rim, each a drawn cloth on the line, longer where drying takes longer;
  - three dashed rings in the centre for the three annual means, each labelled with its source, as sources that differ.
- **Reader:** press a month for its values and work notes. "All 12 months" opens the table; "All 45 years" opens CHIRPS's annual totals as a table, not a chart.
- **360 / paper:** the clock fills the width, details below. **1440:** the clock beside its month card. On paper: the clock with every value labelled.
- **Research:** Held (the district record). **Grade C:** three of the four workshop marks come from a brand's blog (`38754ede`, `232c57cd`, `1779f4b9`), and no stronger source was found (repairs A4). Gap **G12**. Until it is held, the blog's marks are drawn as hypotheses, and D'Source's (`1881264a`) leads.
- **Why this form:** printers plan by a calendar that turns. A clock reads as the year they plan by, with the drying cloth on its rim tying the weather to the work, as Blue Pottery's roof year did and its reviewer praised.

### Fig. 40. For every 100 litres the ground can yield in a year, Sanganer draws 272

- **Shows:** Sanganer block's stage of groundwater development is 272.49 per cent, over-exploited, by the Central Ground Water Board's aquifer mapping (`sng-place-036`): the year's draw against the water the ground can yield in a year. The units run on borewells, none with the authority's permission (`sng-place-028`).
- **Form:** an SVG section of the ground under the block. The year's extractable water enters at the top as a column of 100 units, and the borewells draw 272.49 out as a column beside it, at one scale. The 172 drawn beyond it come from water the year does not renew, shown under a water line that falls; that reading is marked Inferred. The figure states that the 272 is the whole block's use, not printing's share, which no source gives.
- **Reader:** press a column for its sentence and source.
- **360 / paper:** the section full width, columns side by side. **1440:** the section beside Fig. 41's two grounds in one row. On paper: the same.
- **Research:** Queued: `sng-place-028`, `036`. Until they land, the figure is held back and its row carries Fig. 41 alone.
- **Why this form:** water is why the sources say Sanganer printed (Fig. 44), and this is what the water is now. A draw nearly three times what the ground yields reads at once as two columns of one scale. It replaces the 45 years of rain bars and trend, the kind of chart Blue Pottery cut on its reviewer's word.

### Fig. 41. Grass by night in Europe, a river bed by day at Sanganer

- **Shows:** two ways to clear a madder print:
  - **Europe:** clearing is the work after dyeing that makes the undyed parts pure white (`sng-process-002`). Its oldest form exposed the cloth on grass to air and moisture, "at night" to avoid strong sunshine (O'Neill 1869, `sng-process-003`). Madder goods came out "much soiled" (`sng-process-005`), and field bleaching and bran-water were long the chief clearing (`sng-process-006`). Crofted linen was spread on grass in sunlight, often wetted and turned, and white in days (`sng-process-031`). Swiss calico printers used cow dung by the mid-18th century (`sng-process-011`).
  - **Sanganer:** the river bed, cow dung and water, in full sun (`3e760c08`, `8554c29f`).
  - **The constraint:** ample sunlight was a fixed condition of Indian chintz that Europe could not meet (`3d0ab9ce`). A reconstruction used sun lamps instead (`7fb52529`). Sanganer's own replacement today is turkey oil, caustic soda and bleaching powder (`dfb1a1a4`).
- **Form:** two drawn grounds side by side at one scale: Europe's grass with cloth spread, wetted and turned, and Sanganer's river bed with cloth laid and sprinkled. A 24-hour dial runs across both: O'Neill's clearing by night, Sanganer's tapai by day. Beneath each ground, what replaced it.
- **Pictures:** P23, Haarlem's bleaching fields, captioned as Europe's.
- **Reader:** press a ground for its sources. Drag the dial's hour, and each ground shows whether its cloth is out at that hour, as its sources say.
- **360 / paper:** the grounds stacked, the dial between them. On paper: the same.
- **Research:** Queued: `sng-process-002`, `003`, `005`, `006`, `011`, `031`. Held: `3e760c08`, `8554c29f`, `3d0ab9ce`, `7fb52529`, `dfb1a1a4`. Until the queue lands, the figure draws Sanganer's ground and the held constraint only.
- **Why this form:** a place's gift shows best against a place without it. Two bleach-greens, one worked by night to escape the sun and one worked by day to use it, show why the sun belongs in "Why Sanganer". The figure replaces the warming stripes, a stock chart that said nothing about the craft. New to the site (see "New ideas").

### Fig. 42. The sun over the river bed (cond.)

- **Shows:** the sun at Sanganer through the year: its noon height and the day's length for each month, computed from Sanganer's latitude, and NASA POWER's all-sky insolation by month. Tapai's need for sun (`1683035f`, `3d0ab9ce`).
- **Form:** a sun-path drawn over the river bed: twelve noon arcs over a cloth laid on the ground, each arc's stroke weighted by its month's insolation. The months tapai is done in, once a source gives them, carry a terracotta tick. Computed values are labelled as computed.
- **Reader:** press a month for its arc, day length and insolation.
- **360 / paper:** the sun-path full width, the month list below. On paper: all twelve arcs labelled.
- **Research:** Gaps **G30** (coordinates), **G31** (NASA POWER, and IMD Jaipur (Sanganer) sunshine hours if obtainable), **G12** (tapai's months).
- **If the research fails:** the geometry alone, computed from the latitude and labelled as such.
- **Why this form:** sun is tapai's material. Arcs over the cloth itself show it as the printer meets it. This replaces the sun discs and takes the solar geometry out of Fig. 26, so the sun is drawn once.

### Fig. 43. The ground under Sanganer (cond.)

- **Shows:**
  - Alwar series quartzite hills of the Mesoproterozoic North Delhi Fold Belt (`5f6bef1a`).
  - Quaternary alluvium up to 100 m thick, from silt and fine sand to coarse sand and gravel near the hills (`f4adf4df`).
  - Sanganer's sandy soil is highly porous, so pooled wastewater reaches groundwater (`8330ae6c`).
  - Groundwater ions come from feldspar, mica and iron oxides (`547136f7`), and salts accumulate where evaporation is high (`22aba05b`).
  - Dabu's clay is river-bed silt (`46bb5417`).
  - District elevation: 391 m mean, 273 m minimum, 789 m maximum (Copernicus DEM, district data).
- **Form:** an SVG cross-section drawn to scale horizontally, with a labelled vertical exaggeration. Hills give way to thickening alluvium, with the water table. A pool and a well sit at Sanganer, with percolation arrows (`8330ae6c`). Beside it, a soil core: SoilGrids sand, silt and clay by depth on the `--earth` ramp, because the cited porosity is what carries the effluent down.
- **360 / paper:** the section scrolls inside its frame, never the page; the core sits below. **1440:** section and core in one row. On paper: both.
- **Research:** Held (the Frommen facts pass at grade A on the DOI's PDF; their six records await a merge, repairs A1). Gaps **G35** (an elevation profile) and **G36** (depth to water).
- **If the research fails:** a labelled schematic section, marked as such.
- **Why this form:** porosity and depth explain why effluent reaches the wells. Only a section shows the ground between a pool and a well.

### Fig. 44. Why here, in the sources' own words

- **Shows:** the reasons the sources give, each in its own words, with its source and grade:
  - "abundant water... drying in the open sun" (`edfd7fe9`);
  - water, soil, sun, humid air and flowers (`5d839663`);
  - washers who settled for the flowing river (`32daad3b`);
  - the nallah's "amazing shine" (`dbb52bb2`);
  - the Gazetteer's "peculiar properties" (`d6f80df0`);
  - the Saraswati's radiance (`9c6878c6`).

  Beside a claim, where a measurement of its own exists, that value in its source's words: the effluent's hardness of 300 to 510 mg/L comes mostly from the fresh water the units use (`sng-place-016`). A claim with no measurement says "no source has measured this", in words.
- **Form:** a typographic SVG ledger: the claims set in quote type, a grade chip, and the measured value in a second column. No empty gauges and no links standing in for content.
- **360 / paper:** rows stack. On paper: the same.
- **Research:** Held for the claims. Queued: `sng-place-016`. Gap **G37** (water chemistry over time).
- **Why this form:** the claims are many and mostly untested. A ledger keeps each in its speaker's words and sets the one measurement beside the claim it bears on, without settling the rest.

---

## 7. The river and the courts

**Opener P15.**

### Fig. 45. A river with a dozen dams, then a nallah, then a channel

- **Shows:**
  - The Amanishah nullah was once the perennial Dravyavati, with a dozen dams serving irrigation (`1e2f1cb1`).
  - "All the dams were washed away in the historic torrential downpour of 1981". The land mafia then grabbed "virtually the entire bed", and "the river simply disappeared", leaving a nala of sewage, garbage and effluent (`dce4cb54`).
  - Inflows come in by named nallahs (`a2d1ae34`).
  - The rejuvenation: a concrete channel 30 km from the Mazar dam to the Ramchandrapura dam, and 11.5 km on to the Dhund (`sng-place-032`); 400 drains and 14 nallahs tapped to five sewage plants of 170 MLD, their treated water making the river perennial (`sng-place-033`).
- **Form:** a dated map sequence on the site's base in five cards:
  1. the perennial river, with its dams once located;
  2. 1981, the dams gone, with an inset of the downpour's days once CHIRPS daily values are read for it;
  3. the bed built over, shown by lost surface water;
  4. the nala and its inflows;
  5. the concrete channel and its five plants.
- **Reader:** step the cards. At rest: card 5 with cards 1 to 4 as small maps beside it.
- **360 / paper:** map square, cards below. On paper: five small maps.
- **Research:** Held for cards 2 and 4. Queued: `sng-place-032`, `033` (card 5). Gaps **G38** (the dams' sites), **G39** (JRC Global Surface Water, card 3) and **G34** (the 1981 event's date and rain).
- **If the research fails:** cards 1, 2, 4 and 5 without dam points, marked "as the Asian Age describes".
- **Why this form:** Ajrakh's Suran sequence shows a river drying. This one shows a river lost, then rebuilt in concrete, with each stage's measure. A sequence of one map makes the loss and the rebuilding visible.

### Fig. 46. The nallah, bridge by bridge

- **Shows:**
  - The nallah was sampled at the Ajmer Road, Sanganer Road and Tonk Road bridges (`sng-place-007`). Upstream it carries domestic wastewater used for farming (`sng-place-009`).
  - The effluent: sodium 280 to 600 mg/L, the major cation (`sng-place-001`); iron 0.68 to 2.75 and copper 0.15 to 1.08 mg/L (`sng-place-002`); chromium 0.02 to 0.16 mg/L (`sng-place-003`); conductivity 2,220 to 3,660 µmho/cm and dissolved solids 1,386 to 2,217 mg/L (`sng-place-004`); COD 192 against BOD 28 mg/L, chemical over biological (`sng-place-005`). Pollutants are highest in the first wash (`sng-place-006`).
  - The wastewater stays at pH 6.8 to 7.3 because salt and caustic slurry offset the acids (`049cada8`). High sodium, chloride and sulfate, and remarkable copper, chromium and iron (`0b575757`).
  - In the polluted zone, SAR rises 75 per cent and COD 133 per cent (`sng-place-008`).
  - Chloride: the paper's table tops at 720 mg/L where its text says 700. The figure draws the table's row and notes the text's figure.
- **Form:** a long section of the nallah from upstream (domestic) through the units to downstream, the three bridges as fixed stations. Each measure is a band along the section, with its drinking or discharge limit as a line beside it, and a madder edge where the limit is passed. An inset shows one cloth's washes, the first marked highest, with no values, since none is given per wash.
- **Reader:** choose a measure; its band lights along the section. Press a bridge for the values there.
- **360 / paper:** the section scrolls inside its frame, the measure list below. On paper: the section with every band labelled.
- **Research:** Queued: `sng-place-001` to `009`. Held: `049cada8`, `0b575757`, `83b3965f`. Gap **G17** (BIS IS 10500 and the discharge limits). **Grade C** until merged: Husain 2013 is read only on its Wayback copy, and a merge to its DOI is asked (repairs, site gap 4).
- **Why this form:** the water changes along its course, and a long section with the bridges where it was sampled shows where. It replaces a strip of periodic-table cells, which was Blue Pottery's idea.

### Fig. 47. Eleven wells under the nallah

- **Shows:** eleven groundwater samples from Sanganer, polluted by percolation (`7443d6e6`, `1c6e8a3c`):
  - wells G1 to G4 before the Sanganer Road bridge and G6 to G9 between it and the Tonk Road bridge (`sng-place-010`); well G5 by the effluent watercourse, with the maximum impact (`sng-place-011`);
  - no well within iron's desirable limit of 0.3 mg/L, and four over 1.0 (`sng-place-012`);
  - wells G5 and G9 over fluoride's 1.5 mg/L, a risk of dental fluorosis (`sng-place-013`);
  - chloride and sodium in G5 to G8 at levels the paper ties to heart failure and hypertension (`sng-place-014`).
- **Form:** Fig. 46's section continued below ground. Each well is a drawn bore at its stretch between the bridges, its water marked for iron, fluoride and sodium-chloride where the paper reports them. Positions within a stretch are schematic, since only the stretch is given, and the caption says so. Wells the paper does not place are listed, not drawn.
- **Reader:** press a well for its values and sentence.
- **360 / paper:** the bores in a row under the section. On paper: the same.
- **Research:** Queued: `sng-place-010` to `014`. Held: `7443d6e6`, `1c6e8a3c`, `8330ae6c`.
- **If the research fails:** dropped, and Fig. 46 carries the held words.
- **Why this form:** percolation is local. Wells hung under the stretch of nallah they sit beside show that the worst lie by the effluent's watercourse.

### Fig. 48. Twelve dyes from the market

- **Shows:**
  - Twelve dyes bought at random in the Sanganer market were tested in 2007 with the Ames test (TA100). Eleven were mutagenic; only Red 12 B was not (`107d9237`).
  - The twelve by their trade names (`sng-place-017`).
  - Black and parrot green were strongest, at 4,000 to 20,000 induced revertants per 100 μl (`beb91b32`), with mutagenicity ratios of 94.5 and 120.6 (`sng-place-018`). Grey, solar brown and golden top gave 3,000 to 10,000 revertants (`sng-place-019`). Sky blue, khaki, lemon top and moongia green inhibited the bacteria (`sng-place-020`).
  - The dyes were not purified (`993af524`). Workers are exposed with no control (`63fbb4c9`).

  `3ec568cd` is not used: it is reported for retraction.
- **Form:** twelve plain paper sachets, each labelled with its trade name in type, drawn without colour (a trade name is not a specimen record). Under each, its result in the paper's own measure: a ratio, a revertant range on a log axis, or "inhibited the bacteria", each kind labelled. Red 12 B stands apart.
- **360 / paper:** sachets three to a row. **1440:** six across, two rows. On paper: the same.
- **Research:** Held: `107d9237`, `beb91b32`, `993af524`, `63fbb4c9`. Queued: `sng-place-017` to `020`. Until they land, the sachets carry the held totals only.
- **Why this form:** these were anonymous market packets. Drawn as packets with their results, they are what a worker would hold.

### Fig. 49. Of every hundred rupees for clean water

- **Shows:** who was to pay for the common treatment plant, by four dated documents:
  - the High Court, 2003: Centre 25, State 25, the association 50 (`ebfcfab0`);
  - the GI application, filed 2008: Centre 40, State 30, producers 30 (`6b4ef494`);
  - the association, 2015: association 25, State 25, Centre 50 (`24059c23`);
  - the National Green Tribunal, hearing of 12 April 2023: interim compensation of Rs 100 crore by the State, recoverable from the units and from officers (`sng-place-021`).

  Beneath: small units need no treatment plant of their own by law, so a common one is needed (`sng-place-015`). The Ministry of Textiles spent Rs 159 crore, with no improvement (`sng-place-030`). The 2014 clearance and the May 2015 order to cut power and water (`b1474966`).
- **Form:** four drawn documents in date order. Each of the first three holds a tray of 100 coins, every coin stamped with its payer, each payer in the same place across the trays. The fourth holds the Rs 100 crore as one sum, with arrows to "the units" and "officers" from whom it is to be recovered.
- **Reader:** press a payer to light its coins across the trays.
- **360 / paper:** documents stacked. **1440:** four across the panel. On paper: labelled.
- **Research:** Held for 2003, 2008 and 2015. Queued: `sng-place-015`, `021`, `030`.
- **Why this form:** a share is coins out of a hundred, and the payer's coins moving between trays show the reversal. Trays on dated documents say who decided what, which three stacked bars did not.

### Fig. 50. Thirty years in court

- **Shows:**
  - 1994: the PIL (`7132809e`).
  - 2003: the sub-committee's 8 clusters, 473 units and about 2 lakh artisans (`d84c25f4`), and the cost order (`ebfcfab0`).
  - 7 March 2004: the deadline to move, and the units' refusal to go 42 km to Chitroli (`b6ed4310`).
  - 2008: the GI application's plant (`6b4ef494`).
  - 2014: the clearance (`b1474966`).
  - May 2015: the power and water order (`b1474966`) and the closure order upheld (`00ae1bfc`).
  - February 2019: the common plant inaugurated; it was not operating at the joint committee's final report of 25 February 2023 (`sng-place-022`).
  - 16 October 2021: a criminal complaint under the Water Act against the plant's company (`sng-place-034`).
  - 12 April 2023: the Tribunal's interim compensation (`sng-place-021`); none of 140 units' outlets met inland discharge standards (`sng-place-035`). Sanganer is critically polluted, with a CEPI water index of 71 (`sng-place-029`).
- **Form:** an SVG docket with four lanes (court and tribunal, government, units, river) and a dated card per event. An inset map shows Sanganer to Chitroli with a 42 km ring, once Chitroli is located.
- **360 / paper:** one dated list with actor tags. On paper: the four lanes.
- **Research:** Held to 2015. Queued: `sng-place-021`, `022`, `029`, `034`, `035`. Gap **G20** (Chitroli).
- **Why this form:** four actors over thirty years. Lanes show who acted when, and how slowly.

### Fig. 51. A plant built for 12.3 million litres a day, fed 0.15

- **Shows:**
  - The common effluent treatment plant was inaugurated in February 2019 and is not operating (`sng-place-022`).
  - It receives 0.15 MLD against a capacity of 12.3 MLD (`sng-place-023`).
  - There are 1,255 units around Sanganer, 907 of them members of the plant and 348 not (`sng-place-024`). None of the 140 outlets tested met discharge standards (`sng-place-035`).
  - A small unit makes 1 to 2 cubic metres of effluent a day, treated mainly for suspended solids and pH (`75a2ae54`); there were 315 units in 2008 (`c160124e`).
- **Form:** the plant's tank drawn to scale as its capacity. The 0.15 MLD it receives is the thin layer at its foot, about 1.2 per cent, computed and labelled. One unit's day of 1 to 2 cubic metres stands beside it at the same scale, a speck. The units' count is set in type, with members and non-members.
- **Reader:** "Fill to capacity" shows the volume the plant was built for; "As it runs" returns to 0.15. At rest: as it runs.
- **360 / paper:** the tank full width, the unit's cube and the counts beneath. **1440:** the tank beside the counts in one row. On paper: as it runs.
- **Research:** Queued: `sng-place-022` to `024`, `035`. Held: `75a2ae54`, `c160124e`. Until the queue lands, the figure is the held unit's cube and count, at the foot of Fig. 50.
- **Why this form:** a plant used to about one per cent of its size shows a policy failing, and a tank drawn to scale says it with no words. No earlier page has drawn it (see "New ideas"). It replaces the cube beside a silhouette.

---

## 8. History and trade

**Opener P16.**

### Fig. 52. How old is Sanganeri? Ten answers on one ruler

- **Shows:**
  - The town was founded in the early 16th century by Sangaji (`29f98c7e`); this is the town, not the printing.
  - "Almost 500 years" (NABARD) and "500 years" (reports and newspapers) (`953fc8dc`).
  - The late 16th and early 17th century, with the Chippa migration (`83e3c82e`).
  - The 16th to 17th centuries, and well established by 1800 (`a9fe7b82`).
  - Known for bleached and dyed cottons before the 17th century (`00225116`).
  - The mid-17th century upheavals in Gujarat (`416d915f`, hypothesis).
  - "At least two hundred and fifty years" in 2000 (`92442492`).
  - "More than 300 years" in 2008 (`2e2a87ab`).
  - The 18th century, under Sawai Jai Singh (`345de1ff`, `b922a545`, `f39ae401`; `a3a3cb7c` hypothesis).
  - Records begin in the early 18th century, with none before and no East India Company mention (`fb3c5d43`); the 1703 and 1727 papers (`94222d75`).

  The evidence beside the claims: the 1703 record, and the earliest dated cloth, a head-dress sealed 1799 (`sng-people-024`).
- **Form:** an SVG ruler from 1500 to 2010. Each claim is a bar from the start it states to the year it was published. A claim counted back from its publication year ("300 years" in 2008) is drawn as such and marked Inferred. The 1703 record and the 1799 cloth are solid ticks, and the overlap of claims is hatched in madder.
- **Reader:** press a bar for its quote and source.
- **360 / paper:** the ruler runs vertically, years downward. On paper: the same.
- **Research:** Held. Queued: `sng-people-024`.
- **Why this form:** each claim is a span with a different start. A ruler shows where they overlap, and where the first dated record and the first dated cloth stand against them.

### Fig. 53. Who brought the printers

- **Shows:** each source's account of who came, from where and when:
  - from Gujarat's Kathiawar in the mid-17th century (`416d915f`, hypothesis);
  - Chippa artisans from Gujarat to Bagru, Sanganer and Jahota (`83e3c82e`);
  - from Gujarat and Malwa at Sawai Jai Singh's invitation (`b922a545`, `f39ae401`);
  - Malwa's fineness, Sironj's especially (`478df306`, hypothesis);
  - from Andhra and Gujarat (`345de1ff`);
  - block carvers from Farrukhabad in the 1970s, with 52 carving units counted in 2008 (`5be8238b`);
  - Khatri screen printers from Mirpur and Sind around 1960 (`14e54404`).
- **Form:** arcs drawn to Sanganer on the site's base with the Survey of India outline. Each arc carries its date band and source grade; hypotheses are dashed. Arcs from outside India stop at the outline's edge and are labelled.
- **Reader:** press an arc, or step the arcs by date.
- **360 / paper:** map square, a list of arcs below. On paper: all arcs, numbered.
- **Research:** Held. Gaps **G30** (coordinates) and **G69** (which Mirpur). An arc waits until its place is fixed.
- **Why this form:** arrival is a direction and a distance. Only a map carries both, and it keeps every claim visible without choosing between them.

### Fig. 54. Cloths that dated themselves

- **Shows:** the dated cloths of Sanganer, by the octroi seal and the museum record:
  - printed cloths were taxed until 1947, with an octroi stamp on each (V&A 4497(IS), `sng-people-011`); the V&A's 2015 label calls small repeating plant designs and fine cotton typical of Sanganer (`sng-people-012`);
  - priests presented dupattas to the Maharaja, many printed at Sanganer and dated by their octroi stamps (`sng-people-021`);
  - a City Palace head-dress dated 1799 by its seal (`sng-people-024`);
  - dupattas sealed 1853 and 1906, 257 by 144 cm and 292 by 170 cm (`sng-people-023`);
  - fragments shown at the 1851 Exhibition: white cotton with single stems of small purple flowers (V&A 824-1852, `sng-people-010`);
  - Purdon Clarke's purchases on his 1881–82 trip (`sng-people-017`), each with its recorded size: "chintz, cheet", 19 ft 6 in by 3 ft 3 in (`sng-people-014`); sprigs on dark green or blue, 14 ft 2 in by 3 ft (`sng-people-015`); a complete length of red sprigs on dark green, 23 ft 1 in by 2 ft 9 in (`sng-people-019`); a coverlet of red sprigs in gum overprinted with gold powder on green (`sng-people-016`); staggered butis on a yellow ground (`sng-people-018`);
  - a waist cloth or head cover with butis, 292 by 135 cm (`sng-people-013`).
- **Form:** a year axis from 1790 to 1950. Each dated cloth stands at its year as a rectangle in its true proportion, all at one scale, printed only with the pattern its record describes. An octroi seal is drawn on a cloth only where a record shows it, and only as photographed. A cloth dated by its seal is outlined in terracotta; one dated by its acquisition, in ink. The axis ends at 1947, the tax's last year. Fig. 56's cloth (823-1852) stands at 1851 as an outline, read in full there.
- **Pictures:** P24, each cloth's photograph opened from it.
- **Reader:** press a cloth for its record, size and source. A switch, "dated by its seal", lights the cloths the octroi dates.
- **360 / paper:** the axis runs down the screen, cloths beside their years. **1440:** across the panel. On paper: the whole axis.
- **Research:** Queued: `sng-people-008` to `024`. Until they land, the figure holds back, and Fig. 52's ticks carry the held 1703 record.
- **Why this form:** a tax stamp turned cloths into dated documents. Set at their years and sizes, they are the dated evidence between the 1703 papers and Watt. No earlier page has dated its craft by its own objects (see "New ideas"). This replaces a master timeline that retold Figs. 50, 52 and 59.

### Fig. 55. Watt, 1903, and Mukharji, 1888: the metropolis and the hovels

- **Shows:**
  - Watt: "The very metropolis of the calico-printing craft of India" (`89bf2531`); "a number of dilapidated hovels, occupied by a few poorly paid calico-printers" (`75259b4f`); designs "stolen and imitated", prints "at a tithe of the old prices" (`0238afb7`); English bleached cotton printed in strips (`d1e6fbcf`); grounds and sprays (`d28399ed`), flowers (`82676991`), the order of work (`08d45b79`).
  - Mukharji, fifteen years earlier: Sanganir famous for its printed fabrics, on English and largely country cloth (`sng-people-037`); al root used, and an export trade in Sanganer calicoes (`sng-people-038`).
- **Form:** facsimiles of the two catalogues' Sanganer pages, each quoted passage highlighted and linked to the figure that draws it. Watt and Brown 1903 is archive.org item `cu31924010093056`, lines 9612 to 9677; Mukharji's *Art-Manufactures of India* (1888) is on archive.org. Both are public domain.
- **Pictures:** P17.
- **360 / paper:** each page at full width, zoomable, highlights listed below. **1440:** the two pages side by side. On paper: the pages and their highlights.
- **Research:** Held for Watt. Queued: `sng-people-037`, `038`.
- **Why this form:** the paradox is in one man's two sentences a page apart, and Mukharji's earlier page shows the trade before the hovels. Facsimiles show primary sources as they were printed.

### Fig. 56. A cloth from the Great Exhibition

- **Shows:** the V&A's Sanganer cottons of about 1850:
  - indigo and madder, with green from indigo and a yellow "probably turmeric" (`a7007cbb`);
  - described as "printed chintz", a term for any block-printed cotton (`sng-people-009`), and exported also by the East India Company (`sng-people-008`);
  - praised for their "flat" decoration in 1851 (`c324bac7`);
  - offset rows from Mughal court designs (`190f6711`);
  - Sanganer as a centre serving the Jaipur court (`159f09f1`, `c5976d04`);
  - teak blocks still used in 2008 (`e29ffee7`).
- **Form:** the V&A's photograph of 823-1852 read closely, with leader lines from each colour to its dye and from the rows to their source.
- **Pictures:** P18.
- **360 / paper:** the reading above, notes below. **1440:** photograph and notes side by side. On paper: the same.
- **Research:** Held. Queued: `sng-people-008`, `009`.
- **Why this form:** a real object anchors the history, and annotations teach a reader how to look.

### Fig. 57. Screen arrives

- **Shows:** about 150 block print units employing about 3,000 families, beside some 300 screen units, "the main source of the pollution", in 2003 (`0cb467cc`). Screen printing came about 1960 with Khatri migrants (`14e54404`), cheaper and faster (`379beae9`). Fake screen-printed "Sanganeri" is sold across India (`3cfb1c11`).
- **Form:** a count in drawn workplaces, one per ten units: 15 printing tables seen from above, each with its block and pad, against 30 screen tables with their frames. The 3,000 families are set in type, not drawn.
- **360 / paper:** two rows. On paper: the same.
- **Research:** Held.
- **Why this form:** the counts are of discrete places, and drawn tables make two to one countable at a glance while showing what each kind of unit works with.

---

## 9. Market and the GI

**Opener P19.**

### Fig. 58. The GI record

- **Shows:**
  - Application 147 by the Calico Printers Cooperative Society, filed 2 December 2008, classes 24 and 25 (`f3957ca7`).
  - Goods: handicraft. Area: Rajasthan (`9a05cc61`). Production mainly in Sanganer town and nearby villages (`8fcaa43f`).
  - An independent five-member inspection team, and the society's engraved stamp on every piece (`edd5abde`).
  - The authorised users' rights, and infringement (`f0607872`, `a5bce676`).
- **Form:** a registry card in the specimen-label style, with the society's stamp drawn only if a source shows it.
- **360 / paper:** the card full width. **1440:** the card beside Fig. 59's ring in one row. On paper: the same.
- **Research:** Held. Gap **G67** (the journal's pages and the stamp).
- **Why this form:** a GI is a record. A card that reads like one, with the stamp the society promised, carries its authority.

### Fig. 59. The GI's clock

- **Shows:**
  - Filed 2 December 2008.
  - The journal, number 30, available 16 September 2009 (`a0d05271`).
  - The certificate: number 119 dated 19 March 2010 (`a0d05271`), against a certificate of registration dated 19 March 2009 in the registry's own document list (`1fac1254`). 2009 is also given by Kathju and Kashyap and by NABARD (`2c3bd266`); 2010 by Impart, by Jain and Hada (`bd270b59`) and by Wikipedia (`35f72942`).
  - Valid to 1 December 2028, with renewal papers dated 2018, 2019 and 2022 (`7f7a257f`).
- **Form:** an SVG ring running 2008 to 2028, with the date the page read the registry marked as "read on". The two certificate dates are hatched in madder as sources that differ.
- **360 / paper:** the ring full width, dates listed below. On paper: the same.
- **Research:** Held. The registry is read again at build, and the "read on" date is the build's (Blue Pottery's validity lesson, r2 D32).
- **Why this form:** a registration that renews is a cycle. A ring shows where it stands today and when it lapses.

### Fig. 60. The register of 253 (cond.)

- **Shows:** the registry lists 253 authorised-user entries, not all marked registered (`54ec485d`).
- **Form:** the register as a ledger: each entry one line, grouped by locality, marked by status and ordered by date where dates exist. A locality's group opens to its lines.
- **360 / paper:** groups stacked, collapsed. On paper: the groups with their counts.
- **Research:** Held for the total. Gap **G23** (each entry's status, locality and date from the registry's page).
- **If the research fails:** the cited total in type inside Fig. 58's card, and no figure.
- **Why this form:** a list of named users is a register, and grouping it by place shows where the GI's users are.

### Fig. 61. Thirty-two units, asked

- **Shows:** Kathju and Kashyap's 2025 survey of 32 Sanganer units, 5 per cent of those registered (`sng-people-001`):
  - half knew of the GI, and 96.9 per cent did not use it to sell (`afe409cc`); they thought the GI made no difference to sales (`sng-people-006`);
  - 43.8 per cent sell by word of mouth, and 37.5 per cent do not market at all, for the cost (`sng-people-004`);
  - 31 per cent are manufacturer-cum-wholesalers and 28 per cent manufacturers doing job-work (`sng-people-003`);
  - 53.1 per cent name the lack and training of workers as a challenge, against 41.2 per cent in Bagru (`sng-people-005`).
- **Form:** each question a row of 32 cells, the cells for its answer filled. The counts (16, 31, 14, 12, 10, 9 and 17) are computed from the percentages and labelled Inferred. That each percentage is a whole number of 32nds is the check. Each row counts on its own, and the figure says the study gives no unit's whole answer. Bagru's figures stand beside in type.
- **Reader:** press a row for its sentence and the study's own wording.
- **360 / paper:** rows of 32 cells in two lines of 16. On paper: the same.
- **Research:** Held: `afe409cc`. Queued: `sng-people-001`, `003` to `006`. Until they land, the figure shows the held percentages as type, with no grid.
- **Why this form:** the sample is 32 units, so the figure draws 32. A grid of 100 would have drawn a sample that does not exist.

### Fig. 62. Sanganer's share of India's block-print exports

- **Shows:** ₹100 crore of a ₹690 crore national export, "almost 15%", in 2012 (`3fe51ba1`).
- **Form:** a drawn bolt of cloth 690 units long, of which 100 are printed.
- **360 / paper:** the bolt across the width. **1440:** in one row with Fig. 63's sari. On paper: the same.
- **Research:** Held. Gap **G72** (market data since 2012).
- **Why this form:** a share of a whole, drawn as cloth, the commodity itself.

### Fig. 63. A sari, from hands to price

- **Shows:** a standard cotton sari took three kaarigars working 9 AM to 6 PM for three days: ₹9,000 in labour, ₹1,000 per artisan a day (`50e84b56`). It costs about ₹16,000 to make and retails at ₹20,000 (`sng-people-007`). Artisans mostly work 6 hours a day, 6 to 7 days a week, printing 2 to 3 fabrics a day (`75f68d29`). They agreed they were not adequately paid (`872da988`).
- **Form:** a drawn sari laid out in panels: nine cells of ₹1,000, one per person-day; then the rest of the making cost, ₹7,000, and the margin to retail, ₹4,000, both computed and labelled. Both costs come from Kara 2025; that they describe the same sari is marked Inferred.
- **360 / paper:** the sari vertical. On paper: the same.
- **Research:** Held. Queued: `sng-people-007`. Until it lands, the sari carries its nine person-days only.
- **Why this form:** the cost is in hands and days. Drawing them onto the cloth they made, with the price beyond them, shows how much of the sari's price is its makers' pay.

### Fig. 64. Counting Sanganer: who counted what

- **Shows:** counts that measure different things:
  - **units:** 150 block and 300 screen units (2003, `0cb467cc`); 473 units in 8 clusters (2003, `d84c25f4`); 315 units and over twenty exporters (2008, `c160124e`); 52 block-carving units (2008, `5be8238b`); 1,255 units in 9 clusters, 907 of them members of the treatment plant (2023, `sng-place-024`, `025`);
  - **people:** about 3,000 families (2003); about 2 lakh artisans, directly and indirectly (2003); almost 10,000 employed (2015, `efacf582`);
  - **registered users:** 253 (`54ec485d`);
  - Watt's "a few poorly paid calico-printers" (1903, `75259b4f`), in words.
- **Form:** a table drawn as a figure. Rows are the kinds counted and columns the years. Each cell gives its number with a bar to its own row's scale, and a note on what was counted. No bar crosses rows.
- **360 / paper:** one kind a card, its years in a line. On paper: the table.
- **Research:** Held. Queued: `sng-place-024`, `025`.
- **Why this form:** the counts differ because they count different things. Rows with their own scales prevent a false comparison, and the years show the units nearly tripling between 2003 and 2023, by two different counters.

### Fig. 65. The same complaint, four times

- **Shows:** imitation and cheap copies:
  - Watt, 1903: "a tithe of the old prices" (`0238afb7`);
  - the Gazetteer, 1908: "cheap foreign imitations" (`ebc6fc75`);
  - the GI application: fake screen-printed Sanganeri (`3cfb1c11`);
  - Kathju and Kashyap, 2025: screen and digital prints passed off as genuine (`3cfb1c11`).
- **Form:** one block struck four times along a time axis, each impression carrying its quote.
- **Research:** Held.
- **Why this form:** the repetition is the point, and a block struck again and again is the craft's own image of it.

---

## 10. What if

### Figs. 66 to 71. One cloth, seven changes

- **Shows:** one drawn cloth (Fig. 1's) and seven changes, each showing only its cited consequence.
  - **Fig. 66, the lab:** the cloth at rest on one change, the tapai skipped. Beneath it, all seven changed cloths are drawn small at rest, each with its sentence. Two changes belong to Fig. 66 itself:
    - **no dhawai in the bath:** patches and staining (`a207a83e`);
    - **the filler printed before the outline:** no black line to register to, so the red strays (`74729582`).
  - **Fig. 67, skip the harda:** harda's tannic acid attracts the mordants (`c7d060e8`), and tannin holds more mordant on cotton, whose cellulose lacks attachment sites (`77229968`, `6a93b391`, now re-sourced on Benli 2024 and the GI). A fibre inset shows fewer mordant sites. The cloth's colour is left unchanged, because no source gives it, and the caption says so.
  - **Fig. 68, skip the tapai:** the ground stays off-white or yellow and the print looks dull (`997943d7`, `0db7cb78`). This is the lab's rest state.
  - **Fig. 69, leave the cloth in the alum too long:** the dabu comes off (`be5c6c47`).
  - **Fig. 70, leave the pleats closed:** patchy dyeing (`b26fd5c7`).
  - **Fig. 71, thin the paste:** spreading and flushing (`5077ed85`). `53b936f9` is reported for retraction and not used.
- **Form:** Fig. 66 is the cloth at 1:1 with its two switches. Figs. 67 to 71 are five two-state toggles beside it, each with a drawn difference on the same cloth and its sentence. None says "told in Fig. N". Every combination is drawn by layering only the cited consequences.
- **360 / paper:** the cloth on top, the seven small cloths two to a row, switches beneath. **1440:** the cloth beside a three-by-three grid of the seven, with no blank under the switches (Blue Pottery r2 D37). On paper: the cloth and the seven.
- **Research:** Held.
- **Why this form:** a what-if teaches by contrast. One cloth at rest on a change, with every other change drawn small beside it, keeps each contrast on the same object, as Blue Pottery's one vase with seven consequences did. Ajrakh's has three toggles.

---

## 11. People and voices

**Opener P20.**

### Fig. 72. The hands of a Sanganeri print

- **Shows:** the stations and the people the sources name:
  - kharadis carving (`e56fb467`, `3b1160f1`), block-makers "among the most innovative" of the royal craftsmen (Ritu Kumar, `sng-people-034`);
  - printers at the long table, a second printer placing the filler (`88469532`, `74729582`);
  - the dyer at the tonbri (`40cb8eb2`);
  - washerwomen (*dhobis*) at the ghats (`f61cea41`);
  - five for yellow (`e8fd65b4`);
  - the beating slab in flowing water (`33b4d33a`);
  - job workers for traders and exporters (`04aa47e5`);
  - Hindu Chhipa printers beside Muslim paper-making families (`d9c65dbf`).
- **Form:** an SVG axonometric of the stations, captioned "a drawing of the stations the sources name, not the plan of one workshop". Pressing a person opens their sentence.
- **360 / paper:** the drawing pans inside its frame, a list of roles below. On paper: the drawing and the list.
- **Research:** Held. Queued: `sng-people-034`. Gap **G29** (the printers' occupational health), which would put each station's strain on it.
- **Why this form:** roles are places of work. An axonometric shows them together, and who depends on whom.

### Fig. 73. Chhipa, Khatri, Kharadi: the names of the work

- **Shows:**
  - "Chippa" from *chappa*, "to print" (`7e8a1430`); followers of the saint Namdev (`c1949b28`); the skill passed from parents and grandparents (`5c9867b9`).
  - The Central list of other backward classes for Rajasthan, 1994: "Chhippa (Chhipi), Nama, Bhavsar", entry 8 (`sng-people-039`); Kharadi grouped with Badhai, Jangid, Khati, Suthar and Tarkhan (`sng-people-040`).
  - Bagru's and Sanganer's artisans, surveyed in 2025, mostly Khatri or Chhipa (`sng-people-002`); Khatri screen printers from Mirpur and Sind (`14e54404`).
- **Form:** a typographic plate. Each name is set with its root, its community's entry as the list prints it, and its work. Devanagari appears only where a reviewed source prints it (**G63**).
- **360 / paper:** one name a block. **1440:** the plate beside Fig. 74's voices in one row. On paper: the same.
- **Research:** Held. Queued: `sng-people-002`, `039`, `040`.
- **Why this form:** the names carry the work: the printer named from printing, the carver from turning. A plate gives each its root and its standing in the state's own list.

### Fig. 74. In the artisans' words

- **Shows:**
  - India Water Portal's artisan on the nallah's shine (`dbb52bb2`).
  - The Farrukhabad engraver on the fear of closure (`ec1d4bcc`).
  - Pramod Kumar on finding "the last remaining family still practising the craft in Sanganer" (`14aac0f8`).
  - A love song that names Sanganeri printing as the gift for the lover to bring (`sng-people-033`), and the folk songs on Sanganer's colours (Kothari, `sng-people-032`).
- **Form:** voice cards in quote type, each with speaker, year and source; the song set as verse. No card is followed by a paraphrase of itself (Blue Pottery r1 D68).
- **Research:** Held. Queued: `sng-people-032`, `033`.
- **Why this form:** testimony belongs in the speaker's own words, and a song is how a town says what its cloth means.

### Fig. 75. Would your child print? (cond.)

- **Shows:** the 2025 study's artisans agreed they were not adequately paid, and none wanted their children to follow them (`872da988`).
- **Form:** a row of the surveyed artisans, drawn at the study's number, each with an empty place beside them where a child would stand.
- **Research:** Held for the finding. Gap **G24** (Kara 2025's sample size; Kathju and Kashyap's is held in the queue as 32, but this finding is Kara's).
- **If the research fails:** a single quote card with the finding, and no drawn row.
- **Why this form:** a whole sample answering no is a pattern of absence. Empty places show it, which a 0% bar cannot.

---

## 12. Kin crafts

### Fig. 76. One buti, printed four ways (cond.)

- **Shows:** one buti printed as Sanganer, Bagru, Dabu Hand Block Printing and Jahota print it, by material and step: harda, syahi, begar, dabu, indigo and the ground's whitening. Each quadrant cites that craft's own page facts. Sanganer is "different from Bagru and Jahota" by its motifs and water (`9c6878c6`). Sanganer's handmade paper families are kin by place (`d9c65dbf`).
- **Form:** one buti split into four quadrants, each printed by one centre's steps on its own ground, with each step named in its quadrant, not keyed by a letter (Blue Pottery r1 D72). A step a craft's page does not hold is said in words, never drawn as an empty box.
- **Pictures:** P21.
- **360 / paper:** the buti above, the four quadrants' steps as cards below. On paper: the same.
- **Research:** Gap **G70** (the kin pages' facts, read with `get_facts`).
- **If the research fails:** the buti in Sanganer's quadrant and links to the kin pages.
- **Why this form:** kin crafts differ step by step, and one flower printed four ways shows where on a single shape, as Blue Pottery's split pot did for two.

### Fig. 77. The same science, named in other monographs

The site's own concept atlas, across every monograph that names mordant, tannin, alizarin, the indigo vat, a clay resist and sun bleaching, with the craft that names each most. Not one monograph only (Blue Pottery r6 D11).

---

## 13. Reading tools

Figs. 78 to 85, the site's own:
- "How to read this page": every numeral opens a source, shown on a live sentence, with the grade rubric the source list prints (Blue Pottery r5 D18);
- listen;
- check yourself: at least 12 questions, each a blank from a cited sentence;
- ask next;
- cite this page;
- the language switch, English, Hindi and Urdu as Ajrakh offers, with a Devanagari name only if sourced (**G63**). Blue Pottery has none, and its reviewer called it the largest gap left (r6 D12);
- the student version, with the glossary of the ambiguous terms above, each glossed as its source glosses it;
- the comic.

The comic is six panels on tapai, made by the team with Gemini or ChatGPT only, if the owner chooses this page for one.

---

## 14. Field photographs

### Fig. 86. The Jaipur kit, June 2026

- **Shows:** the field photographs not placed elsewhere, in a drawer gallery: tools and materials, each captioned by what it shows and why it belongs. One credit per drawer: "Photo: Madan Mohan Choudhry (with Karocharla Vamsi, Khatri Ibrahim Isha where listed), via Field Repository".
- **Excluded:**
  - `field-9b050a92b082`, the same scene as `field-e786aec4ffd7`;
  - `field-a595d443d69d`, the same rod as `field-9abe8f980aeb`;
  - every photograph placed in a chapter. None is repeated.
- **Form:** a drawer gallery with the Lightbox: two columns at 360, four from 768, each drawer's photographs in a grid that fills its row (Blue Pottery r1 D75).
- **Research:** Held (pictures, not facts).
- **Why this form:** the field set is documentation. A drawer presents it as a specimen collection, not as decoration.

---

## 15. Sources

### Fig. 87. Where the sources differ

- **Shows:** each disagreement as a card quoting every reading in its source's words, with its locator and a link to the figure that draws it. It opens on the most telling one, as Blue Pottery's reviewer asked (r1 D79): what makes the ground white? Then:
  - how the red lake binds: the 1-hydroxyl and carbonyl, or the catechol (Fig. 23);
  - what cow dung does: precipitates the mordant oxides, or takes up the excess mordant (Fig. 26);
  - whether *Rubia cordifolia* holds alizarin (Fig. 24);
  - jaggery's sucrose: up to 50 per cent, or 70 to 85 g in 100 g (Fig. 20);
  - the effluent's highest chloride: 700 mg/L in the text or 720 in the table (Fig. 46);
  - the GI's year, 2009 or 2010; the registry gives both (Fig. 59);
  - the age: 250, 300 or 500 years, against the earliest record of 1703 (Fig. 52);
  - the distance: 7 miles, 15 km or 16 km (Fig. 37);
  - the river's names, and whether the Dhoondh is Sanganer's river or the one it joins (Fig. 36);
  - who brought the printers: Gujarat, Malwa or Andhra (Fig. 53);
  - the annual rain: 565, over 625 or 665 mm (Fig. 39);
  - dabu: wheat or molasses (Fig. 18);
  - the treatment plant's shares: 25:25:50, 40:30:30 or 50:25:25 (Fig. 49);
  - the grounds: white; white, blue or yellow; or yellow, green or blue (`6d513a7e`, `d28399ed`, `efc6d13e`).

  Target: 27 or more, as the queue lands.
- **Form:** a bespoke board of cards, each with madder hatch between its readings. At 360 every card keeps its frame, heading and quote style (Blue Pottery r3 D21).
- **Research:** Held for the earlier disputes; the first five wait on their figures' queued facts.

### Fig. 88. Every source, numbered once

The site's own source list, each work numbered once (`source-works.json`), titled truly (`source-titles.json`) and graded by its work under the rubric the reading tools print (lessons 17 and 18). It runs in five groups, with kin sources counted apart. This was the chapter that held Blue Pottery back for five rounds.

### Fig. 89. Pictures and data

The site's own credits. They name only datasets a figure draws (Blue Pottery r4 D24).

---

## Where each central fact is told

Blue Pottery's reviewer failed a round for telling its recipe three times in three screens (r2 D53). Each central fact here is drawn once, and elsewhere it is only named in a word or a link.

| Fact | Drawn in | Elsewhere, only named |
|---|---|---|
| One bath, two colours | Fig. 1 at rest; worked by the reader in Fig. 22 | masthead sentence 3; Fig. 14 stage 6 shows its after-colour only |
| Why the sun spares the print | Fig. 26 | Fig. 1's third line in one sentence; Fig. 22's step 4 shows the result on the reader's cloth |
| The sun as a resource | Fig. 42 | Fig. 41 shows the hours of work, not the sun's path |
| The GI's definition | Fig. 2 | masthead line |
| The GI's dates | Fig. 59 | Fig. 58 gives the application number only |
| The cost splits | Fig. 49 | Fig. 50's cards give the dates only |
| The treatment plant's load | Fig. 51 | Fig. 50's 2019 card names the plant |
| Unit counts | Fig. 64 | Figs. 51 and 57 each use one count of their own |
| The river's names | Fig. 36 | Figs. 38 and 45 use one name each, as their sources do |
| The process order | Fig. 14 | Fig. 15 gives durations, Fig. 16 the sources' versions |
| The dated cloths | Fig. 54 | Fig. 52's tick for 1799 |
| The syahi liquor | Fig. 20 | Fig. 19 begins where the liquor meets the cloth |

## Research behind the figures

As of the lanes' first batches, 2026-12-03 about 13:00. "Queued" means the figure waits in part on facts in the gates' queue; each figure's Research line says what it draws until they land.

| State | Figures |
|---|---|
| **Held:** every fact drawn is published | 2, 3, 4, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 27, 28, 29, 31, 32, 33, 34, 39, 53, 57, 58, 59, 62, 65, 66 to 71, 86 |
| **Queued:** waits in part on the lanes' proposals | 1 (`sng-process-007`, `014`, `015`, `019`, `025`), 5 (`sng-people-018`, `022`, `025`, `035`), 7 (`sng-people-020`, `022`, `025`, `029`, `030`), 20 (`sng-process-032` to `035`, `sng-repairs-001`), 23 (`sng-process-024` to `028`), 24 (`036` to `039`), 25 (`040`), 26 (`001` to `031`), 36 (`sng-place-031`), 38 (`025` to `027`, `031`, `038` to `040`), 40 (`028`, `036`), 41 (`sng-process-002`, `003`, `005`, `006`, `011`, `031`), 44 (`sng-place-016`), 45 (`032`, `033`), 46 (`001` to `009`), 47 (`010` to `014`), 48 (`017` to `020`), 49 (`015`, `021`, `030`), 50 (`021`, `022`, `029`, `034`, `035`), 51 (`022` to `024`, `035`), 52 (`sng-people-024`), 54 (`008` to `024`), 55 (`037`, `038`), 56 (`008`, `009`), 61 (`001`, `003` to `006`), 63 (`007`), 64 (`sng-place-024`, `025`), 72 (`sng-people-034`), 73 (`002`, `039`, `040`), 74 (`032`, `033`), 87 |
| **Gap open (cond.):** central data not yet found | 6 (G40 to G42, G90), 8 (G01 to G03), 10 (G43, G44, G50), 30 (G14), 35 (G16), 37 (G30, G33), 42 (G30, G31, G12), 43 (G35, G36), 60 (G23), 75 (G24), 76 (G70) |
| **Gap open, part only** | 15 (G07), 33 (G15 hazards), 45 (G34, G38, G39), 50 (G20), 53 (G30, G69), 3 (G21), 4 (G25), 12 (G01, G05, G27), 28 (G13), 39 (G12) |
| **Grade C still carrying part** | 19 and 23 (tannic acid's and aluminium sulphate's formulas, Wikipedia: written in words), 20 (jaggery's "up to 50%", Wikipedia, beside the A study), 39 (three workshop marks from a blog), 46 and 47 (Husain 2013's Wayback copy until merged at its DOI) |
| **Colour records needed** | E1 (Figs. 1, 14, 68), E2 (14), E3 (1, 19), E4 (14, 27), E5 (29), E6 (1, 21) |
| **Site tools** | 77 to 85, 88, 89 |

**Totals against the bar.** Ajrakh has 68 sources and 348 cited sentences. Blue Pottery has 84 sources of its own and 449 sentences. Sanganer holds 245 cited facts, five of them reported for retraction, and about 121 queued in its first batches (40 process, 40 place, 40 people, 1 repairs): about 361 if every one passes. Its distinct works would be about 46 held plus some 30 new, about 76. **That is short of Blue Pottery on both counts.** The lanes' later batches must bring the page to 450 or more cited sentences and 85 or more works, graded A or B by work wherever the work allows.

## Pictures, slot by slot

The owner, on 2026-11-28: "Field repository was there to aid, not to be the sole bearer."

Each slot takes the strongest picture from any good source: museum collections, Wikimedia Commons, Flickr and Openverse, the GI journal's plates and reports. The 31 field photographs sit beside these, never instead of them.

**Licences.** Ground rule 7 (the owner, 2026-11-28): public domain, CC0, CC BY, CC BY-SA and non-commercial licences are all usable, because KalaVigyan is non-commercial, with the credit each licence asks for. A no-derivatives picture is shown whole, never cropped. The V&A's images (free for non-commercial use) and the British Museum's (CC BY-NC-SA) are therefore usable. The first storyboard's rule that they needed permission is withdrawn. No picture appears in two slots.

| Slot | Candidate, or the search that will find it | Source and licence | Why it is the strongest for the slot |
|---|---|---|---|
| **P1** masthead | (a) V&A IPN.2652, a shawl or wrapped garment with stylised plants in black and red on white and a buta at the hems (`sng-people-020`); (b) a CC0 Sanganer cotton from the Met, Cooper Hewitt, the Rijksmuseum, LACMA, the Art Institute of Chicago or Cleveland (**G60**); (c) a new field photograph of a finished syahi-begar cloth, face and back (**G60**); (d) Flickr, nevil zaveri, "on the drying rack, sanganer" (flickr.com/photos/43109416@N00/339988080), at 960 px or more (decision 0209) | (a) V&A, non-commercial; (b) museum CC0; (c) Field Repository; (d) CC BY 2.0 | The masthead must show one cloth close: white ground, black outline, red filler, as the GI defines it and as Blue Pottery's reviewer asked (r1 D3). (a) is exactly that. |
| **P2** "The cloth" opener | V&A 4497(IS), small repeating plant designs on fine cotton, with its octroi stamp (`sng-people-011`, `012`); or Flickr "flirting around with colours #1, sanganer" (339988068) | V&A, non-commercial; CC BY 2.0 | A cloth the museum calls typical of Sanganer. |
| **P3** Fig. 7 (garments) | V&A 0170(IS), a waist cloth or head cover with butis (`sng-people-013`); Penn Museum 88-16-26, a dupatta in black print with a paisley border (`sng-people-036`); a safa if one is found (**G60**) | V&A, non-commercial; Penn Museum, licence to check | The garment is the fact, and real objects replace drawn silhouettes. |
| **P4** "The block" opener | Commons, "Printing with Hand Carved Block" (Ketayun Katz, 2608×2000) | CC BY-SA 4.0 | The strike itself, which no field photograph shows. The caption says Jaipur unless **G64** confirms Sanganer. |
| **P5** Fig. 9 (carving) | Commons, "Master artist carves a woodblock for textile printing" (Journyes, Anokhi Museum, Jaipur, December 2019), with `field-3ab41fb6c745` as the second plate | CC BY-SA 4.0 and Field Repository | Carving in progress; the field photograph adds the block's depth to scale. |
| **P6** Fig. 8 | `field-7c1e6ed1d558`, `-2e7dd5aa0221`, `-0068408f434d`, `-103c8307e8b6`, `-a46b3a740c81`, `-54246650ded2` | Field Repository | The only blocks photographed on a measuring grid. |
| **P7** Fig. 12 | `field-76cac8b09843`, `-dcf7b2ff626c`, `-3faacc397d8e`, `-f38fa7b7a041`, `-44f9101266e5` | Field Repository | The only photographs of the tray, its frame and the printer's tools. |
| **P8** Fig. 19 | `field-6a480ff324c0` (bag labelled harda powder); Commons, "Haritaki (Terminalia chebula) fruits" (Salil Kumar Mukherjee) | Field Repository; CC BY-SA 4.0 | The workshop's own harda next to the dried fruit it is ground from. |
| **P9** Fig. 24 | Flickr, Dinesh Valke, "Majith (Hindi: मजीठ)", *Rubia cordifolia* (16201153472); Commons searches for *Morinda citrifolia* and *Oldenlandia umbellata* roots (**G65**) | CC BY-SA 2.0 | A botanist's photograph of the living plant, with the Hindi name in the photographer's own title. |
| **P10** Fig. 25 | Commons, "Woodfordia fruticosa flowers" (Vinayaraj); `field-80d3fe04f9ab` once identified as dhawai (**G05**) | CC BY-SA 3.0 and Field Repository | The flower as it grows beside the dried flower as the dyer buys it. |
| **P11** Fig. 30, or Fig. 17 if Fig. 30 folds | Commons, turmeric rhizome and dried pomegranate peel (**G65**); `field-c09774b26473` and `-08ad881cb11d` once identified | CC BY-SA and Field Repository | The two yellow dyestuffs the GI names. |
| **P12** Fig. 31 | The Met, the 13th to 14th century Indian block-printed fragment in Rosenfield's essay (**G61**) | CC0 if Open Access | The fragment the fact describes, its losses under the iron. |
| **P13** Fig. 34 | `field-e786aec4ffd7`, `-468b2927384e`, `-574d8cd105d8`, `-761b4e7b2ba2`, `-c006db2d7951`; plant photographs per drawer (**G65**) | Field Repository; CC BY-SA | The workshop's own dyestuffs, each beside its living plant. |
| **P14** "Why Sanganer" opener | A photograph of cloth spread on the ground for tapai at Sanganer (**G66**); else Flickr "flirting around with colours #3, sanganer" (339988077) | CC BY 2.0 | Sun and drying are the chapter's argument. |
| **P15** "River and courts" opener | Flickr, Rod Waddington, "Dravyavati R., Jaipur" (51682756716, 1024×683) | CC BY-SA 2.0 | The river itself, today. |
| **P16** "History" opener | V&A IS.517-1883, the "chintz, cheet" Purdon Clarke bought (`sng-people-014`); or public-domain plates of Sanganer prints in Hendley's *Memorials of the Jeypore Exhibition* (1883) (**G66**) | V&A, non-commercial; public domain | A Sanganer cloth bought in its own century. If it is used here, Fig. 54 shows its outline only. |
| **P17** Fig. 55 | Watt and Brown (1903), archive.org `cu31924010093056`; Mukharji (1888), archive.org | public domain | The primary texts themselves. |
| **P18** Fig. 56 | V&A 823-1852 and 823A-1852 | V&A, non-commercial | The objects shown in 1851. No permission is needed under ground rule 7. |
| **P19** "Market and GI" opener | The GI Journal No. 30 page for application 147, if its licence allows (**G67**); otherwise Flickr "on the drying rack, sanganer" if it is not used at P1 | to check; CC BY 2.0 | The registration as published, or the trade's stock. |
| **P20** "People" opener | None open found. Commission consented portraits from the field team (**G68**); until then, a designed typographic opener (lesson 6), never an unrelated picture | Field Repository | A chapter about people needs their faces, by consent. |
| **P21** Fig. 76 | Commons, "Sari from India, Rajasthan, Bagru, Honolulu Museum of Art 3967.1" | CC0 | Bagru's own cloth, captioned as Bagru, beside Sanganer's. |
| **P22** Fig. 6 | Public-domain botanical plates: Besler, *Hortus Eystettensis* (1613), and *Curtis's Botanical Magazine*; public-domain Mughal flower studies (**G41**) | public domain | Plates contemporary with the motifs. |
| **P23** Fig. 41 (new) | Jacob van Ruisdael's views of Haarlem with its bleaching fields: search the Rijksmuseum and the Mauritshuis for "bleekvelden" | public domain; CC0 where the museum says so | Europe's bleach-green as it was painted, captioned as Haarlem and as linen, never as Sanganer. |
| **P24** Fig. 54 (new) | The V&A's dated Sanganer cloths: IS.530-1883, IS.534-1883, IS.537-1883, IS.2462-1883, 824-1852 and 4497(IS) if not used at P2; the octroi-sealed dupattas if the GI application's photographs are licensed (**G67**) | V&A, non-commercial; to check | Each dated cloth seen whole, its seal where the record shows one. |

Seen and not used:
- Commons photographs of Sanganer's Jain temples: the right place, but the wrong subject for a craft page.
- Block photographs from Jaisalmer and Pushkar: other places.
- "Botanical Block-work" (Flickr, 500 px): too small.

## Sanganeri against Blue Pottery and Ajrakh, chapter by chapter

Blue Pottery as it passed in round 6; Ajrakh as live. "Beats both" is a design claim, to be proven by the independent reviewer, not by the gates (lesson 19).

| # | Sanganeri | Blue Pottery's chapter in the same role | Ajrakh's | How Sanganeri will beat both |
|---|---|---|---|---|
| 1 | **The answer.** The cloth split by the sun's front: red and black from one bath, the white after tapai, three mechanisms in the panel | A close vase; Fig. 1: a plate painted dark beside it fired blue, the fifty-grain dough, a four-step chain from oxide to ion | The vat dip, green to blue, its three phases and balanced equation | One figure carries three colours and two kinds of chemistry where each carries one change. Its controls do something the rest state does not show. The reader finds that the sun spares the print. |
| 2 | **The cloth.** GI clauses on a cloth; printed through in 3D; motifs at true size, printable; offset rows that count a safa's strikes; flowers on a world map; garments from the record at one scale | The pot: the GI's claims pinned on a 3D vase; a four-layer section; a range shelf drawn in pictograms (flagged six rounds); six objects called out | A fact table, a specimen plate, four chemistries as swatch cards | Every object is real or measured, with no pictograms. The page prints its motifs at true size, which no page has done, and maps where its motifs' flowers grow, a question neither page asks. |
| 3 | **The block.** Blocks on their grid; six cuts in 3D; woods by density; three blocks in register; tray and strike in section; a line that wicks | The body: fifty scoops, seven cores, plasticity, a swelling gum (Ajrakh had no material chapter) | One borrowed photograph of a block | A whole chapter on the instrument, with the registration that explains a workshop habit. Ajrakh gives it one picture; Blue Pottery's material chapter has no tool in it. |
| 4 | **Making.** One long cloth through drawn places, all 13 stages at rest with their after-colours; the cloth's calendar; three dated accounts; five people for yellow; two dabu recipes in section | One vase through ten stages with its surface strip; step counts; the mould-and-ash lab; four parts; the wheel; tools; fifteen days | The stage player, 11 stages at rest with swatches | The cloth moves through the places the work happens, not through tiles, and the calendar shows the waiting in outline. Ajrakh has one figure and Blue Pottery seven; this has five, each on a different question. |
| 5 | **Chemistry**, in two parts. Iron and tannin; the fortnight pot with measured pH; geru; the one-bath lab with misregistration; two models of the lake; three roots by their anthraquinones; dhawai; the bleach that chooses; pleats in 3D; dabu's cracks; green from two layers; the wash test; the black that eats the cloth; the gum decoder; the fix's hazards; the cabinet; the pans on the fire | Colour: the tile painted and fired, the ion in the glass, a periodic table, the copper fan, the glaze matrix, the load test. Fire: one firing against two, the dome, the quartz step. Some compounds still on encyclopaedias (r6 D4) | Four reaction players with balanced equations, 3D molecules, a fibre in the vat | Two labs the reader works at two scales: the bath on the cloth, and sun, water and alkali at the fibre. A scientific dispute is drawn in the molecule. Measured fermentation is drawn where Ajrakh had one equation. Compounds rest on NIST and journals, not encyclopaedias. |
| 6 | **Why Sanganer.** Five river names; the city reaching Sanganer; each cluster's water to its end; the printer's year; 272 drawn for 100 recharged; two bleach-greens; the sun over the river bed; the ground in section; the claims in their words | Why Jaipur: places under all their spellings, the palette map, one ore's names, the roof's year. The land: relief maps with reserves, materials with prices, the brush before and after a ban | Why Kachchh: the choropleth, the Suran's map sequence, wells deeper, rain bars, a temperature series | No rain bars, trend lines or stripes. Every figure says why the craft is here or what the place now costs. Measured groundwater and a comparison with Europe's bleach-greens go where Ajrakh had generic climate charts. |
| 7 | **The river and the courts.** The lost river rebuilt in concrete; the nallah bridge by bridge; the wells beneath; twelve market dyes; coins out of a hundred on four documents; thirty years in court to 2023; the empty plant drawn to scale | Health: the body map, the work table, ten of ninety-one lungs, grip and breath against years, lead's path | Inside "Why Kachchh": the earthquake and iron in the water, a treated-water note | A whole chapter on what the craft costs its river, every value measured along the water's own course. Blue Pottery's health chapter is on its makers' bodies and Ajrakh's on two tiles. The empty plant is a figure no page has. |
| 8 | **History.** Ten ages on a ruler against the first dated record and cloth; arrival arcs; cloths dated by their octroi seals at their true sizes; Watt and Mukharji in facsimile; the 1851 cloth read closely; screen arrives | Twelve legs of the blue's road on two maps; five dates on one ruler; a wall of real pieces; the register; the 1905 catalogue; the rises and falls | One timeline map | The objects date themselves. Blue Pottery's history is told from texts and museum pieces beside them; here the pieces are the evidence, each at its year and size. |
| 9 | **Market and GI.** The record card; the GI's ring with the date read; the register of 253; 32 units by question; the export bolt; a sari from hands to price; who counted what; four impressions of one complaint | The GI records read against their validity dates; a hundred pieces into the kiln; the look-alikes map; five lists of buyers; the price ladder; a survey of 200 | Two bars, the GI card, the GI timeline | The survey is drawn at its real sample size, and the sari's price is split down to its makers' days. Equal to Blue Pottery in depth, deeper than Ajrakh. It beats Blue Pottery only if G23 gives the register by locality. |
| 10 | **What if.** One cloth at rest without its tapai, seven changes drawn small, each with its own sentence | One vase, seven changes, at rest on its cracked state (praised) | A lab, three toggles, two charts | Level with Blue Pottery in form. It beats it only by consequences the reader can combine on one cloth. Said plainly: this chapter matches the bar and adds little beyond it. |
| 11 | **People.** The stations as an axonometric; the names of the work and the state's own list; voices and a love song; the empty places | Six figures: communities, a survey of 200 by eight questions, a master's life to scale, two lines of teachers, the women's timeline, six voices | A dot chart and the Khatris' own words | **Short of Blue Pottery**: four figures against six, and the sources name few individuals. It beats Ajrakh. It will beat Blue Pottery only with consented portraits (G68) and named voices; until then, say so. |
| 12 | **Kin.** One buti printed four ways; the shared science across every monograph | One pot split down the middle; peak temperatures and cooling; six centres' ties; kin cards; shared science from one monograph (r6 D11) | Kin cards, and the concept atlas across 23 monographs | One shape printed four ways matches the split pot; the atlas across the whole site beats Blue Pottery's single monograph. |
| 13 | **Reading.** Explainer with the printed rubric; listen; 12 or more questions; ask next; cite; the language switch; the student version and glossary; the comic | Eleven questions, seventeen terms, a student version, ask next, the explainer; **no language switch** (r6 D12) | Listen, three questions, cite, Hindi and Urdu, a student version, story panels | It has Blue Pottery's depth and Ajrakh's languages. |
| 14 | **Field.** The kit's photographs not placed in chapters | Thirty-two objects in twelve drawers, two views each | AI illustrations, a video and a film | It beats Ajrakh with real objects. It has fewer objects than Blue Pottery, because more are placed in chapters; that is said plainly in the drawer's lead. |
| 15 | **Sources.** A board of 27 or more disputes, opening on the white; every source numbered once and graded by work from the first build; credits for what is drawn | 26 disputes, the most rigorous chapter on that page; 84 sources graded by work after five rounds | "Experts differ"; 68 sources | Graded right on the first build, not the sixth. The disputes reach into the chemistry (the lake, the dung, the roots, the sugar), where Blue Pottery's are mostly about history and recipe. |
| | **Research** | 84 sources, 449 sentences | 68 sources, 348 sentences | **Short today** (about 76 works and 361 sentences if the queue passes). The lanes must reach 85 or more and 450 or more. |

## New ideas no earlier page has

Not Ajrakh's and not Blue Pottery's (whose new ideas were a tile painted and fired, a periodic table of its elements, a chapter on the body, the board of disputes, one vase with seven consequences, the road on two maps, provenance on relief and the GI read against its validity dates).

1. **The bleach that chooses (Fig. 26, carried at rest in Fig. 1).** A fibre-scale section on the river bed in which the reader sprinkles, lets the sun in and moves the pH, and watches the loose stain go while the lake holds. No page has drawn why a sun bleach spares a print.
2. **Cloths that dated themselves (Fig. 54).** Every Sanganer cloth with a date, set at its year and at its true size, the octroi seals marking those the state's tax dated. No page has dated its craft by its own objects.
3. **A plant built for 12.3 million litres a day, fed 0.15 (Fig. 51).** A treatment plant drawn to scale, standing about 99 per cent empty, with one unit's day beside it. No page has drawn the failure of the remedy itself.
4. **Grass by night, a river bed by day (Fig. 41).** Europe's bleach-greens, worked by night to escape the sun, beside Sanganer's, worked by day to use it, on one 24-hour dial. No page has set its craft beside the European practice it was measured against.
5. **Motifs printed at true size (Fig. 4).** A figure that prints at 100 per cent, so the printed page is a gauge for a buta's 3 by 5 inches. No page has made the paper copy an instrument.
6. **Two models of one lake (Fig. 23).** A switch between two sources' bindings of alizarin to aluminium, in 3D, with the NMR peak. Ajrakh drew one settled model; no page has drawn a dispute inside a molecule.

## Figures by kind of form

| Form | Count | Figures |
|---|---|---|
| Labs and simulations the reader works | 14 | 1, 5, 13, 22, 26, 28, 30, 32, 66 to 71 |
| Specimens and objects, at true size, to scale or annotated | 12 | 2, 4, 7, 8, 21, 24, 25, 29, 31, 34, 54, 56 |
| Sections, cutaways and drawings to scale | 8 | 12, 18, 40, 43, 46, 47, 51, 72 |
| three.js, each with a drawn SVG still at first paint | 6 | 3, 9, 11, 19, 23, 27 |
| Maps on the site's base (one on a world base) | 6 | 6, 36, 37, 38, 45, 53 |
| Players and scroll figures | 3 | 14, 17, 20 |
| Charts, each drawn for its quantity in the craft's own objects | 15 | 10, 15, 35, 39, 42, 48, 49, 57, 59, 60, 61, 62, 63, 64, 75 |
| Timelines and rulers | 2 | 50, 52 |
| Ledgers, comparisons, cards and facsimiles | 11 | 16, 33, 41, 44, 55, 58, 65, 73, 74, 76, 87 |
| Gallery | 1 | 86 |
| The site's own tools | 11 | 77 to 85, 88, 89 |
| **All** | **89** | |

No figure is a rain series, a temperature stripe, a 100% bar, a waffle or a periodic-table strip. The charts that remain draw their quantity as the craft's own things: coins, pans, a bolt, a sari, a balance, sachets, tables, a register, a clock with cloth on its rim.

## The wow list

1. **Fig. 1 with Fig. 26, the white comes last.** One cloth split by the sun's front, red and black from one bath, the ground white again. Then, at the fibre, the reader wets the ground, lets the sun in and watches the stain go while the print holds.
2. **Fig. 22 with Fig. 23, one bath, two colours.** The reader prints syahi and begar with two blocks, dyes in the copper tonbri, sees red and black come exactly where they printed, misregistration included, and lays it in the sun. Then they switch between two models of the red lake in 3D.
3. **Fig. 54, cloths that dated themselves.** Head-dresses, dupattas and lengths of chintz, each at its year and true size, their octroi seals dating them.
4. **Fig. 51, the empty plant.** A treatment plant drawn to scale, receiving about one per cent of what it was built for.
5. **Fig. 36, one river, five names.** The Gazetteer's dyeing water, the Dravyavati, the Amanishah nala, the Saraswati and the Dhoondh, each pinned where its source puts it, in date order.
6. **Fig. 4, motifs at true size.** Printed, the page is a gauge.

## Build notes

- **Path:** hand-built into `frontend/public/monographs/sanganeri-hand-block-printing/` from Blue Pottery's frame, chapter README and stitch (lesson 9), chapter files stitched, as the skill `kalavigyan-craft-monograph` sets out. Nothing is assembled through `propose_page`, `edit_draft` or `compose_component`.
- **Retire the rejected components:** the 17 `sanganeri-hand-block-printing/...` labels in the library, the syahi-harda reaction player that facts still name, and layout v11 are not reused. The 7 shared `shared/climate/jaipur-...` components stay as they are for the other Jaipur pages (state file).
- **What Blue Pottery's review rounds require of every figure:**
  - each three.js figure has a drawn SVG still at first paint that stands alone if WebGL fails (r1 D7);
  - every material colour is drawn inline in its `--dye-*` token from `kv-page-tokens`, never through `<use>` (lessons 12 and 13), and never as an empty box where a fact names it (r1 D19);
  - black materials (syahi, iron, the market's "Black") carry a light keyline and a lifted fill in dark mode, so they never read as empty (r6 D9);
  - legends are text, each swatch on its label's first line, beside it, never above or over (lesson 16; r3 D26 to r5 D23);
  - text at 360 is 12 px or more (r6 D1, D7);
  - at 1440 no figure leaves its panel two-thirds empty; the narrow ones share rows: Figs. 20 with 21, 24 with 25, 40 with 41, 58 with 59, 62 with 63, 73 with 74 (r2 D54, D86);
  - one credit per row of photographs, small (r1 D17, D77);
  - braces balanced in every chapter's style, and `.fig-scroll` positioned (lessons 14 and 15).
- **Heavy figures** (the six three.js figures, the maps, the simulations) load near the viewport and rest as stills. The page aims at Ajrakh's 4.63 MB after scrolling, not Blue Pottery's 6.72 (r6 D15).
- **Every number** a figure shows is a value with its cited reading, or a district value from `/api/map/districts/102`. Computed values (distances, intervals, counts from percentages, shares of a cost) are labelled as computed and marked Inferred.
- **Sources** are numbered once and graded by work from the first build (lessons 17 and 18, `source-works.json`, `source-titles.json`). The masthead's grade line and the reading chapter's rubric say the same thing.
- **Pictures first** (lesson 11): the pictures lane fetches P1 to P24 before the chapters are built.
- **Order of build:**
  1. the chapters whose facts are held whole: 2 (but Figs. 5 to 7), 3, 4, chapter 5's part B, 9's held figures (58, 59, 62, 65), 10 and 14;
  2. once the settle pass has published the first batches: 1, chapter 5's part A, 6, 7, 8 and 11;
  3. last: 12, 13 and 15, which read the rest.
