# Sanganeri Hand Block Printing: storyboard

The design of a hand-built monograph for Sanganeri Hand Block Printing (slug `Sanganeri-Hand-Block-Printing`), to the Kutch Ajrakh bar. It covers the story, the chapters and every figure: what each shows, what it rests on, its form, what the reader does with it, and how it reads at 360 px and on paper. The research it still needs is in `research-gaps.md` beside this file.

Written 2026-11-28 by the storyboard run. Reading only: nothing was proposed over MCP.

## How to read this file

- **Fact ids** are the first 8 characters of a KalaVigyan fact id, for example `1683035f`. `get_page` with `parts: ["brief"]` lists every fact of the page in full. Among the page's 396 facts these prefixes are unique. Read a fact whole with `get_facts`, `craft_slug` set and `ids` given.
- **"To research"** names a fact, quantity or dataset that KalaVigyan does not hold yet. Each one has an entry in `research-gaps.md` under the gap number shown, as **G12**.
- **(cond.)** marks a figure whose central data is still to research. Each one says what it becomes if the research finds nothing. Nothing is drawn from memory.
- **Forms**: SVG, canvas, three.js or film, written by hand into the page as Ajrakh's were (skill `kalavigyan-craft-monograph`; Ajrakh's shell, tokens and kit). None is a library kind composed over MCP: the owner rejected that route on 2026-11-28.
- **Colours** are specimen tokens (`--dye-*`, `--dip-*`) for depicted materials, chart tokens for data and map tokens for maps. Indigo is kept for controls. A depicted colour with no specimen record yet is listed in `research-gaps.md`, section E.
- **Pictures** come from every good open source: museum open access, Commons, Flickr and Openverse, the GI journal and reports. The field photographs sit beside them, never instead of them (owner, 2026-11-28). Every picture slot, with its candidate, source, licence and reason, is in "Pictures, slot by slot" near the end. A figure's "Photos" or "Pictures" line names its slot.
- **At 360 px**: every figure is designed for the phone first, with 44 px targets and no sideways page scroll. **On paper**: every figure prints as its still at rest, with its words kept as text.

## What the owner rejected, and how this differs

The page composed over MCP (layout v11) set Sanganer's facts into library kinds. Those were a stage player, three reaction players, a dip player, three 3D molecules, swatch cards, two what-if toggles, a timeline, a timeline map, a map layer and a "sources differ" list. Two coded figures and seven shared Jaipur climate charts, tables and maps came with them. All of them sit in the library under the `sanganeri-hand-block-printing/...` and `shared/climate/jaipur-...` labels (`list_components`).

Those components showed true facts in shapes any craft could have had. This design starts from what only Sanganer has:
- a white ground the printers make last, in the sun;
- one red bath that gives two colours;
- a GI that defines the cloth clause by clause;
- blocks the field team photographed on a measuring grid;
- a river known by five names, which became a sewer and then a court case;
- flowers in the motifs that the printers never saw growing.

Each figure below is drawn for one of those facts. Where a figure covers ground the rejected page also covered (the one-bath dyeing, dabu cracking, the indigo dips, the paste), the form here is new and the research is deeper. It holds the copper vessel and the potli bags, the aluminium lake and its NMR evidence, the pleats under the liquor, and a crack simulation that obeys the cited scaling.

## The craft's own story

1. **A white the printers make last.** The GI application gives white as the base colour and delicate florals as the motifs (`6d513a7e`). The white is not the cloth's own:
   - harda turns the scoured cloth creamish yellow (`4de37203`);
   - the alizarin bath over-dyes the ground to an off-white or yellow tinge that dulls the print (`997943d7`, `0db7cb78`);
   - tapai, sun bleaching on a river bed sprinkled with cow dung and water (`3e760c08`), whitens the ground again through "the interaction of alkali (of cow dung) and thermal heat (sun ray)" (`8554c29f`).

   The GI calls tapai the most typical part of Sanganeri production, unique to it (`1683035f`). This is Sanganer's signature fact, its counterpart to Ajrakh's vat moment.
2. **One bath, two colours.** Two mordants are printed:
   - *syahi*, iron fermented with jaggery (`37a66d9a`), which goes black at once on harda's tannin, so the outline block carries it and the next printer can register the filler (`7f178718`, `74729582`);
   - *begar*, alum, transparent until a pinch of *geru* red ochre is added to show where it went (`aec30ec0`).

   One alizarin bath in a copper *tonbri* over a wood fire, the dye tied in *potli* bags (`40cb8eb2`) and steadied with *dhawai* flowers (`a207a83e`), gives red on alum and black on iron (`0b36a8d4`).
3. **Blue, yellow and green after the white.** Dabu, a mud resist of kali mitti, lime, wheat and gum (`729e31e1`, `d69ff912`), is printed and dusted with sawdust (`25c1cb11`). The cloth goes into an indigo vat kept alive with indigo, lime and jaggery (`edfe93ea`), folded like sari pleats that the dyer opens under the liquor (`b26fd5c7`). The first dip is pale sky blue (`28fcd8a6`). Turmeric and pomegranate rind are rubbed on by five people (`e8fd65b4`) and fixed with alum in a copper vessel (`2743f258`). Yellow over blue makes green (`c433c075`), as on a V&A Sanganer cotton of about 1850 (`a7007cbb`).
4. **The block.** Kharadis turn blocks of shisham, gurjan, mango, teak and ardu (`e56fb467`). They carve them in six named steps (`2b3a1000`) with steel chisels (`3b1160f1`). A design has an outline block (*rekh*), a second outline (*chirai*) and a filler (*datai*), with as many blocks as colours (`76c52386`). A design may have 10 colours or more, with a pan for each (`95eded92`). The printer strikes on a padded table (`e66eee6b`), charging the block from a tray pad of jute and cotton (`49ce1601`). The field team photographed 8 blocks and the tray, its frame, a brush and a scraper on an inch grid.
5. **The GI's cloth.** Wooden hand blocks and no other device (`791528fb`). Repetitive designs of buti, buta or jhar (`cb45edae`). Over a hundred traditional designs (`a8f0525c`). The print shows equally vividly on the underside (`c6348c1c`). The work belongs to the Chhipa community (`5c9867b9`).
6. **Flowers from elsewhere.** Watt lists the iris, the imperial pendant lily, the rose and the polyanthus, flowers "not likely to have been seen" by Rajputana's printers (`82676991`). Impart adds the tulip and the narcissus, "not grown in the area" (`147a6e11`), and the cabbage rose through the East India Company trade (`12e50d75`). The offset rows of floral motifs go back to Mughal court designs (`190f6711`).
7. **One river, five names.** The Imperial Gazetteer's Aman-i-Shah, whose waters were "held to possess some peculiar properties favourable to the dyeing process" (`d8e46253`, `d6f80df0`). The Dravyavati, once perennial with a dozen dams, which the 1981 downpour broke and which became the Amanishah nala (`1e2f1cb1`, `dce4cb54`). The Saraswati of Incredible India and of Jain and Hada (`9c6878c6`, `5d839663`). The Dhoondh of Impart (`4e582670`). The nallahs whose water gives the cloth "amazing shine" (`dbb52bb2`).
8. **The river in court.** Effluent from the units reaches the Amanishah Nallah (`83b3965f`) and percolates into groundwater: eleven samples polluted, iron in almost all (`7443d6e6`). A PIL was filed in 1994 (`7132809e`). Three different splits of the treatment plant's cost were recorded:
   - 40:30:30 in the GI application (`6b4ef494`);
   - 25:25:50 in the High Court's 2003 order (`ebfcfab0`);
   - 25:25:50 the other way round in the association's 2015 position (`24059c23`).

   The units refused to move 42 km to Chitroli (`b6ed4310`). The High Court held to its closure order in 2015 (`00ae1bfc`).
9. **Arrivals.** The printers arrived from Gujarat and Kathiawar (`416d915f`, `83e3c82e`), from Malwa (`478df306`, a hypothesis), and from Andhra and Gujarat at Sawai Jai Singh's invitation (`345de1ff`). Block carvers came from Farrukhabad in the 1970s (`5be8238b`). Khatri screen printers came from Mirpur and Sind around 1960 (`14e54404`).
10. **Market and imitation.** Watt (1903) called Sanganer "the very metropolis" of calico printing (`89bf2531`), yet found "dilapidated hovels" (`75259b4f`) and designs imitated at "a tithe of the old prices" (`0238afb7`). The same complaint returns in 1908 (`ebc6fc75`), in the GI application (`3cfb1c11`) and in 2025 (`3cfb1c11`). Half the artisans surveyed knew of the GI, and 96.9% did not use it to sell (`afe409cc`). None wanted their children to follow them (`872da988`).

### The page checklist's three lists

- **Mechanisms:**
  - tannin taken up by cellulose (`aa19437e`, `10de71ed`);
  - iron with tannin giving black, Fe(II) to Fe(III) (`b4425a40`);
  - alizarin with aluminium as a lake (`d82d1fca`, `c4727f5f`, `f2da8e02`);
  - one dye on two mordants (`0b36a8d4`);
  - the unmordanted stain bleached away by sun and alkali (`8554c29f`, `0b6fedc6`);
  - a mechanical clay resist cracking as it dries (`756e697b`, `4ba8fd46`);
  - indigo reduced and re-oxidised (`fd1b84c3`, `42ef95b8`);
  - a fugitive yellow post-mordanted (`2187c6ff`);
  - yellow overprinted on blue for green (`c433c075`);
  - paste viscosity against wicking (`81b254f7`, `1730da23`);
  - iron-catalysed degradation of cellulose (`3a88c78f`);
  - today's acid and nitrite fixing (`35da3bc4`).
- **Ambiguous terms, each glossed where it first appears:**
  - begar, also beggar or "begar paste";
  - syahi, also syahee;
  - harda, harde or myrobalan;
  - tapai, sun bleaching;
  - dabu, also dhabu or dhabu datai;
  - chhapai or chapai;
  - rangai, neel rangai, fitkari rangai and ghan ki rangai;
  - tonbri or tamda, the copper vessel, on a bhatti;
  - potli;
  - Chhipa, Chippa or Cheepa;
  - buti, buta, jhal or jhar, bel, jaal and bhant;
  - Aman-i-Shah, Amanishah, Dravyavati, Saraswati and Dhoondh;
  - "natural" and "chemical" print.
- **Signature fact:** the white ground is made last, by sun and cow dung's alkali on the river bed, after one alizarin bath has made red on alum and black on iron (`1683035f`, `8554c29f`, `0b36a8d4`).

## The chapters and their order

The order follows Sanganer's own logic. First what the cloth must be, by the GI. Then the instrument that makes it (the block), the sequence, and the chemistry of its colours. Then the place whose water and sun made it, and the same water's ruin. Then history, the market and the law, and last the people. Ajrakh's order is not copied: Sanganer gets a chapter for the block, because the field team photographed blocks and tools, and a chapter for its river in court.

| # | Chapter (rail name) | What the reader must come away with | Figures |
|---|---|---|---|
| 1 | The answer (Answer) | Red and black from one bath; the white comes last, from the sun | 1 |
| 2 | The cloth (The cloth) | What the GI says a Sanganeri print is, its motif words at true size, and flowers from elsewhere | 6 |
| 3 | The block (Block) | How blocks are made, measured, registered and struck | 6 |
| 4 | How it is made (Making) | Thirteen stages on one length of cloth, and where the days go | 5 |
| 5 | The chemistry (Chemistry) | Why each colour holds, and why each wash and bleach is done | 17 |
| 6 | Why Sanganer (Why Sanganer) | Water, sun and ground, measured | 9 |
| 7 | The river and the courts (River and courts) | How the printers' water became effluent, and who was ordered to pay | 7 |
| 8 | History and trade (History) | How old it is, who came, who praised and who imitated | 6 |
| 9 | Market and GI (Market and GI) | The registration, its users, its reach and the price of hands | 8 |
| 10 | What if (What if) | One step changed at a time, on one cloth | 6 |
| 11 | People and voices (People) | Who does each job, and what they say | 4 |
| 12 | Kin crafts (Kin crafts) | Jaipur's printers side by side | 2 |
| 13 | Reading tools (Reading) | The site's own tools | 8 |
| 14 | Field photographs (Field) | The Jaipur kit as photographed in June 2026 | 1 |
| 15 | Sources (Sources) | Where the sources differ, every source, the credits | 3 |
| | **All** | | **89** |

Of the 89, 11 are the site's own reading and source tools; 78 are bespoke. 12 of the bespoke figures are conditional on research (marked (cond.)).

---

## 1. The answer

The masthead and one figure. The chapter's three sentences answer "What makes a Sanganeri print?" from `6d513a7e`, `0b36a8d4` and `1683035f`.

