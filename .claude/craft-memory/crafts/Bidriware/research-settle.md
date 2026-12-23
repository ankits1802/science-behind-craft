# Bidriware: the settle pass (keys `bdr-s-`)

23 December 2026. This file holds the outcome of every proposal the lanes left unread, the repairs, the second wave, and the census tables read from the page images.

## Outcomes

| Lane | Sent | Published | Waiting | Refused |
|---|---|---|---|---|
| A | 99 | 65 | 16 | 18 |
| B | 90 | 64 | 14 | 12 |
| C | 114 | 99 | 2 | 13 |
| All | 303 | 228 | 32 | 43 |

The page held 159 facts before the lanes and 387 after them. Lane A's and B's published facts were found by matching their statements word for word with the page's brief. Every other proposal of theirs was read one by one with `get_proposal`; none is still queued. Lane C's own table was checked against its two waiting and three named refusals.

### Published, key by key

The first eight characters of the fact's id.

**Lane A:** g01-01 `93344306`, g01-02 `81a1b4a3`, g02-01 `b1940c58`, g02-04 `8ff9c436`, g03-01 `1c2ec800`, g04-02 `679e34c5`, g05-01 `6c7053c0`, g05-02 `c0d7223e`, g05-04 `14c90cee`, g05-05 `9cab7852`, g06-01 `81c1d21a`, g06-02 `f8da0d0e`, g06-03 `47dfb013`, g06-04 `d09c038a`, g07-01 `baf02ca0`, g08-01 `a54d3409`, g08-02 `67f51d1a`, g08-03 `9eaddc25`, g08-04 `56fef9d7`, g08-05 `9f1f3308`, g09-01 `5a28f77b`, g09-03 `3ee29e1c`, g09-07 `a8b1fd08`, g10-01 `2e906c8d`, g10-02 `b4b2585b`, g10-03 `ab94cf52`, g10-04 `eb4c1d22`, g10-08 `8cc41f0e`, g11-01 `0fca88b5`, g13-01 `747baf7e`, g15-01b `d8171820`, g15-03 `4f499847`, g15-04 `ae1fc5ad`, g17-01 `4ae9c862`, g17-02 `b2f6b80c`, g17-04 `02fd18d2`, g17-05 `1ff7f764`, g17-07 `70ce8697`, g17-08 `28e9ca86`, g18-01 `5f50cc57`, g18-02 `fe3ef7ee`, g18-04 `4161fdc7`, g19-01 `09f2cc25`, g19-02 `d84f758a`, g19-04 `0be170f7`, g20-02 `ec46b57f`, g20-03 `bf738891`, g21-01 `0bfaf08e`, g21-02 `1f5aa2b2`, g21-03 `da26d82f`, g22-01 `ea70bbef`, g22-02 `414718a6`, g22-03 `e2239e10`, g22-04 `fc89b849`, g22-05 `bc2cae8e`, g22-06 `0e9c5316`, g22-07 `5d5c72db`, g22-08 `c2325c65`, g22-09 `5f26a997`, g22-11 `5ecf26c3`, g23-01 `3c372ea7`, g24-01 `0b59bb5a`, g24-02 `af142ce0`, g24-03 `fe07a97c`, g24-05 `3b504b8f`.

**Lane B:** g36-03 `430e2cbe`, g36-06 `0dcab299`, g36-07 `dd74a153`, g36-08 `5b6947e9`, g36-14 `df7029d3`, g36-16 `ff3356ed`, g37-01 `713135a8`, g37-02 `7b439663`, g37-03 `94b762f5`, g37-04 `ee5a30b5`, g37-06 `a147f238`, g37-07 `ad55d61c`, g37-08 `ed3613f0`, g37-09 `379e1804`, g37-11 `b84fff1e`, g37-12 `4b7c5c13`, g37-14 `e9fd2514`, g38-04 `5f41f819`, g38-05 `7ea009d0`, g38-06 `871aa489`, g38-08 `8d2d009f`, g45-01 `2126b94c`, g45-02 `5c4c037f`, g41-01 `17aa2d2c`, g47-01 `99f29a8f`, g47-02 `29cf25dd`, g39-01 `3bb2af64`, g39-02 `16568a30`, g39-03 `26781487`, g39-05 `fecc2652`, g31-01 `1f072d88`, g31-03 `2b4a1b55`, g31-05 `e06e97d6`, g31-06 `27872efd`, g31-09 `c9d92014`, g45-05 `ed275586`, g45-06 `2ce41d1b`, g45-07 `22b37f60`, g41-02 `441f0dc8`, g41-03 `c0b805ca`, g27-01 `cc917b24`, g33-01 `8146d0f2`, g44-01 `51b4f830`, g43-03 `1bdabda0`, g48-01 `44a25cc8`, g48-02 `ceb8d73c`, g25-01 `1a63600b`, g25-03 `ddc8493d`, g25-04 `0798e4d2`, g27-02 `8bdc2792`, g27-03 `c66d682c`, g27-04 `7a433a4c`, g28-01 `2a3eed05`, g28-03 `b45fdd96`, g28-04 `302f6546`, g29-01 `1f4b8e37`, g29-02 `c2ef3eec`, g29-03 `7eab2a52`, g30-01 `374c56a8`, g31-10 `c849c2bb`, g33-02 `d27e90d0`, g35-01 `a14eaf44`, g35-02 `0abbf9aa`, g48-04 `98e5c22a`.

