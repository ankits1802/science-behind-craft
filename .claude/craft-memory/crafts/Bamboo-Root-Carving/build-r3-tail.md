# Round 3 fix lane `tail`: chapters 15-kin, 16-reading, 17-differ

Branch `craft-lane/brc-r3-tail`, from `deploy/craft/Bamboo-Root-Carving` at f16c671d, with the base merged again at 754df02c (the open, making and other round 3 lanes) before the last checks. Files: `chapters/15-kin.html`, `16-reading.html`, `17-differ.html`, and `source-classes.json`, `source-titles.json` in craft memory. No figure script changed; every script passes `node --check`. No SVG changed, so nothing was rasterised. No picture was added.

The stitch passes with `--fetch --strict` and the six kin crafts. On the merged page: 650 cited sentences, 130 sources, 69 numbered figures. Own works 113, graded A 36, B 59, C 18, plus 17 kin works (Udayagiri: 101 own, A 31).

## This lane's research volume

- **Cited sentences:** kin 20 to 34, board 38 to 42: 18 new sentences, every one cited.
- **New works of the page's own, cited in my chapters (13):**
  - A: Nath and others, *Ethnobotany Research and Applications* 30 (2025); *Journal of Tropical Forest Science* (floral biology of *B. balcooa*); Goswami and Mishra, *RASSA Journal of Science for Society* (hand discomfort, Assam); Das and Choudhury, *IJSSR* 2(6) (2025); Jiyas and others, *Scientific Reports* 13 (2023); Gong and de Divitiis, *Arte, Individuo y Sociedad* 35(3) (2023); Su and others, *Holzforschung* (2025, bamboo rhizomes); Zhang and de Bont, *FormAkademisk* 16(4) (2023, Huizhou).
  - B: Liechtensteinisches Landesmuseum, *Art of Chinese Bamboo Carving from the Shanghai Museum* (2022); IGNCA, *Bamboo and Cane Culture of Assam*; KFRI's bambooinfo species database; Folk Library, *Bamboo Works: the artists*.
  - C: Vietnam Pictorial (VNA), *Unique bamboo root sculptures* (2020).
- **Grade A:** 8 new, and source 32 regraded to A (D36).

## Defects, by number

- **D32, research: open, with what was found.** No published account of bamboo-root carving in Assam could be read.
  - Searched: the KalaVigyan scholarly and web search; web search for Assam root carving (Majuli, Barpeta, Nalbari, Jorhat, Guwahati); IGNCA's Assam pages (*Bamboo and Cane Culture of Assam*, *Miscellaneous Arts & Crafts of Assam*); the Sentinel's Doom Dooma artisan; AIACA's "Bamboo Craft (Tripura & Assam)" (bot wall); Ranjan, Iyer and Pandya's *Bamboo and Cane Crafts of Northeast India* (no copy online).
  - None mentions root carving in Assam; the only bamboo-root carving found in the North-East is Tripura's.
  - The kin chapter now has an Assam card of three cited sentences, the nearest the record goes:
    - the Nath-Yogi of Sivasagar make 3 bamboo items from barak, against 31 from Bambusa tulda (A);
    - Assam's bamboo umbrella handles are carved with the narain blade, the women doing the design (IGNCA, B);
    - bamboo weaving strains Assam's craftsmen's hands slightly more than cane (A).
