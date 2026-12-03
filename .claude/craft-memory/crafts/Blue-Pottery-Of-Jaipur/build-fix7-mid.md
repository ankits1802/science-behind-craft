# Fix lane bp-mid, round 6 follow-up (2026-12-03)

Branch `craft-lane/bp-fix7-mid` from `deploy/craft/Blue-Pottery-Of-Jaipur`. Files: chapters 07, 08, 10, 11, 12 and 13 (review chapters 08, 09, 11, 12, 13 and 14), `figures/fig-cluster-spellings.js`. Stitch passes with `--fetch --with Nizamabad-Black-Pottery`: 447 cited sentences, 93 sources, 77 numbered figures. `node --check` passes.

## Defects

- **D5, fixed.**
  - Fig. 32 (`fig-cluster-spellings`) now places seven of its eight places.
    - The main map gains a dashed square round Jaipur city and Sanganer.
    - A second map beside it draws that square closer, with a 5 km bar. It shows Jaipur and Sanganer from Wikidata. Neota, Muhana and Jamdoli are drawn with a dashed ring at a record that carries the village's name:
      - Neota at St. Xavier's School, Nevta (Q21994364), with the Nevta Dam (Q108439897) beside it;
      - Muhana at the State Bank of India's Muhana branch (Q65995371);
      - Jamdoli at an OpenStreetMap address recorded as "Jamdoli" (node 7694995671). The Devi Ratn hotel's `addr:locality=Jamdoli` (node 8530757357) lies 1.5 km away.
    - None of the three has a village coordinate of its own. Wikidata has no village item for them, and Overpass and Nominatim found no place node in Jaipur district. The legend says what the dashed ring means.
  - Ramgarh in Amer tehsil stays unplaced. Wikidata's and OpenStreetMap's Ramgarh near Jaipur is Jamwa Ramgarh, a tehsil of its own (OSM relation 9644089, Q123256639). The side note says so.
  - The credits name every record, CC0 and ODbL. The concordance's buttons say where each place is drawn. The script dims and lights pins in both maps.
  - Fig. 34 (`fig-jeypoorite`): Webmineral (`b8edcd1b`) and the 1911 Britannica (`ccb2eefb`, `3881c8cc`) are gone from the figure and the page.
    - "jaipurite" now rests on the IMA's list of minerals (July 2026, CNMNC, CC BY-SA 3.0): CoS, India, 1880, status Q, questionable (`2ca5bf1c`). This corrects Webmineral's "not approved": the IMA lists it, marked questionable. Mindat agrees ("Approved, Grandfathered, Questionable") and gives Mallet's Records GSI 14 as the type-locality reference; Mindat itself is not cited.
    - "sehta" now rests on Mallet's own analysis in the Records of the GSI (`5fab3b42`) and the IMA list's formula for cobaltite, CoAsS (`8b4a542b`).
- **D6, fixed.**
  - Fig. 38: the banyan carries *Ficus benghalensis*, from a 2023 review in the Journal of Applied Pharmaceutical Science (`a6aacecf`, CC BY). Its card adds that Ficus species hold a latex-like gummy substance, which bears on *katira*.
  - Saaji's three halophytes are now drawn in the saaji card, each as the review describes it, and labelled not to scale:
    - *Haloxylon recurvum*: a dwarf branching shrub with a deep tap root (`5ab65f0d`);
    - *Salsola baryosma*: spreading twigs with leaves in small-ball clusters (`5377521c`);
    - *Suaeda fruticosa*: an erect much-branched shrub with linear-oblong leaves (`9cb94d4d`).
  - The khejri sentence and its "Sources differ: fewer khejri, or more" box are cut from "Wood for the fire". No source ties khejri to the kiln, and no other chapter cites those three facts.
- **D7, fixed.** In Fig. 55's wide drawing (1200 px and up), the problems panel's row labels and axis are set at `--text-label`, 13 px at any width. The scale moved right to make room. Values are unchanged; only the x positions moved, 3.6 to 3.9 now spanning x 186 to 318.
- **D8, fixed.** Fig. 62 (`fig-routes`) takes cadmium yellow and zinc oxide from ATSDR. PubChem pages cannot be fetched by the gates (a browser check, and the JSON is refused), so ATSDR it is.
  - Cadmium:
    - breathed: respiratory effects are known in humans, and the forms act alike by inhalation (`51246db6`);
    - from the plate: glazes with cadmium pigments are a source of food contamination (`c85c6ec1`), and poorly soluble pigments may be absorbed less (`550a72d4`).
  - Zinc oxide, breathed: metal fume fever (`09af307a`).
  - Cadmium yellow is tied to cadmium sulfide by the held `eb98a4ff`.
  - The CAMEO facts `5dbaa3c3` and `a7e2c5e3` are out of this figure. The "little or no harm" legend entry is gone, since no row uses it now.
  - The title, desc, caption and table are rewritten to match.
  - **For the colour lane:** chapter 05 still cites `5dbaa3c3` (line 430) and `a7e2c5e3` (line 302). The ATSDR facts above can replace them.
- **D9, fixed in my chapters.** Black material swatches sit on a quartz-white chip, a raised card in `--dye-quartz-white`, which is the same in both themes:
  - Fig. 64's legend "Blackened, as the sources say";
  - Fig. 63's legend "Black, as ATSDR gives cobalt tetraoxide";
  - Fig. 63's black heap, which now sits on a chip.

  Fig. 64's blackened marks are drawn on the quartz-white vase body, so they already sit on a light ground. My other chapters draw no black material. Figs. 71 and the kin cards are chapter 14, not mine.
- **D10, fixed.**
  - Fig. 67's life line no longer shows Wikipedia. Its one fact for 1922 and 2008 (`12ac7cb5`) also cites ICAF ("born in Mau in 1922", "till his death in 2008") and DAG ("1922-2008"). The Wikipedia record is marked `"hide": true` in `source-classes.json`. A new fact from DAG and ICAF was refused as a duplicate of `12ac7cb5`.
  - The legends of Figs. 67 and 69, and the teachers' key (Fig. 68), were `p` rows whose SVGs the frame sets `display: block`. They are now `ul.fig-legend` lists, so each swatch sits beside its words at every width.

## New facts (keys `bp-fix7-mid-NNN`)

Published, 10: 001 `5fab3b42`, 003 `2ca5bf1c`, 004 `8b4a542b`, 005 `51246db6`, 006 `550a72d4`, 007 `c85c6ec1`, 008 `09af307a`, 010 `9cb94d4d`, 011 `5377521c` and 013 `a6aacecf`.

Refused by NOVELTY, 3. Not needed.
- 002: Mallet on the three samples of sehta.
- 009: the banyan, too general. It was re-sent with the gum as 013, which was published.
- 012: Shekhawat's dates, already held.

## Outside my files, and why (the lead should check)

- **`source-classes.json`:**
  - The IMA list is classed as a reference work, B. The site grades its PDF C.
  - The two ATSDR profiles are classed as government records, B.
  - The JAPS review is classed as a journal article, A.
  - Wikipedia's "Kripal Singh Shekhawat" is marked `hide`.
- **`source-titles.json`:** titles and bylines for the four new sources. The IMA PDF's stored title is "IMA Master List 26.xls".
- Not committed: `index.html`, `citations.json`.

## Short of Ajrakh

- Three of Fig. 32's villages are located by a record named for them, not by a village coordinate. Ramgarh is not placed at all. Ajrakh's map places every village it names from a coordinate.

## Tokens and minutes

About 900,000 tokens processed in context, mostly cached re-reads. 40 minutes.