**Lane C:** g49-01 `93e837ae`, g49-03 `00120c9d`, g49-04 `164d20ad`, g51-01 `3a155d77`, g51-02 `5d8260f8`, g51-03 `da5b1217`, g51-04 `14e58e38`, g52-01 `88ce11ec`, g52-02 `4235bdf8`, g52-03 `10cd9edd`, g53-01 `6dbcdd56`, g53-03 `84af80e3`, g54-01 `6dd28125`, g54-03 `c32c9e00`, g55-01 `82abaa98`, g56-02 `31f405e4`, g58-01 `0baf7884`, g58-02 `b89867be`, g58-06 `de0f4532`, g58-07 `6bf9c845`, g58-08 `91b1f0f5`, g58-11 `db7c6258`, g58-13 `acb41863`, g59-01 `07ae95c5`, g59-02 `123302a4`, g59-03 `0b4acd13`, g60-01 `73e73c19`, g61-01 `2e0a15d1`, g61-02 `f86b0745`, g61-03 `3c89382f`, g61-04 `c752d92e`, g62-01 `04fbf245`, g62-02 `3eada54a`, g62-03 `2055ceac`, g62-04 `e5222d44`, g63-01 `f9e2a4c1`, g63-02 `747f9cdd`, g64-01 `1e4d4095`, g64-02 `5513a32b`, g64-03 `defe5ee0`, g64-04 `0102fddc`, g64-05 `29257745`, g65-01 `7541dd11`, g65-02 `3502b59e`, g66-01 `d5f95c25`, g66-02 `0e281d0a`, g66-03 `359e19ef`, g66-05 `e8658151`, g66-06 `59b221a4`, g67-02 `75ff154b`, g68-01 `01747dd7`, g68-02 `191bc8a2`, g68-03 `18bcf625`, g68-05 `4e790591`, g68-06 `e55eb0b2`, g68-09 `e57f9fdc`, g68-10 `eb241d57`, g68-11 `6f5045e7`, g68-12 `1d992176`, g68-13 `e36782f8`, g68-14 `52ad30f2`, g68-15 `051e17b2`, g68-16 `9cf814ff`, g68-17 `690e104f`, g68-18 `17d8820a`, g68-19 `ad656560`, g68-20 `f8bf8d83`, g68-21 `ff395a04`, g68-22 `01b76686`, g68-25 `17f0b75d`, g68-29 `c10a3994`, g69-01 `46b98b92`, g69-02 `b3be5818`, g69-03 `119ebb8f`, g71-01 `e8903357`, g71-02 `3060b216`, g71-03 `462097bd`, g71-04 `fabd6cef`, g71-05 `1bba2ae8`, g71-06 `b95c4c9e`, g71-07 `c76dd942`, g71-08 `3af5f29f`, g71-10 `328b9142`, g71-11 `e4ee70b2`, g71-12 `c7af023a`, g71-13 `fb68a0ad`, g71-14 `b45d0bdb`, g72-01 `9078ad01`, g72-02 `374aa348`, g72-04 `8503d46c`, g72-07 `382eb86f`, g74-01 `020f892c`, g74-04 `7368f3d0`, g74-05 `6dfbace6`, g75-01 `aa6f8821`, g75-02 `62de31cf`, g75-03 `a69d368b`, g75-05 `60f6e709`, g75-07 `905dc10e`.

### Waiting for a reviewer

A waiting fact counts as held, so sending it again in other words is refused as a duplicate. The last column is the text or the quote with which a reviewer could accept it. No figure rests on any of these.