- **D33.** The Yercaud face, the Shoki and the Met's root each span both columns of the 360 grid (`li.kr-big`), so the Yercaud is 296 px wide and about 395 px tall, its face about three times the size it was. From 640 px they return to one column, so the 3- and 6-column rows stay full.
- **D34.** In dark mode every photograph of Fig. 61 (`#fig-kin-roots`) sits dimmed, `brightness(0.72) contrast(1.05)`, as chapters 3 and 9 dim theirs: the mountain scene's and the monk's white and cream grounds among them. My figures draw no stroke in `--dye-brc-cut`. The kin graph's threads use the chart tokens, which theme.
- **D35 and D41, works and research.**
  - The kin chapter is now a place-by-place account. Beside the Hoi An photograph: the carver's story, his subjects and his harvest rule (avoid the time of new shoots) and Japan's two museum roots.
  - Then five cards:
    - Jiading: the genres and Zhu He's high relief; the Feng brothers called to court in 1703; two Shanghai Museum "root" carvings cut from the rhizome;
    - Huizhou: Jianhua Hong's root brush holder in the National Museum of China; three to five years of learning, master to disciple;
    - Assam (above);
    - Bengal: a Dakshin Dinajpur mask maker who works dried bamboo roots; a Bardhaman bamboo craftsman trained under DC Handicrafts in Tripura; the kutum katam link;
    - Other benches: the ringal names, TBM's subsectors, and Tripura's former 90% share of India's agarbatti sticks.
  - The board takes new readings:
    - flowering: the KFRI database's 35 to 45 years, and the Barak Valley flowering that set no seed;
    - wall thickness: up to 2.5 cm;
    - cellulose: 60.98 per cent in a Kerala study.
  - The board takes one new dispute, "Is a root's fibre as long as a culm's?": barak's culm fibre of 2.18 mm, against rhizome fibres of 600 to 900 µm, smaller bundles and a higher wall-to-lumen ratio (Holzforschung). The board counts 37: The plant 17.
  - **Museum records not citable:** the Peabody Essex Shoki, the Asian Art Museum's mountain scene, the Louvre's monk (TH 347) and the Yunnan pot. KalaVigyan's reader could not read Mia, LACMA, Seattle, Brooklyn (robots), National Museums Scotland (403) or the Louvre's collection, so these captions stay uncited. The Spurlock record calls its Dongfang Shuo a wood carving (round 2).
- **D36.** Source 32 (Dubey, Das and Choudhury, *Indian Forester*) is classed A, journal article; title and byline from the paper, year 2008 from its running head (the record said 2010).
- **D37.** Read with `read_source` and fixed in `source-titles.json` and `source-classes.json`:
  - 14: *Economic Review of Tripura, 2014-15 (16th issue)*, by the Directorate of Economics & Statistics, Government of Tripura;
  - 70: the retailer page is titled as a manufacturer's product page and classed C;
  - 22: D. Laishram, C. L. Sharma and M. Sharma, *Agricultural Science Digest*, with its DOI;
  - 23: the six authors and *Indian Forester* 147(7), with its DOI;
  - also cited sources that had no class:
    - RFRI's page, titled *Bamboo blight: a potential threat to Bambusa balcooa plantation in Assam*, by R. K. Borah, B;
    - the KFRI preservation review's title freed of its author list;
    - Kamruzzaman and others (A);
    - EastMojo, Oneindia, IndiaMART and the Google Arts story (C).
- **D38.** Every board table now fits 360 px:
  - the shrinkage table and the three tables by age (1 to 5) are turned on their side, one value column;
  - below 640 px, row headers wrap ("Hardwood (misc) mixed with bamboo") and values stay whole;
  - every `.fig-scroll` on the board also carries a scroll shadow at an edge that has more to show, as a cue should anything still overflow.
- **D39.** At every width these are 44 px (`--target`) tall, with 8 px of padding inside the border:
  - the board's filters;
  - the glossary's filters;
  - the language bar;
  - the quiz's "Show the answer".

  The quiz chips were already 44 px.
- **Across the page.**
  - **Labels:** the 12 px labels left in my chapters (the how-to-read keys, the story numbers, the glossary picture captions) are raised to 13 px.
  - **Blanks:** the opener's side text (Hoi An and Japan) is about as tall as the Hoi An plate. The cards pair up, the last spanning both columns.
  - **A fact told once:** the merged base showed the form lane (Fig. `form-two`, `form-marks`) and the open lane (Fig. `work-sizes`) had used the same held facts this round. So the kin chapter no longer cites the Hoi An carver's grain, chisels and prices (`cd44e08c`, `1dca4b69`, `e9663f0a`), nor Sundargarh's gnarls and falcons (`a94cc574`, `47f8bc26`). It links those figures instead.

## For other lanes and the lead

- `6a663032` (Chinese bamboo carving, surface or root, mid-Ming) is the kin chapter's lede. The `#not-measured` card in 14-what-if copies it whole in its "Roots elsewhere" row. That row could link `#kin` instead, and the Hoi An carver's harvest rule (`731b09bc`) now partly answers its question.
- Other lanes' new sources are classed and titled in my files:
  - Nath and others, *Scientific Reports*, A;
  - the BioResources PVAC/PF paper, its true title, A;
  - the two MDPI papers read at the Wayback Machine (*Coatings* 15(10), *Forests* 16(1)), A, with DOIs;
  - Usha Rani Tripura, *IJCRT*, A as a journal article;
  - the Research Square preprint, B;
  - Organiser, Mint and Google Arts, C;
  - Global InCH's *Root Carving of Tripura*, C.

## Facts proposed (keys `brc-r3-tail-NNN`)

