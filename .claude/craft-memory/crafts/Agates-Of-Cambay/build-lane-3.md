# Build notes, lane 3: time, trade and the reader

Chapters 11, 12, 13 and 16 to 19, built 2026-12-23 on `craft-aoc-lane-3`. Figure numbers here are the storyboard's; on the page, figures after Fig. 37 print one lower or more.

## Choices that depart from the storyboard

- **Fig. 39** is retitled "Which hill fed Harappa's beads?": a guess, then the chemistry. Its published facts name Ratanpur and two other Gujarat sources, no more.
- **Fig. 42** takes the reduced form: three pairs of passages with the shared words marked. The marking is the page's own.
- **Fig. 45** shows two museum pictures and says what they cannot prove.
- **Fig. 48**: the last Rs. 250,000 is the page's subtraction and is labelled so. The prices of 1902 to 1903 share no scale with it.
- **Fig. 49** is "What a hundred beads paid each hand", because the census table is per hundred. The rates printed in 2000 stand in a note, never on one scale.
- **Fig. 50** draws two states only, till 1955 and 1962. Lagos is not named: no published fact names it.
- **Fig. 51** rests on December 2026, when the registry was read (both records read again on 2026-12-23). It never says that the logo lapsed or was renewed.
- **Fig. 60** draws one long bead, not the pebble of Fig. 1, so that a bore and a cord can show. The shape, the cracks and the raw stone are the page's drawing, and it says so.
- **Fig. 61** gives each kin one cited sentence from its own page beside the link, so that the shared act has a source.
- **Fig. 66 and 67** are one figure, twelve sentences in English and Hindi. The Hindi is a machine translation that nobody has read. There is no Gujarati.
- **Fig. 69** is left out: only briefs exist, and an empty panel would read as "coming soon".
- **Figs. 63 and 68** are the frame's own Listen player and citation box, so no second copy is built.
- **Fig. 70** has 22 questions and 59 readings. Dropped because one side is not published: *samado*, the origin of the word *agate*, Ptolemy's hills, and polishing before drilling.

## Short, and why

| Chapter | Cited sentences | Target | Why |
|---|---|---|---|
| 11 | 73 | 80 | The dated claims of the scholars are few, and copies count once |
| 12 | 34 | 44 | No sale, price or ship's list by shore was found |
| 13 | 17 | 50 | 18 facts are published. No wage by the day, no merchant's gain, no price after 2000, no total of exports after 1807 |
| 16 | 6 | 14 | Six switches by design |
| 17 | 7 | 34 | Links by design, with one cited sentence beside each so that the shared act has a source. The lapidaries of Kapadvanj and Jaipur were not found |
| 18 | 93, of them 12 in Hindi | 90 | Met |
| 19 | 59 | 44 | Met |

The Gazetteer of 1880, the Census monograph, the GI journal and Law where he cites Campbell are one line of descent. Their agreement is never counted as more than one witness.

## Checks

| Run | What it covered | Result |
|---|---|---|
| 51304932926, 51305415055, 51305885974 | Chapters 11 and 12 | Findings fixed: panels, labels |
| 51306614561, 51307209432 | Chapter 13 | Clean |
| 51308353789 | Chapters 16 and 17 | Gates failed on `blankColumns` and `darkStrokes` in the lab; both fixed |
| 51309484809, 51310274129 | Chapters 18 and 19 | Gates pass |
| 51312116734 | Pressed-state colours, map and axis labels | Gates pass |
| **51313055491** | The final page | Gates pass; `toldTwice` alone remains |
| 51310372589, 51312161060, **51313123846** | Every control pressed, 1440 light and 360 dark, on a throwaway branch now deleted | First: a dimmed chart too faint, two like beads, one step pressed out of order; all fixed. Last: no error |

- **Pressed by machine, looked at in part:** every step ran and its status line was read at 1440. About 45 of the 190 pressed screens were looked at, at least one for each figure. Only click, one arrow key and the slider's value were tried; no screen reader and no print.

- **Not cleared, on purpose:** `toldTwice`. The differ board and the lab repeat facts whose homes are elsewhere, in other words and with a link. The check spares the chapters `reading` and `sources`; this board's chapter is called `differ` on the scaffold and `sources` in the storyboard. The count will grow when the lanes merge, because this branch sees only pairs inside lane 3. Fig. 42 prints passages whose facts live in chapters 5 and 8.
- **Not checked by a person:** the Hindi sentences.

## For other lanes

- **Lane 1, `data-credits.html`:** chapters 11 and 12 use the Survey of India outline (`backend/app/data/layers/india-outline.json`), Natural Earth land at 1:50m and 1:110m (release v5.1.2, public domain) and Wikidata coordinates (CC0) for Khambhat, Bharuch, Ratanpur, Lothal, Surat, Vallabhi, Old Goa, Suakin, Jeddah, Gao and Timbuktu. Limbodara has no open position and is not placed.
- **Lane 2:** `nawab-of-cambay` was listed for this lane and is left to chapter 15.
- **Stitch owner:** the test for a translated sentence has no Gujarati range (U+0A80 to U+0AFF). A Gujarati sentence would be counted as English.
- **Lead:** decide whether the differ chapter keeps the id `differ`. After the merge, every figure link from chapters 13 and 16 to 19 lands in lanes 1 and 2; checked against the pushed heads ba3213d6 and 335048f5, every id resolves in both directions.