| Key | Fact | Why it waits | What would settle it |
|---|---|---|---|
| a-g02-02 | `43ddb543` | no quote ties the 2 to 10% rule to blackening | The composition reported for Lucknow's bidri alloy exceeded 20% copper. |
| a-g02-03 | `ae556f85` | "old production sites differ" is framing | The alloys reported for bidri were 16 parts zinc to 1 of copper at Bidar and 176 to 9 at Purnea. |
| a-g02-05 | `3c41f092` | "no tin or iron" has no plain negation in the quotes | Analysis of an alloy sample sold in Hyderabad as bidri work found lead along with copper and zinc. |
| a-g06-05 | `9760cb38` | "laboratory substitute" is not tied to the rates | needs a quote naming the bath; the two rates also rest on an all-zinc assumption, so better left out |
| a-g06-06 | `eb0504f9` | "substitute bath" is not in the quote | Bidri alloy samples left in a bath at 80 °C for 5, 10, 15 and 20 minutes turned browner as the time increased. |
| a-g06-07 | `c02cceeb` | "substitute bath" is not in the quote | needs a quote naming the bath beside the rate |
| a-g06-08 | `51404aaf` | "blackened in a substitute bath" is not in the quote | needs a quote naming the bath beside the micrograph |
| a-g10-05 | `9bc9dc34` | negation without a plain negation in the quotes | leave out |
| a-g10-07 | `5a403930` | no quote says the finds were by X-ray fluorescence | the same statement without "by X-ray fluorescence" |
| a-g13-02 | `35122da9` | negation without a plain negation | leave out |
| a-g14-01 | `d8b50c84` | "no sulphate or ammonia" has no plain negation | An analysis of the earth used at Bidar to blacken bidri found 14% of it soluble in water, with nitrate and chloride present. |
| a-g14-02 | `cd5c4ace` | "a chemist" is not in the quote | T. R. Gairola held that the active agent in Bidar's earth is an alkali nitrate. |
| a-g15-06 | `30fd4b47` | "does not dissolve" has no plain negation | The part of Bidar's blackening earth that is insoluble in water contains calcium carbonate and iron. |
| a-g17-03 | `7c5cac24` | "substitute" and "bidri alloy" are not in the quote | the same statement without those words |
| a-g18-03 | `7fb5dc0c` | "one historian of metals writes" is not in the quote | the same statement without that opening |
| a-g24-04 | `72668fc3` | three of its four claims are not stated | decline |
| b-g36-01 | `937c971d` | no quote says that this paste makes the black | needs the quote on the change of colour (it stands in `430e2cbe`) |
| b-g36-02 | `286b62ff` | the year 1813 is not in the claim's own quote | add the page-head quote "1813.] An Account of the Biddery Ware in India", as `430e2cbe` has, or drop the year |
| b-g36-09 | `8bac9e8d` | the year 1813 is not in the claim's own quote | add the page-head quote "1813.] An Account of the Biddery Ware in India", as `430e2cbe` has, or drop the year |
| b-g36-10 | `3486d6ee` | the year 1813 is not in the claim's own quote | add the page-head quote "1813.] An Account of the Biddery Ware in India", as `430e2cbe` has, or drop the year |
| b-g36-12 | `2c5ad729` | the year 1813 is not in the claim's own quote | add the page-head quote "1813.] An Account of the Biddery Ware in India", as `430e2cbe` has, or drop the year |
| b-g36-15 | `8fe3f516` | the year 1813 is not in the claim's own quote | add the page-head quote "1813.] An Account of the Biddery Ware in India", as `430e2cbe` has, or drop the year |
| b-g36-17 | `b5ba6f6f` | the year 1813 is not in the claim's own quote | add the page-head quote "1813.] An Account of the Biddery Ware in India", as `430e2cbe` has, or drop the year |
| b-g36-18 | `26e5dadb` | the year 1813 is not in the claim's own quote | add the page-head quote "1813.] An Account of the Biddery Ware in India", as `430e2cbe` has, or drop the year |
| b-g37-13 | `ce842084` | "at Puraniya" is not tied to the claim | add the quote "At Puraniya, I had a full opportunity of examining the process for making the compound metal called Bidri" |
| b-g38-01 | `668cc9f7` | the year 1856 is not in the claim's own quote | add the page-head quote "1856. ] Description of Biddery Ware", as `5f41f819` has, or drop the year |
| b-g38-02 | `e67cb022` | the year 1856 is not in the claim's own quote | add the page-head quote "1856. ] Description of Biddery Ware", as `5f41f819` has, or drop the year |
| b-g38-03 | `d44ee5d5` | "made at Beder" is not stated | the same statement without the place |
| b-g43-01 | `f29423de` | the department's date and purpose are not stated | the same statement without date and purpose |
| b-g48-03 | `487dd37e` | the stone is not tied to the entrance walls | the same statement without the walls |
| c-g56-01 | `c4fb61fb` | the quote names ಮೂಸ among the tools and does not call it a crucible | The musa used in bidri is a clay pot made at Madras and other places. |
| c-g57-03 | `7a51a331` | patterns are kept "in the workshops", not tied to Rauf's | Bidri workshops keep pictures and patterns so as to repeat pieces. |

### Refused

| Key | Gate |
|---|---|
| a-g01-03 | NOVELTY |
| a-g04-01 | NOVELTY: its reason calls the 4% of bare metal new |
| a-g04-03 | NOVELTY |
| a-g05-03 | NOVELTY |
| a-g08-06 | NOVELTY |
| a-g09-02 | NOVELTY |
| a-g09-04 | NOVELTY |
| a-g09-05 | NOVELTY and SUPPORT |
| a-g09-06 | NOVELTY |
| a-g10-06 | NOVELTY and SUPPORT |
| a-g15-01 | QUOTES, a mistyped quote; `g15-01b` replaces it and is published as `d8171820` |
| a-g15-02 | NOVELTY: its reason calls the granular structure new |
| a-g15-05 | DUPLICATE of `425d0871` |
| a-g17-06 | NOVELTY |
| a-g19-03 | NOVELTY |
| a-g20-01 | NOVELTY |
| a-g20-04 | NOVELTY |
| a-g24-06 | NOVELTY |
| b-g31-04 | NOVELTY |
| b-g31-07 | NOVELTY |
| b-g31-08 | NOVELTY |
| b-g36-04 | NOVELTY: its reason calls the reddish colour new |
| b-g36-05 | NOVELTY and SUPPORT |
| b-g36-11 | QUOTES: the source timed out, the quote is good |
| b-g36-13 | NOVELTY |
| b-g38-07 | NOVELTY |
| b-g39-04 | DUPLICATE |
| b-g45-03 | NOVELTY |
| b-g45-04 | DUPLICATE of the waiting `937c971d` |
| b-g47-03 | NOVELTY |

Lane C's 13 refusals are in its own log.

## The census tables, read from the page images

*Selected Crafts of Andhra Pradesh*, Census of India 1961, Part VII-A (3), volume II, monograph on Bidriware of Hyderabad City, surveyed in February 1966. "PDF" is the page of the file; "p." is the printed page.