**Plate P1, masthead.** The strongest picture of the cloth itself, white ground with a syahi-begar floral, from any open source. The candidates and their order are in "Pictures, slot by slot", P1: a CC0 museum cotton from Sanganer, a new field photograph of a finished cloth, Flickr's "on the drying rack, sanganer" (CC BY 2.0), and last `field-accef08b70a2`, two blocks. The last would be cropped off the grid from its focal box and captioned "Two carved printing blocks, photographed in Jaipur in June 2026".

The masthead label gives the name in English, plus Devanagari only when a reviewed source gives it (**G63**). It also carries the GI line (application 147, `f3957ca7`) and the place (`8fcaa43f`).

### Fig. 1. The white comes last

- **Shows:** one length of cotton passing through six cited states.
  1. Scoured white (`d21611f7`).
  2. Harda creamish yellow (`4de37203`).
  3. Syahi outlines black at once, begar invisible but for its pinch of geru (`74729582`, `aec30ec0`).
  4. Out of the alizarin bath: red where begar was, black where syahi was, the ground over-dyed off-white or yellow (`0b36a8d4`, `997943d7`).
  5. Tapai on the river bed, sprinkled with cow dung and water as it dries; the ground whitens while red and black hold (`3e760c08`, `8554c29f`).
  6. Dhulai, finished (`dd75e869`).
- **Rests on:** the facts above, with `1683035f` for "most typical". The specimen colours of states 4 and 5 need records quoting their colour (**E1–E3**).
- **Form:** a hand-drawn player on canvas. One syahi-begar buti (a flower from a cited Sanganer motif class, `a8f0525c`) lies on a woven-cotton texture filling the column. A low sun travels across the top in state 5. Under it the ground's tint recedes from the edges inward, in irregular wet-and-dry patches where the cow-dung water was sprinkled. The red and black never change. A six-step rail runs below, with local terms in italic: *safai*, *harda*, *chhapai*, *rangai*, *tapai*, *dhulai*.
- **Reader:** it plays once in view and loops, with one Pause. Pressing a step jumps to it. Each step's caption is a cited sentence. Under either reduced-motion switch, six stills sit side by side as a ribbon (two rows of three at 360 px), each captioned.
- **360 / paper:** at 360 the cloth fills the width, 4:3, with the rail scrolling inside itself. On paper, the six stills print as a strip with their captions.
- **Photos:** none. The cloth is drawn so that every colour is a cited material.
- **Why this form:** Sanganer's signature is a colour that comes back. Only one cloth seen changing, with the ground fading back while red and black stay, shows that the white is made last and that the bleaching spares the mordanted colours. A swatch pair shows two states. This shows the passage.

---

## 2. The cloth

What the GI says a Sanganeri print is, the printer's words for its motifs at their real sizes, and where its flowers came from.

### Fig. 2. Seven clauses, one cloth

- **Shows:** the GI application's definition, clause by clause, on one cloth:
  1. white base (`6d513a7e`);
  2. delicate floral motifs (`6d513a7e`);
  3. wooden hand blocks and no other device (`791528fb`);
  4. repetitive buti, buta or jhar (`cb45edae`);
  5. printed equally vividly on the underside (`c6348c1c`);
  6. tapai, the typical step (`1683035f`);
  7. by the Chhipa community (`5c9867b9`).
- **Form:** an annotated specimen in SVG: a hanging length of drawn cloth with seven numbered leader lines. Pressing clause 5 turns the cloth over with a CSS 3D flip to show its back. Pressing clause 3 shows a block's silhouette over its impression.
- **Reader:** the clauses are a toolbar of seven toggles. Pressing one highlights its region on the cloth (a 2 px ink-1 outline, never a colour fill) and opens its quoted words. At rest, every leader line is drawn.
- **360 / paper:** the cloth sits above, with the clauses as a numbered list below that are pressable and linked. On paper: the specimen, numbered callouts and the list.
- **Why this form:** the GI is a legal definition a buyer must recognise on a real cloth. Tying each clause to where it shows teaches recognition, which a fact table cannot.

### Fig. 3. Printed through: why the back is as vivid as the face

- **Shows:** the print shows equally on the underside (`c6348c1c`). Jain and Hada credit the blocks' perfect impression for it (`c6348c1c`, second quote). The mordant paste penetrates the fibre while the cloth ages for at least 3 to 4 days, and longer is better (`718e86c0`, `82c80046`). The cloth was the fine mulmul (`866fa179`).
- **Form:** three.js. A square of drawn cloth turns in the reader's hand, face and back. A section lens zooms into three warp and weft threads, where the paste is drawn on the surface on day 0 and through the yarn by day 4. The drawing shows no measured depth: the depth comes from the cited "penetrates into the fibre structure" alone.
- **Reader:** drag to turn. A day slider has only the cited marks: day 0, "3 to 4 days", and "longer is better". It stays still under reduced motion.
- **360 / paper:** a 1:1 canvas, with the lens below the cloth. On paper: the face, the back and the section at day 4.
- **Rests on (more):** a measured penetration or a cross-section micrograph of a mordant-printed mulmul would let the lens show a real profile (**G21**, optional).
- **Why this form:** "equally vivid on the underside" is a claim about two faces and the thickness between them. Only a turnable cloth with a section shows both.

### Fig. 4. Buti, buta, jhal, bel at their real size

- **Shows:** the Chhipa's four words for motifs, as small motif, big motif, bunch and border (`369762cb`), drawn to cited sizes:
  - buta not bigger than 3 by 5 inches (`a5e16a06`);
  - bel 2 to 4 inches wide (`a99d9d8d`);
  - Watt's sprays 2 to 3 inches (`d28399ed`);
  - a buti very small, up to 20 to a block (`41ead7a7`);
  - jaal, "not very popular", drawn faint (`a99d9d8d`).

  Over 400 bhants (`2c1a173d`) and over 100 traditional designs (`a8f0525c`) appear as a count line.
- **Form:** an SVG specimen sheet in true inches, using CSS physical units when printed, with an inch and centimetre ruler along two edges. Each motif is an outline in syahi black, made from a field-photographed block where one fits (Fig. 8) and otherwise from the cited class.
- **Reader:** an inch or cm toggle, and a "Show at true size" note for screens. Pressing a word reads its cited definition.
- **360 / paper:** a single column with a 4-inch ruler. On paper, it prints at 100% and every motif is its real size.
- **Why this form:** "delicate" is a size. Drawn at true size, a reader holds a buta's 3 by 5 inches against a hand. A list of words cannot do that.

### Fig. 5. Offset rows: how one buta covers a cloth

- **Shows:** sprays repeated at fixed distances, usually diagonally, with no border (`d28399ed`). Orderly offset rows from Mughal court designs (`190f6711`). The Jaipur buti printed at carefully measured intervals from a small square block (`e1f5c8bf`). Designs necessarily repetitive (`cb45edae`).
- **Form:** a pattern generator in SVG and d3. One block, taken from field photograph `field-2e7dd5aa0221` (traced), tiles a length of cloth. Two layouts are allowed:
  - straight rows;
  - offset rows, Sanganer's per the V&A.

  A strike counter counts the impressions needed to cover the length shown.
- **Reader:** choose the layout and drag the spacing. The counter counts strikes on the drawn length. A sari's length is to research (**G22**). Until it is held, the counter covers one metre only: a counting number, not a claim about a sari.
- **360 / paper:** the cloth fills the column, with the controls below. On paper: both layouts, side by side.
- **Why this form:** the diagonal appears only when rows are offset. Letting the reader offset them shows why "offset" and "diagonal" in two sources are one rule.

### Fig. 6. Flowers the printers never saw (cond.)

- **Shows:** the flowers named in Sanganer's motifs, each against its native range, with a thread to Sanganer:
  - iris, imperial pendant lily, rose and polyanthus (Watt, `82676991`);
  - tulip and narcissus (Impart, `147a6e11`);
  - the cabbage rose by way of East India Company trade (`12e50d75`).

  Mughal imagery gave the butas their slant (`6cc9d7b9`).
- **Rests on:** the facts above. The native ranges (POWO or GBIF) and the accepted botanical names are to research (**G40**, **G41**), and which species "imperial pendant lily" and "polyanthus" mean is a source question (**G42**).
- **Form:** a world map on Natural Earth land (`--map-land-foreign`), with India under the Survey of India outline. Each flower is a small line-drawn botanical plate. Its range is a stippled area in `--chart-series` and its thread to Sanganer an arc. Sanganer is the terracotta place mark. The map base must reach beyond India, which the team has to confirm (**G90**).
- **Reader:** press a flower to light its range, draw its thread and open its cited sentence and source. A ranked list beside the map gives the flowers by distance from Sanganer to their nearest native range: a value read from POWO's ranges, never typed.
- **360 / paper:** cards, each with a mini range map, stacked. On paper: the world map with every range hatched and a key.
- **If the research fails:** a herbarium sheet of the six flowers with the sources' words only, and no map.
- **Why this form:** the fact is distance. These flowers came from elsewhere, and only a map shows how far.

### Fig. 7. Who wore which Sanganeri

- **Shows:**
  - syahi-begar black and red on white for safa turbans and angochha shawls (`e78e8373`);
  - red on white or yellow for temple dupattas and shawls (`b1d89b38`);
  - the mali chunnari with one large red circle, and the mina chaddar with small red flower-shaped dots on a dark ground (`cad3b747`);
  - florals on white or soft grounds for the Jaipur court (`6cc9d7b9`);
  - today's saris, ghagharas, salwar suits and furnishings (`0d7aec01`).
- **Form:** an SVG wardrobe of six garment silhouettes in line, each printed with the pattern its source describes and nothing more. Pressing one shows its sentence and source.
- **360 / paper:** a two-by-three grid, then one per row below 360. On paper: the grid with captions.
- **Why this form:** style follows the wearer: the turban, the temple, the veil, the court. A garment shows the use, where a swatch would show only the pattern.

---

## 3. The block

The instrument of the craft. Of the 31 field photographs, 14 are of blocks and tools on a measuring grid.

### Fig. 8. Eight blocks, measured

- **Shows:** the field team's blocks at true relative scale, each with its measured length, breadth and height.
- **Rests on:** the measurements read from the photographs' A3 one-inch grid, or the Field Repository's measurement records, to research (**G01**, **G02**). Their link to Sanganer is a fact to record (**G03**).
- **Form:** a specimen drawer in SVG. Each block is traced from its photograph as a silhouette, set on one inch grid at true relative size, and labelled with its dimensions. Pressing a block opens its photograph in the Lightbox, cropped to the subject.
- **Photos:** `field-7c1e6ed1d558`, `field-2e7dd5aa0221`, `field-0068408f434d`, `field-103c8307e8b6`, `field-a46b3a740c81` and `field-54246650ded2`. The masthead's two blocks appear here as traced outlines only, so that no picture repeats.
- **360 / paper:** two columns of silhouettes with a shared scale bar. On paper, it prints at 1:2 with its scale bar.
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
- **Reader:** a six-step rail. Pressing a step runs its cut once, and reduced motion shows the end state. Each step gives its local term, its English and its quote.
- **Pictures:** P5: a Commons photograph of a master carver at work (CC BY-SA 4.0), with `field-3ab41fb6c745` (three blocks on the grid, showing depth) as the second plate.
- **360 / paper:** the block at 4:3 with the rail below. On paper: six small axonometric stills.
- **Why this form:** carving takes material away in depth, and *chilai* only makes sense in three dimensions where block meets block. A 3D block shows both.

### Fig. 10. Five woods for a block (cond.)

- **Shows:** the five woods of `e56fb467` and the seasoned teak of `e29ffee7`, by air-dry density.
- **Rests on:** densities from the Global Wood Density Database (Zanne et al., CC0) (**G50**), and botanical names for each wood from a source naming them for blocks (**G43**). The figure states density only. Whether density matters to carving, and why, needs its own source (**G44**).
- **Form:** an SVG balance. Five equal end-grain cubes hang from a beam at the heights their densities give, and each is labelled with its local name, botanical name and density in kg/m³.
- **360 / paper:** five cubes in a row, with values beneath. On paper: the same.
- **If the research fails:** a row of five named wood cubes, with no values.
- **Why this form:** density is felt as weight. A balance makes the same-size cubes hang differently, which a bar of numbers would not.

### Fig. 11. Rekh, chirai, datai: one flower in three blocks

- **Shows:** a design uses an outline block (*rekh*), a second outline if needed (*chirai*) and a filler (*datai*), with as many blocks as colours (`76c52386`). The ferrous mordant goes with the outline block because it shows black at once, so another printer can place the filler with begar (`74729582`). A design may have 10 colours or more, each with its own pan (`95eded92`).
- **Form:** three.js exploded stack. Three carved layers float apart above the cloth, each with its paste: syahi for *rekh*, begar for *datai*. They then fall in register into one flower. A registration guide shows the outline already black before the filler lands.
- **Reader:** drag to separate or close the layers. Pressing a layer shows its block, its pan and its sentence. Reduced motion shows the stack separated, with a "Close" button showing it closed.
- **360 / paper:** the stack at 1:1, with the layer names below. On paper: exploded and closed stills, side by side.
- **Why this form:** registration is invisible in the finished cloth. An exploded stack shows that the flower is three impressions, and why the black one comes first.

