# Round 2 fix lane `tail`: chapters 15-kin, 16-reading, 17-differ

Branch `craft-lane/brc-r2-tail`, from `deploy/craft/Bamboo-Root-Carving` at 7bedd86c. Files: `chapters/15-kin.html`, `16-reading.html`, `17-differ.html`, `figures/fig-lang.js`, `img/kin-yercaud-bamboo-root-face-500.jpg` and `-960.jpg`, my entry in `img/credits.json` and `pictures.md`, and `source-classes.json`, `source-titles.json`, `source-works.json`.

The stitch passes with `--fetch --strict` and the six kin crafts: 495 cited sentences (479 before), 65 numbered figures. Own works: 83, graded A 24, B 50, C 9, plus 17 kin works counted apart. Every script passes `node --check`. The kin graph (the only SVG changed) was rasterised with sharp at 296 px and 1000 px, light and dark, and read.

## Defects, by number

- **D68.** The ringal terms now sit under "Other benches" beside the opener, framed as "On the Uttarakhand Ringal Craft page, ringal weavers are locally known as Rudiya or Rudia…" (6317066d). The lede no longer carries them.
- **D69, research.**
  - The lede is now China's tradition, cited:
    - Chinese bamboo carving cuts its patterns on the surface or the root of bamboo, and emerged in Jiangnan in the mid-Ming (6a663032);
    - Zhu He, founder of the Jiading school, carved a brush holder from a bamboo root, now in the Nanjing Museum (91ad6acf).

    Both come from a CC BY journal article (SciELO, Trans/Form/Ação, A).
  - Japan: the V&A's inrō of carved bamboo root (a2a8ab1d) and the Met's Edo-period netsuke of bamboo root, 3.8 cm (b64373da), beside the Hoi An pair.
  - West Bengal: Abanindranath's kutum katam and Jhargram's Khoyab village are already cited in chapter 11 (`#fig-hist-kutum`, facts 77bd9b84, b54e1204, 8e094e7b). The kin chapter links there in one uncited line rather than retell them (D88).
  - Fig. 59's Met caption is now cited from the Met's record: "Chess playing in an immortal realm", 19th century, 19.7 cm (0ed31e0e). The other nine records state no more than the picture credits do. The Spurlock record calls its Dongfang Shuo a wood carving, so its caption stays uncited.
  - Threads rebalanced: ringal now carries 2 of 13 (which bamboo, who gathers it). Its "when to cut", "at the floor" and "how many" threads are cut, with 5ded0b83, 4cb744f5 and e448a5a2. Cane & Bamboo carries 7, Channapatna 3, Udayagiri 3, Sanganer 1 and Bareilly 1.
  - **Open:** Assam. No published source on bamboo-root carving as practised in Assam was found: scholarly search, web search, the V&A and Met collections. Odisha's Sundargarh root craft appears only on a C-grade blog. Vietnam (Hoi An) rests on the picture's record alone.
- **D70.** The Yercaud picture is re-cropped from the 4000×3000 Commons original to the face and hair, 3:4, 960×1279 (credits: "cropped to the face"). The Durga is CC BY-NC-ND, so it may not be cropped. It is shown whole in a landscape frame spanning two columns, so the face now fills about twice the area at 360. At 1024+ the kept-roots row has six columns, so the row stays full.
- **D71.** The chapter opens on the Hoi An pair beside a column of cited text (Japan, Bengal, other benches). The painted mat (`tripura-bamboo-handicraft`) is no longer placed; `pictures.md` marks it free for another lane.
- **D72.**
  - The rhizome is told once in my chapters, in the glossary (`#fig-words-rhizome`). "Words that can mislead" no longer glosses root or Rock Battal, in English or in Bengali; one line links both glossary entries.
  - The glossary's "mature, raw" entry is now "mature" alone, so "raw" is told once, under "Words that can mislead".
  - The what-if's "The answer" row belongs to the people lane, which should link `#fig-words-rhizome` instead of quoting.