**Paragraph 14, prices from a stock check of January 1962 (PDF 19, p. 7).** Rupees.

| Tool | Price | Tool | Price |
|---|---|---|---|
| Files | 1.50 to 18.00 | Pliers (amboor) | 4.00 |
| Hand drill (barma) | 14.00 | Wire drawing scale (tarpatti) | 5.00 |
| Scraper (randa) | 4.00 | Tongs | 2.25 |
| Hammer | 5.00 | Sharpening stone | 2.00 |
| Blower | 12.00 | Balance (tarazu) | 8.00 |
| Small hammer (hathodi) | 4.00 | Scales | 6.00 |
| Teapoy or small stool (tipai) | 3.00 | Crucible (moose) | 5.00 |
| Vice (mangan) | 12.00 to 60.00 | Brush | 4.00 |
| Grinder | 25.00 | Polish brush | 12.00 |
| Saw | 4.00 | Chisels, a dozen of different sizes | 4.00 |
| Scissors | 5.00 | | |

**Paragraph 52, the cost of two pieces (PDF 35, p. 13) and of three small ones (PDF 36, p. 14).** Rupees. The figures came from the director of Gulisthan Bidri Works, and the monograph calls them "obviously too approximate".

| Item | Padmapani Buddha, 10 inches high | Plate, 10 inches across | Tray, 6 × 3 inches | Hexagon ashtray, 5½ inches | Cigarette case for 10 |
|---|---|---|---|---|---|
| Zinc and copper | 4.00 | 5.00 | 1.50 | 2.50 | 2.25 |
| Silver | 8.50 | 14.00 | 1.50 | 2.50 | 2.00 |
| Moulding | 2.00 | 2.00 | 1.20 | 2.25 | 2.00 |
| Smoothening | 6.00 | 3.00 | 1.00 | 1.25 | 2.00 |
| Engraving | 2.50 | 4.00 | 4.00 | 8.00 | 7.00 |
| Inlaying silver | 2.50 | 4.00 | 2.00 | 4.00 | 3.00 |
| Finishing and colour | 3.00 | 4.00 | 1.75 | 2.00 | 1.00 |
| Sand paper | 0.31 | 0.31 | | | |
| **Total as printed** | **27.81** | **36.31** | **12.95** | **22.50** | **19.25** |
| Sum of the items | 28.81 | 36.31 | 12.95 | 22.50 | 19.25 |
| Sale price | 35.00 | 45.00 | | | |
| Sale price to the Handicrafts Emporium, "less 12½%" | 29.62 | 39.37 | | | |

The Buddha's items add up to one rupee more than its printed total. Its emporium price is one rupee below 35.00 less 12½% (30.62) too. Draw the plate and the three small pieces, whose sums agree, or draw the Buddha's items with that note. The monograph's summary, a quarter for raw materials and three quarters for labour and sundries, does not hold for the plate: its metal and silver are 19.00 of 36.31, a little over half.

**Paragraph 54, the two Hyderabad societies (PDF 37 and 38, pp. 15 and 16).** Rupees.

| Year | Mumtaz: production | sales | loan | members | share capital | working capital | grants, once and recurring | Gulisthan: production | sales | loan | members | share capital | working capital | grants, once and recurring |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1958-59 | 25,908.23 | 20,172.73 | 4,000 | 14 | 2,220 | 6,220 | 5,000; 4,050 | 28,250.00 | 23,594.75 | 4,000 | 15 | 3,460 | 7,460 | 5,000; 4,050 |
| 1959-60 | 36,384.98 | 28,952.48 | 7,000 | 14 | 2,220 | 9,220 | 500; 4,050 | 31,529.19 | 26,318.82 | 7,000 | 23 | 3,620 | 10,620 | 500; 4,050 |
| 1960-61 | 47,512.90 | 29,045.51 | 15,000 | 21 | 2,360 | 17,360 | none; 3,954 | 39,465.27 | 25,643.27 | 15,000 | 24 | 3,680 | 18,680 | none; 3,954 |
| 1961-62 | 47,955.57 | 36,506.92 | 15,000 | 21 | 2,360 | 17,360 | 500; 1,200 | 42,745.03 | 28,829.53 | 15,000 | 24 | 3,680 | 18,680 | 500; 1,200 |
| 1962-63 | 46,604.00 | 42,823.74 | 15,000 | 21 | 2,360 | 17,360 | none | 40,566.00 | 39,591.52 | 15,000 | 24 | 3,680 | 18,680 | none |
| 1963-64 | 49,513.00 | 49,893.16 | 15,000 | 21 | 2,360 | 17,360 | none | 42,951.93 | 42,951.93 | 15,000 | 24 | 3,680 | 18,680 | none |
| 1964-65 | 32,870.00 | 31,928.39 | 15,000 | 21 | 2,360 | 17,360 | none | 25,230.00 | 24,526.08 | not given | not given | not given | not given | not given |

"None" stands for the page's dots. Gulisthan's production and sales for 1963-64 are printed as the same figure, 42,951.93.

**Paragraph 59, pay and workers at the Bidar societies (PDF 41, p. 17).** The pay table heads its columns "From", "To" and "Rs." and **names no period**: never write "a month" or "a day" beside it. The page's text says only "ranged as follows".