| Key | Fact | Outcome | Source |
|---|---|---|---|
| 001 | 73912877 | published | Landesmuseum: the Feng brothers, 1703 |
| 002 | 3cde33b1 | published | Landesmuseum: lion and brush washer cut from the rhizome |
| 003 | d3f5d22e | published | IGNCA Assam: umbrella handles, narain |
| 004 | 0d1cae7b | published | ERA 2025: Nath-Yogi, 3 items of barak, 31 of tulda |
| 005 | c21b5fbe | published | KFRI database: flowering cycle |
| 006 | 02f19fd1 | published | KFRI database: wall up to 2.5 cm, size |
| 007 | 658a0375 | published | JTFS: Barak Valley flowering, no seed |
| 008 | 731b09bc | published | Tuoi Tre: harvest away from new shoots |
| 009 | — | refused, duplicate of held `fb33d363` (cited instead) | VNA |
| 010 | dbef7bd4 | published | VNA: portraits of deities |
| 011 | aa440dd1 | published | Folk Library: Gostho Baishya |
| 012 | a0d15aa7 | published | Folk Library: Purno Chandra Das |
| 013 | 77af2343 | published | UCM: Jiading and Jinling genres, high relief |
| 014 | f2acd721 | published | Holzforschung: rhizome fibre length |
| 015 | 24c25af5 | published | Holzforschung: bundles, wall-to-lumen |
| 016 | f8e6e5cd | published | FormAkademisk: Jianhua Hong's root brush holder |
| 017 | c1895976 | published | FormAkademisk: three to five years' learning |

Held facts first cited here: `fb33d363` (Tuoi Tre), `b5692405` (RJSS), `3827bbac` (IJSSR), `e9f609ee` (Scientific Reports).

## Open

- D32: no readable account of Assam's bamboo-root carving (above).
- Four museum roots' captions stay uncited (above).
- A reader of Bengali must still check Fig. 63's Bengali (round 2).

## Spend

About 75 minutes, and roughly 600k tokens.

## Second pass (the lead's, after all six lanes merged)

Fast-forwarded to `deploy/craft/Bamboo-Root-Carving` at 4ce1420b.

### Chapter 16's opener at 1440

The opener left 278 px of the right side blank beside its short lede (`brc-ck3` render, `17-reading.png` y 258–536). The "How to read this page" box starts below it.
- **The fix:** the opener's margin now holds a held picture that no figure placed: `tripura-bamboo-bridge-labancherra`, a bamboo footbridge at Labancherra, Dhalai district, Tripura (CC BY-SA 4.0, Piyushozarde, via Wikimedia Commons). It is the only picture placed in the margin (`pic-reading-bridge`).
- **Size:** 240 px wide and 320 px tall, under the one source note. It fills the margin to about the depth of the lede and the box's top.
- **Text:** only its caption; no sentence was added.
- **Phones:** the margin is not `keep`, so below 1200 px the plate is not shown and not loaded.
- `pictures.md` marks it placed, and the held list drops to 15.

### My chapters at 360, light and dark, in the `brc-ck3` render

That render was made before this lane merged, so it shows my chapters as round 3 left them.
- **Labels:**
  - the kin graph's labels measure about 13 px in both themes;
  - the Bengali panel's small headings, the lowest text in my chapters, measure 9 px from matra to baseline;
  - the glossary's source lines are 13 px.
  - None is under 12 px.
- **Collisions:** none in the kin graph, the Bengali panel, the glossary, the story or the quiz.
- **Chips under 44 px:** the render still shows the old ones:
  - the board's filters and the glossary's filters at 34 px;
  - the language bar at 40 px.

  This lane's first commit made all three 44 px at every width (`--target`), and the quiz's "Show the answer" too.
- **Tables wider than their card:** the render still shows the old shrinkage and 1991 tables. In the first commit:
  - the shrinkage table and the three tables by age are turned on their side;
  - row headers wrap below 640 px;
  - every board table has a scroll shadow.

  The widest board table is now estimated at about 240 px, inside the card's 261 px.

### Checks

- The stitch passes, strict, with the six kin crafts: 678 cited sentences, 133 sources, 70 numbered figures.
- `node --check` passes on `fig-lang.js`, `fig-quiz.js`, `fig-words.js` and `fig-differ.js`.
- The kin graph's two SVGs were rasterised with sharp, in light and dark, and read: the narrow one at 296 px and the wide one at 1200 px. Neither changed, and both read cleanly.

### Spend

About 15 minutes and 60k tokens.