- **D73.** Each step's credit is now in its own caption. Step 1 says "its identification not yet confirmed". Step 3 says "An unnamed bamboo from the Philippines, its species not recorded", and Fig. 63's dek says the same. Moving the credits also closes the 243 px blank at `17-reading-2` y 718.
- **D74.**
  - Fig. 61 rests in Bengali: the Bengali button is pressed at rest, and `fig-lang.js` shows that panel first.
  - The note now reads: "The Bengali here is KalaVigyan's machine translation of the English, sentence by sentence. It has not yet been checked by a reader of Bengali." The status line says the same.
  - My chapters do not call the page "the first in Bengali".
- **D75.** Quiz chips are 44 px tall at every pointer, with 8 px of padding top and bottom, so two-line chips no longer press against their border.
- **D76.** The demonstration sentence in "How to read this page" is now the toolkit's: roots are collected from forests or bamboo gardens, or purchased (c989243d). That fact was cited nowhere else.
- **Kutum Katam.** The glossary line now cites Banerji's essay (b54e1204, as the lead asked): found-wood toys, relatives-in-wood of 1940 to 1950. The Bengali script is dropped, because only Bengali Wikipedia printed it. Bengali Wikipedia is marked `hide` in `source-classes.json`, so 77bd9b84 (chapter 11 and the quiz) now rests on the NGMA alone.
- **D77, research.** Fig. 65 now holds **36** disputes, against Udayagiri's 33: Age and season 5, The plant 16, Making and keeping 10, Land, people and record 5. Fourteen are new, each quoted in its sources' words, generated from `citations.json` so every quote is verbatim:
  - what shows a root is mature (5d978ef4, b1605a31);
  - when a new clump can first be cut (2a396b72, 2d4f9fd6);
  - how often barak flowers (65f09b58, ea5c4ae8, 8430d898);
  - barak's chromosomes, 2n = 72 against 70 (c1056024, cd7d7516);
  - wall thickness (60855105, d8436eeb, 234b6f97);
  - density (63a3cb1e, f61c1ab0, 5dca8ddf);
  - how fast a clump spreads (125008fb, 3ea4eaa7);
  - rain barak needs (303163d4, afddb179);
  - ash (6c7d1194, 57f18a9b);
  - hot-water solubles (1c097bdd, 48118722);
  - **where the 320 grit falls**: the toolkit's 9c25de4f with 1f0fc0a4 (Process, steps 9 and 10) against the carver's 5728ddd6, as the making lane and the lead asked;
  - shrinkage (18184945, 843993fa, a260d190);
  - bending strength (3fca25b4, cf6018ae, 94119c7f);
  - Tripura's rainfall (ec81f586, f39ab424).

  "What finishes a carving?" no longer quotes 5728ddd6, which now lives on the grit card. The board's title and buttons count 36.