### Fig. 12. The tray and the strike

- **Shows:**
  - The colour container holds a frame and layers of jute and cotton fabric that spread the colour and make a pad (`49ce1601`).
  - The printer charges the block from the pad and strikes firmly (`a0bde835`).
  - He prints on a low bench padded with several layers of heavy cloth, which needs great skill to press evenly (`e66eee6b`). Its quote must be added (**G04**).
  - Sanganer printers press with the fist on the back of the handle (`b2870436`). Its quote must be added (**G04**).
- **Rests on (more):** the tray's and frame's dimensions from the field photographs (**G01**). What the brush and scraper are used for (**G05**).
- **Form:** an SVG cutaway through tray, frame, jute and cotton layers and paste, drawn to the measured size. Next to it, a section through the printing table's pad. A "Charge and strike" control lowers the block into the pad, where paste wells up into the relief, then onto the cloth, where the pad yields under the fist.
- **Reader:** press "Charge" and then "Strike". Each runs once, and reduced motion shows the end states.
- **Photos:** `field-76cac8b09843` (the plastic tray), `field-dcf7b2ff626c` and `field-3faacc397d8e` (the slat frame, from above and side-on), `field-f38fa7b7a041` (brush) and `field-44f9101266e5` (scraper), as a row of small plates under the cutaway, each cropped to its subject.
- **360 / paper:** the cutaway full width, then the table section, then the plates two to a row. On paper: both sections and the plates.
- **Why this form:** the pad's work happens inside a tray and under a cloth, where no photograph reaches. A section shows it.

### Fig. 13. A line that stays a line

- **Shows:**
  - A well-thickened paste keeps crisp edges (`c9d61925`). Thinned, it spreads into haloes (`53b936f9`, a hypothesis to re-source, **G06**).
  - High viscosity slows capillary wicking along yarns (`81b254f7`). Low viscosity spreads and flushes (`5077ed85`).
  - Sharpness and retained white ground depend on paste viscosity (`efb477c8`).
  - Guar gum pastes above 0.5% are pseudoplastic, which favours printing (`1730da23`).
  - The trade calls a print "natural" when guar gum thickens it (`4ca4088b`).
- **Form:** a canvas simulation. A printed line sits on a drawn plain weave, and liquid wicks along warp and weft over the seconds after the strike. A thickness control has two cited states, "thinned" and "well-thickened", with the 0.5% guar threshold marked as the only number.
- **Reader:** choose a state and strike. The line spreads or holds. Reduced motion shows the end state of each.
- **360 / paper:** a square canvas with two buttons. On paper: the two end states, side by side.
- **Why this form:** wicking is a process in time along threads. A simulation over the weave shows where a halo comes from, which a before and after only asserts.

---

## 4. How it is made

### Fig. 14. The long cloth: thirteen stages on one length

- **Shows:** block carving, then the GI's twelve steps in order, each with its local term, what is done, why, and the colour after:

  | # | Step | Facts |
  |---|---|---|
  | 1 | scouring | `5b2cec22`, `b797c9b0` |
  | 2 | harda and *peela karna* | `bcb661f7`, `d8779b30`, `4de37203` |
  | 3 | *chapai* | `1c5f82bf`, `74729582` |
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

  Places are drawn only as the facts name them. The cloth's colour at each stage is its cited after-colour.
- **Reader:** it scrolls with the prose. A stage rail at the side takes the reader to any stage. It is not motion: the cloth's state is tied to position, and under reduced motion each stage is a still panel.
- **360 / paper:** at 360 the cloth becomes a vertical strip at the left edge beside stacked stage cards, and the strip's colour changes card by card. On paper: thirteen numbered panels.
- **Why this form:** Sanganer's sequence is long, and its ground goes yellow, off-white, white, then blue, yellow and green. A single continuous cloth carried through real places shows that path, and a set of tiles breaks it. It also differs in kind from the rejected stage player, which drew a stage per tile.

### Fig. 15. Calendar of one cloth

- **Shows:** where the days go, with only the cited durations:
  - traditional scouring: overnight in cow dung and water, then wetted and dried 5 to 6 times a day for 3 to 6 days (`d21611f7`);
  - *Hari Sarana*: 3 to 5 days by the weather (`1881264a`, quote to add, **G04**);
  - *sukhai*: at least 3 to 4 days (`82c80046`);
  - yellow set in the dark: at least 3 to 4 days (`be5c6c47`);
  - *dhulai* soak: at least 3 to 4 hours (`33b4d33a`);
  - today's acid and nitrite fix: 20 minutes (`35da3bc4`);
  - syahi: a fortnight in a closed mud pot (`37a66d9a`);
  - dabu: several days of kneading (`a40f2468`);
  - a sari printed by three kaarigars in three days (`50e84b56`).
- **Form:** a Gantt drawn on a broken day axis (minutes, hours, days, a fortnight). Ranges are bars with hatched spans. Waiting (ageing, setting, fermenting) is shown in outline and work in solid. Durations not yet held are researched before the build (**G07**: harda soak, rangai, tapai, the indigo dips). A step without a duration is listed below, never drawn as an empty bar.
- **Reader:** press a bar to read its sentence. Toggle "Then" (the GI and Jain and Hada) or "Now" (Husain 2013).
- **360 / paper:** bars stacked vertically, with the time axis running down. On paper: the same.
- **Why this form:** most of the time is waiting, not printing. A calendar shows that, which a list of numbers hides.

### Fig. 16. The work, as Watt, the GI and Husain describe it

- **Shows:** three dated accounts in parallel lanes:
  - Watt in 1903: print every colour, cover the blocks' patterns with resist, then paint the background by hand with a cloth mop (`08d45b79`); English bleached cotton printed in strips (`d1e6fbcf`);
  - the GI application of 2008: the twelve steps;
  - Husain and colleagues in 2013: turkey oil, a caustic soda slurry, then bleaching powder (`dfb1a1a4`); acid and nitrite fixing (`35da3bc4`); steaming and ironing (`050c9715`).
- **Form:** an SVG three-lane swimlane. Steps that match are joined across lanes by a thin rule, and a step only one source has stands alone.
- **360 / paper:** the lanes become three tabs, a SegmentedChoice of three, with the matching steps flagged. On paper: three columns.
- **Why this form:** the process changed between sources. Aligned lanes show what changed and what lasted.

### Fig. 17. Five people for yellow

- **Shows:** four people hold the cloth at its corners while a fifth dips a loose-woven woollen cloth in turmeric and pomegranate-rind dye and rubs it over the cloth (`e8fd65b4`). The cloth then goes into a copper vessel of diluted alum for a few minutes only, or the dabu comes off (`2743f258`, `be5c6c47`), and is stored folded in the dark for 3 to 4 days (`0c67eab6`).
- **Form:** a top-down SVG choreography: four figures at the corners and the fifth's sponge tracing a path. Then the alum vessel with a minute dial, which shows "a few minutes" as words because no number is cited, and the dark store.
- **Reader:** it plays once in view with Pause. Reduced motion draws the sponge's whole path as a dotted line.
- **360 / paper:** the square view full width. On paper: the path drawn.
- **Why this form:** this is a choreography of five bodies around one cloth, and only a plan view shows it.

### Fig. 18. Dabu, by two recipes

- **Shows:** two documented recipes:
  - the GI's: kali mitti, lime (*bidhan*), wheat flour and gum in ratios that vary, every family keeping its own (`729e31e1`), with insect-eaten wheat (`d69ff912`);
  - the Craft Revival Trust's: river-bed silt, a local gum, lime, cane molasses and water, kneaded by stamping for several days (`a40f2468`, `46bb5417`).

  Sawdust is sprinkled to absorb water and add layers of resist (`25c1cb11`). Dabu is used only for indigo patterns and gives no sharp definition (`756e697b`).
- **Form:** an SVG section of a dabu print on cloth: cloth, crust and sawdust. Beside it, two recipe columns of ingredient jars with each ingredient's job where a source states it. Sources differ, marked in madder hatch, on molasses against wheat.
- **Photos:** `field-0971612355f4`, a steel bowl and ladle with a grey paste, once identified as dabu (**G05**). Until then it goes to the gallery.
- **360 / paper:** the section, then the two recipes stacked. On paper: the same.
- **Why this form:** a resist is layers, and a section shows them. Two columns show the sources' difference without settling it.

---

## 5. The chemistry

Why each colour holds and why each wash and bleach is done. This is Sanganer's own variant of the Textiles family's flagship ("two mordants, one bath, then the vat", `.claude/skills/kalavigyan-interactives/references/flagships.md`), built from Sanganer's facts alone.

### Fig. 19. Black at once: iron meets tannin

- **Shows:**
  - Harda's tannic acid attracts the mordants (`c7d060e8`).
  - Syahi on harda-treated cloth develops a deep black (`7f178718`), at once, so it goes with the outline block (`74729582`).
  - Iron joins tannic acid as ferrous tannate, and oxygen in the air turns Fe(II) to Fe(III), the darker ferric tannate (`b4425a40`, quotes to add, **G04**).
  - Hydrolysable tannins adsorb on cellulose and complex metal ions (`aa19437e`).
  - Harda's tannins are gallotannins, ellagitannins and chebulic acids (`ee4ecf65`, `12d287e0`).
- **Form:** a split figure. On the left, a macro canvas: a syahi line meets harda-cream cloth and darkens as it is drawn. On the right, three.js: a galloyl unit takes an iron ion between its neighbouring hydroxyls, and the ion's key changes from Fe(II) to Fe(III) as O₂ arrives. Atoms use the molecule kit's tokens. Tannic acid's formula appears as the source gives it, "often given as C₇₆H₅₂O₄₆, though it is a mixture" (`97a35822`), with its quote to add.
- **Reader:** a three-step rail: "Print", "Air", "Black". Drag to turn the molecule, which stays still under the pointer and under reduced motion.
- **Pictures:** P8 (section "Pictures, slot by slot").
- **360 / paper:** the macro view on top and the molecule below. On paper: the three steps as stills, with the molecule at its rest angle.
- **Why this form:** this reaction explains a workshop habit (outline first). Pairing what the printer sees with what the iron does links the two scales.

### Fig. 20. The fortnight pot: making syahi

- **Shows:** horseshoe iron and jaggery in cold water, in a closed mud pot, for a fortnight (`37a66d9a`). Syahi is "a fermented solution of iron and fermenting agent molasses (jaggery, gur) and gum" (`37a66d9a`). Rusted horseshoe nails (`1c5f82bf`). Jaggery is up to 50% sucrose (`6a8af4f7`, quote to add). The products are iron(II) salts of fermentation acids (`2dfc7294`, `1c14a62d`).
- **Rests on (more):** which acids form, the pH, and how much iron dissolves over the fortnight (**G08**). Until held, the pot shows day 0 and "a fortnight" only, with no curve between them.
- **Form:** an SVG cutaway of a sealed mud pot inside a 14-day dial. Inputs go in on day 0, and the liquor changes only between the two cited states. Sucrose, the acids once researched and Fe²⁺ wait in a key.
- **360 / paper:** the dial around the pot, full width. On paper: day 0 and day 14.
- **Why this form:** a fortnight is the slowest chemistry in the workshop. A dial makes the time a thing you see.

### Fig. 21. Invisible alum, a pinch of geru

- **Shows:** begar is alum (`aec30ec0`). The alum paste is "otherwise transparent", so "a pinch of Geru red ochre" is mixed in "to bring out colour" (`aec30ec0`, Gaatha). Geru is an ochre whose red is hematite (`fb309445`, quote to add).
- **Form:** a swatch pair with one toggle, "geru in the paste". Off: the block's impression on harda-cream cloth shows only as a damp sheen. On: a faint red-ochre print shows where the alum went (`--dye-red-ochre`). "After the bath" turns both red.
- **360 / paper:** two framed swatches side by side. On paper: both states.
- **Why this form:** a small trick of visibility. A toggle shows exactly what the pinch adds.

### Fig. 22. One bath, two colours (the lab)

- **Shows:** Sanganer's rangai.
  - Begar and syahi are printed (`1c5f82bf`, `7d469d47`) and aged at least 3 to 4 days (`82c80046`), then washed in running water (`2ce815e3`).
  - The cloth goes into a large copper *tonbri* heated by wood fire, the alizarin tied in small cloth *potli* bags (`40cb8eb2`), dhawai flowers boiled with it against patches (`a207a83e`).
  - Out of it come red on alum and black on iron (`0b36a8d4`, `b8c767ef`), with a weak stain elsewhere (`c6241627`, to re-source, **G06**).
  - The GI's reason: "the dye reacts with two mordants at two different locations on the same print giving two different shades" (`8021a8c8`).
