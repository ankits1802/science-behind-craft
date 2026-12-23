# Build lane 3, "The town": notes

Chapters 12, 13, 14, 16, 17 and 18.

## Choices that differ from the storyboard

- Figs. 45, 46, 47 and 52 have new titles: "Four ways a hand is taught", "Goggles tame the chisel. They do not tame the blade.", "The bench gets longer" and "One elephant, three cameras" among them. Figs. 36 and 48 take the reduced forms.
- Six figures are extra, each for facts the storyboard left without a drawing: `fig-five-names`, `fig-shop-read`, `fig-how-many`, `fig-125-asked`, `fig-words` and `fig-quiz`.
- `fig-one-blow-four-crafts` compares three stones, not four: no open picture and no fact was held for a fourth. Its pictures are a crop from the shop photograph and one each from the Konark and Agra pages.
- `fig-added-or-removed` shows the wax method as the sources give it: a wax figure, a clay coat, a broken mould, one pour.
- Chapter 18 is a `kv-part`, as on Konark and Bamboo, so its repeated facts do not trip the told-twice check. It has no number and no rail entry, and the workflow takes no picture of it. It was looked at on a throwaway branch.
- 21 disputes stand, not 17. "What would settle it" is ours, not a source's.

## Shortfalls against the storyboard's targets

- Chapter 16: 13 cited sentences against 35. Only five held facts of this craft are about its kin, and nothing was padded.
- Chapter 17: 146 cited sentences, 62 of them translated against a target of 80, and 22 questions against about 24. The glossary has one Tamil spelling, உடையப்பு, because only fact 427af560 prints one. G43 stays open. The pronunciations of uli, kaavi and shanakal are left out: no source gives them.
- The Tamil is a machine translation, and no Tamil reader has checked it. The page says so.

## For other lanes and the lead

- Lane 1, `data-credits.html`: the map in `fig-where-gods-went` uses Natural Earth v5.1.2, public domain (1:110m land, 1:50m country label points, 1:10m populated places). No borders are drawn.
- Waiting fact bfaf0f11 (stone-mason families, 1830): if it is approved, `fig-record-in-rock` needs a mark at 1830, and its "raw rock" sentence and the matching line in its script must change.
- Few of these chapters' sentences rest on Tamil. Most field recordings are in English, often an interpreter's. Fact 2fbbe595 is the one here whose speaker spoke Tamil; its figure says you read a machine's English. 20dfbac2 is an English translation from Tamil; 661bf91c and bc07e62f are from a French article. Each is labelled where it is met.
- `img/credits.json` gained the three `elephant-*` crops, `granite-tool-lines`, `kin-soft-stone` and `kin-marble`.
- The dispute board and the quiz link to figures of lanes 1 and 2 by id.
- **Lane 1, `frame.html`: no Tamil font is loaded.** The frame asks Google Fonts for Devanagari only, so Tamil falls to whatever the reader's machine has; on the runner that is an old face with joined pre-reform letters (னா, றா). Kutch Ajrakh's page loads Noto Serif Tamil and Noto Sans Tamil. Add both, with a `text=` list that covers `17-reading.html`.
- Lane 2, `slice.mjs`: two dark-stroke marks remain in `fig-added-or-removed`, `.sl-score` and `.sl-top.sl-flat`, both from the shared rules. The slab lies on a card that is pale in both themes, so both read well by eye.
- Pressed states were drawn on a throwaway branch and looked at; no button was clicked in a browser.
