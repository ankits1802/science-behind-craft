# Blue Pottery of Jaipur: storyboard

The design of a hand-built monograph for Blue Pottery of Jaipur (slug `Blue-Pottery-Of-Jaipur`), to the Kutch Ajrakh bar and past Sanganeri's design. It covers the craft's story, the chapters and every figure: the one fact or quantity each shows, the facts behind it, its form, what the reader does, how it reads at 360 px and on paper, and why the form beats a stock kind. The research it still needs is in `research-gaps.md` beside this file.

Written 2026-12-02 by the storyboard run. Reading only: nothing was proposed over MCP.

## How to read this file

- **Fact ids** are the first 8 characters of a KalaVigyan fact id, for example `d17e84b4`. `get_page` with `parts: ["brief"]` lists every fact of the page; `get_facts` with `craft_slug` and `ids` gives one whole. The page holds 227 fact lines: 156 are the craft's own (150 quoted at the default level, 5 quoted hypotheses, 1 with its quote lost) and 71 are borrowed from the Clay family. **68 of the 71 borrowed facts are hypotheses with no quote** (Rice, Rye, Rhodes, a "DCH draft knowledge unit", "General chemistry"). No figure here rests on a borrowed fact as it stands: each one used is listed in `research-gaps.md` **G15** for a quoted source first.
- **"To research"** names a fact, quantity or dataset not held. Each has an entry in `research-gaps.md` under its gap number, as **G21**. ECOLOGY and BOTANY are empty, so their gaps come first (G01 to G13).
- **(cond.)** marks a figure whose central fact is still to research. Each says what it becomes if the research finds nothing. Nothing is drawn from memory.
- **Forms** are SVG, canvas, three.js or film, written by hand into the page as Ajrakh's were (skill `kalavigyan-craft-monograph`; Ajrakh's shell, tokens and kit). None is a library kind composed over MCP: the owner rejected that route on 2026-11-28.
- **Colours** of depicted materials are specimen tokens. Three blue pottery records exist: `--dye-quartz-white` (the white quartz body), `--dye-cobalt` (cobalt fired deep blue) and `--dye-copper-turquoise` (copper fired turquoise). Every other material colour (chrome green, manganese, cadmium and the old lead yellow, iron red-brown, every raw unfired paste, the blackened defect) needs a record with the fact that quotes it (**G63**); until then that colour is not drawn, and the figure names it in words. Data take chart tokens, maps take map tokens, and indigo is kept for controls. Cobalt blue is a material, never a control: the design system keeps `--dye-cobalt` 10.3 delta E from indigo, and no cobalt mark is ever pressable without the indigo focus and pressed states.
- **Pictures** come from every good open source: museum open access, Commons, Flickr, Openverse and the GI documents, NC licences included, ND pictures shown whole. The 78 field photographs (objects photographed in September 2026 by Manisha Verma, Reena Parajapati and Nandkishor Kumawat, and four tools on an A3 grid) sit beside them, never instead of them (owner, 2026-11-28). Field photographs are pictures, not evidence: no figure reads a measurement off one (lead's decision for Sanganeri, 2026-11-28).
- **At 360 px**: every figure is designed for the phone first, with 44 px targets and no sideways page scroll. **On paper**: every figure prints as its still at rest, its words kept as text.

## What this page must beat

Ajrakh is the floor. Sanganeri's storyboard (2026-11-28) is the newest design and is not yet built; this page takes its depth and goes further in four ways:
1. **A material science chapter Ajrakh never needed.** Ajrakh's chemistry is dyes on cloth. Blue pottery's is a solid: a body of 80 parts in 100 quartz with almost no clay, a glass that glues it, a firing that crosses quartz's 573 °C step. The page has grain-scale, lattice-scale and kiln-scale figures, which no page has had.
2. **Labs where the reader makes the object.** The reader presses dough into a mould and pours in ash (Fig. 13), draws a circle on a turning wheel (Fig. 15), paints grey pastes and fires them blue (Fig. 18), and loads a dome kiln so that no two pieces touch (Fig. 28).
3. **A periodic table of the craft** (Fig. 19): every element the sources put in the pot, by role, with its fired colour and its hazard, and the places where the sources disagree.
4. **A palette mined in Rajasthan** (Fig. 34): each colour pinned to the mine or quarry its source names, from Khetri's cobalt and copper to Bharatpur's saind and Karauli's sandstone.

## The craft's own story

1. **A ceramic without clay.** The GI application calls it "primarily a ceramic body made of quartz" (`7ae94119`), and potters and travel writers say the absence of clay is what sets it apart (`6fc032c9`). One Jaipur workshop's dough is 40 parts quartz, 7 parts glass and 1 part each of gum, rock salt and fuller's earth (`d17e84b4`), so its one clay, *multani mitti*, is one part in fifty. Its potter calls it dough, not a clay body (`cdf7a5b7`). The statement of case's list is ground quartz, glass (*kaanch*), *katira gond*, *multani mitti* and *saaji* (`fd9035ea`). The recipe has changed: the Jaipur Museum Handbook gave clay and felspar (`81ae4418`), the V&A records feldspar and starch for the School of Art's pieces (`a78353ef`), and the School's head potter listed quartz stone, glass, borax, gum and multani mitti (`aa1baa13`).
2. **It cannot be thrown.** The dough lacks plasticity, so it cannot be hard-pressed on a wheel to make large pieces, and plaster moulds are used (`20f22ef7`). It is rolled into a *chapati* 4 to 5 mm thick (`a254ed53`; D'Source says about 1 cm, `2e6b307b`), pressed into a plaster of Paris mould (`ae7df742`), and the mould is packed with dry ash, *raakh*, so that the dough takes its exact shape (`cabbbe10`). It dries for one to two days with the ash inside (`a069a372`). A vase is four parts: a wheel-turned neck, two moulded hemispheres and a wheel-turned base (`84a05e0e`).
3. **Painted in metal oxides that change in the fire.** Outlines go on in cobalt oxide with a squirrel-tail brush the painters make themselves (`3fe08915`); on round pieces the brush tip is touched to the piece as it turns on the wheel (`f2426841`). The oxides, bound with edible gum and crushed on stone (`37b8d58a`), are each "transformed" into a bright colour on firing (`8b41b564`): cobalt to deep blue, chromium to green, cadmium to bright yellow, iron to red-brown (`ab3382a7`). Copper is turquoise, light blue or green by source (`38f34785`, `a03bc847`, `3eed6f17`).
4. **One firing, low.** Blue pottery needs one firing for both baking and glazing, where clay pottery needs two (`a7d96aab`). The readings are 750 to 850 °C for about five hours (`f4cf5943`), 800 to 850 °C for six hours in a closed charcoal kiln (`58c49cfa`), and 1000 °C reached in eight hours in a wood kiln (`6dbbd10d`). The kiln is a dome whose door is its chimney (`18d4aa26`). It cools for two to three days (`3570113e`), because rapid changes crack the ware (`c1a4d501`). The body is 80 per cent quartz after firing too (`a3012896`), and quartz changes abruptly at 573 °C (`984c0242`).
5. **A glaze that held lead, and a glaze that does not.** The statement of case's glaze is glass, borax and lead oxide with boiled flour, its *sindoor* glossed as red lead (`165ca232`); the head potter's is borax, *sindhur* or vermilion, and glass (`a0c80965`). Lead in body and glaze made it an ailing craft (`9143a326`). In 2003 CGCRI reported a lead-free body five times stronger (`2854d270`); CSIR gives about 150% higher dry strength and about 405% higher fired strength (`51d24ae8`). The lead-free ware found markets abroad (`fda1ffa2`).
6. **Colours from Rajasthan's ground.** The blue came from *jeypoorite* and *seypoorite* mined at Khetri (`3f7ae37f`), near Bhagore on the Raja of Khetri's estate (`b0e4c964`), with copper found in the same mines (`d38e5fa9`). Purple came from *saind*, a stone of Bharatpur (`f0fe6eb9`); yellow from lead melted with pewter and Karauli sandstone (`a04fc858`).
7. **A road from Central Asia.** Mongol artisans joined Chinese glazing with Persian decoration (`1e9406c3`); the blue glaze first clad mosques, tombs and palaces in Central Asia (`abb2dee0`), reached India in the 14th century (`78ca2cb4`), passed through Kashmir and Delhi (`71341e8b`), and came to Jaipur by way of the Mughal courts (`7ab95b71`). When it arrived, the sources do not agree: Akbar's gifts in 1562 (`02e6c630`), Man Singh I, "possibly temporary" (`4e95a305`, `e7fcdbb7`), or Ram Singh II in the 19th century (`75a15eb0`).
8. **Two revivals.** Ram Singh II set up the School of Art in 1866 (`e67ffd9c`), with Churaman of Achnera heading its pottery (`ac36d1cd`); a pupil of Bhola, Delhi's fritware master, taught there (`9e9a6286`). The craft had almost vanished by independence (`21261e46`). From the 1950s Kamaladevi Chattopadhyay set Kripal Singh Shekhawat to revive it (`e7894867`); he became the first director of the Shilp Kala Mandir in 1963 (`1646a778`) and received the Padma Shri in 1974 (`967edcd7`).
9. **The village and the roof.** Kot Jewar, about 40 km from Jaipur, lives by it (`6d7c8cec`); its pieces dry in the sun on rooftops and courtyards (`1d225cd3`), and the monsoon halts production (`a5174681`). Units at Jaipur, Mahla and Nevta have shut (`ad5fe481`).
10. **Half survive.** One family says half its pieces are fit for sale after firing (`abc40ab1`); The Federal gives a damage ratio of 30 to 40% (`7582ae29`). A piece cannot be reworked, and the smallest mistake cracks it or turns it black (`d97aef30`). A piece takes about fifteen days, one or a hundred (`8a9d86ab`). Of 30 workers surveyed, every one reported lower-back and knee discomfort (`cfbadfcd`).
11. **A GI with two marks.** Application 66 was filed on 14 August 2006 (`3c970169`) and certified on 10 July 2008 (`79981bb5`), for all of Rajasthan in class 21 (`d65012c4`), with 160 authorised users (`b1f98ee4`); a logo followed as application 540 (`975cc0ac`), certified on 29 April 2017 (`6d75a5f4`). Look-alikes, cheap and factory-made, keep prices low (`6af3bfda`, `f073c953`).

### The page checklist's three lists

- **Mechanisms:**
  - a quartz-and-glass body with almost no clay, which cannot be thrown (`d17e84b4`, `20f22ef7`) and is bonded in the fire (`a3012896`; how glass bonds quartz is **G21**);
  - ash holding a plastic-less dough to its mould while it dries (`cabbbe10`, `a069a372`);
  - metal oxides changing colour on firing (`8b41b564`, `ab3382a7`);
  - borax lowering the glaze's melting point (`76a21c5a`), and the glaze premelted and ground as a frit (`716a3833`);
  - a single firing for body and glaze (`a7d96aab`);
  - the 573 °C step of quartz on heating and cooling (`984c0242`, `7a6778e6`), which slow cooling spares (`c1a4d501`; the link is **G30**);
  - glaze thickness and finish: matte when thick, pores open when thin (`4ee62b1c`);
  - blackening where pieces touch in the kiln (`f1c4cd81`; mechanism **G32**);
  - lead in glaze and body, and a lead-free body that is stronger (`2854d270`, `51d24ae8`).
- **Ambiguous terms, each glossed where it first appears:**
  - dough, body, chapati and roti;
  - *kaanch* or *kach* (glass); *katira gond* or *katira* (gum, "natural resin" in the statement of case); *multani mitti* (fuller's earth; "Multani matt" in a scanned quote); *saaji* (soda bicarbonate) or *sajjt* (borax); *suhaga* (borax); *maida* (refined flour); *raakh* (ash);
  - *sindoor* or *sindhur*: red lead in one source, vermilion in another (**G28**);
  - *jeypoorite* and *seypoorite*: "forms of cobalt oxide" in the sources (mineralogy, **G38**);
  - *astaar* (the white ground coat; "engobe"), *pendi* (the base), *rangaai* (painting), *pakana* (firing), *bharana* (loading the kiln), *bharan nikaalna* (fabrication), *rezmaal ka kaam* (finishing), from the GI's step names (`9f669c93`, `bf3c2a14`);
  - the tools *regmaal*, *patti*, *koochi*, *chaak*, *bhatti*, *saancha* (`3170e2fc`);
  - *chini-khana*, *martaban*, *jaali*;
  - Kot Jewar, Kotjewar or KotJewar; Neota or Nevta; Mehla, Mahla or Mahalan; Mohana or Muhana;
  - Churaman or Churamani; Kripal or Kirpal Singh Shekhawat;
  - "blue pottery", "blue glaze pottery", "blue and white".
- **Signature fact:** blue pottery is a body of quartz and glass with almost no clay, which cannot be thrown and so is pressed into moulds packed with ash, painted in metal oxides that only show their colours in the fire, and fired once (`d17e84b4`, `20f22ef7`, `cabbbe10`, `8b41b564`, `a7d96aab`). Its counterpart to Ajrakh's vat moment is the firing: grey pastes on a white dough come out of the kiln blue and turquoise.

## The chapters and their order

The order follows the pot's own logic: what the pot is, what it is made of, how it is shaped, how it is coloured, how it is fired, then where, from what land, since when, for whom, at what cost to the body, and by whom. Ajrakh's order is not copied. Blue pottery gets a chapter for the dough, because its body is its science, and a chapter for the fire, because one firing does all the work. It also gets a chapter for the land its materials come from, which is where its ECOLOGY and BOTANY research will go.

| # | Chapter (rail name) | What the reader must come away with | Figures |
|---|---|---|---|
| 1 | The answer (Answer) | A pot with no clay, pressed, painted grey and fired blue | 1 |
| 2 | The pot (The pot) | What the GI says the pot is, its four layers, its range and its motifs | 4 |
| 3 | The dough (Dough) | Fifty parts with one of clay; why it cannot be thrown; what holds it after firing | 5 |
| 4 | How it is made (Making) | Ten stages on one vase, by mould, ash, wheel and brush, in fifteen days | 7 |
| 5 | Colour and glaze (Colour) | Oxides that colour only in the fire; ten elements; lead out | 9 |
| 6 | The fire (Fire) | One firing, a dome kiln, 573 °C, three days to cool | 6 |
| 7 | Why Jaipur (Why Jaipur) | The villages, a palette mined in Rajasthan, the drying roof and its year | 6 |
| 8 | The land (Land) | The plants, fuel, animals and pits behind the materials | 6 |
| 9 | History (History) | A road from Central Asia, two legends, a school, two revivals | 8 |
| 10 | Market and GI (Market and GI) | Two GI marks, half the pieces lost, look-alikes, exports | 5 |
| 11 | Health and risk (Health) | Backs and knees, lead, dust, and whether it is safe for food | 5 |
| 12 | What if (What if) | One vase, seven changes | 1 |
| 13 | People and voices (People) | Who makes it and what they say | 4 |
| 14 | Kin crafts (Kin crafts) | Jaipur blue beside Nizamabad black, and the other blue centres | 2 |
| 15 | Reading tools (Reading) | The site's own tools | 8 |
| 16 | Field photographs (Field) | The objects as photographed in September 2026 | 1 |
| 17 | Sources (Sources) | Where the sources differ, every source, the credits | 3 |
| | **All** | | **81** |

Of the 81, 11 are the site's own reading, gallery and source tools (Figs. 70 to 78, 80, 81); **70 are bespoke** (Figs. 1 to 69 and 79). 17 of the bespoke figures are conditional on research (marked (cond.)), and each names its fallback. If every conditional search failed, 7 would be dropped (Figs. 9, 21, 31, 41, 56, 57, 62) and 7 more would fold into other figures (Figs. 39, 40, 42, 43, 44, 61, 66), leaving **56 bespoke figures**. That worst case is still above Ajrakh's 48 bespoke figures (its 71 less its 23 reading, media and source figures), but it would leave the Land chapter empty, so the research for it comes first (`research-gaps.md`, G01 to G13).

---

## 1. The answer

The masthead and one figure. The chapter's three sentences answer "What is Jaipur's blue pottery?" from `7ae94119`, `d17e84b4` and `a7d96aab`.

**Plate P1, masthead.** The strongest picture of a finished piece, cobalt and turquoise on the white quartz body, from any open source ("Pictures, slot by slot", P1). The masthead label gives the English name; a native-script name only when a reviewed source gives one (**G64**). The GI line (application 66, certificate 74, `3c970169`, `79981bb5`) and the place (Jaipur district and its villages, `20242bb7`) sit on the label.

### Fig. 1. Dough, not clay

- **Shows:** a body of quartz and glass with almost no clay, through four states, side by side with a clay body:
  1. **Mixed.** The dough at grain scale: 40 parts quartz, 7 glass, 1 each of gum, rock salt and fuller's earth (`d17e84b4`); the potter's word, dough (`cdf7a5b7`). Beside it, a clay body's flat, sheet-like particles with water films between them (**G22**, quoted source needed for the clay side: the Clay family's `6fa4cd5d`, `7fcbdb5f` and `fcf8ac0a` are unquoted hypotheses).
  2. **On the wheel.** The clay yields and keeps its shape; the dough cannot be hard-pressed and goes to a mould instead (`20f22ef7`).
  3. **In the fire, once.** One firing for body and glaze (`a7d96aab`), at 750 to 850 °C (`f4cf5943`).
  4. **Fired.** 80 per cent of the quartz remains and keeps the vessel's form (`a3012896`). How the glass binds the grains is drawn only once its source is held (**G21**: for stonepaste, Gonnella and Mason's "combines with the glass during firing to cement the quartz grains together", to be labelled as stonepaste's, not Jaipur's); until then state 4 shows the grains and the quoted 80 per cent, with no necks drawn between them.
- **Form:** a hand-drawn canvas at grain scale, two circular "microscope" fields side by side (clay at the left, dough at the right), each grain drawn as an outline with its specimen texture (`--dye-quartz-white` for quartz). Under the fields, a four-step rail in the page's player style: *Mixed*, *On the wheel*, *In the fire*, *Fired*. The wheel step pushes a thumb across both fields: the clay sheets slide past one another and hold; the dough grains do not, and the step ends with the dough set aside for a mould, as `20f22ef7` says. How the grains fail is drawn only once a source states it (**G22**).
- **Reader:** it plays once in view and loops, with one Pause; pressing a step shows it. Each step's caption is one cited sentence. Under either reduced-motion switch, the four states sit as a 2 × 4 grid of stills (clay row, dough row).
- **360 / paper:** at 360 the two fields stack (dough above, the page's subject first), each 300 px, and the rail scrolls inside itself. On paper the eight stills print as a grid with their captions.
- **Why this form:** "no clay" means nothing until a reader sees what clay does that this body cannot. Two microscopes under one thumb show plasticity as behaviour, and the same two fields fired show what holds a pot together when clay does not. A photograph of a finished pot cannot show either.

---

## 2. The pot

What the GI says a blue pot is, what lies under its glaze, what is made of it, and what is painted on it.

### Fig. 2. The GI's pot, claim by claim

- **Shows:** the GI documents' description, each claim pinned where it shows on a pot:
  - a ceramic body of quartz (`7ae94119`), with no clay (`6fc032c9`);
  - "quite light in weight", the surface shining but less glossy (`506c290a`);
  - completely hand painted (`f19bf9d1`);
  - blue so dominant it is easily recognised, cobalt-oxide blue the key shade (`7ee1f502`), and perhaps the name's origin (`7fc242b8`);
  - does not crack much, impervious, hygienic (`2bf03c92`);
  - Turko-Persian in origin (`6ce52b3e`); floral or geometric patterns on a blue ground (`4b766d68`).
- **Form:** three.js. A vase drawn from the four-part shape of `84a05e0e` (neck, two hemispheres, base) turns slowly in view; each claim is a numbered pin on the surface it concerns (body at a chipped foot ring, glaze at a highlight, paint at a flower). Glaze and paint are drawn only in the three held specimen colours.
- **Reader:** drag to turn; the claims are a list of toggles beside it, and pressing one turns the vase to its pin and opens its quoted words. The vase holds still under the pointer, in focus, paused, and under either reduced-motion switch.
- **360 / paper:** the vase at 1:1 above the numbered list. On paper: two views of the vase, front and foot, with numbered callouts and the list.
- **Why this form:** the GI is a description a buyer must recognise in the hand. A turnable pot with each claim on the surface it is about teaches recognition, which a fact table cannot. Unlike Sanganeri's flat cloth with leader lines, a vessel has an inside, a foot and a rim, and the reader has to turn it to see them.

### Fig. 3. Four layers in a section

- **Shows:** a pot wall cut through, from inside to out:
  - the body: quartz, glass, gum, salt and fuller's earth (`d17e84b4`, `fd9035ea`);
  - the white ground coat, *astaar*, of quartz powder, powdered glass, maida and water (`d6bd5eac`; the GI's step *Astaar lagana*, `bf3c2a14`);
  - the painted oxide, bound with edible gum (`37b8d58a`);
  - the glaze, a frit of glass and borax ground and mixed with maida (`716a3833`, `89ee3b80`), with lead oxide in the old recipe (`165ca232`).
- **Rests on (more):** the thickness of each layer from a published section of Jaipur ware (**G23**). Until held, the layers are drawn at equal height and the figure says "not to scale" in its caption.
- **Form:** an SVG specimen section, a wedge cut from a bowl's rim, magnified. Each layer carries its recipe as a stacked label at the margin. A toggle shows "before firing" (four separate layers, glaze as powder) and "after firing" (the glaze fused). Colours: `--dye-quartz-white` for body and ground, `--dye-cobalt` for the painted band; the raw glaze and raw oxide wait for their records (**G63**) and are drawn in outline until then.
- **Reader:** press a layer to read its recipe and its sources; toggle before and after.
- **360 / paper:** the wedge fills the width, labels below it. On paper: both states side by side.
- **Why this form:** a pot's science is in its thickness, and no photograph shows four layers in a millimetre. A section names each layer by its recipe and shows that the glaze is the only one the fire melts.

### Fig. 4. From palace tiles to soap dishes: the range

- **Shows:** what the sources say is made, by period:
  - tiles for mosques, tombs and palaces (`abb2dee0`, `45d24335`); blue-lined fountains at Rambagh Palace (`00b50992`);
  - the School of Art's 1905 catalogue, from a menu-holder at four annas to a twenty-inch vase at five and a half rupees, 87 specimens (`db7e1c02`);
  - utility ware after royal patronage declined (`e3fcc5fa`); crockery and tableware after the lead-free change (`948ff840`);
  - the GI's list: cups, plates, flower vases, tea pots, door knobs, tiles, buttons and jewellery (`2ac1c746`); lamp shades, jewellery boxes, trays and bowls (`e03f8fc0`, ungraded source, **G16**).
- **Form:** a three-shelf cabinet in SVG: "For palaces", "For the School's catalogue, 1905", "For homes today". Each shelf holds line silhouettes of the types its sources name and nothing else. The today shelf also carries the field photographs of 2026: paperweight turtles, earrings, ashtrays, incense stands, diyas, wall plates, bowls, coasters, soap cases, candle stands, hand-shaped stands, wall hooks, mugs and a pen stand, each cropped to the object from its focal box.
- **Reader:** press a type to read its source; press a field plate to open it in the Lightbox.
- **360 / paper:** each shelf scrolls sideways inside itself (never the page), three shelves stacked. On paper: three rows with their captions.
- **Why this form:** the shift from palace to kitchen is the craft's economic story, and a cabinet keeps period and use in one view. The field photographs, all objects on a sheet, read as a collection, which is what they are.

### Fig. 5. Jaali, flowers, peacocks: the motifs

- **Shows:** the GI's motif classes, tessellating *jaali*, all-over motifs and stylised florals, "of Persian origins" (`45442d48`); flowers and geometry from the Islamic arts, with elephants and peacocks (`98183211`); designs "usually conventional and mythological" in 1916 (`cb901633`); Persian designs painted in raw oxides (`ad8188e8`, weak support, **G18**).
- **Form:** a specimen board in SVG. Each class is a column headed by its source's words; under it, motifs traced in line from field photographs that show that class: the peacock wall plate (`field-d5e8607589e5`), the elephant coaster (`field-071a8a5bf9f5`), the lotus plate (`field-8d0b957011e0`), the leaf rosette bowl (`field-ca14016eebd7`), the tulip soap case (`field-5ba359666738`), the scrolling floral tile (`field-2c98dc13597a`). A tracing is a drawing of a picture, not a measurement, and its caption says which photograph it traces.
- **Reader:** press a class to light its tracings; press a tracing to see the photograph it came from. A "Repeat" button tiles the jaali tracing across a square so the reader sees it tessellate.
- **360 / paper:** one class a row, tracings scrolling inside the row. On paper: the full board.
- **Why this form:** a motif class is a visual category, and only side-by-side tracings show what the GI's three words mean. The tessellation is the one motif that is a rule rather than a picture, so it is the one the reader repeats.

---

## 3. The dough

The body is the craft's science. This chapter is the one no textile page could have.

### Fig. 6. Fifty parts, one of clay

- **Shows:** one Jaipur workshop's recipe, 1 part each of gum, rock salt and fuller's earth to 7 parts glass and 40 parts quartz (`d17e84b4`): 50 parts, of which quartz is 40 (80 in 100), glass 7 (14 in 100) and fuller's earth, the one clay, 1 (2 in 100). The shares are computed from the quoted parts and labelled as computed. The potter's word "dough" (`cdf7a5b7`). The statement of case's ingredients (`fd9035ea`) and their glosses: *kaanch* glass, *katira gond*, *multani mitti* fuller's earth, *saaji* soda bicarbonate.
- **Form:** a 5 × 10 grid of 50 scoops in SVG, each scoop drawn in its material's texture: quartz white (`--dye-quartz-white`), glass as a translucent outline, gum, salt and fuller's earth in outline with their names until their colours have records (**G63**). The single fuller's-earth scoop has a hairline ring and the label "the only clay".
- **Reader:** press an ingredient to light its scoops and read its quote, its local name and its job where a source states it (jobs are **G09**, **G10** and **G21**). A switch "Show the statement of case's list" swaps the grid's legend to `fd9035ea`'s five ingredients, with *saaji* for rock salt, in madder hatch as Sources differ.
- **360 / paper:** the grid at 10 × 5 (taller than wide), legend below. On paper: the grid with every scoop labelled by ingredient initial.
- **Why this form:** "almost no clay" is a ratio, and fifty equal scoops let a reader count the one. A pie chart would hide the single scoop in a sliver.

### Fig. 7. Recipes from Kashan to Kot Jewar

- **Shows:** the body as each source gives it, in date order:
  - held: 1895, the Jaipur Museum Handbook, clay and felspar from Jaipur State (`81ae4418`); the School of Art's pieces in the V&A, feldspar and starch, which could not be thrown and were hand-raised or moulded (`a78353ef`); 1916, the School's head potter, quartz stone, *kach*, *sajjt* (borax), *katira* and *Multani matt*, pulverised, sieved through wire gauze and worked to a bread-dough paste (`aa1baa13`, `2f9e8ac5`; the scan's spellings are **G17**); the statement of case, ground quartz, glass, katira gond, multani mitti and saaji (`fd9035ea`, `7ae94119`); a Jaipur workshop today, by parts, 40 : 7 : 1 : 1 : 1 (`d17e84b4`);
  - to hold (**G21**): Watt's 1903 catalogue, Delhi and Jaipur pottery "not made of clay but of ground felspar (burbura) mixed with gum or starch", known locally as *kam-chini*; the 2010 AIACA baseline study, about 40 kg of quartz, 6 kg of glass powder and 1 kg of katira; the GI form's "no red clay used in the base" as at Khurja;
  - the body's older kin, labelled as another place's recipe and never as Jaipur's (**G21**): Abu'l-Qasim's treatise (manuscript dated 1301), ten parts of quartz to one of glass frit and one of white clay; Syrian stonepaste at Aleppo, eight to ten parts quartz, one of crushed glass and one of fine white clay.
- **Form:** core samples in SVG, drawn as vertical cylinders side by side on a date axis, the two kin recipes set apart at the left under the label "Elsewhere: Kashan and Aleppo". Each core's bands are its ingredients in the source's order; a core with parts (Abu'l-Qasim's, Aleppo's, AIACA's, the workshop's) has bands in proportion, the others equal bands marked "proportions not given". Clay or felspar bands carry the madder Sources-differ hatch where the next source drops them.
- **Reader:** press a core to read its quoted list and source; press "Compare with today" to set any core beside the workshop's.
- **360 / paper:** the cores scroll sideways inside the frame, five visible at 56 px each with the year above; labels open below on press. On paper: every core with every band labelled.
- **Why this form:** the recipe drifted from clay and felspar to quartz over a century, and that drift is the claim that the craft has "no clay". Set beside a 1301 recipe of ten parts quartz to one of glass and one of clay, the Jaipur workshop's 40 : 7 : 1 invites the comparison, which the page states only through a source that makes it: the V&A records the School's jars as "fritware" (**G21**). Cores read as layered material and as time at once, which a table of lists does not.

### Fig. 8. Why it cannot be thrown

- **Shows:** the dough's low plasticity: it cannot be hard-pressed on the wheel to make large products, so plaster moulds are used (`20f22ef7`); the School of Art's feldspar body could not be thrown either (`a78353ef`). What makes clay plastic is the Clay family's account, to be held with a quote first (**G22**): thin water films between platy particles let them slide while holding them together.
- **Form:** a canvas lab. A slab of each body sits on a turning wheel head; a thumb presses down and inward. The clay slab yields and rises into a wall that keeps its shape; the dough slab, pressed hard, does not rise into a wall, and the panel ends on the plaster mould the quote names. No crack is drawn unless a source says the dough cracks on the wheel (**G22**). Each outcome is drawn only as its quote describes it: no stress values, no strain numbers.
- **Reader:** press "Press with the thumb", one body at a time or both. Under reduced motion each body shows its end state.
- **360 / paper:** the two slabs stacked. On paper: both end states with their quotes.
- **Why this form:** plasticity is what a hand feels. A lab where the same thumb meets two bodies makes the difference a behaviour, not a word, and explains every forming step that follows.

### Fig. 9. What holds the grains (cond.)

- **Shows:** the fired microstructure: quartz grains that remain (80 per cent of the quartz, `a3012896`) held by the glass that melted between them.
- **Rests on (more):** the mechanism for stonepaste in general: Gonnella and Mason (2000, *Internet Archaeology* 9, open) write that the clay "combines with the glass during firing to cement the quartz grains together" (**G21**, to hold as a fact labelled as Syrian stonepaste, not Jaipur). A micrograph of a quartz-frit body under an open licence, and better one of Jaipur's own body (CGCRI's 2003 study, `2854d270`, may hold one), is still to find (**G21**).
- **Form:** a micrograph pair: a real backscattered electron micrograph of a quartz-frit body, if one is open, beside a drawn tracing of it that labels quartz, glass and pores. A slider moves the tracing from "dried" (separate grains) to "fired" (glass necks), drawn only to what the micrograph shows.
- **If the research fails:** if the mechanism is held but no micrograph is open, the figure becomes a drawn schematic of grains and glass necks, captioned as a schematic of stonepaste after Gonnella and Mason; if neither is held, it is dropped and Fig. 1's fourth state carries the 80 per cent alone.
- **Why this form:** a pot with no clay must be held by something, and a micrograph is the evidence. A tracing beside it teaches the reader to read the micrograph.

### Fig. 10. Gum and earth: what holds the dough before the fire (cond.)

- **Shows:** the two binders of the unfired dough: *katira gond* and *multani mitti* (`fd9035ea`), and edible gum as a binder in the paint (`37b8d58a`). What each does in the green dough, and what becomes of the gum in the fire, are to research (**G09**, **G21**); the plant behind katira is **G09** and the minerals of fuller's earth **G05**.
- **Form:** two specimen cards in SVG side by side, each with a drawn sample, its local and botanical or mineral name as its source states it, and a two-state diagram: "dried" (the binder bridging grains) and "fired" (the binder gone or changed), drawn only once a source says which.
- **If the research fails:** the two cards with their local names and quotes only, no diagram.
- **360 / paper:** cards stacked. On paper: both cards.
- **Why this form:** a body with almost no clay needs something else to stand up before it is fired. Naming the two binders as specimens, with their origins, links the dough to the Land chapter.

---

## 4. How it is made

### Fig. 11. Ten stages on one vase

- **Shows:** the making of one vase, each stage with its GI name (`9f669c93`, `bf3c2a14`) where one exists, what is done, and why where a source says:

  | # | Stage | Facts |
  |---|---|---|
  | 1 | The dough, wetted overnight, kneaded, rested 2 to 3 days | `36090219`, `2f9e8ac5` |
  | 2 | The *chapati*, 4 to 5 mm (or about 1 cm) | `a254ed53`, `2e6b307b` |
  | 3 | Into the mould, packed with *raakh* | `ae7df742`, `cabbbe10` |
  | 4 | Dried 1 to 2 days, the ash brushed out with the *koochi* | `a069a372` |
  | 5 | Holes filled with slurry, edges rubbed on stone, then *regmaal* | `f1ca0c0f`, `edfe5ed5` |
  | 6 | *Pendi lagana*: the parts joined, the base added, sprinkled to leather hard | `84a05e0e`, `06e99db1`, `1f90e13e` |
  | 7 | *Astaar lagana*: the white ground coat | `d6bd5eac` |
  | 8 | *Rangaai*: pencil sketch, cobalt outline, oxide fill | `5f9e5900`, `3fe08915`, `f2426841` |
  | 9 | The glaze dip, dried in the sun | `60036253`, `716a3833` |
  | 10 | *Bharana* and *pakana*: loaded so nothing touches, fired once, cooled 2 to 3 days | `5a67d571`, `a7d96aab`, `3570113e` |

- **Form:** a hand-drawn SVG player. One vase is drawn at every stage in its state: a flat dough disc, a mould in section with the ash, two hemispheres and a neck, a joined white vase, the outlined vase, the painted vase still in raw paste outlines, the glazed vase dull with powder, and the fired vase in `--dye-cobalt` and `--dye-copper-turquoise` on `--dye-quartz-white`. A ten-step rail runs below with the local names in italic.
- **Reader:** plays once in view and loops, with one Pause; pressing a stage shows it. Every stage's text is in the page at first paint. Under either reduced-motion switch the player rests on stage 10 and each press shows the stage at once.
- **360 / paper:** the vase at 3:4, the rail scrolling inside itself. On paper: ten numbered stills in two rows of five.
- **Why this form:** the GI's own step names are the craft's vocabulary, and one vase carried through them shows that every stage changes the same object. It answers the brief's rule 29 opportunity with a drawn player, not a library kind.

### Fig. 12. Nine, eleven or twelve steps

- **Shows:** three sources counting the process differently: the statement of case's nine major steps (`bf3c2a14`); the GI form's "basically eleven steps", which then lists nine (`9f669c93`); the CBSE manual's twelve main steps (`db61a144`).
- **Form:** an SVG braid of three cords of beads, one per source, each bead a step in its source's order and words. Beads naming the same work are joined across cords by a thin rule. The GI form's cord ends with two empty bead outlines under the note "eleven named, nine listed".
- **Reader:** press a bead to read its step; press a cord's name to light it.
- **360 / paper:** the cords run down the screen as three columns. On paper: the same.
- **Why this form:** the disagreement is about how to cut one process, and aligned cords show where each source splits or merges steps. It differs in kind from Sanganeri's three-lane swimlane: here the same work is counted, not changed over time.

### Fig. 13. The mould and the ash

- **Shows:**
  - plaster of Paris moulds, used many times if kept well (`ae7df742`); in 1916, moulds of clay baked before use (`b9849d54`);
  - the dough rolled to a chapati 4 to 5 mm thick (`a254ed53`) or about 1 cm (`2e6b307b`), pressed into the mould;
  - the mould packed with dry ash, *raakh*, so that the dough takes the exact shape of the mould (`cabbbe10`);
  - dried for 1 to 2 days with the ash inside, then the ash brushed off with a small broom (`a069a372`);
  - the holes the ash leaves filled with a slurry of dough and water, dried and sanded again (`f1ca0c0f`); the edges rubbed on stone, then on sandpaper (`edfe5ed5`), *regmaal* in grades 60, 100 and 180 (`3170e2fc`, quote).
- **Form:** an SVG section through a hemispherical mould, worked by the reader in five moves: roll (a slider sets the chapati to "4 to 5 mm" or "about 1 cm", the two readings), press, pour ash, wait (a dial with "1 to 2 days"), tip out and brush. A last move fills the pits the ash left.
- **Reader:** the five moves are buttons in order; each plays once and shows its quote. Under reduced motion each move shows its end state.
- **360 / paper:** the section at 1:1 with the moves below. On paper: five small sections.
- **Why this form:** the ash trick is the craft's own answer to a body that cannot hold its shape, and it happens inside a closed mould. A section the reader fills is the only way to see it.

### Fig. 14. A vase in four parts

- **Shows:** a vase made of a wheel-turned neck, two moulded hemispheres and a wheel-turned base, joined (`84a05e0e`); dry pieces joined by wetting their edges, and the join wetted to leather hard to stop cracking (`1f90e13e`); the base attached with dough and sprinkled with water until leather hard (`06e99db1`); at one workshop the foot thrown directly onto the dried, upturned form (`3ea8378f`).
- **Form:** three.js exploded vase. The four parts float apart, each labelled "wheel" or "mould"; dragging closes them; the seams glow as wet lines where they join. A second mode turns the vase upside down and throws the foot on it, the Ceramics Monthly variant.
- **Reader:** drag to explode or close; press a part for its quote. Under reduced motion the vase shows exploded, with a Close button that shows it closed.
- **360 / paper:** 1:1 canvas with part names below. On paper: exploded and closed stills side by side.
- **Why this form:** the four-part vase is the craft's answer to a body that cannot be thrown tall, and its seams are invisible in the finished pot. An exploded vase shows that the round belly is two moulded halves.

### Fig. 15. A circle drawn by the wheel

- **Shows:** on round pieces a neat outline is drawn by setting the piece on a potter's wheel and touching the brush tip to it (`f2426841`); outlines in cobalt oxide with a squirrel-tail brush the painters make themselves (`3fe08915`); the design sketched in pencil, outlined in cobalt, then filled with other oxides (`5f9e5900`); the oxides mixed with edible gum and crushed on stone (`37b8d58a`).
- **Form:** a canvas lab. A white plate turns on a wheel. The reader holds the brush still (press and hold, or a key) and a perfect band appears; drawing by hand on a still plate, the same band wobbles. Then the reader traces a pencil sketch of a leaf ring (traced from field photograph `field-4b9f6ac71eb4`, an incense stand, named in the caption; the photograph itself is not shown here) with the outline brush. The paint is drawn in its raw state, as an outline, until its colour has a record (**G24**, **G63**); pressing "Fired" shows the band in `--dye-cobalt`.
- **Reader:** press and hold to paint on the turning plate; release to stop. Keyboard: Space holds the brush. Under reduced motion the plate does not turn: pressing "Paint the band" draws the finished band at once.
- **360 / paper:** the plate fills the width; controls below. On paper: the plate with its band, and the wobbling hand-drawn band beside it.
- **Why this form:** the wheel's gift to the painter is a perfect circle, which a reader understands only by making one. It is the page's one figure where the hand of the maker is the reader's.

### Fig. 16. The workshop's tools

- **Shows:** the tools one Kot Jewar workshop names: *regmaal* (sandpaper), *patti* (iron blade), *koochi* (broom), *chaak* (potter's wheel), *bhatti* (kiln), and *saancha*, an iron cutter (`3170e2fc`; "Kot Jewar" is not in the quote, **G18**). The field team photographed four on an A3 grid in September 2026: sandpaper (`field-b817a8cd64f4`), a fine "lime drawing" brush (`field-f2d9fd8299b8`), paint brushes (`field-1ca6dc87976b`) and a scraper knife (`field-8095e07e4ffa`).
- **Form:** a pegboard in SVG. The four photographed tools hang as cropped plates; the named tools without a photograph are text tags on empty pegs ("*chaak*, the potter's wheel"), never drawn from imagination. Each plate's caption names what it shows; a tool is matched to a quoted term only where the match is certain (sandpaper to *regmaal*). The fifth grid photograph (`field-27b7716c1b4e`, a sponge) is a phone screenshot of a shop listing and is not used.
- **Reader:** press a plate to open it in the Lightbox; press a tag for its quote.
- **360 / paper:** pegs two across. On paper: the board.
- **Why this form:** a workshop's tools are its vocabulary, and a pegboard keeps the named, the photographed and the unphotographed honest in one place. No length is read off the grid (lead's rule).

### Fig. 17. Fifteen days, for one piece or a hundred

- **Shows:** a piece takes around 15 days, whether a single piece or a batch of one hundred (`8a9d86ab`). The days the sources account for: dough wetted overnight and rested 2 to 3 days (`36090219`); in the mould 1 to 2 days (`a069a372`); the firing, 4 to 5 hours (`d4d26f09`) up to 8 hours (`6dbbd10d`); cooling 2 to 3 days (`3570113e`), about three (`c1a4d501`), opened on the third day (`f4cf5943`).
- **Form:** a fifteen-column calendar in SVG. Two rows: one piece, and a tray of a hundred drawn as a 10 × 10 block. Both rows fill the same fifteen columns, stage by stage. Days a source accounts for are filled with the stage's name; days no source accounts for are hatched (rule-strong cross-hatch, the "no reading" pattern) with the words "not stated".
- **Reader:** press a stage for its quote; a toggle "Work or wait" shades the waiting (resting, drying, cooling) apart from the handling.
- **360 / paper:** fifteen columns of 20 px each across 360 px; labels open below. On paper: the full calendar with labels.
- **Why this form:** the striking fact is that a hundred pieces take as long as one, because the time is in waiting, not in hands. Two rows over the same fifteen days show it at a glance.

---

## 5. Colour and glaze

Why the pastes turn blue only in the fire, what the glaze is, and what the lead did.

### Fig. 18. Paint grey, fire blue (the lab)

- **Shows:** the oxides change colour on firing (`8b41b564`): cobalt to deep blue, chromium to green, cadmium to bright yellow, iron oxide to red-brown (`ab3382a7`); copper to turquoise, manganese to purple (`38f34785`) or dark brown (`a03bc847`); a turquoise ground painted with copper oxide and gum on the parts not covered by the design (`a994d92a`). The oxides are bound with edible gum and crushed on stone (`37b8d58a`).
- **Rests on (more):** each paste's colour before firing, from a source that states it (**G24**), and a colour record for every fired colour beyond the three held (**G63**). Until held, a raw paste is drawn as a labelled outline with a hatched fill, never in a guessed colour.
- **Form:** a lab the reader works, in SVG and canvas:
  1. **Grind:** pick an oxide; it is crushed with gum on a stone slab.
  2. **Paint:** paint the outline, the petals and the ground of a tile traced from a field photograph (`field-6afa23cdc652`, the turquoise square tile with yellow flowers); the ground can be filled in reverse, around the design, as `a994d92a` describes.
  3. **Fire:** the tile goes into a small drawn kiln and comes out with each oxide in its fired colour, its name and its source beside it.
  4. **Compare:** a strip shows each oxide raw and fired, the sources' words under each.
- **Reader:** the result follows the reader's own painting. At rest the tile shows the finished state painted as the field photograph's tile is. Under reduced motion the firing shows its end state at once.
- **360 / paper:** each step a full-width panel with 44 px swatches; painting becomes "tap a region". On paper: the raw and fired tiles side by side, with the strip.
- **Why this form:** this is the craft's signature, done by hand: what goes into the kiln does not look like what comes out. A swatch pair asserts it; a tile the reader painted and fired proves it to them.

### Fig. 19. Ten elements of the palette

- **Shows:** every element the sources put in the pot, in its place on the periodic table, lit by role:
  - **colour:** cobalt (`3f7ae37f`, `ab3382a7`), copper (`38f34785`), chromium, manganese, iron, cadmium (`ab3382a7`, `38f34785`, `a03bc847`), tin in pewter (`a04fc858`);
  - **flux and glass:** boron as borax and boric acid (`76a21c5a`, `89ee3b80`), sodium in saaji (`fd9035ea`), potassium in potassium nitrate, zinc in zinc oxide (`89ee3b80`), lead (`165ca232`), and mercury only if *sindhur* is vermilion (`a0c80965`; **G28**);
  - **body:** silicon in quartz and glass (`d17e84b4`).
- **Rests on (more):** each compound's PubChem record and GHS hazards through `lookup` (**G35**). Where hazard sources disagree they are shown as they disagree: for cobalt oxide (CID 6432046) ECHA's notifiers report it "Not Classified" while Safe Work Australia's HCIS lists "Danger" with H301, H317, H330, H334, H360F and H372 (both read through `lookup` on 2026-12-02); IARC classes cobalt(II,III) oxide in Group 3 (**G35**). Crystalline silica's hazards for the quartz grinding (**G56**).
- **Form:** a periodic table in SVG with every other element ghosted. Lit tiles carry the element's role colour (chart tokens, never a material colour) and a small fired swatch where a record exists. Pressing a tile opens a card: the compound the craft uses, its formula, PubChem CID, the sources' words for its colour, and its hazard statements with their publisher.
- **Reader:** press a tile; a "Role" filter (colour, flux, body) lights one group. Arrow keys move between lit tiles.
- **360 / paper:** the full table is too wide for 360 px: it collapses to the four rows that hold the craft's elements (periods 3 to 6), scrolling inside its frame, with the role list below. On paper: the full table with every lit tile labelled.
- **Why this form:** blue pottery is a short list of elements chosen for what they do in a fire, and the periodic table is the map chemists read that list on. No earlier page drew one. It also puts the hazards where the colours are, which a recipe list does not.

### Fig. 20. Copper: turquoise, light blue or green

- **Shows:** four sources naming copper's colour four ways: turquoise (`38f34785`, `a994d92a`), light blue (`a03bc847`), green (`3eed6f17`), and on a V&A jar of about 1880 green leaves painted in copper oxide on a turquoise copper ground (`5e62c73c`); the Journal of Indian Art's green from copper found with the cobalt (`d38e5fa9`). Chromium gives the green in three other sources (`a03bc847`, `38f34785`, `ab3382a7`).
- **Rests on (more):** why copper gives turquoise in one glaze and green in another: the glaze base, alkaline or lead-rich (**G25**). Without it, the figure shows the disagreement and explains nothing.
- **Form:** a swatch fan in SVG: copper's swatches spread like a fan of tiles, each labelled with its source's word, the held `--dye-copper-turquoise` at the centre and the others in outline until recorded (**G63**). If **G25** is held, a slider "glaze base" from alkaline to lead moves the fan's highlighted swatch, each stop quoted.
- **Plate:** P11, the V&A jar of about 1880 (IS.4-1964), at the V&A's 768 px limit.
- **360 / paper:** the fan at full width with the jar plate below. On paper: the same.
- **Why this form:** the disagreement is real chemistry, not an error: one metal, two glazes. A fan shows the spread of readings at once.

### Fig. 21. Why cobalt is blue (cond.)

- **Shows:** cobalt oxide fired deep blue (`ab3382a7`), the key shade (`7ee1f502`). The cause, cobalt(II) in a four-fold site in the glass absorbing the yellow to red part of the light, is to research with its absorption bands (**G26**).
- **Form:** three.js and SVG. A cobalt ion with its four oxygens turns (molecule kit tokens, `--atom-Co`, `--atom-O`); beside it, a visible spectrum strip with the absorbed bands cut out of it, and the light that remains mixing to blue.
- **If the research fails:** dropped; Fig. 18 carries cobalt's colour by its quotes.
- **360 / paper:** the ion above, the spectrum below. On paper: both at rest.
- **Why this form:** colour is what light is left over, and only a spectrum with bands removed shows it.

### Fig. 22. Four glazes, one hazard

- **Shows:** the glaze as four sources give it:
  - glass, borax and lead oxide with boiled flour; *sindoor* (red lead), *suhaga* (borax) and crushed glass (`165ca232`);
  - borax, *sindhur* or vermilion and glass, melted, powdered and made into a paste with flour (`a0c80965`);
  - one family's sindoor, borax and glass powder melted at 1200 °C and cooled in water (`a6a3e0ed`);
  - powdered glass, borax, zinc oxide, potassium nitrate and boric acid melted together (`89ee3b80`).

  Borax lowers the melting point (`76a21c5a`). The melt is cooled, ground to a frit and mixed with maida and water (`716a3833`). Why the glaze is premelted as a frit is **G27**.
- **Form:** a recipe matrix in SVG: ingredients down the side, the four sources across, each cell a small jar filled where the source lists the ingredient. Lead-bearing cells carry the madder hazard edge, with the word "lead". A thermometer at the side marks the one held glaze temperature, 1200 °C (`a6a3e0ed`), against the firing readings of 750 to 1000 °C (Fig. 29), so the reader sees why the glaze is melted before it is fired.
- **Reader:** press a column to read the recipe; press a row to read what the ingredient does where a source says.
- **360 / paper:** sources become a SegmentedChoice of four; the jars for one source show at a time with the others' presence as dots. On paper: the full matrix.
- **Why this form:** the recipes differ in exactly one dangerous ingredient, and a matrix makes that row visible. The thermometer answers the obvious question of how a glaze melted at 1200 °C sits in a 850 °C kiln, as far as the facts go.

### Fig. 23. Sindoor: red lead or vermilion?

- **Shows:** one word, two substances: the statement of case glosses *sindoor* as red lead (`165ca232`); the head potter's notes write "sindhur or vermilion" (`a0c80965`). Red lead is lead(II,IV) oxide, Pb₃O₄ (PubChem CID 16685188); vermilion is mercury sulphide (record to look up, **G28**).
- **Form:** two specimen cards facing each other across a madder Sources-differ hatch, each with its formula, its PubChem record, its hazards (**G35**) and the quote that names it. No powder colour is drawn until a record quotes it (**G63**).
- **360 / paper:** cards stacked with the hatch between. On paper: the same.
- **Why this form:** an ambiguous craft word that hides a lead or a mercury compound is a health fact, and two cards face to face make the reader hold both.

### Fig. 24. Two yellows

- **Shows:** the old yellow, lead melted with pewter and mixed with sandstone from Karauli (`a04fc858`), and today's cadmium, bright yellow (`ab3382a7`, `38f34785`). What the old yellow is chemically (a lead-tin yellow) is **G29**.
- **Form:** a then-and-now pair of pigment cards in SVG, each with its ingredients drawn as specimens (lead, pewter, Karauli sandstone; cadmium), linked to their element tiles in Fig. 19 and their place pins in Fig. 34.
- **360 / paper:** cards stacked. On paper: the pair.
- **Why this form:** two yellows a century apart carry the craft's whole shift, from a recipe of local stone and metal to a bought pigment.

### Fig. 25. Too thick, too thin

- **Shows:** the glaze coat must be even: too thick gives a matte finish, too thin leaves the pores exposed (`4ee62b1c`).
- **Form:** an SVG section through a porous body under three glaze coats: thin (pores open at the surface), even (a smooth, glossy skin), thick (a matte skin). No thickness numbers unless a source gives them (**G34**).
- **Reader:** a three-stop slider; each stop shows its section and its quote.
- **360 / paper:** the section full width. On paper: three sections side by side.
- **Why this form:** both faults are surface effects of a thickness, and only a section shows the thickness and the surface together.

### Fig. 26. Lead out, five times stronger

- **Shows:** the craft was ailing partly because of lead in body and glaze (`9143a326`), with water leaking through a porous body and glaze blackening (`81db30f6`). CGCRI's 2003 intervention eliminated lead (`2854d270`, `8cd61a86`) and reported a body five times stronger (`2854d270`); CSIR reports about 150% higher dry strength and about 405% higher fired strength (`51d24ae8`; its quote must be restored, **G14**). The body became export-worthy, with no leakage or blackening (`8182bd0b`), and the technology was transferred to clusters around Jaipur (`5d109368`).
- **Form:** an SVG load test. Three identical tiles rest on two supports; weights stack on each until it would break, in proportion to the cited strengths: the old body at 1, the lead-free dry body at 2.5 (150% higher, computed), the lead-free fired body at about 5 (405% higher, computed; the 2003 paper's "five times"). The multipliers are labelled as computed from the quoted percentages.
- **Reader:** press "Load" to stack the weights tile by tile. Under reduced motion the stacks show at once.
- **360 / paper:** the three tiles across, the stacks rising. On paper: the stacks with their values.
- **Why this form:** "405% higher" is hard to feel; five stacked weights against one are not. The two sources agree, and the stacks show that they do.

---

## 6. The fire

### Fig. 27. One firing, not two

- **Shows:** blue pottery needs one firing for both baking and glazing, unlike clay pottery, which needs two (`a7d96aab`); the GI's step *pakana* (`9f669c93`).
- **Form:** two kiln tickets in SVG, the clay pot's with two firings and the blue pot's with one, each a strip with the pot drawn at its state before and after. No temperatures appear on the clay ticket unless a source gives them for the craft compared.
- **360 / paper:** the tickets stacked. On paper: the same.
- **Why this form:** a firing saved is fuel, time and a risk of cracking saved. Two tickets make the count a thing to see.

### Fig. 28. Load the dome kiln

- **Shows:**
  - the traditional kiln resembles a dome whose door, also its chimney, sits at the apex (`18d4aa26`);
  - pieces are stacked so they do not touch, the kiln is closed from the top, and the open centre lets the heat of wood or charcoal circulate (`5a67d571`);
  - products stuck to each other risk turning black, so stacking is careful (`f1c4cd81`);
  - fuels: seasoned *khezadi* wood and charcoal (`a8f17a52`), charcoal in a closed kiln (`58c49cfa`), wood (`6dbbd10d`), and diesel and gas furnaces in some places (`e14320d4`).
- **Form:** three.js. A dome kiln in cutaway turns in the reader's hand. A tray of pieces waits beside it (a vase, bowls, plates, tiles, drawn from the range in Fig. 4). The reader drags each into the kiln; a piece that touches another is ringed and labelled "touching: may turn black" (`f1c4cd81`). "Close the top" seals the dome. A fuel switch shows the wood and charcoal kiln or the diesel furnace, each with its source.
- **Reader:** drag to place, drag the background to turn, press "Close the top". Keyboard: a list of pieces and slots, placed with Enter. Under reduced motion the kiln is shown loaded correctly, at rest, with the touching example beside it as a still.
- **360 / paper:** the kiln at 1:1, the tray below as a row; on a phone, tap a piece then tap a slot. On paper: the kiln loaded, in section, with the touching example.
- **Why this form:** loading is a skill of space: nothing may touch, the centre must stay open. A kiln the reader loads teaches both rules by letting them break one.

### Fig. 29. Four firings on one clock

- **Shows:** the firing as four sources give it:
  - 750 to 850 °C for about five hours, opened on the third day (`f4cf5943`);
  - 800 to 850 °C for six hours in a closed charcoal kiln (`58c49cfa`);
  - 1000 °C reached in eight hours in oxidation in a wood kiln (`6dbbd10d`);
  - 4 to 5 hours, kept gradual because changes in temperature might crack the products (`d4d26f09`);
  - and cooling for 2 to 3 days (`3570113e`) or about three days (`c1a4d501`).
- **Form:** a temperature–time figure in SVG on a broken axis: hours for the heating, days for the cooling. Each source is a ribbon drawn only between the points it states: a band where it gives a range, a point where it gives one value, nothing where it is silent (no curve is invented between a start and an end). The 750 to 1000 °C span carries the madder Sources-differ hatch. A dashed reference line marks 573 °C (`984c0242`), linking to Fig. 30.
- **Reader:** press a ribbon to read its source; press the 573 °C line to go to Fig. 30.
- **360 / paper:** the axis runs down the screen (time vertical), ribbons side by side. On paper: the full figure.
- **Why this form:** the sources disagree by 250 °C and three hours, and a shared clock shows how far without picking a winner. The broken axis shows that cooling takes ten times longer than firing.

### Fig. 30. 573 °C: the quartz step

- **Shows:** at ambient pressure alpha quartz changes abruptly to beta quartz at 573 °C (`984c0242`), reversibly and suddenly, with an abrupt change of volume that strains the body around it (`7a6778e6`). The blue pottery body is 80 per cent quartz after firing (`a3012896`). The kiln cools for about three days, avoiding rapid changes that easily crack the ware (`c1a4d501`), and firing is kept gradual (`d4d26f09`).
- **Rests on (more):**
  - a quoted, scholarly source for the step and its size in a fired body (dilatometry), since `984c0242` and `7687cf86` are Wikipedia and the dilatometer fact `18419744` is an unquoted Clay-family hypothesis (**G15**, **G30**);
  - a source tying the cooling cracks of quartz-rich bodies to this step (dunting) (**G30**). Until held, the figure states the two facts side by side and marks the link Inferred.
- **Form:** two linked views:
  - **three.js lattice:** a small block of quartz's SiO₄ framework in alpha form, which straightens to beta as the temperature slider passes 573 °C, using the molecule kit's tokens for Si and O;
  - **SVG dilatometer trace:** length against temperature, with the step at 573 °C drawn to the size a held source gives (**G30**).

  A third panel shows a pot wall in section cooling through 573 °C: slowly, the wall passes intact; quickly, a crack opens at the rim. The crack is drawn only once **G30** holds a source; until then the panel shows the two cooling times with their quotes.
- **Reader:** drag the temperature slider from 25 °C to 900 °C and back. Under reduced motion the lattice shows both forms as stills.
- **360 / paper:** lattice above, trace below, the section last. On paper: the alpha and beta lattices, the trace and the section.
- **Why this form:** a body that is mostly quartz carries quartz's one abrupt change through every firing, and the three-day cooling is the craft's answer. A lattice that snaps at one temperature, tied to a trace and a pot wall, shows cause and consequence at three scales.

### Fig. 31. Why the fire starts slow (cond.)

- **Shows:** firing is kept gradual because changes in temperature might cause cracks (`d4d26f09`). The Clay family's account, residual water turning to steam faster than it escapes and bursting the ware (`f90a3953`, `6e79fcd3`, `7b429270`), is an unquoted hypothesis to be held with a quote first (**G15**, **G31**).
- **Form:** an SVG pore-scale view: water in a pore, a pressure gauge, and the pore's exit. On a fast rise the gauge passes the line and a flake lifts; on a slow rise the vapour leaves.
- **If the research fails:** dropped; Fig. 29 carries `d4d26f09` alone.
- **Why this form:** steam pressure happens inside a pore, and only a pore-scale view shows it.

### Fig. 32. Black where they touch (cond.)

- **Shows:** products stuck to each other in the kiln risk turning black (`f1c4cd81`); once made, a piece cannot be reworked, and the smallest mistake could crack it or turn it black (`d97aef30`); lead-free ware is free of blackening (`8182bd0b`), where the old glaze blackened (`81db30f6`).
- **Rests on (more):** why touching pieces blacken (local reduction, fused glaze, trapped carbon) from a source on this ware or on glazed ware in general (**G32**).
- **Form:** an SVG close-up of two glazed pieces on a kiln floor: apart, both clean; touching, a dark patch spreads from the contact, drawn only as the facts state ("turn black") and never in an unrecorded colour (**G63**).
- **If the research fails:** the pair of drawings with the quotes, and no cause drawn.
- **360 / paper:** the pair side by side. On paper: the same.
- **Why this form:** the defect is local, at a point of contact, and a close-up of that point is what a reader needs.

---

## 7. Why Jaipur

District values come from the site's own Jaipur data (`/api/map/districts/102`); none is typed in. The chapter's maps sit on the Survey of India outline with its caption.

**Chapter opener:** no open picture of Kot Jewar or its rooftops exists (**G59**). Until the field team photographs it with consent, the chapter opens on Fig. 33's map, designed as the opener (lesson 6).

### Fig. 33. The cluster, by every spelling

- **Shows:** where the craft is practised:
  - many villages of Jaipur district, the statement of case naming Nevta, Muhana, Mahalan and Kotjewar (`20242bb7`; its quote also names "Sanganeq", probably Sanganer, **G18**);
  - the CBSE manual's Neota, Mehla, Mohana and KotJewar (`2f5b7610`);
  - Neota and Kotjewar among the Kumhar, Muslim, Natt, Rajput and Regar communities (`4f8cf274`);
  - Kot Jewar about 40 km from Jaipur (`6d7c8cec`), once a hub, while units at Jaipur, Mahla and Nevta shut down (`ad5fe481`);
  - the GI's area, all of Rajasthan, in class 21 (`d65012c4`).
- **Rests on (more):** each village's coordinates from Wikidata or the LGD village directory (**G36**); a 2024 survey that sampled 50 artisans each in Kot Jewar, Neota, Sanganer and Amer (Mishra and Doraya, journal quality to grade, **G36**), which would add Sanganer and Amer as named centres.
- **Form:** an SVG map of Jaipur district on the site's base, with relief and the district outline. Each village is a paper-disc marker carrying every spelling its sources use, stacked (Neota / Nevta), each spelling linked to its source. A ring at 40 km from Jaipur city tests Kot Jewar's distance (the distance computed and marked Inferred). Villages where a source says units shut are marked with a hollow disc and the source's date. An inset shows Rajasthan with the GI's area hatched in terracotta (the place pattern) and the district outlined.
- **Reader:** press a village for its sources; the ranked list beside the map gives the villages by number of sources naming them.
- **360 / paper:** the map full width with the list below. On paper: map and list.
- **Why this form:** the cluster is a few villages with shifting names, and a map that stacks each place's spellings resolves them where the reader can see they are one place.

### Fig. 34. A palette mined in Rajasthan

- **Shows:** each colour pinned to where its source says its material came from:
  - cobalt blue: *jeypoorite* and *seypoorite* from Khetri (`3f7ae37f`), near Bhagore on the Raja of Khetri's estate (`b0e4c964`);
  - copper green, from the same mines (`d38e5fa9`);
  - purple: *saind*, a stone of Bharatpur district (`f0fe6eb9`);
  - yellow: sandstone of Karauli, with lead and pewter (`a04fc858`);
  - the body: clay and felspar from Jaipur State (`81ae4418`); quartz and fuller's earth today, their sources to research (**G05**, **G06**, **G37**).
- **Rests on (more):** Khetri's coordinates (Wikidata Q2234697, 75.80 E 27.98 N, Jhunjhunu district, CC0); Bhagore, Bharatpur's saind locality and Karauli's quarries (**G37**); the district LGD codes for Jhunjhunu and Karauli, for the site's district data (**G39**). Bharatpur is held as a page key (LGD 91).
- **Form:** an SVG map of Rajasthan. Each source place is a pin carrying a small swatch of its fired colour (`--dye-cobalt` held; the others as named outlines until recorded, **G63**). A thread runs from each pin to Jaipur, its length labelled as a computed distance. The pins are toggled by colour.
- **Reader:** press a colour to light its pin, its thread and its sources; a "Then and now" switch dims the historical sources and lights today's bought oxides (the Ceramics Monthly and CBSE lists), which have no place. With **G37** held, the switch also carries the Indian Bureau of Mines' line that India has no production of cobalt from primary resources and meets its demand by imports, so the Khetri pin is drawn hollow in the "now" state.
- **360 / paper:** Rajasthan fills the width; the colour list below. On paper: all pins and threads with a key.
- **Why this form:** a palette is usually a row of swatches. Here each swatch had a place, and only a map shows that the blue of Jaipur came from 150 km north. Its "then and now" switch shows the palette losing its places.

### Fig. 35. Jeypoorite: a mineral named for Jaipur (cond.)

- **Shows:** the cobalt ore the sources call *jeypoorite* and *seypoorite*, "forms of cobalt oxide" (`3f7ae37f`). Leads (**G38**): Hendley's 1895 Handbook, ore "known under the name of Syepoorite or Jeypoorite"; Mindat and Webmineral's "jaipurite", a cobalt sulphide (CoS), first named syepoorite in 1849, type locality the Khetri mines, its standing with the IMA questionable; the 1911 Britannica's cobaltite crystals "found at Khetri in Rajputana", known as *sehta*, "used by Indian jewellers for producing a blue enamel". If held, the craft sources' "oxide" and the mineralogists' "sulphide" are a Sources-differ, and the figure shows both.
- **Form:** a specimen card with the mineral's crystal drawn in three.js from its stated structure, its name's history, and a Sources-differ note if the mineralogy disagrees with the craft sources.
- **If the research fails:** the card with the sources' words only, no crystal.
- **Why this form:** a mineral named after the city is the strongest evidence of the blue's local origin, and a specimen card is how minerals are shown.

### Fig. 36. The drying roof: a year over Kot Jewar

- **Shows:**
  - pieces dry in the abundant sunlight on rooftops and courtyards (`1d225cd3`);
  - the monsoon halts production because the traditional technique relies on sun-drying (`a5174681`);
  - the GI says the quartz composition suits the hot, dry climate (`460a469b`);
  - Jaipur district's monthly rain, CHIRPS 3.0 normals 1981 to 2025: January 6.7, February 6.4, March 5.8, April 3.8, May 19.5, June 57.0, July 211.2, August 234.2, September 101.7, October 14.1, November 3.4, December 1.7 mm; 0.91 of the year's rain falls in June to September;
  - monthly mean temperature, CHELSA 1981 to 2010: 14.5 °C in January to 33.4 °C in May; the warmest month's maximum 39.65 °C and the coldest month's minimum 7.94 °C.
- **Form:** a flat roof drawn from above as a 3 × 4 grid of roof tiles, one per month. Each tile is shaded by its month's rain on the `--rain` ramp and carries its temperature in tabular figures. Drawn pots sit drying on the dry months' tiles; the monsoon tiles are drawn empty, because `a5174681` says production halts in the monsoon. Nothing is drawn of where the pots go. Which months the held source means by "monsoon" is not stated; the figure uses the dataset's June to September season and says so in its caption until **G08** holds a source naming them. Leads: IMD's Jaipur climate note ("July and August are the rainiest months"; the monsoon "withdraws in the middle of September"), and Swami and Sharma's Kot Jewar study (production suspended through the monsoon, mass production starting "as soon as the monsoon season is finished and Ganesh Chaturthi arrives"). With them the roof's indoor months are drawn from words, not from the dataset.
- **Reader:** press a month for its values and the work the sources tie to it; "All 12 months" opens the table.
- **360 / paper:** the roof fills the width, three tiles across. On paper: the roof with every value labelled.
- **Why this form:** the craft's calendar is decided on a roof, and a roof plan of twelve months turns the climate normals into where the pots can be. It is a different form from Sanganeri's radial year, as the lead asked each page to have its own.

### Fig. 37. Forty-five years over Jaipur

- **Shows:** CHIRPS 3.0 annual rain over Jaipur district, 1981 to 2025: mean 665 mm, Theil–Sen trend +57.4 mm a decade (p 0.01), coefficient of variation 0.29, driest 252 mm in 2002, wettest 1,153 mm in 2024. GHCN-CAMS annual mean temperature: mean 25.61 °C, +0.10 °C a decade (p 0.04), coolest 24.30 °C in 1997, warmest 26.54 °C in 2009. Lettered events from the craft's own dates: 2003, the lead-free glaze (`2854d270`); 2008, the GI certificate (`79981bb5`).
- **Form:** twin stripes in SVG: a row of 45 rain stripes on the `--rain` ramp above a row of 45 temperature stripes on the `--heat` ramp, sharing one year axis. Each row carries its trend as a labelled line over a ground halo. The event letters sit between the rows.
- **Reader:** press a year for its two values; "All 45 years" opens the table.
- **360 / paper:** 45 stripes of 7 px each across 320 px of plot. On paper: the same with labelled extremes.
- **Why this form:** two series over one span read best as two stripes sharing an axis, and one figure replaces the two stock charts a climate section usually carries. The craft's dates between them place its history in the same years.

### Fig. 38. A quarter clay underfoot, one part in fifty in the pot

- **Shows:** Jaipur district's soil, SoilGrids 2.0 district means at 0 to 5 cm: sand 47.8%, silt 28.6%, clay 23.6% (to 24.5% at 15 to 30 cm), pH 7.45; and the workshop dough's fuller's earth, 1 part in 50 (`d17e84b4`). The figure sets the two side by side and claims no cause: no held source says why the potters do not use the local soil (**G21** may find one).
- **Form:** two cores in SVG: a soil core in three depth bands, each band a stacked bar of sand, silt and clay on the `--earth` ramp, beside the dough's core from Fig. 6. A one-line caption states both values and their sources.
- **360 / paper:** the cores side by side. On paper: the same.
- **Why this form:** a pottery that uses almost no clay sits on ground that is a quarter clay. Two cores make the contrast the reader's own observation, without the page claiming a reason it does not hold.

---

## 8. The land

ECOLOGY and BOTANY hold no facts yet. This chapter is where their research goes. Each figure is conditional and names its fallback; the chapter is built only if at least three of its six figures are held, and otherwise its held figures move into the Dough and Why Jaipur chapters.

### Fig. 39. The katira tree (cond.)

- **Shows:** the plant behind *katira gond* (`fd9035ea`, `aa1baa13`; "natural resin" in the statement of case) and what the gum does in the dough (**G09**). The leads disagree, and the figure keeps them apart: craft sources call it "banyan tree gum" (the 2010 AIACA study; Swami and Sharma 2025) or tragacanth (Gaatha); a CBSE manual says it "acts as an adhesive"; botanists give gum katira as the exudate of *Cochlospermum religiosum* (Singh et al. 2022, *Polymers*, CC BY), while FAO's karaya specification lists "Kadaya, Katilo, Kullo, Kuterra" as trade names for the gum of *Sterculia urens* or *Cochlospermum gossypium*, and tragacanth comes from *Astragalus*. Accepted names from World Flora Online.
- **Form:** a herbarium sheet in SVG line drawing with three candidate plants side by side, each labelled with the source that names it and joined to the word *katira* by a thread; the Sources-differ hatch runs between the craft sources' names and the botanists'. Under it, the gum's stated job ("adhesive"; "high water retention" in the botanical paper) drawn as a bridge between two grains (Fig. 10).
- **If the research fails:** the sheet becomes a single card with the local name and its quote, inside Fig. 10.
- **Why this form:** a herbarium names a plant as botanists do, and the trunk section shows where the gum comes from.

### Fig. 40. Saaji: soda from desert plants (cond.)

- **Shows:** one word, four glosses: *saaji* as soda bicarbonate (`fd9035ea`), *sajjt* as borax (`aa1baa13`), *saji* as rock salt (AIACA 2010), and saaji as "an edible salt generally used in making papads" (D'Source) and "used as binder" (CBSE). An arid-zone review (Singh et al. 2019, *Annals of Arid Zone*) says *Haloxylon recurvum*, *Salsola baryosma* and *Suaeda fruticosa* have been used to make *saji*, "a mixture of sodium and potassium bicarbonate", for the papad industry, and warns of their overexploitation; it never mentions pottery, so the link from plant to pot runs only through the papad salt and is marked Inferred (**G10**).
- **Form:** a four-path diagram in SVG: a halophyte burned to ash, a bought bicarbonate, borax and rock salt, each ending at the dough's grid scoop (Fig. 6), with the Sources-differ hatch between them and the plant path drawn dashed as Inferred.
- **If the research fails:** the two quotes face to face in Fig. 6's legend.
- **Why this form:** one local word may name a plant ash or a bought chemical, and two paths to one scoop show the ambiguity honestly.

### Fig. 41. What fires the kiln (cond.)

- **Shows:** the kiln's fuels and their ecology: seasoned local *khezadi* wood, with charcoal essential (`a8f17a52`); diesel and gas furnaces replacing wood and charcoal in some places (`e14320d4`). To hold (**G01** to **G03**): the AIACA study's "the gathering of firewood for the kilns poses a further environmental hazard, especially in an arid zone such as Rajasthan", and its wood-fired kilns' smoke; Hendley's 1895 account of fuel "very dear in Jeypore" and of "khejra (*Prosopis spicigera*) jungle" in Shekhawati; khejri as firewood of about 5,000 kcal/kg, lopped in winter (Winrock, 1991). Khejri's numbers are a disagreement worth drawing: a CAZRI study reported by Mongabay (2025) gives about 90 trees a hectare in the 1950s and 60s falling to about 35 in the 2010s, while a remote-sensing study of part of Nagaur (2018) found more trees in 2013–14 than in the 1960s. No source yet equates *khezadi* with khejri, and none gives the fuel a firing takes; until one does, the figure never names the tree as the kiln's.
- **Form:** two panels in SVG. A kiln's fuels as drawn stacks (wood, charcoal, a diesel drum, a gas cylinder), each with its source, no quantity drawn unless one is held. Beside it, a hectare of khejri drawn twice, 90 trees and 35, from the CAZRI figure, against the Nagaur study's rise, with the Sources-differ hatch and each study's place and years.
- **If the research fails:** the khejri panel stands only if a source ties khejri to the kiln; otherwise the figure is dropped and Fig. 28's fuel switch carries `a8f17a52` and `e14320d4`.
- **Why this form:** fuel is the craft's largest draw on the land. A hectare of trees drawn at two counts is a density a reader can see, and the two studies' disagreement is part of the fact.

### Fig. 42. The squirrel's tail (cond.)

- **Shows:** outlines drawn with a squirrel-tail brush the painters make themselves (`3fe08915`); to hold (**G04**): the AIACA study's brushes "from the tails of dead ground squirrels, which are frequently found run over"; a CBSE manual's "now with the ban on these material artisans buy brushes from market", echoed by D'Source; the Wildlife (Protection) Act's Schedule IV entry "Five-striped palm squirrel (*Funambulus pennanti*)", added in 1980, and its standing after the 2022 amendment (not yet verified); IUCN's Least Concern assessment. The field team's fine brush (`field-f2d9fd8299b8`) is shown as a plate and never named as squirrel hair unless a source says so.
- **Form:** a specimen plate in SVG: the brush drawn in line at the size a source gives (no size from the photograph), the animal's plate from an open picture, and a card with the law's words.
- **If the research fails:** a single brush plate with `3fe08915`'s quote, inside Fig. 15.
- **Why this form:** a brush made from an animal ties the painter's line to an ecology and a law, and a specimen plate holds tool, animal and statute together.

### Fig. 43. Quarry, pit and glass bin (cond.)

- **Shows:** where the body's materials come from and at what cost to the land: the clay and felspar the 1895 Handbook placed in Jaipur State (`81ae4418`); to hold (**G05**, **G06**): quartz from "Ajmer, Beawar, Udaipur and Neem ka Thana" (D'Source), from Beawar (AIACA 2010; Swami and Sharma 2025); fuller's earth, of which "about 74% of the total resources are located in Rajasthan" (Indian Bureau of Mines, 2024); glass that "is actually a reuse of used glass articles" (CBSE), bought as scrap at Rs 8 to 10 a kilogram where it was once free (D'Source), and the leaded "green glass" phased out at Kot Jewar (AIACA); a quartz-feldspar lease near Masuda in Ajmer before the National Green Tribunal (2024, context only).
- **Form:** a flow map in SVG on the same Rajasthan base as Fig. 34: a stream from each source to Jaipur, its width set by the material's parts in the dough (40 quartz, 7 glass, 1 fuller's earth, `d17e84b4`), its origin pinned only where a source names it.
- **If the research fails:** the stream widths alone, drawn from a single "source not named" node, inside Fig. 6.
- **Why this form:** the body is 80 parts in 100 quartz, so the craft's footprint on the land is mostly a quarry. Widths by recipe parts show which material matters most.

### Fig. 44. Flour, gum and ash: the plant matter that burns away (cond.)

- **Shows:** the plant materials that go into the pot and do not come out of the fire: *maida* in the white ground coat (`d6bd5eac`) and in the glaze paste (`716a3833`), boiled flour in the statement of case's glaze (`165ca232`), starch in the School of Art's body (`a78353ef`), edible gum in the paint (`37b8d58a`), and *raakh*, wood ash, in the mould (`cabbbe10`). The plants behind each, and what each does before it burns out, are to research (**G11**, **G12**, **G13**).
- **Form:** a "before and after the fire" ledger in SVG: each plant material a row with its plant drawn in line, its job before firing (where a source states one), and an empty outline in the "after" column.
- **If the research fails:** the rows with their quotes only, without plants or jobs, placed under Fig. 3.
- **Why this form:** a pot that uses no clay leans on flour and gum to hold together until the fire, and a before-and-after ledger shows that they are scaffolding, gone once the glass has melted.

---

## 9. History

**Chapter opener:** P13, the Met's Multan stonepaste tiles (late 15th century), clearly captioned as the tradition the sources trace the craft to, never as Jaipur's.

### Fig. 45. The road of the blue

- **Shows:** the route the sources give, each stop with its source and its date as the source states it:
  - Mongol artisans combining Chinese glazing with Persian decoration (`1e9406c3`);
  - tiles for mosques, tombs and palaces in Central Asia (`abb2dee0`);
  - to India in the 14th century, with early Muslim rulers and Turkish conquests (`78ca2cb4`);
  - Kashmiri potters, then the plains of Delhi, then Jaipur in the 17th century (`71341e8b`);
  - from Persia and Afghanistan by way of the Mughal courts (`7ab95b71`);
  - Delhi and Khurja to Jaipur under Ram Singh II (`75a15eb0`, `04e3409d`); artisans sent to Delhi to learn (`0e9c0f5b`);
  - two brothers from Achnera near Agra (`ac36d1cd`); a Delhi potter and then a family from Biana in Bharatpur State at the School (`3da710ec`); a pupil of Bhola, Delhi's fritware maker (`9e9a6286`).
- **Rests on (more):** a map base beyond India (Natural Earth, as the lead decided for Sanganeri's flowers map; **G40**), and the named places' coordinates (**G36**, **G41**). Sources that place the stonepaste body's origin (Kashan and the treatise of Abu'l-Qasim of 1301) would add the body's road beside the glaze's (**G41**).
- **Form:** an SVG map from Central Asia to Jaipur on Natural Earth land, with India under the Survey of India outline. Each stop is a numbered disc; arcs join stops in the sources' order, each arc labelled with its date as quoted (a century, a year or "under Ram Singh II"). Stops from one source share an arc style, so a reader sees which sources tell which part of the road.
- **Reader:** it draws its arcs once in view, one stop a beat, with one Pause; pressing a stop shows its quote. The ranked list beside it gives the stops in order. Under reduced motion all arcs are drawn at once.
- **360 / paper:** at 360 the map crops to Persia and India, with Central Asia as an inset; the list below. On paper: the whole map and list.
- **Why this form:** the claim is a journey across a continent and five centuries. A map with dated arcs shows distance and order together, and keeps each source's version of the road apart.

### Fig. 46. When did the blue reach Jaipur? Five answers on one ruler

- **Shows:** the arrival as each source dates it:
  - 1562, Akbar's gifts, including Khurja ware, developed under "Sawai Ram Singh I" (`02e6c630`; probably Ram Singh II, **G18**);
  - Man Singh I, the first to bring blue and white (`4e95a305`), possibly only for a time (`e7fcdbb7`, a hypothesis);
  - the 17th century (`71341e8b`);
  - the 19th century, from Delhi and Khurja (`04e3409d`, `75a15eb0`);
  - 1866, when the School of Art opened, before which "pottery of any value" was not made in Jaipur (`baab2cc0`, `e67ffd9c`).
- **Form:** an SVG ruler from 1500 to 1900, each source a bar or tick at its date (a century as a bar, a year as a tick, a reign as a bar once its years are sourced, **G48**), with its grade beside it. Hypotheses take the dashed ink-2 rule and the word Hypothesis.
- **Reader:** press a mark for its quote.
- **360 / paper:** the ruler runs down the screen. On paper: across the page.
- **Why this form:** five answers to one question are a measure of uncertainty, and a ruler shows how far apart they lie.

### Fig. 47. Two legends: a kite string and a poisoned dish

- **Shows:** the GI application's legend of a potter named Churamani who beat the Maharaja's kite master with a string coated in glass dust (`bbc44919`, hypothesis); one family's telling, of two forefathers from Iran or Iraq who cut the Maharaja's kite (`092b24c1`, hypothesis); the School's Churaman and Kaluram from Achnera (`ac36d1cd`, a record, not a legend). And the belief that blue pottery let Mughal kings detect poisoned food by a change in the glaze's colour (`7d5bad57`, hypothesis).
- **Form:** a typographic SVG spread. A kite's string runs across the page and carries the two tellings as labels along it, with the School's record pinned below as the documented name. The poison legend sits on a drawn dish on the facing side. Every legend carries the dashed rule and the word Hypothesis.
- **Comic:** if the owner chooses this page for a comic, six panels of the kite legend made by the team with Gemini or ChatGPT only (rule 6), each captioned with its cited sentence.
- **360 / paper:** the string runs down the screen; the dish below. On paper: the spread.
- **Why this form:** legends are told, not dated, and a typographic spread that keeps them apart from the record shows a reader which is which.

### Fig. 48. The School of Art's potters, 1866 to 1957

- **Shows:** the School's pottery as its records give it:
  - set up by Ram Singh II in 1866 (`e67ffd9c`); Churaman heading its section from 1866 (`ac36d1cd`);
  - a Delhi potter first, then a family from Biana (`3da710ec`); a pupil of Bhola (`9e9a6286`);
  - moulds of clay baked before use, the moulded pieces sun-dried on a slab (`b9849d54`);
  - displayed at the 1883 Jaipur Exhibition under the director Opendronath Sen (`dfff289f`);
  - the 1905 catalogue (`db7e1c02`; Fig. 49);
  - closed in 1954 (`21261e46`) or 1957 (`9183dbc7`), the sources differing (**G47**).
- **Form:** a drawn register in SVG: a ruled ledger page, one line per dated entry, with the names as the record gives them and the source in the margin. The closing line carries both years in the madder Sources-differ hatch.
- **Reader:** press a line for its quote.
- **360 / paper:** the ledger's columns fold to two (date, entry); source on press. On paper: the full ledger.
- **Why this form:** the School is the craft's institution, and its own form of record, a register, reads as an archive. It also keeps the sources' dates and names exact.

### Fig. 49. The 1905 price list

- **Shows:** the Jaipur School of Art catalogue for 1905 priced its pottery from four annas for a small menu-holder to five and a half rupees for a twenty-inch vase, across 87 specimens (`db7e1c02`). The anna's value in rupees is to be sourced before the figure converts (**G44**).
- **Form:** an SVG price ladder: the twenty-inch vase drawn with a 20-inch scale bar at the top rung, the menu-holder at the bottom, each rung its price in the catalogue's own words, and a coin row showing annas and rupees once **G44** is held. No size is drawn for the menu-holder, whose size the source does not give.
- **Reader:** press a rung for its quote.
- **360 / paper:** the ladder fills the column; the vase scaled with its 20-inch bar. On paper: the vase at 1:2 with its scale bar, since 20 inches does not fit A4.
- **Why this form:** a price list is a ladder from cheapest to dearest, and drawing the dearest piece against its height gives the money a size.

### Fig. 50. Three revivals, two declines

- **Shows:**
  - the first revival: the School of Art from 1866 (`e67ffd9c`); rulers partial to blue-glazed ware, Rambagh Palace's fountains lined with blue tiles (`00b50992`);
  - a decline: one family guarding its secrets (`f2227754`), waning patronage and modern technology (`9fdf11e0`), utility wares for a middle class (`e3fcc5fa`), almost vanished by independence (`21261e46`);
  - the second revival: Kamaladevi Chattopadhyay assigning Kripal Singh Shekhawat from the 1950s with Gayatri Devi's support (`e7894867`), Gayatri Devi's "third dose of life" after the School closed (`9183dbc7`), the Maharani Gayatri Devi girls' school the first to support it (`688b2e74`), Shekhawat's boost in the 1960s (`3dc25347`), the Shilp Kala Mandir of 1963 (`1646a778`), the Albert Hall Museum's pieces as his reference (`1a65cef5`), the Padma Shri of 1974 (`967edcd7`);
  - a second decline: lead in body and glaze (`9143a326`);
  - the third revival: the lead-free body and glaze of 2003 (`2854d270`) and the GI of 2008 (`79981bb5`).
- **Form:** an SVG timeline drawn as three kiln-firing arcs along one time axis, one per revival, with the declines as gaps between them. The arcs have no height scale, because no source measures the craft's size over time, and the caption says so.
- **Reader:** press an event for its quote and source.
- **360 / paper:** the axis runs down; arcs become brackets. On paper: across the page.
- **Why this form:** the story is cyclic, and three arcs on one axis show the cycle without inventing a measure of rise and fall.

### Fig. 51. The chini-khana wall

- **Shows:** the Mughals' chini-khanas, which housed their collections of Chinese and Persian pottery, inspired the artisans (`f876284e`); pickle jars called martabans, named after the Burmese fort through which they came, were copied first in Delhi and later in Jaipur (`ded33f4d`); Jaipur's rulers liked blue-glazed ware, and Rambagh Palace has blue-tiled fountains (`00b50992`); the Mughals wanted tiles for mosques like Persia's, the Jaipur Maharajas for architectural extravagance (`45d24335`).
- **Form:** a wall of niches drawn in SVG, the form of a chini-khana itself. Each niche holds one object type the sources name (a martaban, a tile, a fountain's lining, a vase, a plate), as a museum plate where an open picture exists ("Pictures, slot by slot") or as a line drawing otherwise, captioned with its source.
- **Reader:** press a niche for its quote and the object's record.
- **360 / paper:** the wall two niches across. On paper: the full wall.
- **Why this form:** a chini-khana is a wall built to show pots, and drawing the evidence in one makes the form of the influence its frame.

### Fig. 52. Like Delhi, in some respects better

- **Shows:** the Journal of Indian Art in 1916: Jaipur ware practically the same as Delhi pottery, in some respects an improvement (`431c9719`); fine white pottery with a thick semi-translucent glaze, like the Egyptian ushabti, as Birdwood wrote (`943280a2`); the V&A's School of Art jars, feldspar and starch, from a pupil of Bhola, Delhi's fritware maker (`a78353ef`, `9e9a6286`).
- **Form:** a comparison card in SVG: two vessels side by side, Delhi and Jaipur, each a museum plate where an open picture exists (**G60**), with the 1916 judgement between them and each claim pinned to the plate it is about.
- **360 / paper:** plates stacked. On paper: side by side.
- **Why this form:** a judgement of likeness needs the two things side by side.

---

## 10. Market and GI

**Chapter opener:** P19, blue pottery set out for sale at Amer fort, Jaipur.

### Fig. 53. Two GI marks on one clock

- **Shows:**
  - the word mark: application 66 filed on 14 August 2006 (`3c970169`), published in Journal Supplement 1 on 24 March 2008, certificate 74 on 10 July 2008 (`79981bb5`), valid up to 13 August 2026 (`560e887d`); all of Rajasthan, class 21 (`d65012c4`); 160 authorised users (`b1f98ee4`; the count is read from the last row's serial number, **G18**);
  - the logo: application 540 filed on 28 December 2015 (`975cc0ac`), Journal 93, certificate 293 on 29 April 2017, valid to 27 December 2025 (`6d75a5f4`);
  - the GI year as the press gives it: 2006 (`3cb324eb`, `f0159f9d`), the filing year; 2008 (`3088930e`), the certificate year.
- **Rests on (more):** both validity dates have passed. The registry's current status, renewed or lapsed, must be read before the figure is drawn (**G19**). The figure draws only what the registry states on the day it is read.
- **Form:** two concentric clock rings in SVG, the word mark outside and the logo inside, each ring a decade from filing, with the dated steps as ticks and the validity end as a terminal mark. The press's two years sit outside the ring with the Sources-differ hatch, each pointing to the step it actually names. 160 small dots form a band under the ring, one per authorised user.
- **Reader:** press a tick for its record.
- **360 / paper:** the rings at full width, the dots wrapping below. On paper: the same.
- **Why this form:** a GI is a set of dates that recur, and a clock shows the renewal cycle that a list hides. It also resolves "2006 or 2008" by showing that both are steps on one ring.

### Fig. 54. A hundred into the kiln

- **Shows:** one family's manufacturing ratio is 50:50, so half the items are fit for sale after firing (`abc40ab1`); The Federal gives a damage ratio of 30 to 40%, and any breakage after firing means starting again (`7582ae29`); a piece cannot be reworked, and the smallest mistake can crack it or turn it black (`d97aef30`); a hundred pieces take about fifteen days, as one does (`8a9d86ab`).
- **Form:** a kiln load of 100 drawn pieces in a 10 × 10 grid (an isotype). A SegmentedChoice switches between the two sources: "50:50" marks 50 pieces cracked; "30 to 40%" marks 30 cracked and 10 more in the madder Sources-differ hatch for the range. Cracked pieces carry a crack line, never a colour no fact states.
- **Reader:** switch sources; press "Start again" to see the fifteen days of Fig. 17 begin over for the cracked pieces.
- **360 / paper:** the grid at 10 × 10, 30 px pieces. On paper: both readings side by side.
- **Why this form:** loss is counted in pieces, and a hundred drawn pieces with their cracks show a rate as objects, which a percentage bar does not.

### Fig. 55. Look-alikes

- **Shows:** artisans are forced to keep low rates because cheap factory-made look-alikes compete (`6af3bfda`); producers elsewhere, including abroad, sell similar goods as Blue Pottery of Jaipur at a premium (`f073c953`); workshops making similar wares have cropped up at Chinhat near Lucknow (`3088930e`); the logo was filed to mark the real goods (`975cc0ac`).
- **Form:** an SVG map of north India with Jaipur's cluster and Chinhat pinned, a thread from Chinhat labelled "similar wares", and an "abroad" arrow leaving the frame unlabelled by country, since no source names one. Beside the map, the logo's filing record as a card.
- **360 / paper:** map then card. On paper: the same.
- **Why this form:** imitation is a matter of place, and the only place a source names is a long way from Jaipur.

### Fig. 56. Lead-free and abroad (cond.)

- **Shows:** the lead-free craft found new life and markets outside India (`fda1ffa2`); artisans trained for crockery and tableware for domestic and foreign markets (`948ff840`); to hold: the AIACA study's report that lead found in exports "led to mass scale cancellations of orders" (**G50**); the export figures by year and market are to research (**G50**; none was found in this run).
- **Form:** a world outline with arrows to the markets a source names, each sized by its export value, and a small series of export value by year with 2003 marked.
- **If the research fails:** the figure is dropped; the two sentences stand in the chapter's prose, and Fig. 26 links to them.
- **Why this form:** exports are flows to places, and arrows sized by value show where the lead-free ware went.

### Fig. 57. What a piece earns (cond.)

- **Shows:** a piece's price today against its fifteen days (`8a9d86ab`) and its losses (`abc40ab1`, `7582ae29`), and what the artisan earns from it (**G51**); the 1905 prices for comparison (`db7e1c02`, Fig. 49). Material prices are among the leads: fine quartz from Beawar at Rs 200 for 50 kg (AIACA, 2010), katira at Rs 100 to 120 a kilogram and scrap glass at Rs 8 to 10 (D'Source, undated). Prices from different years are never added together; each is drawn with its year.
- **Form:** a "where the price goes" strip in SVG: a plate's price divided into materials, fuel, losses and the artisan's share, each from a cited source, any unassigned share hatched "not stated".
- **If the research fails:** dropped; Fig. 49 carries the only prices held.
- **Why this form:** a price only means something against the time and loss behind it, and a divided strip puts those on one line.

---

## 11. Health and risk

### Fig. 58. Where it hurts: thirty workers

- **Shows:** in a body-part discomfort survey of 30 male blue pottery workers, every one reported discomfort in the lower back and knees (`cfbadfcd`); a significant share work in poor postures with a high risk of musculoskeletal disorders, with absenteeism and workers leaving the trade (`f700b2d7`); the same paper notes no statistical data on numbers employed or on accidents (`aa70fb8c`). The paper's full body-part table and the working table it designed are to research (**G55**).
- **Form:** an SVG body map, front and back, its regions shaded by the share of the 30 who reported discomfort there, from the paper's table (`--heat` ramp, an area fill). Until the table is held, only the lower back and knees are marked, at 30 of 30, and the other regions are drawn in outline with no value. A seated worker at a low table, in side elevation, shows the posture the paper describes, once **G55** holds its angles or heights.
- **Reader:** press a region for its count and quote.
- **360 / paper:** front and back side by side at 160 px each. On paper: the same with every count.
- **Why this form:** a body survey is about where on a body, and a body map is the form the survey itself uses.

### Fig. 59. Lead: from the glaze to the plate

- **Shows:** lead was traditionally used in the glaze (`be5ebab9`); the statement of case's glaze carries lead oxide and *sindoor*, red lead (`165ca232`); lead in body and glaze made the craft ail (`9143a326`), "a toxic material and proven health hazard" (`2854d270`, `8cd61a86`); the Rough Guide warns against using the ware for hot food, its glazes unstable and potentially toxic (`e7d0bd48`); since 2003 lead-free coatings are used (`be5ebab9`, `2854d270`). The hazards of lead(II) oxide and red lead from PubChem through `lookup` (**G35**).
- **Form:** an SVG path in five steps: the glaze recipe, the kiln, the glazed plate, the food on it, the person. A switch "Before 2003 or after" removes the lead at the first step, and each step's sentence changes to its cited state. The hazard card sits under the first step, its statements quoted with their publisher.
- **360 / paper:** the path runs down. On paper: both states side by side.
- **Why this form:** a hazard is a route from a material to a body, and a path shows that cutting it at the source cuts it everywhere.

### Fig. 60. Safe for food? Three claims

- **Shows:** the GI application: it does not crack much and is impervious, so it is very suitable and hygienic (`2bf03c92`); CGCRI: water leaked through a highly porous body, and the ware was fragile, with glaze blackening (`81db30f6`); the Rough Guide, quoted by The Federal: not for hot food, its glazes unstable and potentially toxic (`e7d0bd48`).
- **Form:** an SVG ledger of three rows, each with its claim, source, grade and date, and the madder Sources-differ edge down the side. Each row links to the figure that tests it: Fig. 25 (glaze coat and pores), Fig. 26 (lead-free body), Fig. 59 (lead).
- **360 / paper:** rows stack. On paper: the same.
- **Why this form:** the three claims are about different wares at different times, and a ledger with dates lets the reader see that without the page settling it.

### Fig. 61. Dust from quartz and glass (cond.)

- **Shows:** the quartz is pulverised and sieved (`2f9e8ac5`) and the glass powdered (`fd9035ea`). To hold (**G56**): the 2010 AIACA study of 91 workers in Kot Jewar, Neota and two Jaipur units, "only 10 of all the workers examined had a lung function that would be considered normal", "none of the workers use appropriate dust masks", and about 17% of the women workers with cuts in the palms from crushing glass; Rajasthan's silicosis figures (23,436 cases among 192,143 screened under its 2019 policy, Rupani 2023) as context, labelled as the state's, not the craft's; crystalline silica's hazards from PubChem (**G35**).
- **Form:** a 91-figure grid in SVG, one per worker examined, 10 marked "normal lung function" and the rest not, with the dust-mask finding beside it; under it, the hazard card for crystalline silica.
- **If the research fails:** the hazard card alone joins Fig. 19's silicon tile.
- **Why this form:** the study counted people, and 91 figures with 10 marked show the share as people. The craft's own study comes first; the state's figures are context, set apart.

### Fig. 62. Cobalt's hazard, two verdicts (cond.)

- **Shows:** cobalt oxide (Co₃O₄, PubChem CID 6432046): ECHA's notifiers report it as not meeting the GHS criteria in 7 of 7 reports, while Safe Work Australia's HCIS lists "Danger" with H301, H317, H330, H334, H360F and H372 (both read through `lookup` on 2026-12-02; to be held as a cited record, **G35**). The painters grind it with gum on stone (`37b8d58a`) and outline with it by brush (`3fe08915`). A study of the painters' exposure is to research (**G56**).
- **Form:** two hazard cards facing each other across the Sources-differ hatch, under a drawn grinding stone.
- **If the research fails:** dropped; the two verdicts stay on cobalt's tile in Fig. 19.
- **Why this form:** the craft's signature material carries two official verdicts, and a reader who handles it should see both.

---

## 12. What if

### Fig. 63. One vase, seven changes

- **Shows:** what the sources say follows when one step changes:
  1. **No ash in the mould:** the ash is there so the dough takes the exact shape of the mould (`cabbbe10`); the figure states that purpose and draws nothing beyond it.
  2. **Hard-pressed on the wheel:** the dough lacks plasticity and cannot be hard-pressed to make large products (`20f22ef7`).
  3. **Glaze too thick or too thin:** matte, or pores exposed (`4ee62b1c`).
  4. **Pieces touching in the kiln:** they risk turning black (`f1c4cd81`).
  5. **Cooled fast:** rapid changes of temperature easily crack the ware (`c1a4d501`, `d4d26f09`).
  6. **The lead-free body and glaze:** about 150% higher dry and 405% higher fired strength (`51d24ae8`), five times stronger (`2854d270`).
  7. **The monsoon:** production halts, because the technique relies on sun-drying (`a5174681`).
- **Form:** a lab on one drawn vase in SVG, with seven switches. Each switch changes the vase only as its fact states (a crack line, a matte surface, open pores, a contact patch in outline until its colour is recorded, an empty roof for the monsoon) and shows its quote. Switches combine.
- **Reader:** press switches; "Reset" returns to the vase as made. Under reduced motion changes show at once.
- **360 / paper:** the vase at 3:4, the switches as a two-column grid below. On paper: seven small vases, one per change.
- **Why this form:** every one of these is a rule of the craft stated as a consequence, and one vase the reader breaks seven ways ties them to a single object. Ajrakh's lab had three experiments; this one has seven, on the same pot.

---

## 13. People and voices

**Chapter opener:** consented portraits of artisans at work (**G62**); until held, a designed typographic opener (lesson 6), never an unrelated picture.

### Fig. 64. Who makes it

- **Shows:** the Kumhar, Muslim, Natt, Rajput and Regar communities practise it in Neota and Kotjewar (`4f8cf274`); Kot Jewar's community lives by it (`6d7c8cec`); the craft was once practised by one family who guarded its secrets, until it died out (`f2227754`); the SOCIETY field's 18 structure claims, once held as facts with quotes (**G20**); women's contributions (`688b2e74`, and **G52**).
- **Form:** a typographic name plate in SVG: each community's name at equal standing, with what the sources say of it beneath and its source. A native-script name appears only where a reviewed source gives it (**G64**).
- **360 / paper:** names stack. On paper: the same.
- **Why this form:** communities are named, not counted, in these sources; a name plate gives each its standing without inventing a number.

### Fig. 65. Kripal Singh Shekhawat

- **Shows:** a craftsman credited with reviving blue pottery, Padma Shri 1974 (`967edcd7`; the year is from 30 Stades and not in the Padma list's quote, **G18**); principal of the School of Art in Impart's account, who referred to the Albert Hall Museum's pieces and cenotaph tiles (`1a65cef5`); assigned by Kamaladevi Chattopadhyay in the 1950s (`e7894867`); the boost of the 1960s (`3dc25347`); first director of the Shilp Kala Mandir in 1963 (`1646a778`). The sources differ on his post (principal or director).
- **Form:** a life line in SVG with the dated events as ticks and an open portrait at its head, if one exists (**G61**); his own work as a plate if an open picture exists.
- **360 / paper:** the line runs down beside the portrait. On paper: the same.
- **Why this form:** one man's revival is a sequence of posts and commissions, and a life line keeps the sources' dates and titles apart where they differ.

### Fig. 66. Women in blue pottery (cond.)

- **Shows:** the Maharani Gayatri Devi girls' school, the first educational institute to support the craft, with its studio and kiln (`688b2e74`), from Khushboo Bharti's "Contributions of Women in the Development of Jaipur Blue Pottery" (Studio Potter; the school's founding year, 1943, to hold); Gayatri Devi's support (`e7894867`, `9183dbc7`); to hold (**G52**): Kot Jewar's 178 artisans, 85 of them women (Swami and Sharma 2025), and the women workers' cuts from crushing glass (AIACA 2010, Fig. 61).
- **Form:** a small timeline in SVG of the women the sources name and what each did, ending in Kot Jewar's 178 artisans drawn as 85 and 93.
- **If the research fails:** the single fact joins Fig. 50.
- **Why this form:** the sources name women as patrons and teachers, and a timeline of named women shows their part in each revival.

### Fig. 67. In the potters' words

- **Shows:** what artisans said to writers:
  - the potter who calls the body dough, because clay is only one part (`cdf7a5b7`);
  - Kot Jewar once a hub, other centres shut (`ad5fe481`);
  - fifteen days for a piece or a hundred (`8a9d86ab`);
  - half fit for sale (`abc40ab1`);
  - the family's glaze of sindoor, borax and glass melted at 1200 °C (`a6a3e0ed`);
  - the absence of clay (`6fc032c9`).
- **Form:** voice cards in SVG, each quote in italic with the speaker as the source gives them and the writer who recorded it, set on a drawn workshop wall.
- **360 / paper:** cards stack. On paper: the same.
- **Why this form:** the makers' words carry the page's main facts, and hearing them as voices shows that the science is theirs.

---

## 14. Kin crafts

### Fig. 68. Blue without clay, black from clay

- **Shows:** Jaipur's blue pottery beside the Clay family's anchor, Nizamabad Black Pottery: a quartz dough with one part of clay (`d17e84b4`) against a clay body; colour from painted oxides that change in the fire (`8b41b564`) against colour from the kiln's air, oxidising or smothered (the Clay family's firing flagship, `.claude/skills/kalavigyan-interactives/references/flagships.md`; its Nizamabad facts `15f7e5c5`, `366c1697`); one firing (`a7d96aab`).
- **Form:** one pot split down the middle in SVG: the left half Jaipur's wall in section (Fig. 3's layers), the right half Nizamabad's, each half labelled by its facts. A link places the Clay family's firing player, marked "From the Clay family monograph", with its sources counted apart.
- **360 / paper:** the halves stacked as two half-pots. On paper: the split pot.
- **Why this form:** kinship is a difference in one mechanism, and a split pot shows the two mechanisms on one shape.

### Fig. 69. The other blue centres

- **Shows:** Delhi, whose pottery Jaipur's was judged "practically the same" as (`431c9719`) and where Bhola made fritware (`9e9a6286`); Khurja, whose kitchenware and ceramic work Bulandshahr's administration records (`58828d4d`) and from which designs came (`04e3409d`); Chinhat near Lucknow (`3088930e`). Each kin centre links to its page where one exists (Khurja Pottery holds no facts yet).
- **Form:** a matrix in SVG: centres as rows, the shared things as columns (body, glaze, motif, link to Jaipur), each cell holding a cited phrase or left empty.
- **360 / paper:** one centre a card. On paper: the matrix.
- **Why this form:** the centres share some things and not others, and a matrix shows which.

---

## 15. Reading tools

Figs. 70 to 77, the site's own:
- every numeral opens a source;
- listen;
- check yourself;
- ask next;
- cite this page;
- the language switch, with Hindi carrying a Devanagari name only if sourced (**G64**);
- the student version;
- the comic, if the owner chooses this page for one: six panels on the kite legend (Fig. 47), made by the team with Gemini or ChatGPT only.

---

## 16. Field photographs

### Fig. 78. The September 2026 objects

- **Shows:** the field photographs not placed elsewhere, in a drawer gallery, each captioned by what it shows (object and colours), with its credit as listed: "Photo: Manisha Verma, via Field Repository", or Reena Parajapati, or Nandkishor Kumawat.
- **Used elsewhere, not repeated here:** the objects in Figs. 4, 5, 15 and 18, and the tools in Fig. 16.
- **Excluded:** `field-27b7716c1b4e` (a phone screenshot of a shop listing). Near-duplicate angles of one object are paired, top view first, side view on press.
- **Form:** a drawer gallery with the Lightbox, grouped by object type; two columns at 360, four from 768.
- **Why this form:** the field set is documentation of objects, and a drawer presents it as a specimen collection.

---

## 17. Sources

### Fig. 79. Where the sources differ

- **Shows:** each disagreement as a card quoting both readings with their sources, linked to the figure that draws it:
  - the body: clay and felspar, feldspar and starch, or quartz with almost no clay (Fig. 7);
  - *saaji*: soda bicarbonate or borax (Figs. 6, 40); *sindoor*: red lead or vermilion (Fig. 23);
  - copper: turquoise, light blue or green (Fig. 20); purple: manganese or saind (Fig. 34); manganese: dark brown or purple; yellow: cadmium, or lead, pewter and sandstone (Fig. 24);
  - the chapati: 4 to 5 mm or about 1 cm; moulds: plaster of Paris or baked clay (Fig. 13);
  - the steps: nine, eleven or twelve (Fig. 12);
  - the firing: 750 to 850, 800 to 850 or 1000 °C; four, five, six or eight hours (Fig. 29); the fuel: wood, charcoal, diesel or gas (Fig. 28);
  - the arrival: 1562, Man Singh I, the 17th century, the 19th, or 1866 (Fig. 46); the founder: Churaman of Achnera, or forefathers from Iran or Iraq (Fig. 47);
  - the School's closing: 1954 or 1957 (Fig. 48); Shekhawat's post and his revival's decade (Fig. 65);
  - the GI year: 2006 or 2008 (Fig. 53);
  - losses: 50% or 30 to 40% (Fig. 54);
  - safety: hygienic, leaking, or unsafe for hot food (Fig. 60);
  - cobalt oxide's hazard: not classified, or "Danger" (Fig. 62).
- **Form:** a bespoke board of cards, each with the madder hatch between its two readings and a link to its figure.

### Fig. 80. Every source, numbered once

The site's own source list, in Ajrakh's groups (government records, scholarship, museums and references, community and press, compound records).

### Fig. 81. Pictures and data

The site's own credits: every picture with its licence, author and source, and every dataset (CHIRPS 3.0, CHELSA 2.1, GHCN-CAMS, SoilGrids 2.0, Copernicus DEM, HydroRIVERS, Natural Earth, the Survey of India outline, PubChem and Wikidata records).

---

## Pictures, slot by slot

The owner, on 2026-11-28: "Field repository was there to aid, not to be the sole bearer." Each slot takes the strongest picture from any good open source; the field photographs sit beside them. A picture scout searched on 2026-12-02 and read every licence and size below from its record or file header. Credit lines follow the design system: caption first, then "Photo: Author, licence, via Wikimedia Commons" (or Flickr, or the museum's own credit).

**Two licence facts the build must respect:**
- **The V&A's non-commercial terms** allow a non-commercial website to show an image "digitally at a maximum 768 pixels along the longest side", for up to five years, credited "© Victoria and Albert Museum, London"; a home page counts as commercial. V&A pictures are therefore inline plates at 768 px or less, never the masthead, never on the landing.
- **KalaVigyan's picture search marks NC Flickr pictures `"openLicence": false`**, against the owner's rule that NC licences are allowed (2026-11-28). Until the team aligns the gate (**G58**), the NC candidates below (Eric Parker's Sanganer kiln) are second choices.

The British Museum (403) and the Art Institute of Chicago (a Cloudflare check) could not be searched; Cooper Hewitt and the Rijksmuseum were not reached. The Met, Cleveland, the Smithsonian, LACMA and Wellcome hold no Jaipur blue pottery with images, except the Met's Multan tiles below. These four collections are searched again in the research run (**G60**).

| Slot | Candidate (ranked) | Source and licence | Size | Why it is the strongest |
|---|---|---|---|---|
| **P1** masthead | (a) "Blue pottery made in Jaipur": shelves of mugs, jars and vases (`Blue_pottery_from_Jaipur.jpg`, Atcelsius, 2019), cropped from its focal box to the pottery, leaving out the carved stone elephants that share the shelves. (b) "Colours of Jaipur", a close-up of painted blue, yellow and rust pieces (Flickr 49669070666, rhythmicdiaspora). (c) Hendley, *Memorials of the Jeypore Exhibition* (1883), Plate XXVIII, "Two Vases of semi-translucent pottery. School of Art, Jeypore", rotated and cropped. | (a) Commons, CC BY-SA 4.0; (b) Flickr, CC BY 2.0; (c) archive.org scan, public domain (1883; the same scan is on Commons as public domain) | (a) 4656×2218; (b) 2049×1537; (c) about 4887×3328 rotated | (a) is wide enough (2.1:1) for the 16:7.4 masthead crop and shows the ware's cobalt and turquoise in quantity. (b) is the best close-up of painted surfaces but names its place only in its title. (c) is the School's own ware in its own era, a print rather than a photograph, and is the fallback if (a)'s crop cannot lose the elephants. |
| **P2** Fig. 2 (the pot) | "Jaipur Blue Pottery Vase with Raja-Rani Design", Albert Hall Museum, Jaipur, Acc. N381, "Late 19th century" | Commons, Neek-Theri, CC BY-SA 4.0 | 2268×3568 | A real vase beside the drawn one the reader turns, from the museum Shekhawat studied (`1a65cef5`). Shot through glass: crop inside the reflection. |
| **P3** "The dough" opener | Hendley 1883, p. 57, chapter XIV, "Pottery": the ingredients (felspar, Makrana marble, "Multani clay, or fuller's earth", borax, saji, kathira gum, sugar candy, glass), "made in moulds", the oxides from "near Khetri and Bhagore" | archive.org scan, public domain | 3292×4760 | A document plate: the oldest recipe found for this body, printed in Jaipur's own exhibition book. It is also a new source (**G42**) for Fig. 7, and the page cites its words only once they are held as facts. |
| **P4** Fig. 10 (the binders) | "Multani Mitti" (Khalid Mahmood, 2011) | Commons, CC BY-SA 3.0 | 3648×2736 | The material itself. Its record says it is from Multan; the caption says so and never calls it Jaipur's. |
| **P5** Fig. 39 (the katira tree) | Tragacanth gum (R. Boroujerdi, 2012); a photograph of *Cochlospermum religiosum* in flower from its Commons category (licence to read) | Commons, public domain; Commons, to check | 4320×3240 | Two candidates for the plant behind *katira*, each captioned only as its record names it; the match to *katira* is a source's, never ours (**G09**). |
| **P6** "How it is made" opener, Fig. 11 | "Blue Pottery design being sketched and painted before glazing": a bowl with a pencilled outline and a painted bottle on a workshop shelf (Neek-Theri, 2022) | Commons, CC BY-SA 4.0 | 3468×4624 | The only open photograph of work in progress on this ware: the pencil sketch before the cobalt outline (`5f9e5900`). No painter is in frame; its place is given only by its Commons category. |
| **P7** Fig. 13 (mould and ash) | No open picture of moulding found. A field request (**G60**): dough in a plaster mould, the ash poured, the ash brushed out | Field Repository, to commission | | The mould is the craft's most distinctive tool, and nothing open shows it. Until then the section drawing carries the figure alone. |
| **P8** Fig. 16 (tools) | `field-b817a8cd64f4` (sandpaper), `field-f2d9fd8299b8` (fine brush), `field-1ca6dc87976b` (paint brushes), `field-8095e07e4ffa` (scraper knife), each cropped off the A3 grid | Field Repository, Manisha Verma, Reena Parajapati, Nandkishor Kumawat (and Priya Jethwa for the sandpaper) | 1080×2400 each | The only photographs of this craft's tools. No length is read off the grid. |
| **P9** "Colour and glaze" opener, Fig. 18 | (a) "Blue Pottery painted object ready to go into the furnace" (Neek-Theri, 2022), cropped to a different object from P6; (b) the field tile `field-6afa23cdc652` (turquoise square tile with yellow flowers), which Fig. 18's lab traces | (a) Commons, CC BY-SA 4.0; (b) Field Repository, Reena Parajapati | (a) 3468×4624; (b) 1807×2400 | (a) shows the paint before the fire, the lab's starting state. (b) is the tile the reader paints, shown finished beside the lab. |
| **P10** Fig. 19 (the palette's elements) | (a) Cobalt oxide on display at the Blaafarveværket cobalt works museum, Modum, Norway (Wolfmann, 2025); (b) Copper(II) oxide sample (Adam Rędzikowski, 2014) | (a) Commons, CC BY 4.0; (b) Commons, CC BY-SA 3.0 | (a) 2912×2912; (b) 3519×2200 | The two oxides as materials, on their element tiles. Both are captioned with their own places, never as Jaipur's. No open picture of jeypoorite or Khetri ore exists on Commons. |
| **P11** Fig. 20 (copper's colours) | V&A IS.4-1964, jar of about 1880 with copper-green leaves on a turquoise ground (`5e62c73c`'s object) | V&A non-commercial terms, © Victoria and Albert Museum, London | 768 px longest side | The object the fact describes, shown at the V&A's limit. |
| **P12** "Fire" opener, Fig. 28 | (a) "Pottery Demo": a kiln with its firing door and white bowls drying, in a Sanganer workshop (Flickr 6788950402, Eric Parker, 2011); (b) "Kilns": abandoned pottery kilns off a back alley in Sanganer (Flickr 6780377102, Eric Parker) | Flickr, CC BY-NC 2.0 (both) | (a) 3684×2826; (b) 1024×723 as Openverse lists it | The only open kiln photographs found from the Jaipur area. Neither record names the craft, so the caption says "a pottery workshop in Sanganer" and nothing more; the visitor and guide in (a) are cropped out. Usable once **G58** is settled; until then the fire chapter opens on its drawn kiln. |
| **P13** "History" opener, Fig. 45 | (a) Met 2008.461, tiles, "Stonepaste; polychrome painted under transparent glaze", Multan, late 15th century; (b) a bottle of fritware with underglaze blue, Iran, 16th century, Keir Collection K.1.2014.656 (on loan to the Dallas Museum of Art) | (a) the Met, open access, public domain; (b) Commons, CC0 | (a) 4000×2995; (b) 7364×10568 | Two stops on the road the sources trace, each captioned with its own place and date, so no reader takes them for Jaipur's. |
| **P14** Fig. 45 (a stop on the road) | Fred Bremner, potters in Multan with hand-painted blue pottery, about 1902 | Commons, public domain | 1920×1563 | Potters of the kin tradition at work, a century old; captioned as Multan. |
| **P15** Figs. 48, 51 (the School, the niches) | (a) Hendley 1883, Plate XXVIII (if not the masthead); (b) Albert Hall Museum pieces by Neek-Theri: the Saraswati pilgrim flask (Acc. 9308), the Ganesha pilgrim flask (Acc. 8131), the elephant-and-crocodile flask (N382), each "Jaipur School of Art, late 19th century"; (c) V&A IS.3-1964, jar and cover (a martaban) "made in the Jeypore School of Art", about 1880 | (a) public domain; (b) Commons, CC BY-SA 4.0; (c) V&A terms, 768 px | (b) 2990×4057, 2749×4437, 2268×4032 | The School's own work, in the museum in Jaipur and in London: each fills a niche of the chini-khana wall with a dated, recorded object. |
| **P16** Figs. 4, 51 (Rambagh Palace) | (a) "Courtyard of Rambagh Palace": a central fountain with a blue-tiled channel and a patterned blue pool (Chainwit, 2022); (b) the same channel side-on (Sunnya343, 2016) | Commons, CC BY-SA 4.0 (both) | (a) 4032×3024; (b) 3264×2448 | The fountains `00b50992` names. The records do not say the tiles are blue pottery, so the caption names the courtyard and fountain only, and the cited sentence carries the claim. One of the two is used. |
| **P17** Fig. 52 (Delhi and Jaipur) | V&A IS.21-1891, vase, glazed fritware, Jaipur, cobalt on white, late 19th century; a Delhi piece from an open collection (**G60**) | V&A terms, 768 px | 768 px | The best object photograph found of Jaipur's ware, capped at 768 px; its record says the group "could not be thrown on a wheel but were either raised by hand or in a mould", a second source for `a78353ef`. |
| **P18** Fig. 54 (risk) | V&A IM.82A-1926, tile, Jaipur, about 1913, chipped, with visible glaze losses; its record gives the body as "Felspar and yellow clay mixed with starch" | V&A terms, 768 px | 768 px | The only open picture of damage to this ware; its record also adds a recipe for Fig. 7. |
| **P19** "Market and GI" opener | (a) "One of the world's prettier gift shops": blue pottery set out at Amer fort, Jaipur (Flickr 7042156171, Nagarjun, 2011); (b) a shop interior lined with blue pottery (`Blue_pottery_from_Jaipur_4.jpg`, Atcelsius, 2019), only if P1 is not its sister photograph | (a) Flickr, CC BY 2.0; (b) Commons, CC BY-SA 4.0 | (a) 1280×800; (b) 4656×2218 | The trade where it meets buyers. (a) avoids a second Atcelsius shop photograph on the page (two of one scene by one photographer is a defect). |
| **P20** Fig. 4 (the range today) | The field objects: paperweight turtles (`field-9296432f04a6`), earrings (`field-d675521bba7b`), ashtrays (`field-0d1c6c5f6a61`), incense stands (`field-61cd221339b2`), diyas (`field-1e66d99a25b2`), bowls (`field-af8681e6714b`), coasters (`field-5f8b26d7e023`), soap cases (`field-d2d4462a2697`), candle stands (`field-66a9e7f95d24`), hand-shaped stands (`field-4ab05d47c5b3`), wall hooks (`field-ffe3afaf2b72`), a mug (`field-ebfe0ec29d72`) and a pen stand (`field-a63cb2390e66`), each cropped to the object off its green sheet | Field Repository, as credited | 2400 px long side | The craft's present range, documented as a collection; each picture shows its object once. The wall plates appear in Fig. 5, not here, so no photograph repeats. |
| **P21** Fig. 3 (the body, unglazed) | `field-9b9c50f14bbd`, a bowl whose unglazed white interior shows the body; `field-c1fdf78a87e7`, a soap case's unglazed underside | Field Repository | 1807×2400 | The quartz body itself, white where no glaze covers it, beside the section drawing. |
| **P22** Fig. 65 and the "People" opener | No open portrait of Kripal Singh Shekhawat or of artisans at work was found (**G61**, **G62**). The "People" opener is a designed typographic opener until consented portraits are held | | | Lesson 6: no unrelated picture stands in for people. |

**Also seen and usable as second choices:** the Albert Hall Museum display case "Blue Pottery, Jaipur School of Art, White Quartz Clay" (Neek-Theri, CC BY-SA 4.0, 4032×2268; its glass reflects); "Jaipur blue earthenware 1" (Voyou Desoeuvre, CC BY-SA 2.0, 1536×2048, place unconfirmed); a Jaipur stall of knobs, hooks and tile strips (Flickr 1308983849, chamko rani, CC BY-SA 2.0, 1024×683, identifiable people); V&A IM.84-1926, a tile of "ground feldspar and starch" (768 px); V&A IS.136-1886, a huqqa base bought at the 1886 Colonial and Indian Exhibition (768 px).

**Seen and not used:** V&A IS.23-1977 (red terracotta); V&A 04104(IS) (Jhalawar); the Bombay School of Art pieces; "Wonderland Pottery" (Bombay ware); glass mosaic lamps sold as blue pottery; Bahawalpur and Khurja pottery on Commons (other crafts); every Jaipur photograph of a potter at the wheel found (red clay, not this craft); Rambagh sets under ND or 1024 px NC where a CC BY-SA picture shows more; the Horniman's Jaipur vases (750 px and no licence in the record); India Post's 2017 "Blue Pottery" stamp calendar page (799×1024); the phone screenshot `field-27b7716c1b4e`.

**Field-photograph duplicates:** each object was photographed from the top and from the side; Fig. 78 pairs them as one drawer item, and no pair is split across the page.

---

## Ajrakh and Blue Pottery, by role

Ajrakh's counts are from its content file (`backend/app/data/monographs/Kutch-Ajrakh/content.json`, 71 figures and 9 pictures) and its rendered page, read for this storyboard on 2026-12-02.

| Role | Kutch Ajrakh (71 figures) | Blue Pottery of Jaipur (81 figures) |
|---|---|---|
| Signature moment | Fig. 1, the vat dip: one cloth green in the vat, blue in the air, with "Dip again" and a balanced equation | Fig. 1, dough against clay at grain scale through mixing, the wheel and the fire; and Fig. 18, a tile the reader paints in grey pastes and fires blue |
| What the object is | A fact table, a specimen photograph with "Dip it again", four before-and-after swatch cards (3) | The GI's claims on a vase the reader turns; four layers in a section; the range from palace tiles to soap dishes; the motif board from the field objects (4) |
| The material | None of its own; a card grid of six materials inside chemistry | A chapter: fifty scoops with one of clay; five recipes as cores, 1895 to now; the plasticity lab; the fired micrograph; the two binders (5) |
| Process | The stage player, 11 stages on one cloth (1) | The stage player on one vase with the GI's own step names; the three-cord count of steps; the mould-and-ash lab; the four-part vase in 3D; a circle drawn on the wheel; the tool pegboard; fifteen days for one piece or a hundred (7) |
| Chemistry | 4 reaction players, 2 sets of SVG-projected molecules, a chain, an equation card, a structure diagram, a model explainer, material cards, experts differ, 2 range charts (14) | 9 for colour: the paint-and-fire lab, the periodic table of the palette, copper's fan, cobalt's spectrum, the glaze matrix, sindoor's two substances, two yellows, the glaze-coat section, the load test |
| Physics of the fire | None | 6: one firing against two, loading the dome kiln in 3D, four firings on one clock, quartz's 573 °C step at three scales, steam in a pore, blackening at a contact |
| Place | 14: a district choropleth, the Suran sequence of same-extent maps, well depths, stat tiles, a swatch pair, rain bars, a temperature series, distance bars, the ground map | 6: the cluster by every spelling, a palette mined in Rajasthan, the jeypoorite specimen, the drying roof's year, forty-five years as twin stripes, a quarter clay underfoot |
| Land: ecology and botany | None | 6, all conditional: the katira tree, saaji's two paths, the kiln's fuel, the squirrel's tail, quarry-to-pot flows, the plant matter that burns away |
| History | 1 timeline map | 8: the road of the blue, five dates on one ruler, two legends, the School's register, the 1905 price ladder, three revivals, the chini-khana wall, Delhi and Jaipur compared |
| Market and GI | 2 bars, the GI label card, the GI timeline (3) | 5: two GI marks on one clock with 160 users, a hundred into the kiln, the look-alikes map, exports (cond.), where the price goes (cond.) |
| Health | None of its own | 5: the body map of thirty workers, lead's path from glaze to plate, three safety claims, silica (cond.), cobalt's two verdicts (cond.) |
| What if | A lab, 3 toggles, 2 charts (6, one chart repeating Fig. 12) | One lab, seven switches on one vase (1; counted once, honestly) |
| People | A dot chart and a voice (2) | Communities, Shekhawat's life line, women (cond.), voices (4) |
| Kin | Related crafts, concept atlas, coda (3) | The split pot with Nizamabad, the other blue centres (2) |
| Reading | 9 | 8 |
| Media | 7 AI illustrations, an AI video, a film (10) | 1 field drawer; no AI imagery by the owner's rule; about 20 open and museum pictures placed through the chapters |
| Sources | 4 | 3, one of them the bespoke Sources-differ board |
| Research | 68 sources, 348 citations | 25 sources and 156 own facts held; target 68 or more sources and about 350 citations (`research-gaps.md`) |

**Where this page exceeds Ajrakh:** 70 bespoke figures against 48; three chapters Ajrakh lacks (the dough, the fire, the land); a health chapter; the first periodic table, the first 3D vessel and kiln, and the first labs where the reader shapes, paints, fires and loads the object. It also avoids Ajrakh's weakest figures: no generic ground map, no lone temperature series, no two-bar chart for one ratio, no distance bars, no decorative AI illustration.

**Where it falls short today, plainly:**
- **Research.** 25 sources against 68. ECOLOGY and BOTANY hold nothing. SOCIETY and POLICY hold structure claims but no regular facts. One fact (`51d24ae8`) has lost its quote, and 7 rest on ungraded sources with "para 1" locators.
- **The borrowed science.** 68 of the 71 Clay-family facts the page inherits are unquoted hypotheses, and Figs. 1, 8, 30 and 31 lean on that science for their clay side or their mechanism. Until **G15**, **G21**, **G22** and **G30** are held, those figures show the craft's own quoted facts only, and the signature figure loses its clay half's explanation.
- **Pictures of the work.** No open photograph of moulding, painting or the kiln is confirmed yet ("Pictures, slot by slot"). Ajrakh had ten open photographs; this page needs its museum and Commons slots filled to match.
- **Weight.** Ajrakh used no three.js. Six figures here are 3D; the build must load one renderer near the viewport and keep the first load under 3 MB (the review gate).

## Figures by kind of form

| Form | Count | Figures |
|---|---|---|
| Players that play in view with one Pause | 2 | 1, 11 |
| 3D (three.js for vessels; SVG-projected for the lattice, ion and crystal, as Ajrakh drew its molecules) | 5 | 2, 14 (three.js); 21, 30, 35 (projected) |
| Labs the reader works | 7 | 8, 13, 15, 18, 25, 26, 63 |
| Maps on the site's base (two reaching beyond India) | 6 | 33, 34, 43, 45, 55, 56 |
| Sections, cores and micro views | 8 | 3, 7, 9, 28, 31, 32, 38, 68 |
| Specimens, plates and collections | 10 | 4, 5, 10, 16, 20, 23, 24, 39, 42, 51 |
| Tables of elements and matrices | 3 | 19, 22, 69 |
| Charts drawn for their quantity | 8 | 17, 29, 36, 37, 41, 49, 57, 58 |
| Counted grids | 3 | 6, 54, 61 |
| Timelines, registers and clocks | 6 | 46, 48, 50, 53, 65, 66 |
| Ledgers, comparisons and cards | 12 | 12, 27, 40, 44, 47, 52, 59, 60, 62, 64, 67, 79 |
| Gallery | 1 | 78 |
| The site's own tools | 10 | 70 to 77, 80, 81 |
| **All** | **81** | |

No figure is a default bar list. The nearest to a stock chart is Fig. 37, and it replaces two stock climate charts with one designed pair of stripes on a shared axis.

## The wow list

1. **Fig. 18, Paint grey, fire blue.** The reader grinds an oxide with gum, paints a tile traced from a Jaipur piece, puts it in the kiln, and it comes out cobalt and turquoise, each colour with the source that names it. It is this craft's vat moment, done by the reader's hand.
2. **Fig. 1, Dough, not clay.** Two microscope fields under one thumb: the clay slides and holds, the dough cracks; in the fire the dough keeps 80 per cent of its quartz. The page's whole argument in one figure.
3. **Fig. 34, A palette mined in Rajasthan.** Every colour pinned to its mine or quarry, Khetri's cobalt and copper, Bharatpur's saind, Karauli's sandstone, with a switch that shows today's bought oxides losing their places.
4. **Fig. 19, Ten elements of the palette.** A periodic table with only the craft's elements lit, each opening its fired colour, its compound and its hazards, including the two official verdicts on cobalt oxide that disagree.

Fig. 30, quartz's 573 °C step at three scales, joins the list once **G30** holds a source linking the step to the cooling cracks.

Fig. 28, the dome kiln, left this list in review round 1 (D31): it was built as a section the reader loads with buttons, not as a 3D dome, and a section tells its facts (the open centre, the door at the apex, nothing touching) better than a dome the reader must turn to see inside. Its title now says it is a section.

## Build notes

- **Path:** hand-built into `frontend/public/monographs/blue-pottery-of-jaipur/` on Ajrakh's shell, chapter files stitched, as the skill `kalavigyan-craft-monograph` sets out. Nothing is assembled through `propose_page`, `edit_draft` or `compose_component`.
- **Fix Ajrakh's shell defects while reusing it:** the chain diagram's links that point to the wrong figure, the Hindi figure misnumbered, a chart shown twice, empty "Sources in this passage" margin notes in three chapters, and the accessibility and weight failures the review gates already record.
- **3D:** load three.js once, through a dynamic import when the first 3D figure is within two screens; draw the lattice, the ion and the crystal by SVG projection, as Ajrakh drew its molecules, so only the vessel (Figs. 2, 14) and the kiln (Fig. 28) need WebGL. Every 3D figure has a drawn still at first paint and on paper.
- **Colours:** only `--dye-quartz-white`, `--dye-cobalt` and `--dye-copper-turquoise` are held for this craft. Each other material colour waits for its record (**G63**) and is drawn in outline with its name until then. Cobalt blue never marks a control.
- **Numbers:** every value is a quoted reading or a district value from `/api/map/districts/102`. Computed values (the recipe shares, the strength multipliers, distances, annas in rupees) are labelled as computed and marked Inferred.
- **Order of build:** first the chapters whose facts are held whole: 1, 2, 4, 5 except Figs. 21 and the colour records, 6 except Figs. 30's crack panel and 31, 9, 10 except Figs. 56 and 57, 11 except Figs. 61 and 62, 12, 14. Then 3 and 7 as their sources land, and 8 last, built only if three of its six figures are held.