- **Form:** a lab the reader works, in SVG and canvas.
  1. **Print:** the reader taps *rekh* (syahi) and *datai* (begar with geru) onto a harda-cream buti outline. Syahi goes black at once and begar shows faint ochre.
  2. **Age and wash:** "3 to 4 days", then running water.
  3. **Dye:** the copper tonbri on its bhatti, with potli bags and dhawai flowers. Red appears where begar went and black where syahi went, and the ground is tinged.
  4. **Tapai:** a link to Fig. 1's sun step.

  A molecular inset opens Fig. 23.
- **Reader:** the result follows the reader's own printing, so a misregistered filler shows red outside the black line. That is the consequence `74729582` gives as the reason the outline goes first, and the caption says so.
- **360 / paper:** each step is a full-width panel with 44 px targets; dragging becomes "tap a petal". On paper: the four steps on a cloth printed to the GI's pattern.
- **Why this form:** this is the flagship mechanism, learned by doing it: one bath gives two colours only where the reader printed.

### Fig. 23. Alizarin locks onto aluminium

- **Shows:**
  - Alizarin is C₁₄H₈O₄ (`a0ddd4f9`). Aluminium sulphate is Al₂(SO₄)₃ (`0b9f7bcc`, `a334d52f`); potash alum is potassium aluminium sulphate (`4eeb1774`).
  - Alizarin forms six-member chelate rings with aluminium (`c4727f5f`).
  - The red lake holds alizarin, aluminium and calcium (`d82d1fca`).
  - ²⁷Al solid-state NMR shows aluminium in six-fold coordination, with a signal at −5 ppm in Turkey red (`f2da8e02`, Wertz 2017).
- **Form:**
  - **three.js:** the reader brings alizarin's neighbouring hydroxyl and carbonyl to an Al³⁺ and the ring closes. A calcium ion sits in the lake as the source names it. No coordinates are drawn beyond what the sources state; an exact lake model is to research (**G09**).
  - **Spectrum inset:** an SVG ²⁷Al axis in ppm with the −5 ppm sixfold peak marked. A digitised trace from Wertz's figure is to research (**G09**). Until then, the tick and the quote.
- **360 / paper:** molecule above, spectrum below. On paper: both at rest.
- **Why this form:** coordination is geometry, and geometry needs three dimensions. The spectrum ties the picture to a measurement.

### Fig. 24. Three red roots (cond.)

- **Shows:**
  - The GI names madder (*Rubia tinctoria*, *Rubia manjista* in the scan) holding alizarin and purpurin, and says synthetic alizarine is used now (`1bfffa58`, `bf2a22d2`).
  - Its dye table lists *Oldenlandia umbellata* (Indian madar) and *Morinda citrifolia* (al) (`309ad924`, `ebe0cb7f`).
  - Indian Rubiaceae reds differ from dyer's madder (`f9616dca`, `15461899`).
  - Which plant dyed a given historic red "cannot be inferred" (`bb61b103`).
- **Rests on (more):** each plant's anthraquinones (**G45**) and accepted names (**G43**).
- **Form:** a herbarium sheet of the three roots in SVG line drawing. Each has a fingerprint strip of the anthraquinones it holds, once researched.
- **Pictures:** P9.
- **If the research fails:** the herbarium with the GI's words only.
- **Why this form:** a herbarium names plants as botanists do. The fingerprint carries the chemistry they differ by.

### Fig. 25. A flower in the red bath: dhawai

- **Shows:** "Alizarine and dhawai ka phool... are mixed in specific ratios in water... to get required reddish hue" (`bcec349f`, `a207a83e`). "A local flower is boiled along with alizarin to avoid patches and staining" (`a207a83e`).
- **Rests on (more):** the accepted name *Woodfordia fruticosa* (**G43**). Its ellagic and gallic acid, by HPTLC (Aher 2021) (**G46**). A source on why it evens the bath (**G46**); without it, the figure states the GI's words and explains nothing beyond them.
- **Form:** the flower's plate beside a swatch pair, "patches and staining" against "the required reddish hue", drawn only as the GI's words describe them.
- **Pictures:** P10.
- **Why this form:** no reader would guess a flower steadies a dye bath. The plate shows the flower and the pair shows its job.

### Fig. 26. How the sun whitens: the chemistry of tapai

- **Shows:**
  - The alkali of cow dung and the heat of the sun bleach the over-dyed ground (`8554c29f`, `11e5687f`).
  - In light bleaching, a chromophore absorbs light and becomes a reactive peroxide or free radical that oxidises it (`0b6fedc6`) to colourless products (`26fe818b`). These are paper studies, and the caption says so.
  - Laying in the sun between cleanings bleaches by oxidation (`81ca3445`, `e618526a`).
  - Ample sunlight was a fixed constraint of Indian chintz that Europe could not meet (`3d0ab9ce`). A reconstruction used sun lamps instead (`7fb52529`).
  - Unmordanted dye is weakly held, while complexed dye stays (`e21e8809`, to re-source, **G06**).
- **Rests on (more):** this is the heart of Sanganer's science, and three things are to research:
  - why the photo-oxidation spares the aluminium and iron complexes and clears the loose stain (**G10**);
  - what in cow dung acts, as historic "dunging" in calico printing used it (**G11**);
  - how many days tapai takes, and in which months (**G07**, **G12**).
- **Form:** an SVG sun dial over a river bed. The sun's arc for a chosen month is computed from Sanganer's coordinates (**G30**), and its insolation comes from NASA POWER (**G31**). A magnifier opens onto the fibre: an aluminium–alizarin lake beside loose alizarin on bare cellulose. Light arrives; the loose molecules fade to colourless fragments, drawn as broken outlines and never as a typed structure, while the lake holds.
- **Reader:** choose a month, press "Sprinkle", then "Sun". The ground lightens only while it is wet and lit, as the GI's repeated sprinkling implies. That is marked Inferred until **G11** gives a source.
- **360 / paper:** the dial, then the magnifier. On paper: rest states.
- **Why this form:** tapai is Sanganer's signature, and its cause is light. The sun must be drawn, with the molecule it spares.

### Fig. 27. Pleated into the tank

- **Shows:**
  - The cloth is "folded neatly like saree pleats and lowered gently into the indigo tank", and the dyer opens each pleat under the liquid, because "any air trapped in the folds or pleats will give patchy dyeing" (`b26fd5c7`).
  - The vat is kept alive with indigo, lime and jaggery (`edfe93ea`). Indigo, C₁₆H₁₀N₂O₂, is reduced to soluble leuco-indigo (`fd1b84c3`, `50e31a09`), which the air oxidises back (`42ef95b8`, `7d40a328`).
  - The first dip is pale sky blue, and dips are repeated for darker blue (`28fcd8a6`).
  - Synthetic indigo granules are now used (`16be2c98`), and dithionite has replaced fermentation in places (`493134d8`, quote to add).
- **Form:** three.js cloth physics in a pit tank, shown in section, in five steps:
  1. lower the pleats;
  2. air pockets show as pale bubbles in the folds;
  3. the dyer's hand opens each pleat and the pockets leave;
  4. lift and air;
  5. dip again, deepening through `--dip-1` to `--dip-4`. The first dip's "pale sky blue" needs its record (**E4**).
- **Reader:** a five-step rail and a "Leave the pleats closed" switch, which shows patchy bands where air stayed. Each step is a still under reduced motion.
- **360 / paper:** the tank at 3:4, rail below. On paper: five stills.
- **Why this form:** the pleat is Sanganer's own detail, and air trapped in a fold is three-dimensional. The shared Ajrakh dip player cannot show it.

### Fig. 28. Dabu cracks, indigo veins

- **Shows:**
  - Dabu is a mechanical resist (`04a70247`). The dried crust develops fine cracks as the cloth is handled (`3d999c32`), and dye seeps only through the cracks (`a9e548af`, `d7c75b11`, `f76db589`), leaving pale ground with coloured veins (`7986f646`, to re-source, **G06**).
  - From desiccation physics: below a critical cracking thickness a film dries without cracking, and crack spacing is of the order of the film thickness (`4ba8fd46`); thicker layers crack fewer and wider (`3144eee5`).
  - Batik's wax cracks the same way (`b2369b0d`).
- **Form:** a canvas desiccation simulation (a spring network), tuned only so that spacing scales with thickness and no cracks form below the critical value. No thickness in mm is drawn unless a source gives dabu's (**G13**). Then a dip, with dye entering along cracks only, and a wash, leaving the pale motif with blue veins.
- **Reader:** a thickness control ("thin", "critical", "thick"), then "Handle the cloth" (runs once), "Dip" and "Wash".
- **360 / paper:** square canvas. On paper: three thickness end states after the wash.
- **Why this form:** the veins emerge from cracking physics. A simulation that obeys the cited scaling shows why thick dabu gives bold veins and thin dabu none.

### Fig. 29. Green is two colours

- **Shows:** to turn the cloth green, the indigo-dyed cloth is printed with dabu to keep some blue, then dyed yellow (`c433c075`, `78a468ac`, `8e9a6eed`). A V&A Sanganer cotton of about 1850 has green from indigo and a yellow, "probably turmeric" (`a7007cbb`).
- **Form:** an SVG overprint with three switchable layers: the indigo ground, the dabu mask and the yellow. Where they overlap, the colour is the product of two specimen colours (`--dip-2` and `--dye-turmeric`), never typed. That rule needs the design system's assent (**E5**).
- **360 / paper:** full width, toggles below. On paper: three layers and the result.
- **Why this form:** green has no dye of its own here. Only layers show it is two.

### Fig. 30. Turmeric runs, alum holds

- **Shows:** the yellow from turmeric and pomegranate peel is "very fugitive", so it is post-mordanted with alum, *fitkari* (`2743f258`, `6495241d`, `8fb8b402`), and set in the dark for 3 to 4 days (`2187c6ff`). Curcumin (`cd9ee2cf`). Pomegranate's punicalagin (`afcb6ddf`); its peel holds 28% tannins (`bc0c8803`).
- **Form:** a wash-test strip in SVG. Two yellow swatches, without and with fitkari, go through repeated washes; the first fades and the second holds. There is no numeric scale unless a fastness study of turmeric with alum on cotton is found (**G14**).
- **Pictures:** P11.
- **360 / paper:** two swatches across, washes downward. On paper: the same.
- **Why this form:** fastness is what survives washing, and a strip of washes is the test.

### Fig. 31. Why the black eats the cloth

- **Shows:**
  - Iron-tannate-dyed cotton measured pH 4.08 against 6.85 undyed (`f31a93bc`). Model iron-tannate textiles measured pH 2.65 to 3.91 against 5.36 to 7.46 undyed (`97aeba1b`).
  - The dyed cotton lost tensile strength faster in ageing (`73559ae5`). The causes are acid hydrolysis and iron-catalysed oxidation (`6bd8955f`, `3a88c78f`, `21e41a43`).
  - Black areas of old textiles go first (`7de5eb3a`, `fc171f10`). The Met's 13th to 14th century Indian fragment lost fibre under its iron acetate and myrobalan (`a0bf1103`, `cf336d35`).
- **Form:** an SVG pH ruler from 2 to 8 with the four cited ranges as bars in two series (dyed and undyed). Below it, the Met fragment.
- **Pictures:** P12.
- **360 / paper:** ruler at full width, fragment below. On paper: the same.
- **Why this form:** "acidic" means a place on the pH scale. The ruler shows how far the black moves the cloth, and the fragment shows what that does over centuries.

### Fig. 32. Natural or chemical: the gum decides

- **Shows:** the trade calls a print natural when guar gum thickens the paste and chemical when synthetic gum is used, "though the dye is chemical either way" (`4ca4088b`). 95% of the area's dyes are synthetic (`cc912cde`). Natural dyes are used only for specific orders (`690a9cf7`). Synthetic alizarine and indigo granules (`1bfffa58`, `16be2c98`).
- **Form:** a label decoder: a two-by-two matrix of paste jars, gum (guar or synthetic) against dye (natural or chemical). The trade's label on each jar follows the gum only, so three of the four labels contradict their dye. A 95% band below shows the share of synthetic dyes.
- **360 / paper:** a two-by-two grid. On paper: the same.
- **Why this form:** the fact is a naming rule. A matrix exposes it at a glance.

### Fig. 33. Today's fix: acid, nitrite, twenty minutes

- **Shows:** indigo and rapid dyes are fixed by 20 minutes in dilute sulfuric or hydrochloric acid with sodium nitrite, mostly sulfuric for its low cost (`35da3bc4`). Sodium nitrite is NaNO₂ (`04aa2b0f`). Bleaching uses turkey oil and bleaching powder (`dfb1a1a4`). The cloth is steamed in boilers and ironed (`050c9715`, quote to add).
- **Form:** material cards for sulfuric acid, hydrochloric acid, sodium nitrite, caustic soda and bleaching powder, each with its formula, PubChem CID and GHS hazard statements from `lookup` (**G15**), linked by a flow line to the minutes. Madder marks the real hazards.
- **360 / paper:** cards stacked, flow on the left edge. On paper: the cards.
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
- **Form:** a cabinet of drawers. Each drawer gives the local name, the botanical name as the GI states it (accepted names from **G43**), a swatch only where a specimen record exists, and its picture. Opening a drawer draws the plant in line.
- **Pictures:** P13.
- **360 / paper:** one drawer a row, each one tap to open. On paper: all open.
- **Why this form:** the GI's dye list is literally a set of materials. A cabinet keeps ten plants legible on a phone and puts the photographed materials in their drawers.