- **D78.**
  - "How old is the craft?" no longer rests on Gaatha. It now sets the toolkit's "traditional handicraft" (f8e26923) and the GI reply's "traditional tools … chisels for root carving" (456760eb) against the GI history's "of only recent origin" (cb6706d8), the ancient rulers' patronage (b3a46027) and a carver's "not a traditional family profession" (0dc097fd).
  - Bengali Wikipedia is hidden (above).
  - **For other lanes:**
    - Gaatha 7ee83305 is still cited in 11-history.
    - Google Arts & Culture c9339972 and fbb44095 are still cited in 03-barak.
    - globalinch's 7b5d2ad6 and 1564611d still carry the History and The carvers rows of `#not-measured` (14-what-if, people lane). Suggested replacements:
      - History: cite cb6706d8 (the GI history: "of only recent origin") and 0dc097fd (a carver: not a traditional family profession, the first in his lineage). Better still, link the differ card `#fig-differ-age`.
      - The carvers: cite d3aca05e (DC Handicrafts' cluster scheme covers wood and root carving together), linking `#fig-ppl-counts` for its count rather than repeating 10,138.
- **D79.** In `source-classes.json`:
  - KFRI (bambooinfo), RFRI/IJASRM, IWST (Remadevi) and the NMHS SOP are B, as research-institute publications.
  - GI Annexure-03 and Annexure-06 are B, like the other annexures.
  - Kant, Srivastava and Biswas (10th World Bamboo Congress, 2015) is A as a conference paper, and so is the kin Atlantis Press paper.
  - The kin web pages are B: TBM Sub-sectors and the four Odisha Bamboo Development Agency pages.
  - The two kin Udayagiri transcripts are B, as institution records like this page's own.
- **D80.** Every title and byline below was read from its source through `read_source`:
  - 29: Arvind Kumar Sharma, Dharm Dutt, J. S. Upadhyaya and T. K. Roy, BioResources 6(4).
  - 31: R. Thirunirai Selvan, K. T. Parthiban and S. Umesh Khanna.
  - 59: Uma Namasudra, Biplab De, Debabrata Bhaumik and Sankar Sarkar.
  - 96: M. L. Meena, G. S. Dangayach and A. Bhardwaj.
  - 64's title: "The Alternate Nation of Abanindranath Tagore", by Debashish Banerji in the Journal of Art Historiography.
  - 20's title in sentence case, with its four authors and journal.
  - 10: Felipe Luis Palombini and others, Journal of Materials Research 35(8), with its DOI as the link.
  - 14: Nirmal Dhyani, Dwarika Prasad Khali and Rakesh Rawat, Journal of Bamboo and Rattan 25(1).
- **D81.**
  - 38 and 88 are one work, the same NMBA PDF, folded in `source-works.json`.
  - 1 and 35 are one work, the same `preservation_book.pdf` (TM 05 07/06), folded, year 2006 (the manual's "© 2006"), graded B.
- **D82.** The board's sentences, value lines, table captions and headers use km² throughout; "sq km" remains only inside verbatim quotes. Table row headers no longer wrap ("Tripura"), and tables no longer break words.
- **D83.** "Where the sources differ" now has a lead paragraph that says what the board is.
- **D84.** In the kin graph:
  - the narrow SVG is laid out again, with labels at 14.5 px × `--k`. At 296 px that rasterises to about 13 px type, cap height about 9 px.
  - its headings are the same size.

  The kickers and small labels in my chapters (`.kn-gh`, the kin side headings, `.qz-n`, `.tl-lang`, `.gl-by`, `.qz-mark`) are raised from 12 to 13 px.
- **D86.** `17-reading-2` y 718 is closed (D73). The two blanks at `18-sources-3` y 3356 and 5663 are not mine:
  - y 3356 is the stitch's source list, whose columns end unevenly;
  - y 5663 is the frame's data credits and "Cite this monograph" block.

  Both belong to the lead's `stitch.mjs` and `frame.html`.
- **D88.** Fixed: the rhizome, Rock Battal and raw (D72), and the 320 grit, which now lives only on its own card.

## Facts proposed (keys `brc-r2-tail-NNN`)

| Key | Proposal | Outcome | Fact |
|---|---|---|---|
| 001 | 4819c1e6 | published | 91ad6acf, Zhu He's bamboo-root brush holder (SciELO, A) |
| 002 | bb9064f3 | published | 6a663032, Chinese bamboo carving on surface or root, Jiangnan, mid-Ming |
| 003 | a8d1f4eb | refused: a quote under 20 characters | re-sent as 006 |
| 004 | 2bab199f | refused: the same | re-sent as 007 |
| 005 | 09e39956 | published | a2a8ab1d, V&A inrō of carved bamboo root |
| 006 | 2be7c22d | published | 0ed31e0e, Met "Chess playing in an immortal realm" |
| 007 | de2d337c | published | b64373da, Met netsuke of bamboo root |

## Open, for the owner

- **A reader of Bengali must check Fig. 61's Bengali.** The page says plainly that it is machine-translated and not yet checked. Arranging a human reader is the owner's.
- Assam's bamboo-root carving: no published source found (see D69).

## Spend

About 2 hours 30 minutes, and roughly 450k tokens.