| Work | From, Rs | To, Rs |
|---|---|---|
| Moulding and casting | 30 | 40 |
| Designing and engraving | 60 | 70 |
| Filing and buffing | 40 | 50 |
| Colouring etc. (boys) | 15 | 30 |

| Caste or community | Families | Adult workers | Men | Women |
|---|---|---|---|---|
| Muslim | 55 | 77 | 75 | 2 |
| Medar | 5 | 7 | 7 | none |
| Bestha | 1 | 1 | 1 | none |
| **All** | **61** | **85** | **83** | **2** |

With the 11 boys this makes the 96 workers the text names.

**Paragraph 60, six private concerns at Hyderabad (PDF 42, p. 18).** 37 workers in all; of a sample of 25, 15 were 10 to 25 years old, 9 were 25 to 40 and 1 was 40 to 65.

## Repairs

**`repairs.md` replaces the tables below.** It has the full ids, the present and corrected texts and the quotes.

**Done**

| Fact | What was done |
|---|---|
| `49b157d5` | La Niece 2015 (p. 188) added as a source: the thesis copies its words |
| `4f87f22d` | La Niece 2015 (p. 187) added as a source, for the same reason |
| `g15-01b` | Published as `d8171820`; it replaces `g15-01`, which should be rejected |

**For an editor: exact text.** Nobody on this pass can change a published sentence or a source record.