### Fig. 35. Fourteen plants by grams and minutes (cond.)

- **Shows:** the Hindi natural-dye table photographed in the field (`field-cb505496e3b9`). Each row gives a plant part, its grams per litre and its boiling time: harsingar, kusum and kesula flowers, mehndi leaves and seeds, harda, pomegranate rind, onion skin, tea leaves, majuphal, katha and others.
- **Rests on:** nothing yet. The document must be identified, supplied as a source and its rows proposed as facts (**G16**). Devanagari names may appear only as that source prints them.
- **Form:** a scatter of grams per litre against minutes, each plant a line glyph, with the sheet beside it as a plate. Pressing a glyph highlights its row.
- **If the research fails:** the sheet stays in the gallery as a document photograph.
- **Why this form:** a recipe table holds two quantities per plant, and a scatter shows which dyes are slow and which strong.

---

## 6. Why Sanganer

Water, sun and ground, measured where data exists. District values come from the site's own Jaipur data (`/api/map/districts/102`); none is typed in.

**Chapter opener:** P14.

### Fig. 36. One river, five names

- **Shows:** the names the sources give Sanganer's water, each pinned where its source puts it, with its date:
  - **Aman-i-Shah:** Imperial Gazetteer, Sanganer "on the Aman-i-Shah river, 7 miles south of Jaipur city" (`d8e46253`), whose waters were "held to possess some peculiar properties favourable to the dyeing process" (`d6f80df0`, held as a hypothesis).
  - **Dravyavati:** perennial, with a dozen dams (`1e2f1cb1`); it receives storm water from Sanganer (`a2d1ae34`); the "Draviyawati river (Amanisha Nulla)" of the 2015 Times of India (`00ae1bfc`).
  - **Amanishah nallah:** Husain 2013 (`83b3965f`), and India Water Portal's artisan: "Washing the fabric in the water from the nallahs here gives it amazing shine" (`dbb52bb2`).
  - **Saraswati:** Incredible India (`9c6878c6`), Jain and Hada (`5d839663`).
  - **Dhoondh:** Impart (`4e582670`).
- **Rests on (more):** which channel each name means, and where the Dravyavati meets the Dhund (**G32**). The reaches come from HydroRIVERS, held in the district data's region story; names come only from sources.
- **Form:** a map on the site's base with the Survey of India outline, zoomed to Jaipur and Sanganer, channels drawn from HydroRIVERS. Each name is a label placed where its source places it, with a dated card. Where two sources name one channel differently, both labels are kept, divided by a madder "differ" rule.
- **Reader:** a five-card rail, one card per name, in date order. Pressing a card places its label and quote. Reduced motion shows all five at once.
- **360 / paper:** map square, cards below, labels in screen pixels (decision 0239). On paper: all five with dates.
- **Why this form:** the naming is the story. The gazetteer's river of good dyeing water became an environmental paper's nala. Only a map that pins each name and date shows it is one water seen five ways.

### Fig. 37. The city reaches Sanganer (cond.)

- **Shows:**
  - Sanganer, "once considered as outskirts, now it is a part of Jaipur" (`98b0cac4`).
  - Its distance from Jaipur, three ways: 7 miles south (`d8e46253`), 15 km south-west (`98b0cac4`), 16 km (`43ff8191`).
  - The GI's area: mainly Sanganer town and nearby villages (`8fcaa43f`).
- **Rests on (more):** JRC GHSL built-up surfaces for 1975, 1990, 2000, 2014 and 2020 (CC BY 4.0) (**G33**). The Wikidata coordinates of Sanganer and Jaipur, for a measured distance (**G30**).
- **Form:** a map on the site's base. Built-up Jaipur grows across five epochs until it meets Sanganer. The three cited distances are three rulers from the city, with the measured distance a fourth, labelled as computed.
- **Reader:** an epoch slider, or play in view with Pause. Press a ruler for its source.
- **If the research fails:** the rulers only.
- **360 / paper:** square map, slider below. On paper: 1975 and 2020 side by side.
- **Why this form:** "now part of the city" is a change in land over time, which only a map with epochs shows. The rulers show why three sources give three distances.

### Fig. 38. From the ghat to the sea (cond.)

- **Shows:**
  - Untreated wastewater reaches the Amanishah Nallah through small watercourses (`83b3965f`).
  - Storm water and sewage enter the Dravyavati through named nallahs (`a2d1ae34`).
  - Heavy metals fall downstream as they accumulate in soil and crops (`88dfd03c`, quote to add).
  - Downstream, the water follows HydroRIVERS main river 41067217, held in the district data, through the districts of Ajmer, Jaipur, Tonk and Sawai Madhopur, then down the Chambal, Yamuna and Ganga to Murshidabad.
- **Rests on (more):** the names of the rivers on that route and their confluences, from India-WRIS or CGWB (**G32**). Distances are computed from HydroRIVERS lengths and labelled as computed.
- **Form:** a river story on the site's base, zooming from the Sanganer ghat to the Bay of Bengal by its reaches. A single drop follows the water, each confluence is a card, and a distance counter runs along the route.
- **Reader:** play in view with Pause, or step reach by reach. Reduced motion shows the whole route with numbered cards.
- **If the research fails:** the reaches without names, to the first sourced confluence.
- **360 / paper:** a tall map, cards below. On paper: the whole route, numbered.
- **Why this form:** the effluent does not stop at Sanganer. Following the water to the sea shows how far a dye bath's waste can travel, which a local map hides.

### Fig. 39. The printer's year

- **Shows:**
  - Jaipur district's monthly rain, CHIRPS 3.0 normals for 1981 to 2025: January 6.7, February 6.4, March 5.8, April 3.8, May 19.5, June 57.0, July 211.2, August 234.2, September 101.7, October 14.1, November 3.4 and December 1.7 mm. The June to September share is 0.91.
  - Monthly mean temperature, CHELSA 1981 to 2010: from 14.5 °C in January to 33.4 °C in May.
  - The work the sources tie to season:
    - workshops slow in the monsoon (`38754ede`);
    - drying takes "an entire day or longer" in the monsoon against a few hours in summer (`232c57cd`);
    - damp risks colours bleeding (`1779f4b9`);
    - Hari Sarana takes 3 to 5 days by the weather (`1881264a`).

    These come from a brand's blog and D'Source, graded as such; a stronger source is to research (**G12**).
  - The annual mean, three ways: 565 mm for 1977 to 2006 (`d6ed51dc`), over 625 mm (`7c4dfb61`), and CHIRPS 665 mm for 1981 to 2025.
- **Form:** a radial year in SVG, a clock of twelve months:
  - rain as wedges, in `--series-rain`;
  - temperature as a ring line, in `--series-heat`;
  - the workshop notes as marks on the rim;
  - three dashed rings in the centre for the three annual means, each labelled with its source.
- **Reader:** press a month for its values and work notes. "All 12 months" opens the table.
- **360 / paper:** the clock fills the width, details below. On paper: the clock with every value labelled.
- **Why this form:** printers live by a calendar that turns. A clock reads as the year they plan by, with July and August, the wettest months, opposite the dry ones.
- **Note:** this replaces the shared Jaipur climograph on this page. Whether Bagru, Dabu and Blue Pottery take it too is the lead's decision.

### Fig. 40. Forty-five years of rain, wetter by 57 mm a decade

- **Shows:** CHIRPS 3.0 annual rain over Jaipur district, 1981 to 2025:
  - mean 665 mm;
  - Theil–Sen trend +57.4 mm a decade, p 0.01;
  - coefficient of variation 0.29;
  - driest 252 mm in 2002, wettest 1,153 mm in 2024;
  - each year's 10th to 90th percentile band.

  Lettered events: a, 1981, the "historic torrential downpour" (`dce4cb54`); b, 1994, the PIL (`7132809e`); c, 2003, the cost order (`ebfcfab0`); d, 2015, the closure order upheld (`00ae1bfc`).
- **Form:** a chart-kit bar chart with the trend over a ground halo, the band, labelled extremes and the event letters.
- **Honesty note:** the 1981 annual total (674 mm) is not extreme. A downpour is a day's event, so the letter marks the year only. CHIRPS daily values for the event would add an inset (**G34**).
- **360 / paper:** 45 thin bars, axis every 10 years. On paper: the same.
- **Why this form:** the finding is a trend in a noisy series. Bars with a robust trend and a band are the honest form, and the letters place the river story in its years.

### Fig. 41. Warmer by a tenth of a degree a decade

- **Shows:** GHCN-CAMS annual mean air temperature over Jaipur district, 1981 to 2025: mean 25.61 °C, Theil–Sen +0.10 °C a decade, p 0.04, warmest 26.54 °C in 2009, coolest 24.30 °C in 1997.
- **Form:** warming stripes on the `--heat` ramp (area fills, as the ramp requires), with the trend as a line over them and its value labelled.
- **360 / paper:** 45 stripes. "All 45 years" opens the table.
- **Why this form:** stripes are read at a glance, and the small trend shows honestly against the swing between years.

### Fig. 42. Sun for tapai (cond.)

- **Shows:** at Sanganer, by month: NASA POWER all-sky insolation (kWh/m²/day), UV, and the sunshine hours of the IMD Jaipur (Sanganer) normals if obtainable (**G31**). Tapai's need for sun (`1683035f`, `3d0ab9ce`).
- **Form:** twelve sun discs, each disc's area proportional to its month's insolation, each with a cloud ring. The months tapai is done in, once sourced (**G12**), carry a terracotta tick.
- **If the research fails:** dropped, and Fig. 26 uses solar geometry only.
- **Why this form:** sun is the material of tapai. Disc areas compare months as amounts of light.

### Fig. 43. The ground under Sanganer (cond.)

- **Shows:**
  - Alwar series quartzite hills of the Mesoproterozoic North Delhi Fold Belt (`5f6bef1a`).
  - Quaternary alluvium up to 100 m thick, from silt and fine sand to coarse sand and gravel near the hills (`f4adf4df`).
  - Sanganer's sandy soil is highly porous, so pooled wastewater reaches groundwater (`8330ae6c`).
  - Groundwater ions come from feldspar, mica and iron oxides (`547136f7`), and salts accumulate where evaporation is high (`22aba05b`).
  - Dabu's clay is river-bed silt (`46bb5417`).
  - District elevation: 391 m mean, 273 m minimum, 789 m maximum (Copernicus DEM, district data).

  The Frommen facts' quotes are to add (**G04**).
- **Rests on (more):** an elevation profile from Copernicus DEM (**G35**), depth to water from CGWB (**G36**), and SoilGrids texture by depth (held: the SOIL facet, 120 values).
- **Form:** an SVG cross-section drawn to scale horizontally, with a labelled vertical exaggeration. Hills give way to thickening alluvium, with the water table from CGWB. A pool and a well sit at Sanganer, with percolation arrows (`8330ae6c`). Beside it, a soil core: SoilGrids sand, silt and clay by depth on the `--earth` ramp.
- **If the research fails:** a labelled schematic section, marked as such.
- **360 / paper:** the section scrolls inside its frame, never the page. The core sits below. On paper: both.
- **Why this form:** porosity and depth explain why effluent reaches the wells. Only a section shows the ground between a pool and a well.

### Fig. 44. Why here, claim by claim

- **Shows:** the reasons the sources give, each with its grade and the measurement that could test it:
  - "abundant water... drying in the open sun" (`edfd7fe9`);
  - water, soil, sun, humid air and flowers (`5d839663`);
  - washers who settled for the flowing river (`32daad3b`);
  - the nallah's "amazing shine" (`dbb52bb2`);
  - the Gazetteer's "peculiar properties" (`d6f80df0`);
  - the Saraswati's radiance (`9c6878c6`).

  The tests are water chemistry (**G37**), sun (Fig. 42) and climate (Fig. 39).
- **Form:** a typographic SVG ledger. Each row gives a claim, its source, its A to D grade, and its link to the measuring figure or "not measured". Inferred links are marked.
- **360 / paper:** rows stack. On paper: the same.
- **Why this form:** the claims are many and mostly untested. A ledger separates belief from measurement without settling it.

---

## 7. The river and the courts

**Chapter opener:** P15.

### Fig. 45. A river with a dozen dams, then a nallah (cond.)

