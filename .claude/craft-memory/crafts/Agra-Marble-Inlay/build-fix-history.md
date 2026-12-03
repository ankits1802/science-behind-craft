# Fix lane "history": chapters 10 (History) and 11 (Market and the GI)

Branch `craft-lane/agr-fix-history`, from `deploy/craft/Agra-Marble-Inlay` at cceff42d. Answers review round 1, D41 to D50. Files: `chapters/10-history.html`, `chapters/11-market.html`, `figures/fig-hist-parents.js`, nine pictures in `img/` and their `credits.json` entries. No fact was proposed (the lead's word: the embedding service answers 402).

## Each defect

- **D41, Fig. 44, the two tombs.** Redrawn. The reigns are two thin bands along the top at 22 per cent of `--chart-band` (the old fill was the full-strength token, dark brown in light mode). Each reading's label (source in ink-1, years in ink-2) sits on its own line above its bar, so no bar crosses a label; the halo strokes are gone. Bars are `--chart-series` on the sunk ground. The years where sources differ are drawn as madder-hatched, madder-edged boxes on every bar they touch (1621-22 and 1627-28 for Itimad-ud-Daulah, 1630-33 on all four Taj readings), each group with a madder note ("starts and ends a year apart", "four starts, 1630 to 1633"). 1653 now lives in its row's label, not floating.
- **D42, Fig. 43, the parents.** Built as the storyboard's genealogy: three parents (Italy and Europe with dated dots for Greece, Rome 1550s and Florence; Persia; India with the Delhi mosque of 1540) on buses at the top, the child box "Parchin kari at the Mughal court" below, eleven numbered claim lines between them, solid where the source states and dashed where it believes or credits; a dotted contact line to the Orpheus tablet of 1648; a dashed line to "Agra's parchinkari, believed descendants" (e4a2c671). The numbered key beside it (beside from 1200 px, below on a phone) holds the eleven cited sentences by land; the shared claim (0d75e092) carries both its numbers. The switch "Records and papers" dims the C-grade lines, dots and key entries. The empty bordered box is gone.
- **D43, Fig. 47, frieze to inkstand.** The alternating rail is replaced by (a) a drawing at one scale (0.72 units to the cm, a one-metre bar) of every dated piece whose record gives a size: the early-17th-century frieze fragment (32.5 by 31.5 cm, de34f05e), the 1860-70 table top (62 cm, 5ccd4063), today's elephant (1 to 2 feet, 7cb55c13) and the Khan family's 8 by 6 feet table top (89071459), with the Taj garden's band (600 lineal feet renewed 1903-04, bc36ceed) as a line running off the drawing; and (b) one column of dated rows, the date in a gutter and each photograph with its caption beside it, so no half of the panel stands empty. Not drawn on a log scale: the measured pieces span 0.3 to 2.4 m, so a linear true scale shows them as objects. The facts do not show a shrinking from monument to souvenir among measured pieces (the largest is today's), so the title says what they show. The 1640 frieze panel (919b8dde, 742 by 830 mm) is left out of the scale drawing: its record's height contradicts its own photograph, a strip about four times as wide as high.
- **D44, Fig. 48, Florence and Agra.** The V&A frieze picture is cropped to the panel (the black field removed), so it fills its frame; the Florentine table top is cropped too. The Agra column now has its paragraph: Watt's grape bloom built of separate pieces (63ce46bc) and Havell on the Delhi Palace panels fixed by Indian workmen (a63a3f08, moved from the Florence column). The two pointer clauses in the caption are cut.
- **D45, Fig. 46, stones to reasons.** Its labels are now 13 px (`--text-label`), and every SVG label in both chapters falls back to `--k` 1.11 before the frame measures it, so a label is 12 px or more at 360 even at first paint.
- **D46, the opener painting.** V&A 291:1-1871 is cropped to its sheet (the museum's grey side bands removed) and shown at 12.5rem wide.
- **D47, Fig. 49, the GI rails.** The four names are now a typographic ladder above the drawing in Newsreader at `--text-h4` (16 px), ink-1, the two given-up names struck with a 2 px line and announced "Given up" to screen readers. The rails run down the page, one lane per application, with 2016-2018 cut out of the axis (marked by a break), so the 2019 and 2024-25 records each get their own line of text on a leader.
- **D48, Fig. 50, Delhi 1902-1903.** The four outline glyphs are replaced by the four pieces drawn from their catalogue entries: the Rs. 62 plate with its wreath of ivy leaves and spray of jasmine (pieces drawn by their joins, as the entry gives no colour), the Rs. 312 round plate with its undulated rim in red and green flowers, the Rs. 437 circular table on its pedestal with pale yellow roses and pink buds, and the Rs. 1,625 chess board with its broad border of pink flowers. Each row carries name, maker and price, and a bar on one rupee scale.
- **D49, Fig. 51, bench to buyers.** The three-box flowchart is replaced by two split bars on one scale of Rs 0 to 30,000: Mudassar's plate (Rs 500 to the maker, sold on for Rs 5,000 to Rs 10,000, the range hatched) and the emporia piece (Rs 30,000, hardly Rs 1,000 to the artists). The maker's share is the dark sliver at the start of each. The figure keeps the id `fig-mkt-chain`, which chapter 16 links twice. Seth and Bhatnagar's sentences stay in its key.
- **D50, who buys.** A new figure, `fig-mkt-reach`, in three panels, each in its own unit: shares (Uttar Pradesh's almost 62 per cent of India's stone craft, e6701668; over 50 per cent of Agra's inlay reaching the global market in 2020, 11561ba1); rupees as square areas to one scale (Agra's more than Rs 407 crore of exports, September 2020 to November 2021, beside ODOP's Rs 2.6 crore for nine units, a6336350); and people a year on one scale of lakhs (the Taj's eight million visitors, a929dc30, beside its foreign visitors, 3.97 and 6.81 lakh, 2553222f). The south-gate sentence (45d870eb) and the schemes sentence (081be3b5) moved into its key; the demonstration photograph sits in its foot. Only cited values are drawn.

## Pictures fitted to their frames

Cropped to the object, `changes: "cropped"` in `credits.json`, re-saved at quality 72: `va-drawing-taj-pietra-dura-detail`, `va-frieze-panel-agra-1640`, `va-table-top-florence-1620`, `va-inkstand-agra-1850`, `va-tray-agra-1850`, `va-table-top-lady-canning`, `va-panel-agra-1880`, `va-box-agra-1886` (all V&A) and `met-taj-screen-elevation` (the Met, CC0). The V&A's terms (section 3) limit size, share and credit but say nothing against cropping; only the museum's photographic background was removed, never the object. The pictures lane had marked the V&A pictures "whole"; the lead may want `pictures.md` to say so.

## Sentences cited

No new fact. New in these chapters: 63ce46bc (Watt's grape bloom). Moved within the chapters: a63a3f08, 45d870eb, 081be3b5, e6701668, 2553222f, a6336350. Dropped: 7e514006 (the ASI's pen-knife and copper pins), told word for word in chapter 13's what-if; it stays there. Drawn here but told as a sentence elsewhere: a929dc30 (chapter 9), 11561ba1 (chapter 16), bc36ceed and 7cb55c13 (this lane's own prose).