| Record | Change |
|---|---|
| `49b157d5` | "An IIT Madras thesis says the fort soil matters" becomes "La Niece (2015) says the fort soil matters". The rest stands |
| `4f87f22d` | "An IIT Madras thesis says" becomes "La Niece (2015) says". The rest stands |
| `5704d0a9` | New text, tested as stated: "An experimental patina of the kind made on bidri measured only three to ten micrometres thick in cross-section under the electron microscope." Its first source is La Niece 2015, p. 188 |
| `c5a838de` | New text, tested as stated: "An 1813 account reports the makers of Biddery ware complaining that their work, which had once supported a numerous class, scarcely yielded food to the five families that remained." Source: Annals of Philosophy, vol. 2, October 1813, p. 261. The Asiatic Journal of March 1817 reprinted it, so 1817 is not false, only not the first printing |
| `ed275586` (g45-05) | "George Watt's 1903 catalogue of the Delhi exhibition has bidri coloured dark green or black by a paste of sal ammoniac and saltpetre, moistened in rape seed oil and thickened with charcoal." The attribution was not put through the statement check |
| Source `7e4056c4` (the seven g38 facts) | Title: "Description of the Manufacture of Biddery Ware, Madras Journal of Literature and Science, October to December 1856" |
| Source `152955b5` | Authors: Beardmore, Martin, McPhail and Chater. Year: 2007 |
| Source `664e212e` | Year 1814 becomes 1813 (October) |
| Source `b0bd0604` | Author T. N. Mukharji; year 2016 becomes 1888 |
| Source `7b855405` | Author Sir George Watt; year 1903 |
| Source `99373d55` | Author R. Montgomery Martin, from Francis Buchanan's survey; year 1838 |
| Source `abf73c67` | **Settled in the third wave.** The title page prints no year. The survey is of February 1966 and the text speaks of October 1966 as still to come, so the book is undated and not before 1966. See `repairs.md` |
| Sources `5891911f`, `12e103cb` | One work, La Niece 2015: merge |
| Sources `d3ee75f9`, `202cfe1c` | One V&A record, O153328: merge |
| `2dcb2e84` | "Rasheed Quadri explains that sunlight breaks down nitrate, which would be why the soil in the parts of the fort sheltered from sunlight is rich in nitrates." The published sentence lost his name. The new wording was not tested; add the source's words "Quadri explains the scientific reason behind it." |
| Source `edacec03` | Title is right. Author: Paul T. Craddock (read on the paper's first page) |
| Source of lane C's waiting `g57-03` | The page's title is "Ancient artworks: Bindari bidriware" |
| Source `213eb730` | Checked against the title page: the title is right (Central Ground Water Board, Bangalore, August 2012). No change |

## Second wave

Sixty facts sent, the whole allowance: **43 published, 3 waiting, 14 refused.** Each statement was tested against its quotes before it was sent. Two batches of thirty, 22 December 2026 (UTC). Keys are `bdr-s-` and the name below.

| Key | Home | Fact | Statement |
|---|---|---|---|
| t01-prices | `#tools` `fig-kit` | `186c9cd5` | A stock report of January 1962 valued a bidri worker's hand drill at Rs. 14, a scraper at Rs. 4, a wire-drawing scale at Rs. 5 and a dozen chisels of different sizes at Rs. 4. |
| t02-vice | `#tools` `fig-kit` | `8fcdebf6` | A stock report of January 1962 priced a vice for bidri work at Rs. 12 to 60 and a grinder at Rs. 25. |
| m01-boyspay | `#makers` `fig-hands` | `108bec41` | In the pay table for the bidri co-operative societies of Bidar, the boys who did the colouring got from Rs. 15 to Rs. 30. |
| m02-elevenboys | `#makers` `fig-hands` `fig-makers-count` | `f68f4e2c` | Of the 96 bidri workers counted at Bidar, 11 were boys. |
| m03-twowomen | `#makers` `fig-hands` | `b49734d0` | Of the 77 Muslim adults working in bidri at Bidar, 75 were men and two were women. |
| m04-outside | `#market` `fig-societies` | `32ca75df` | When demand exceeded their capacity, Hyderabad's bidri co-operative societies had articles made at piece rates by workers outside the society. |
| k02-qmark | `#market` `fig-real` | `2521aa86` | A quality marking scheme introduced in the State on a voluntary basis in 1960 was extended by phases to Bidriware at Hyderabad. |
| k03-abroad | `#market` `fig-societies` | `fc83b102` | Bidri's regular consumers abroad were the U.K., the U.S.A. and the Middle East, according to the census monograph. |
| a01-remelt | `#casting` `fig-furnace` | `8b8519b4` | Much of the alloy that comes off a bidri piece in moulding, smoothing and engraving is melted in the crucible for casting again. |
| g36-11 | `#casting` `fig-hollow` | `4c0d3597` | In the 1813 account of Biddery ware, iron pins were driven through the mould in various directions to fasten its outer to its inner clay form. |
| g36-04 | `#soil` `#towns` `fig-old-baths` | `c984bf22` | The 1813 account of Biddery ware describes the local saltpetre earth as reddish when dry, like the soil about Biddery. |
| a02-goldsmith | `#bench` `fig-wire` `fig-silver` | `809c783d` | A goldsmith charged 10 paise per tola to make bars of silver into wire or sheet for bidri. |
| c01-redclay | `#casting` `fig-flask` | `9e1abee1` | The red clay for bidri was fetched from the ground nearby by the small boys of the workshop and cost nothing. |
| b03-feet | `#bench` `fig-wire` | `08ce2938` | The steel plate through which bidri's wire is drawn is about 8 inches long and is held between the worker's two feet. |
| d01-feather | `#work` `fig-motifs` | `f4b610aa` | Borders of feather design, akin to those on Egyptian mummy cases, were very common on Bidriware. |
| d02-railway | `#work` `fig-motifs` | `fc71098d` | A popular bidri design has lines like a railway track crossed by sleepers. |
| p01-mull | `#keeping` `fig-polish` | `b0b60f60` | Finished bidri is rubbed with the thumb and a mull cloth, and the more it is rubbed the more it shines. |
| t04-crucible | `#tools` `fig-kit` `fig-furnace` | `3183d43c` | Crucibles for Hyderabad's bidri workshops were obtained from Rajahmundry. |
| h01-parts | `#casting` `fig-hollow` | `dc1e23a2` | The round belly, long neck and base of a bidri goglet are prepared separately and afterwards soldered together. |
| h03-minutes | `#casting` `fig-hollow` | `58f97019` | The metal of a bidri casting solidifies within a few minutes, and the mould box is taken apart after five minutes. |
| b01-hands | `#bench` `fig-bench` `fig-groove` | `301fd438` | In engraving bidri, the chisel is held in the left hand and the hammer in the right, and the chisel works from right to left. |
| y01-chevron | `#bidar` `fig-chevron` | `6d41de0a` | The lower part of the tower of the Madrasa at Bidar was originally decorated with encaustic tiles arranged in a chevron pattern, in yellow, light green and white. |
| y03-vaults | `#bidar` `fig-walls` | `8d07a601` | Bidar fort had a large number of magazines for arms and explosives, and some vaults built below the ground level appear to have been meant for gunpowder. |
| y04-moat | `#bidar` `fig-walls` | `cca5c14d` | The moat of Bidar fort is 30 feet deep, and its scarp stands 32 feet 8 inches to 43 feet above its rock-base. |
| y05-plateau | `#bidar` `fig-map` | `b290dc4f` | The plateau of Bidar is an irregular oblong twenty-two miles long and twelve miles broad at its widest. |
| y06-springs | `#bidar` `fig-map` | `b4883bf3` | Seven springs of perennial flow rise in the vicinity of Bidar. |
| y07-canals | `#bidar` `fig-map` | `0cb4c732` | The Muslim kings of Bidar had underground canals laid out in the rock by widening its natural rift. |
| n01-scrapings | `#bidar` `fig-walls` `fig-no-fort` | `74f707f8` | Bidri artisans were known to collect scrapings of the Bidar Fort walls for their trade, which may have been one reason for the walls' damage. |
| p02-care | `#keeping` `fig-polish` | `c167eae7` | One care note for Bidri items advises silver polish for the silver inlay, then pure vegetable oil rubbed over the entire surface. |
| p03-soap | `#keeping` `fig-rust` `fig-polish` | `f172f5cb` | One care note says water will not harm bidri, but soap and salt can spot its thin black surface. |
| g53-02 | `#soil` `fig-shelter` | `2dcb2e84` | Sunlight breaks down nitrate, which would explain why the soil in the parts of the fort at Bidar sheltered from sunlight is rich in nitrates. |
| c02-claycost | `#soil` `fig-where-soil` `fig-cost` | `f63fc861` | Bringing the clay for bidri from Bidar to Hyderabad cost Rs. 10 for the volume of a cement bag. |
| g04-01 | `#alloy` `fig-dendrite` `fig-surface` | `e8752379` | The unpatinated metal of one bidri sample measured 4 per cent copper by weight, against 28 per cent in the patina on a dendrite. |
| g68-04a | `#makers` `fig-hands` `fig-differ` | `20899dc7` | Many women work as inlayers of bidri. |
| x01-hours | `#body` `fig-exposure` | `10fb8ecb` | At the Bidri colony, craftspeople aged up to 80 work for about twelve hours every day. |
| t03-value2 | `#tools` `fig-kit` | `1c815745` | The tools and implements at each of Hyderabad's two bidri co-operative societies were estimated to be worth about Rs. 1,000. |
| m05-athome2 | `#market` `fig-societies` | `6647a397` | Some bidri workers worked at home and delivered the finished goods to their society. |
| k05-copper | `#market` `fig-cost` | `47cb0904` | Copper was no longer supplied by the Department, on the plea that it was scarce, and its market rate was Rs. 12.50 per kg. |
| k06-middlemen | `#market` `fig-societies` | `bdd96dc0` | Bidri makers sell to middlemen who, they say, do not trade fairly, because the market is open and has no standard pricing policy. |
| k07-europe | `#market` `fig-societies` | `7052e753` | One seller of Bidriware named Germany, France and Spain, and America, among the places the work is sold. |
| b05-stages36 | `#bench` `fig-count-steps` `fig-differ` | `ba8947ff` | One press account puts the making of bidri at 36 stages. |
| e02-vitriol | `#soil` `fig-no-fort` | `a83b2511` | A solution of copper sulphate alone can also blacken the bidri alloy, but the black is less permanent and less pleasant in appearance. |
| d04-mumbai | `#inlay` `fig-brass` | `f88ce472` | Bidri artefacts inlaid with copper and silver are on display in Mumbai, a combination called the Ganga-Jamuna technique. |

### Waiting for a reviewer

| Key | Fact | Why it waits, and what settles it |
|---|---|---|
| k01-emporium | `e79c0ab8` | "The Government Cottage Industries Emporium, opened on 1 July 1930, was the chief marketing agency for the bidri co-operative societies of Hyderabad." The words "The chief" and "agency is" stand on two lines of the scan (p. 16, lines 1825 to 1827). A reviewer who opens the page can see they are one sentence |
| e01-nolime | `f218db07` | "The old mud buildings that give bidri's clay should be of pure clay, with no lime mixed in." The quote (p. 6, lines 822 to 825) does not repeat that these buildings give the clay; the line before it does |
| y02-rain | `d8f85c09` | "Rain-water seeping through fissures in the lime beds made many of the tiles fall from the Madrasa tower at Bidar." The quotes do not name Bidar. The book is Yazdani's *Bidar*, and the published `6d41de0a` places the same tower there |

No figure rests on these three.

### Refused

| Key | Gate and reason |
|---|---|
| g67-03 | NOVELTY, though its own reason says "it adds a new, specific detail". Sent twice (lane C and here). **The gate contradicts itself** |
| g15-02 | NOVELTY, though its reason says "this microstructure detail is new". Sent twice. **The same fault** |
| k04-cost | NOVELTY, though its reason calls the inlay figures "new details". **The same fault.** The engraving figures are held in `747f9cdd` |
| h04-breakcore | NOVELTY: says the 1813 account covers it, and also that no held fact states it |
| g68-04b, t05-byhand, b02-faint, h02-core, w01-rust, d03-scales | NOVELTY: near enough to a held fact |
| b04-patterns | DUPLICATE of `7a51a331` |
| y08-lightning | NOVELTY: about the building, not the craft |
| t03-value, m05-athome | Refused once, then published as t03-value2 and m05-athome2 |

### The three resends the task named

- **g67-03** (eyes): refused again, by the fault above. Exact text: "Many bidri workers suffer from eye problems because they spend countless hours on fine, delicate work." Source: Patel, *Bidri Kale*, p. 42.
- **g53-02** (sunlight and nitrate): published as `2dcb2e84`.
- **g68-04** (who does the work): the women's half is published as `20899dc7`, and it is kept as differing from the survey's 6.25 per cent (`328b9142`). The four kinds of artisan were refused as already held.

## Where the page stands

- **430 published facts** (159 before the lanes, 228 from the lanes, 43 from the second wave), from 75 source records. A few records are one work held twice, so the number of works is a little lower.
- **At target:** `#work`, `#inlay`, `#black`, `#towns`, `#makers`. **Sentences at target, works short:** `#casting`, `#market`. **Short:** `#answer`, `#alloy`, `#why`, `#soil`, `#bench`, `#tools`, `#keeping`, `#bidar`, `#origins`, `#body`, `#what-if`, `#kin`, `#reading`, `#sources`.
- **Figures:** 63 stand, 15 stand in part, 4 fall back. The verdict for each is in `storyboard.md`.
- **Can it be built? In part, and the choice is the lead's.** The facts can carry about 561 sentences against a target of 903. Bamboo has 669 and Agra 771. Fourteen chapters are short. The figures do not wait on this; the prose does.
- **Why chapters are short** is in `research-gaps.md`, chapter by chapter.

## Found, but not sent: the allowance of sixty was used

None of these has been tested or proposed, except where it says so. Each is checked against the page's facts only by a word search.

| Chapter | What it would say | Source and words |
|---|---|---|
| `#keeping` | Bidri is brittle and easily broken (against the Puraniya account, `379e1804`) | Yazdani, p. 20 note: "Bidri-ware does not rust, but is brittle and easily broken." |
| `#alloy` | A recipe with far more copper: zinc 83.5, copper 12, lead 3 | The same note: "Bidri-ware is made of metal composed of zinc 83*5 per cent., copper 12 per cent., lead 3 per cent." |
| `#work` | In the poppy pattern the leaves are silver and the flowers gold | Watt, 1903, p. 47: "leaves being in silver and the flowers in gold" |
| `#towns` | Lucknow set large patches of silver as fish, flowers and leaves | Watt, p. 48: "Large patches of silver, in the form of fish, flowers and leaves, are encrusted all over the surface." |
| `#towns` | Kashmir sent pieces by Subhana of Srinagar, with little wire | Watt, p. 48: "remarkably little wire is employed, much less than in any other form of bidri ware" |
| `#origins` | Medals of 1903 to Trailokya Nath Dass, Kadar Beg and Chandu Beg | Watt, list of awards |
| `#market` | Gold for inlay had to be at least 96 per cent pure | Census, p. 17: "Gold used for inlay work should have a mi- nimum of 96% purity when analysed" |
| `#makers` | Of 25 workers sampled in private concerns, 15 were aged 10 to 25 | Census, p. 17, paragraph 60 (table above) |
| `#bidar` | Bidar has no permanent museum of its own craft | Deccan Herald, 2019: "Bidar doesn’t have a permanent art gallery or museum to exhibit Bidri artefacts" |
| `#work` | A huqqa base in Kolkata shows a forest and deer, a rare motif | Deccan Herald, 2019: "This huqqa base represents the scene of forest and deer, a rare motif on Bidriware." |
| `#bidar` | The canal of Naubad has twenty-one manholes (tested: stated) | Yazdani: "The subterranean canal of Naubad has twenty-one such manholes" |
| `#origins` | Three versions of the origin, one with Hindu kings and offerings of flowers | Deccan Herald, 2012, `deccanherald.com/content/228233/breathtaking.html` |
| `#tools` | A moulder, an engraver and an inlayer, shown in a museum's model | Salar Jung Museum on Google Arts and Culture, "Model of a Bidri craftsman" |

Yazdani's book and the 2012 article were read by word search, not whole. They are the likeliest places for `#bidar` and `#origins` to grow.

## For the lead

Brought up to date after the third wave, 23 December 2026.

1. **An editor's texts:** `repairs.md` has eight sentences and the source records. The first is `c5a838de`: Fig. 60 (`fig-five-families`) must say 1813.
2. **A reviewer:** `waiting.md` has 47 facts, each with its quote and a view.
3. **Two gate faults to look at:** NOVELTY refuses facts while its own reason calls them new, and the support judge can pass a claim that its own reason calls unstated. Both are in `research-third.md`, with the words.
4. **A public file to report:** the EPCH project file on bidri artisans prints their identity and bank numbers. It is not used here. See `research-third.md`.
5. **The owner's list** at the foot of `research-gaps.md`: photographs of the pour, the mould and the tools; readers of Kannada, Urdu and Telugu.
6. **What a builder can start** is the last table of the shortfalls in `research-gaps.md`. `#bidar` needs your word on a lower target.

The third wave was run, and Cleveland's record 2024.81 is supplied. The leads listed above under "Found, but not sent" were worked then.

## The three facts the NOVELTY gate refused, in its own words

For whoever looks at the gate. None was sent again in the third wave. In each case QUOTES, SOURCE, SUPPORT and DUPLICATE passed, and the reason that NOVELTY gives for refusing says that the fact is new.

### g67-03

- **Proposal** `ef11dcb7-fe39-4358-a8e4-ced7ac5e18c2`, rejected fact `c5034ac8-88bf-457e-90a7-a8b950926acc`, finished 2026-12-22 22:39 UTC
- **Statement:** Many bidri workers suffer from eye problems because they spend countless hours on fine, delicate work.
- **Verdict, verbatim:**

  > The candidate claims eye problems from fine work, but the held facts cover only oral health and a worker's denial of health issues; the eye-problem claim itself is not stated or supported by any held fact, so it adds a new, specific detail rather than duplicating what is already there.

### g15-02

- **Proposal** `b59cda13-6dbf-4550-a911-3d824ab99a91`, rejected fact `30f963db-2461-487b-8505-fef745da1c70`, finished 2026-12-22 22:38 UTC
- **Statement:** Unused Bidar fort clay is granular in structure under the electron microscope.
- **Verdict, verbatim:**

  > The held facts on elemental and oxide composition of Bidar fort clay already cover the material's make-up, but none of them mention that the clay is granular under the electron microscope, so this microstructure detail is new.

### k04-cost

- **Proposal** `1a9043c6-6754-4578-ae2e-ffd653776b1b`, rejected fact `5b23d867-c4cc-4a31-808d-310c3fd3bf63`, finished 2026-12-22 22:41 UTC
- **Statement:** In a cost analysis of three small bidri pieces, engraving cost Rs. 4.00, 8.00 and 7.00, and inlaying the silver Rs. 2.00, 4.00 and 3.00.
- **Verdict, verbatim:**

  > The candidate's engraving costs (Rs. 4, 8, 7) and inlay costs (Rs. 2, 4, 3) are specific, but the engraving figures are already stated in the held fact, and the inlay figures are not in any held fact, so the held fact must be checked: the inlay amounts Rs. 2.00, 4.00 and 3.00 are not stated by any held fact, making them new details.