- **Shows:**
  - The Amanishah nullah was once the perennial Dravyavati, with a dozen dams serving irrigation (`1e2f1cb1`).
  - "All the dams were washed away in the historic torrential downpour of 1981". The land mafia then grabbed "virtually the entire bed", and "the river simply disappeared", leaving a nala of sewage, garbage and effluent (`dce4cb54`).
  - Inflows come in by named nallahs (`a2d1ae34`).
- **Rests on (more):** the dams' locations, the rejuvenation project and its channel (**G38**), and JRC Global Surface Water occurrence since 1984 (CC BY 4.0) (**G39**).
- **Form:** a dated map sequence on the site's base in five cards:
  1. the perennial river, with its dams once located;
  2. 1981, the dams gone;
  3. the bed built over, shown by lost surface water;
  4. the nala and its inflows;
  5. the rejuvenation channel.
- **Reader:** step the cards or play them in view, with Pause.
- **If the research fails:** cards 1, 2 and 4 without dam points, marked "as the Asian Age describes".
- **360 / paper:** map square, cards below. On paper: five small maps.
- **Why this form:** the loss happened in places and years. A sequence of one map makes the disappearance visible.

### Fig. 46. What the wash water carries (cond.)

- **Shows:** wastewater at pH 6.8 to 7.3, because salt and caustic slurry offset the acids (`049cada8`). High sodium, chloride and sulfate, and remarkable copper, chromium and iron (`0b575757`). In groundwater, copper and chromium in some sources and iron in almost all (`7443d6e6`).
- **Rests on (more):** the measured concentrations from Husain et al.'s tables, and the BIS 10500 and irrigation limits (**G17**).
- **Form:** a strip of periodic-table cells for Na, Cl, S (as sulfate), Fe, Cu and Cr, with pH as a gauge. Each cell draws the measured range against its limit, with a madder edge where the limit is exceeded.
- **If the research fails:** the cells carry the source's words ("high", "remarkable") without bars.
- **Why this form:** the contaminants are elements. Reading them where chemists read them, each against its own limit, shows severity element by element.

### Fig. 47. Eleven wells (cond.)

- **Shows:** eleven groundwater samples from Sanganer, polluted by percolation, with iron in almost all and copper and chromium in some (`7443d6e6`, `1c6e8a3c`).
- **Rests on (more):** the sample localities and values (**G17**).
- **Form:** a map at Sanganer's scale with paper-disc markers, each carrying Fe, Cu and Cr marks filled where detected, and a ranked list beside it.
- **If the research fails:** dropped; Fig. 46 carries the words.
- **Why this form:** percolation is local, and wells on a map show it lies around the units.

### Fig. 48. Twelve dyes from the market (cond.)

- **Shows:**
  - Twelve dyes bought at random in the Sanganer market were tested in 2007 with the Ames test (TA100). Eleven were mutagenic; only Red 12 B was not (`107d9237`).
  - Black and parrot green were strongest, at 4,000 to 20,000 induced revertants per 100 μl (`beb91b32`).
  - The dyes were not purified (`993af524`). Workers are exposed with no control (`63fbb4c9`).

  `3ec568cd` is not used: the state file marks it for retraction. The quotes for these facts are to add (**G04**).