After merging `deploy/craft/Agra-Marble-Inlay` at 2b699bfe, no other sentence of chapters 10 and 11 is told in chapters 1 to 14; the stitch passes with the seven kin crafts.

## Short of the bar, plainly

- The catalogue's colours (red, green, pale yellow, pink, facts c7483134, 637331a7, 0afd146e) have no page token. Fig. 50 mixes them from page tokens with `color-mix` inside its own style. Better: the lead adds `--dye-agra-cat-red`, `-green`, `-pale-yellow` and `-pink` to `kv-page-tokens`, each with those facts, and the figure uses them.
- The flowers in Fig. 50 are small cut pieces in the catalogue's colours, not the traced flower of chapter 1, which another lane is retracing (D1).
- Fig. 47's scale drawing has four measured pieces; more measured, dated Agra objects (storyboard gap G47) would make it a true size-against-date chart.
- The storyboard's San Diego paintings (Fig. 49, P20) are still not on the page.
- Chapter 16's "who buys" dispute (line 388) links `#fig-mkt-chain`; `#fig-mkt-reach` now draws that dispute's numbers and would be the better link (chapter 16 is another lane's file).
- Seen in no browser: the layout was checked by measuring every SVG label against Arial metrics scaled to Plex Sans, not by a render.

## Facts to send when the gates are back

None needed for these fixes. Wanted for depth: dated, measured Agra objects in museum records (G47); the catalogue colours as page tokens (no new fact, a token).

## Tokens and minutes

About 300,000 tokens in this lane's context; 35 minutes by the clock.