- **Rests on (more):** each dye's name and revertant count from the paper's table (**G18**).
- **Form:** twelve plain paper sachets, named as the paper names them, drawn without colour (a dye's colour would need a specimen record). Under each, its count on a log axis, with the non-mutagenic one set apart.
- **If the research fails:** the sachets with the cited totals only.
- **Why this form:** these were anonymous market packets. Drawing them as packets with their results is what a worker would hold.

### Fig. 49. Who pays for clean water: three splits

- **Shows:** three recorded shares of the common effluent treatment plant:
  - the High Court, 2003: Centre 25, State 25, the association 50 (`ebfcfab0`);
  - the GI application, filed 2008: Centre 40, State 30, producers 30 (`6b4ef494`);
  - the association, 2015: association 25, State 25, Centre 50 (`24059c23`).

  Also the 2014 clearance and the May 2015 order to cut power and water (`b1474966`, quote to add).
- **Form:** three 100% bars on one axis in date order, the same three parties in the same order and colour across bars, with a thin connector following each party's share.
- **Reader:** press a party to highlight its share across the dates.
- **360 / paper:** horizontal bars stacked. On paper: labelled.
- **Why this form:** the dispute is about shares of one whole, and they reversed. Three bars side by side make that visible at once.

### Fig. 50. Thirty years in court

- **Shows:**
  - 1994: the PIL (`7132809e`).
  - 2003: the sub-committee's 8 clusters, 473 units and about 2 lakh artisans (`d84c25f4`), and the cost order (`ebfcfab0`).
  - 7 March 2004: the deadline to move, and the units' refusal to go 42 km to Chitroli (`b6ed4310`).
  - 2008: the GI application's plant (`6b4ef494`).
  - 2014: the clearance (`b1474966`).
  - May 2015: the power and water order (`b1474966`) and the closure order upheld (`00ae1bfc`).

  What followed after 2015 is to research (**G19**).
- **Form:** an SVG docket with four lanes (court, government, units, river) and a dated card per event. An inset map shows Sanganer to Chitroli with a 42 km ring, once Chitroli is located (**G20**).
- **360 / paper:** one dated list with actor tags. On paper: the four lanes.
- **Why this form:** four actors over thirty years. Lanes show who acted when, and how slowly.

### Fig. 51. One unit's effluent, at body scale

- **Shows:** small units generate 1 to 2 cubic metres of effluent a day, treated mainly for suspended solids and pH (`75a2ae54`, quote to add). There were 315 units in 2008 (`c160124e`).
- **Form:** an isometric SVG of one-cubic-metre and two-cubic-metre cubes of water beside a person's silhouette, with no height value, and 315 small unit marks beside them. No total is stated; one would be an inference, marked Inferred if shown.
- **Why this form:** a cubic metre means nothing until it stands beside a person.

---

## 8. History and trade

**Chapter opener:** P16.

### Fig. 52. How old is Sanganeri? Ten answers on one ruler

- **Shows:**
  - The town was founded in the early 16th century by Sangaji (`29f98c7e`); this is the town, not the printing.
  - "Almost 500 years" (NABARD) and "500 years" (reports and newspapers) (`953fc8dc`).
  - The late 16th and early 17th century, with the Chippa migration (`83e3c82e`).
  - The 16th to 17th centuries, and well established by 1800 (`a9fe7b82`, quote to add).
  - Known for bleached and dyed cottons before the 17th century (`00225116`).
  - The mid-17th century upheavals in Gujarat (`416d915f`, hypothesis).
  - "At least two hundred and fifty years" in 2000 (`92442492`).
  - "More than 300 years" in 2008 (`2e2a87ab`).
  - The 18th century, under Sawai Jai Singh (`345de1ff`, `b922a545`, `f39ae401`; `a3a3cb7c` hypothesis).
  - Records begin in the early 18th century, with none before and no East India Company mention (`fb3c5d43`); the 1703 and 1727 papers (`94222d75`).
- **Form:** an SVG ruler from 1500 to 2010. Each claim is a bar from the start it states to the year it was published. A claim counted back from its publication year ("300 years" in 2008) is drawn as such and marked Inferred. The 1703 record is a solid tick, and the overlap of spans is hatched in madder.
- **Reader:** press a bar for its quote and source.
- **360 / paper:** the ruler runs vertically, years downward. On paper: the same.
- **Why this form:** each claim is a span with a different start. A ruler shows where they overlap and where the first dated record stands.

### Fig. 53. Who brought the printers

- **Shows:** each source's account of who came, from where and when:
  - from Gujarat's Kathiawar in the mid-17th century (`416d915f`, hypothesis);
  - Chippa artisans from Gujarat to Bagru, Sanganer and Jahota (`83e3c82e`);
  - from Gujarat and Malwa at Sawai Jai Singh's invitation (`b922a545`, `f39ae401`);
  - Malwa's fineness, Sironj's especially (`478df306`, hypothesis);
  - from Andhra and Gujarat (`345de1ff`);
  - block carvers from Farrukhabad in the 1970s, with 52 carving units counted in 2008 (`5be8238b`);
  - Khatri screen printers from Mirpur and Sind around 1960 (`14e54404`).
- **Rests on (more):** coordinates of Kathiawar, Sironj, Farrukhabad and Mirpur from Wikidata, and which Mirpur the source means (**G30**, **G69**).
- **Form:** arcs drawn to Sanganer on the site's base with the Survey of India outline. Each arc carries its date band and source grade; hypotheses are dashed. Arcs from outside India stop at the outline's edge and are labelled.
- **Reader:** press an arc, or play the arcs by date with Pause.
- **360 / paper:** map square, a list of arcs below. On paper: all arcs, numbered.
- **Why this form:** arrival is a direction and a distance. Only a map carries both, and it keeps every claim visible without choosing between them.

### Fig. 54. The dated record, printed as a length of cloth

- **Shows:**
  - 1703 and 1727 papers (`94222d75`).
  - The late 17th century cabbage rose (`12e50d75`).
  - 1796, the "Colours of Sanganer" (`49683734`).
  - About 1850, the V&A pieces (`a7007cbb`), shown at the Great Exhibition in 1851 (`c324bac7`).
  - 1903, Watt (`89bf2531`, `75259b4f`).
  - 1908, the Gazetteer (`ebc6fc75`).
  - The mid-20th century near halt and the 1970s revival (`46c10d73`, `14aac0f8`).
  - About 1960, screen printing (`14e54404`).
  - 1994, the PIL (`7132809e`).
  - 1997, UNIDO (`d5f26ed5`, quote to add).
  - 2003, the orders (`ebfcfab0`, `d84c25f4`).
  - 2008, the GI application (`f3957ca7`).
  - 2009, the journal (`a0d05271`).
  - 2009 or 2010, the certificate (`1fac1254`, `a0d05271`).
  - 2012, the export share (`3fe51ba1`).
  - 2015, the courts (`00ae1bfc`).
  - 2025, the surveys (`afe409cc`).
  - 2028, validity (`7f7a257f`).
- **Form:** a vertical SVG timeline drawn as one long printed cloth, with each event a buti stamped at its year and scale breaks marked as torn selvedges.
- **Reader:** scroll. Pressing a buti opens its sentence.
- **360 / paper:** natural at 360. On paper: the full length over pages.
- **Why this form:** the cloth is Sanganer's own image of repetition in time, and a vertical length suits the phone. It differs in kind from the rejected generic timeline.

### Fig. 55. Watt, 1903: the metropolis and the hovels

- **Shows:**
  - "The very metropolis of the calico-printing craft of India" (`89bf2531`).
  - "A number of dilapidated hovels, occupied by a few poorly paid calico-printers" (`75259b4f`).
  - Designs "stolen and imitated", prints "at a tithe of the old prices" (`0238afb7`).
  - English bleached cotton printed in strips (`d1e6fbcf`).
  - Grounds and sprays (`d28399ed`), flowers (`82676991`), the order of work (`08d45b79`).
- **Form:** a facsimile of the catalogue's Sanganer pages (Watt and Brown 1903, public domain, archive.org item `cu31924010093056`, lines 9612 to 9677), with each quoted passage highlighted and linked to the figure that draws it.
- **Pictures:** P17.
- **360 / paper:** the page at full width, zoomable, with highlights listed below. On paper: the page and its highlights.
- **Why this form:** the paradox is in one man's two sentences a page apart. A facsimile shows a primary source as it was printed.

### Fig. 56. A cloth from the Great Exhibition

- **Shows:** the V&A's Sanganer cottons of about 1850:
  - indigo and madder, with green from indigo and a yellow "probably turmeric" (`a7007cbb`);
  - praised for their "flat" decoration in 1851 (`c324bac7`);
  - offset rows from Mughal court designs (`190f6711`);
  - Sanganer as a centre serving the Jaipur court (`159f09f1`, `c5976d04`);
  - teak blocks still used in 2008 (`e29ffee7`).
- **Form:** an annotated reading of the object, with leader lines from each colour to its dye and from the rows to their source.
- **Pictures:** P18.
- **360 / paper:** the reading above, notes below. On paper: the same.
- **Why this form:** a real object anchors the history, and annotations teach a reader how to look.

### Fig. 57. Screen arrives

- **Shows:** about 150 block print units employing about 3,000 families, beside some 300 screen units, "the main source of the pollution", in 2003 (`0cb467cc`). Screen printing came about 1960 with Khatri migrants (`14e54404`), cheaper and faster (`379beae9`, quote to add). Fake screen-printed "Sanganeri" is sold across India (`3cfb1c11`).
- **Form:** an isotype: block marks against screen-frame marks, at one mark per ten units, with a families row beneath.
- **360 / paper:** two rows. On paper: the same.
- **Why this form:** the counts are of discrete things, and an isotype makes two to one countable.

---

## 9. Market and the GI

**Chapter opener:** P19.

### Fig. 58. The GI record

- **Shows:**
  - Application 147 by the Calico Printers Cooperative Society, filed 2 December 2008, classes 24 and 25 (`f3957ca7`).
  - Goods: handicraft. Area: Rajasthan (`9a05cc61`). Production mainly in Sanganer town and nearby villages (`8fcaa43f`).
  - An independent five-member inspection team, and the society's engraved stamp on every piece (`edd5abde`, quote to add).
  - The authorised users' rights, and infringement (`f0607872`, `a5bce676`, quotes to add).
- **Form:** a registry card in the specimen-label style, with the society's stamp drawn only if a source shows it (**G67**).
- **Why this form:** a GI is a record. A card that reads like one, with the stamp the society promised, carries its authority.

### Fig. 59. The GI's clock

- **Shows:**
  - Filed 2 December 2008.
  - The journal, number 30, available 16 September 2009 (`a0d05271`).
  - The certificate: number 119 dated 19 March 2010 (`a0d05271`), against a certificate of registration dated 19 March 2009 in the registry's own document list (`1fac1254`). 2009 is also given by Kathju and Kashyap and by NABARD (`2c3bd266`); 2010 by Impart, by Jain and Hada (`bd270b59`) and by Wikipedia (`35f72942`).
  - Valid to 1 December 2028, with renewal papers dated 2018, 2019 and 2022 (`7f7a257f`).
- **Form:** an SVG ring running 2008 to 2028, with today marked. The two certificate dates are hatched in madder as sources that differ.
- **360 / paper:** the ring full width, dates listed below. On paper: the same.
- **Why this form:** a registration that renews is a cycle. A ring shows where it stands today and when it lapses. A straight timeline would lose the renewal.

### Fig. 60. 253 authorised users (cond.)

- **Shows:** the registry lists 253 authorised-user entries, not all marked registered (`54ec485d`).
- **Rests on (more):** each entry's status, locality and date from the registry (**G23**).
- **Form:** a waffle of 253 cells, filled by status, grouped by locality and ordered by date if dates exist.
- **If the research fails:** the 253 cells with the cited total only.
- **Why this form:** a count of named users is a whole, and a waffle shows its parts.

### Fig. 61. Half had heard of the GI

- **Shows:** in a 2025 study, half the Sanganer artisans surveyed knew of the GI, and 96.9% did not use it as a marketing tool, against 94% in Bagru (`afe409cc`).
- **Rests on (more):** the sample sizes (**G24**).
- **Form:** two grids of people, one per survey question, drawn at the sample size once known; until then, 100-person grids labelled as percentages.
- **Why this form:** these are people answering. A grid of people says it better than a bar.

### Fig. 62. Sanganer's share of India's block-print exports

- **Shows:** ₹100 crore of a ₹690 crore national export, "almost 15%", in 2012 (`3fe51ba1`).
- **Form:** a drawn bolt of cloth 690 units long, of which 100 are printed.
- **Why this form:** a share of a whole, drawn as cloth, the commodity itself.

### Fig. 63. A sari in person-days

- **Shows:** a standard cotton sari took three kaarigars working 9 AM to 6 PM for three days, ₹9,000 in labour, ₹1,000 per artisan a day (`50e84b56`, quote to add). Artisans mostly work 6 hours a day, 6 to 7 days a week, printing 2 to 3 fabrics a day (`75f68d29`, quote to add). They agreed they were not adequately paid (`872da988`).
- **Form:** a drawn sari laid out as a three-by-three grid, each cell a person-day worth ₹1,000.
- **360 / paper:** the sari vertical. On paper: the same.
- **Why this form:** the cost is in hands and days. Drawing them onto the cloth they made connects the two.

### Fig. 64. Counting Sanganer

- **Shows:** counts that measure different things:
  - **units:** 150 block and 300 screen units (2003, `0cb467cc`); 473 units in 8 clusters (2003, `d84c25f4`); 315 units and over twenty exporters (2008, `c160124e`); 52 block-carving units (2008, `5be8238b`);
  - **people:** about 3,000 families (2003); about 2 lakh artisans, directly and indirectly (2003); almost 10,000 employed (2015, `efacf582`, quote to add);
  - **registered users:** 253 (`54ec485d`).
- **Form:** three small multiples (units, people, registered users), each with its own axis and a one-line note on what was counted.
- **Why this form:** the counts differ because they count different things. Separate axes prevent a false comparison.

### Fig. 65. The same complaint, four times

- **Shows:** imitation and cheap copies:
  - Watt, 1903: "a tithe of the old prices" (`0238afb7`);
  - the Gazetteer, 1908: "cheap foreign imitations" (`ebc6fc75`);
  - the GI application: fake screen-printed Sanganeri (`3cfb1c11`);
  - Kathju and Kashyap, 2025: screen and digital prints passed off as genuine (`3cfb1c11`).
- **Form:** one block struck four times along a time axis, each impression carrying its quote.
- **Why this form:** the repetition is the point, and a block struck again and again is the craft's own image of it.

---

## 10. What if

### Fig. 66 to 71. Change one step

- **Shows:** one drawn cloth (Fig. 1's) with five switches. Each switch changes only its cited consequence:
  - **Fig. 67, skip the harda:** harda's tannic acid attracts the mordants (`c7d060e8`), and syahi on harda makes deep black (`7f178718`). The weaker "without" state needs `77229968` and `6a93b391` re-sourced (**G06**); until then the switch shows only what the GI states.
  - **Fig. 68, skip the tapai:** the ground stays off-white or yellow and the print looks dull (`997943d7`, `0db7cb78`).
  - **Fig. 69, leave the cloth in the alum too long:** the dabu comes off (`be5c6c47`).
  - **Fig. 70, leave the pleats closed:** patchy dyeing (`b26fd5c7`).
  - **Fig. 71, thin the paste:** haloes and merged details (`53b936f9`, **G06**), spreading and flushing (`5077ed85`).
- **Form:** Fig. 66 is the lab frame, one cloth at 1:1. Figs. 67 to 71 are its five switches, each a two-state toggle with its sentence. Every combination is drawn by layering only the cited consequences.
- **360 / paper:** cloth on top, switches stacked below. On paper: the cloth as made, then each switch's changed state as a small still.
- **Why this form:** a what-if teaches by contrast, and one cloth with independent switches keeps every contrast on the same object.

---

## 11. People and voices

**Chapter opener:** P20.

### Fig. 72. The hands of a Sanganeri print

- **Shows:** the stations and the people the sources name:
  - kharadis carving (`e56fb467`, `3b1160f1`);
  - printers at the long table, a second printer placing the filler (`88469532`, `74729582`);
  - the dyer at the tonbri (`40cb8eb2`);
  - washerwomen (*dhobis*) at the ghats (`f61cea41`, quote to add);
  - five for yellow (`e8fd65b4`);
  - the beating slab in flowing water (`33b4d33a`);
  - job workers for traders and exporters (`04aa47e5`);
  - Hindu Chhipa printers beside Muslim paper-making families (`d9c65dbf`).
- **Form:** an SVG axonometric of the stations, captioned "a drawing of the stations the sources name, not the plan of one workshop". Pressing a person opens their sentence.
- **360 / paper:** the drawing pans inside its frame, with a list of roles below. On paper: the drawing and the list.
- **Why this form:** roles are places of work. An axonometric shows them together, and who depends on whom.

### Fig. 73. Chhipa: the printers' name

- **Shows:** "Chippa" from *chappa*, "to print" (`7e8a1430`). Followers of the saint Namdev (`c1949b28`). The skill passed from parents and grandparents (`5c9867b9`).
- **Form:** a typographic name plate, with Devanagari only if a reviewed source gives it (**G63**).
- **Why this form:** a name's meaning is words, and a plate gives it standing.

### Fig. 74. In the artisans' words

- **Shows:**
  - India Water Portal's artisan on the nallah's shine (`dbb52bb2`).
  - The Farrukhabad engraver on the fear of closure (`ec1d4bcc`, quote to add).
  - Pramod Kumar on finding "the last remaining family still practising the craft in Sanganer" (`14aac0f8`).
- **Form:** voice cards in quote type, each with speaker, year and source.
- **Why this form:** testimony belongs in the speaker's own words.

### Fig. 75. Would your child print?

- **Shows:** the 2025 study's artisans agreed they were not adequately paid, and none wanted their children to follow them (`872da988`, quotes to add).
- **Rests on (more):** the sample size (**G24**).
- **Form:** a row of the surveyed artisans, each with an empty place beside them where a child would stand.
- **Why this form:** a whole sample answering no is a pattern of absence. Empty places show it, which a 0% bar cannot.

---

## 12. Kin crafts

### Fig. 76. Jaipur's printers side by side

- **Shows:** Sanganer beside Bagru, Dabu Hand Block Printing and Jahota, by material and step:
  - harda;
  - syahi;
  - begar;
  - dabu;
  - indigo;
  - the ground's whitening.

  Each cell cites that craft's own page facts (**G70**). Sanganer is "different from Bagru and Jahota" by its motifs and water (`9c6878c6`). Sanganer's handmade paper families are kin by place (`d9c65dbf`).
- **Form:** a matrix of crafts against materials, each cell a small swatch with its fact.
- **Pictures:** P21.
- **Why this form:** kin crafts differ cell by cell, and a matrix shows exactly where.

### Fig. 77. The same science, named in other monographs

The site's own concept atlas.

---

## 13. Reading tools

Figs. 78 to 85, the site's own:
- every numeral opens a source;
- listen;
- check yourself;
- ask next;
- cite this page;
- the language switch, with Hindi carrying a Devanagari name only if sourced;
- the student version;
- the comic.

The comic is six panels on tapai, made by the team with Gemini or ChatGPT only, if the owner chooses this page for one.

---

## 14. Field photographs

### Fig. 86. The Jaipur kit, June 2026

- **Shows:** the field photographs not placed elsewhere, in a drawer gallery: tools and materials, each captioned by what it shows. Credit: "Photo: Madan Mohan Choudhry (with Karocharla Vamsi, Khatri Ibrahim Isha where listed), via Field Repository".
- **Excluded:**
  - `field-9b050a92b082`, the same scene as `field-e786aec4ffd7`;
  - `field-a595d443d69d`, the same rod as `field-9abe8f980aeb`.
- **Form:** a drawer gallery with the Lightbox: two columns at 360, four from 768.
- **Why this form:** the field set is documentation. A drawer presents it as a specimen collection, not as decoration.

---

## 15. Sources

### Fig. 87. Where the sources differ

- **Shows:** each disagreement as a card quoting both readings, with its source:
  - the GI's year, 2009 or 2010; the registry gives both;
  - the age: 250, 300 or 500 years, against the earliest record of 1703;
  - the distance: 7 miles, 15 km or 16 km;
  - the river's five names;
  - who brought the printers: Gujarat, Malwa or Andhra;
  - the annual rain: 565, over 625 or 665 mm;
  - dabu: wheat or molasses;
  - the treatment plant's shares: 25:25:50, 40:30:30 or 50:25:25;
  - the grounds: white; white, blue or yellow; or yellow, green or blue (`6d513a7e`, `d28399ed`, `efc6d13e`).
- **Form:** a bespoke board of cards, each with madder hatch between its two readings and a link to the figure that draws it.

### Fig. 88. Every source, numbered once

The site's own source list.

### Fig. 89. Pictures and data

The site's own credits.

---

## Pictures, slot by slot

The owner, on 2026-11-28: "Field repository was there to aid, not to be the sole bearer."

Each slot takes the strongest picture from any good open source: museum open-access collections, Wikimedia Commons, Flickr and Openverse under open licences, the GI journal's plates and reports. The 31 field photographs sit beside these, never instead of them.

KalaVigyan accepts only CC0, public domain, PDDL, CC BY and CC BY-SA (`sources.md`). Two of the museums the brief names therefore need permission before their images can be shown:
- the V&A, whose images are licensed for non-commercial use only;
- the British Museum, whose images are CC BY-NC-SA.

Until then their objects are described and cited, not pictured. The Met, Cooper Hewitt (Smithsonian), the Rijksmuseum, LACMA, the Art Institute of Chicago and the Cleveland Museum of Art publish CC0 images and can be used.

| Slot | Candidate, or the search that will find it | Source and licence | Why it is the strongest for the slot |
|---|---|---|---|
| **P1** masthead | (a) A CC0 photograph of a Sanganer cotton: search "Sanganer", then "Jaipur block printed cotton", in the Met Open Access, Cooper Hewitt, Rijksmuseum, LACMA, Art Institute of Chicago and Cleveland collections (**G60**). (b) A new field photograph of a finished syahi-begar cloth, face and back (**G60**). (c) Flickr, nevil zaveri, "on the drying rack, sanganer" (flickr.com/photos/43109416@N00/339988080). (d) `field-accef08b70a2`, two blocks. | (a) museum CC0; (b) Field Repository; (c) CC BY 2.0; (d) Field Repository | The masthead must show the cloth itself, white ground and delicate florals, which is what the GI defines. (a) or (b) does. (c) is the only open photograph found of a Sanganer printing unit, but it shows drying cloth at 500 px on Openverse; Flickr's original must be at least 960 px wide (decision 0209). (d) is the fallback: a true Jaipur block, but not the cloth. |
| **P2** "The cloth" opener | Flickr, nevil zaveri, "flirting around with colours #1, sanganer" (339988068); or a second museum object from the P1 search | CC BY 2.0 or CC0 | Real dyed cloth at Sanganer; a museum object if one exists, since it shows a Sanganeri print rather than drying stock. |
| **P3** Fig. 7 (wardrobe) | CC0 museum images of a safa, a dupatta or a chunnari printed at Sanganer (**G60**) | museum CC0 | The garment form is the fact. A real safa beside the drawn one proves the style. |
| **P4** "The block" opener | Commons, "Printing with Hand Carved Block" (Ketayun Katz, 2608×2000) | CC BY-SA 4.0 | The strike itself, which no field photograph shows. Its sister files are captioned "Anokhi, Jaipur", so the caption says Jaipur unless its location is confirmed as Sanganer (**G64**). |
| **P5** Fig. 9 (carving) | Commons, "Master artist carves a woodblock for textile printing" (Journyes, Anokhi Museum, Jaipur, December 2019), with `field-3ab41fb6c745` as the second plate | CC BY-SA 4.0 and Field Repository | Carving in progress, the subject of the figure. The field photograph adds the block's depth to scale. |
| **P6** Fig. 8 | `field-7c1e6ed1d558`, `-2e7dd5aa0221`, `-0068408f434d`, `-103c8307e8b6`, `-a46b3a740c81`, `-54246650ded2` | Field Repository | The only blocks photographed on a measuring grid, so the only source of their sizes. |
| **P7** Fig. 12 | `field-76cac8b09843`, `-dcf7b2ff626c`, `-3faacc397d8e`, `-f38fa7b7a041`, `-44f9101266e5` | Field Repository | The only photographs of the tray, its frame and the printer's tools, measured. |
| **P8** Fig. 19 | `field-6a480ff324c0` (bag labelled harda powder); Commons, "Haritaki (Terminalia chebula) fruits" (Salil Kumar Mukherjee) | Field Repository; CC BY-SA 4.0 | The workshop's own harda next to the dried fruit it is ground from: material and source together. |
| **P9** Fig. 24 | Flickr, Dinesh Valke, "Majith (Hindi: मजीठ)", *Rubia cordifolia* (16201153472); Commons searches for *Morinda citrifolia* and *Oldenlandia umbellata* roots (**G65**) | CC BY-SA 2.0 | A botanist's photograph of the living plant, with the Hindi name in the photographer's own title, not ours. |
| **P10** Fig. 25 | Commons, "Woodfordia fruticosa flowers" (Vinayaraj); `field-80d3fe04f9ab` once identified as dhawai (**G05**) | CC BY-SA 3.0 and Field Repository | The flower as it grows beside the dried flower as the dyer buys it. |
| **P11** Fig. 30 | Commons, turmeric rhizome and dried pomegranate peel (**G65**); `field-c09774b26473` and `-08ad881cb11d` once identified | CC BY-SA and Field Repository | The two yellow dyestuffs the GI names. |
| **P12** Fig. 31 | The Met, the 13th to 14th century Indian block-printed fragment in Rosenfield's essay (accession to find; Open Access status to check, **G61**) | CC0 if Open Access | The fragment the fact describes, its losses under the iron. |
| **P13** Fig. 34 | `field-e786aec4ffd7`, `-468b2927384e`, `-574d8cd105d8`, `-761b4e7b2ba2`, `-c006db2d7951`; plant photographs per drawer from Commons and Flickr (**G65**) | Field Repository; CC BY-SA | The workshop's own dyestuffs, each beside its living plant. |
| **P14** "Why Sanganer" opener | Flickr, nevil zaveri, "flirting around with colours #3, sanganer" (339988077); better, a photograph of cloth spread on the ground for tapai at Sanganer (search "Sanganer drying", "tapai", "sun bleaching Jaipur"; field request, **G66**) | CC BY 2.0 | Sun and drying are the chapter's argument, and both photographs show them at Sanganer. |
| **P15** "River and courts" opener | Flickr, Rod Waddington, "Dravyavati R., Jaipur" (51682756716, 1024×683) | CC BY-SA 2.0 | The river itself, today. |
| **P16** "History" opener | Public-domain plates of Sanganer prints: Hendley, *Memorials of the Jeypore Exhibition* (1883), and Watt and Brown (1903), both on archive.org (**G66**) | public domain | Historic Sanganer cloths, photographed in their own era. |
| **P17** Fig. 55 | Watt and Brown (1903), archive.org `cu31924010093056`, the Sanganer pages | public domain | The primary text itself. |
| **P18** Fig. 56 | V&A 823-1852 and 823A-1852, only with permission (**G62**); otherwise a CC0 Sanganer cotton of the same period from the P1 search | V&A terms (refused without permission); CC0 | The objects shown in 1851. Without permission, the drawn reading stands alone. |
| **P19** "Market and GI" opener | The GI Journal No. 30 page for application 147, if its licence allows (**G67**); otherwise Flickr "on the drying rack, sanganer" if it is not used at P1 | to check; CC BY 2.0 | The registration as published, or the trade's stock. |
| **P20** "People" opener | None open found. Commission consented portraits from the field team (**G68**); until then, a designed typographic opener (lesson 6), never an unrelated picture | Field Repository | A chapter about people needs their faces, by consent. |
| **P21** Fig. 76 | Commons, "Sari from India, Rajasthan, Bagru, Honolulu Museum of Art 3967.1" | CC0 | Bagru's own cloth, captioned as Bagru, beside Sanganer's in the kin matrix. |
| **P22** Fig. 6 | Public-domain botanical plates of each flower: Besler, *Hortus Eystettensis* (1613), and *Curtis's Botanical Magazine*; public-domain Mughal flower studies (**G41**) | public domain | Plates contemporary with the motifs, which is how the printers' patrons knew these flowers. |

Seen and not used:
- Commons photographs of Sanganer's Jain temples: the right place, but the wrong subject for a craft page.
- Block photographs from Jaisalmer and Pushkar: other places.
- "Botanical Block-work" (Flickr, 500 px): too small.

---

## Ajrakh and Sanganeri, by role

| Role | Kutch Ajrakh (71 figures) | Sanganeri (89 figures) |
|---|---|---|
| Signature moment | Fig. 1, the vat dip player, green to blue | Fig. 1, the tapai player: ground cream, then tinged, then white while red and black hold |
| What the cloth is | Fact table, specimen plate with Dip it again, four-chemistry swatch cards, plate | The GI's seven clauses on one cloth; printed through in 3D; motif words at true size, printable 1:1; the offset-row generator; flowers on a world map; the wardrobe (6) |
| The instrument | One borrowed photograph of a block | A chapter: blocks measured, six cuts in 3D, five woods, rekh–chirai–datai exploded, tray and strike section, paste wicking simulation (6) |
| Process | The stage player, 11 stages | The long cloth through real places; the calendar; three dated accounts; five people for yellow; two dabu recipes (5) |
| Chemistry | 4 reaction players, 2 molecules, a chain, an equation card, a structure diagram, a model explainer, material cards, experts differ, 2 range charts (14) | 17 bespoke: iron–tannin; the fortnight pot; geru; the one-bath lab; the aluminium lake with NMR; three roots; dhawai; tapai photochemistry; pleats in the vat; crack simulation; overprint green; wash test; pH ruler; the gum decoder; hazard cards; the dye cabinet; the recipe scatter |
| Place | 7 maps, rain and heat charts, well depth, distances, tiles, a swatch pair, the ground map (14) | Five river names; the city reaching Sanganer; the ghat to the sea; the printer's year; 45 years of rain; warming stripes; sun discs; the geological section; the claims ledger (9) |
| Water, health and law | Inside "Why Kachchh" (two tile sets) | A chapter: the lost river, element cells, eleven wells, twelve dyes, three cost splits, thirty years in court, effluent at body scale (7) |
| History | A plate and a timeline map | The dating ruler, the migration arcs, the cloth timeline, the Watt facsimile, the 1851 cloth, the isotype (6) |
| Market and GI | A two-bar chart, the GI label card, the GI timeline (3) | The GI record, the GI clock, 253 users, the awareness grid, the export bolt, the sari in person-days, the three counts, the four impressions (8) |
| What if | A lab, 3 toggles, 2 charts (6) | A lab and 5 switches on one cloth (6) |
| People | A dot chart, a plate, a voice (2 figures) | The axonometric of hands, the name plate, voices, the empty places (4) |
| Kin | Related crafts, concept atlas, coda (3) | The Jaipur matrix and the concept atlas (2) |
| Reading | 9 | 8 |
| Media | 10 AI illustrations, a video and a film | 1 field-photograph drawer. There is no AI imagery, by the owner's rule; the real pictures are placed through the chapters (P1 to P22) |
| Sources | 4 | 3 |
| Research | 68 sources, 348 citations | Target 68 or more sources and about 350 citations (`research-gaps.md`) |

Sanganeri exceeds Ajrakh in bespoke content figures: 78 against Ajrakh's 48 once its 23 reading, media and source figures are set aside. It adds two chapters Ajrakh lacks (the block, and the river in court). It falls short of Ajrakh today in research: about 46 distinct works against 68, and some 50 facts that still lack a verbatim quote (`research-gaps.md`, section A). Twelve figures are conditional on research. If that research fails, they fall back as stated, and the page loses up to 3 of them outright (Figs. 42, 47 and 35).

## Figures by kind of form

| Form | Count | Figures |
|---|---|---|
| Timed players on canvas or SVG, playing in view with Pause, or driven by scroll | 5 | 1, 14, 17, 20, 26 |
| three.js | 6 | 3, 9, 11, 19, 23, 27 |
| Labs and simulations the reader works | 12 | 5, 13, 22, 28, 30, 32, 66–71 |
| Maps on the site's base (one on a world base) | 7 | 6, 36, 37, 38, 45, 47, 53 |
| Cross-sections and cutaways | 4 | 12, 18, 43, 72 |
| Specimens, drawn to scale or annotated | 11 | 2, 4, 7, 8, 21, 24, 25, 29, 31, 34, 56 |
| Charts drawn to scale, each designed for its quantity | 19 | 10, 15, 35, 39, 40, 41, 42, 46, 48, 49, 51, 57, 59, 60, 61, 62, 63, 64, 75 |
| Timelines | 4 | 50, 52, 54, 65 |
| Ledgers, comparisons, cards and facsimiles | 9 | 16, 33, 44, 55, 58, 73, 74, 76, 87 |
| Gallery | 1 | 86 |
| The site's own tools | 11 | 77–85, 88, 89 |
| **All** | **89** | |

No figure is a default bar list. The nearest is Fig. 49's three 100% bars, chosen because the dispute is about shares of a whole that reversed.

## The wow list

1. **Fig. 1, The white comes last.** One cloth goes cream, then tinged by the bath, then white again under a moving sun, while its red and black never change. It is Sanganer's own answer to Ajrakh's vat.
2. **Fig. 22 with Fig. 23, One bath, two colours.** The reader prints syahi and begar with two blocks, sends the cloth into the copper tonbri, and sees red and black come from one dye exactly where they printed, misregistration included. Then they open the aluminium lake in 3D with its NMR peak.
3. **Fig. 36, One river, five names.** The Gazetteer's dyeing water, the Dravyavati, the Amanishah nala, the Saraswati and the Dhoondh, each pinned where its source puts it, in date order.
4. **Fig. 6, Flowers the printers never saw.** Iris, imperial lily, rose, polyanthus, tulip and narcissus, each drawn against its native range and threaded to a town where none of them grows.
5. **Fig. 49, Who pays for clean water.** Three 100% bars on which the State's and the producers' shares reverse between 2003, 2008 and 2015.

## Build notes

- **Path:** hand-built into `frontend/public/monographs/sanganeri-hand-block-printing/` on Ajrakh's shell, chapter files stitched, as the skill `kalavigyan-craft-monograph` sets out. Nothing is assembled through `propose_page`, `edit_draft` or `compose_component`.
- **Retire the rejected components:** the 17 `sanganeri-hand-block-printing/...` labels in the library, the syahi-harda reaction player that facts still name, and layout v11 are not reused. Whether the 7 shared `shared/climate/jaipur-...` components are replaced for Bagru, Dabu and Blue Pottery too is the lead's call (Fig. 39 note).
- **Heavy figures** (the 6 three.js figures, the maps, the simulations) load near the viewport and rest as stills; the phone budget holds the page.
- **Every number** a figure shows is a value with its cited reading, or a district value from `/api/map/districts/102`. Computed values (distances, intervals, counted-back years) are labelled as computed and marked Inferred.
- **Order of build:** first the chapters whose facts are held whole: 1, 2, 3, 4, 5 except the conditional figures, 8 and 9. Then 6 and 7 once their datasets land.
