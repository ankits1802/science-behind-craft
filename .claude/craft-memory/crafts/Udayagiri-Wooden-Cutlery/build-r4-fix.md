# Fix lane "r4-fix": review round 3's D1 to D6, and round 2's D17, D39 and D40

Branch `craft-lane/uday-r4-fix`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at e9ffa585. Built 2026-12-05, 11:45 to about 12:15 local.

Files: `chapters/01-answer.html`, `02-work.html`, `04-cells.html`, `07-grain.html`, `16-reading.html`, `figures/fig-grain-turn.js`, `figures/fig-gr-bridges.js`, `img/credits.json`, and both sizes of `img/carissa-spinarum-fibre-pits-micrograph`. `index.html` and `citations.json` are not committed.

Checks:
- The stitch with `--fetch --strict` and the five kin crafts passes: 619 cited sentences, 113 sources, 67 numbered figures, 26 scripts. No fact had vanished.
- `node --check` passes on both scripts. No comments, no raw `<` in text, braces balance, LF endings.
- Fig. 1's pair was rasterised with `sharp` at 328 px, at 560 px (its width at 1440) and in dark mode, and read by eye. Fig. 27's plot at 328 px. Fig. 11's plate was composed with its labels at 328 and 400 px.
- Fig. 1's script was run on a mock DOM. At load it reproduces the static HTML exactly: colours, counts, ring, lens and crack. Its counts at the five marked angles are unchanged (13/17, 12/17, 12/17, 6/24, 5/29). The upper ring still sits on the bridge the rule picks.

## Round 3's defects

- **D1, the bars read as grain.** Each of the 44 bridges in both handles is now a rounded band laid along the bridge's own length, not a bar across it.
  - **The band.** It is centred on the bridge's narrowest point and no wider than the bridge there, capped at 3.4 tracing units. It runs along the axis at right angles to the old bar, for as far as the same two openings bound it, and at least its own width either way.
  - **Clipped to the wood.** Each band is clipped by the handle's evenodd clip, so the openings trim its sides and it never covers a hole. Bands are drawn widest first, so the narrow bridges, the ones a ring can fall on, sit on top.
  - **The grain on the band.** Pale grain lines (`--dye-uday-white-wood`, a new pattern per handle) are drawn over the bands only, through a clip of the 44 bands. The lower handle's pattern turns with the dial: its id is added to the script's pattern list.
  - **The reading now.** In the along-grain handle the red bands stand across the grain lines and the blue ones lie along them. In the across-grain handle the red bands lie flat, crossed by the upright grain. No mark lies along the grain and reads weak.
  - **"At its narrowest."** It stays in words: the ring's rule now says "times its narrowest width on the drawing", and the caption says each band is no wider than the bridge at its narrowest. No tick was drawn: 44 ticks made the drawing busy at 328 px.
  - **The script** reads each bridge's narrowest width from `data-w` (the old bar's endpoints, unchanged), since `d` is now the band.
  - **The text** follows: the pair's description, the key's heading ("Each bridge's colour"), the callout ("one bridge, its band along its length") and the caption.
  - **Weight.** `01-answer.html` grows by about 22 KB.
  - The generator is the lane's scratch script, not committed: it ray-casts from each old bar's midpoint along its axis inside the flattened clip path.
- **D2, results told twice.**
  - **The counts and the 23 per cent at 30°** live in Fig. 1 only: its table and its dial.
  - **Fig. 27 is cut to the curve and the table's two slopes.**
    - Its Inferred paragraph keeps only how the dots are placed and the curve against the table (77 against 81, 54 against 55).
    - The counts, the ringed bridge's 10 per cent and the 30° sentence are gone.
    - The 30° guide and its bold 23% tick are gone; the axis now has a plain 25% gridline.
    - Its title is now "Every bridge on the curve the bending tests follow".
    - Its description and its status line no longer give counts or the tenth.
  - **The weakest bridge's "about 10 per cent"** now lives in Fig. 1's enlargement line only.
    - Fig. 1's table row "the ringed bridge keeps" is gone.
    - So is "keeping about a tenth" in Fig. 28's key and description.
- **D3, the 10% row.** The row is removed (D2). Under the counts a new line reads: "Along or across, the weakest bridge sits at the foot of the curve; the grain decides how many join it there. Cut along the grain, fewer bridges run across it, so fewer are weak: that handle is the safer one." It is plain, uncited text, the drawing's reading, beside the counts it reads. The report's reasoning (`05ca44c5`) is already the chapter's lede.
- **D4, Fig. 3's "1–3".** The circled glyph is replaced by a small dashed madder frame like the ones on the tracing. The text now begins "1 to 3, each in a dashed frame: the unit that repeats…".
- **D5, Fig. 11's labels.** "Radial walls", "Tangential walls" and both "20 µm" were painted out of the Carissa micrograph.
  - **How.** Each patch copies the same columns from just above or below, since the fibres run vertically, with a three-pixel feather. The scale bars are kept.
  - **The page's own labels** sit on the photograph in Fig. 10's label boxes, at `--text-caption` (12 px): radial walls, tangential walls, and 20 µm by each bar. Their positions use logical properties.
  - **The caption** adds "The labels are the page's own; the photograph's are painted out."
  - **The credit** records "labels painted out", which CC BY-SA asks for.
  - **Weight.** The files grow by about 10 and 15 KB at a similar JPEG quality.
- **D6, the drilling panel.** Fig. 65's panel 4 now reads: "The film's stage “drilling for design work”: a blade opening out the drilled holes of a flat blank", linking the piercing figure as before. Its credit's `shows` says the same.
  - **Why no other crop.** The film's full drilling still (`film-drilling`, not shown on the page) has no drill in view either.

## Round 2's partly fixed defects

- **D17, the blank under Fig. 27.** It closes mostly through D2's cuts. The right column loses about nine lines: the counts paragraph and a shorter second dek sentence. Estimated at 1440, the plot, key and toggle come to about 610 px, and the caption, sources and table button to about 650 px. CI should confirm.
- **D40, chapter 7's opener.** The fork photograph moved out of the margin into the column, under the artisans' two sentences, as chapter 4's opener does. At 640 px and over it sits at 240 px wide with its caption and credit beside it. The margin keeps only its source notes. The column now runs past the margin, so no blank stands beside it.
- **D39, the long credits.** What made them long:
  - the film's `author` ("Still from the Centre's 2026 workshop film, IIT Kharagpur") and the workshop's ("Piece by …; photograph by the Centre, IIT Kharagpur, 2026 workshop");
  - `licence` "IIT Kharagpur project documentation", which repeated IIT Kharagpur;
  - `via` "the Centre's project Drive";
  - `changes` such as "a still from the film, its burned-in stage caption cropped off, levels and colour corrected, resized";
  - the workshop `shows`, which repeated "Udayagiri wooden cutlery made by …".

  **What they are now**, for all 45 film and workshop entries:
  - film: `author` "The Centre's 2026 workshop film", `licence` "IIT Kharagpur", `via` null, `changes` "cropped";
  - workshop: `author` "Smt. …'s piece, the Centre's 2026 workshop", `licence` "IIT Kharagpur", `via` null, and `changes` "cropped" for the three details, otherwise null;
  - each `shows` is a short title. The workshop titles keep the Drive's names in sentence case, the maker moving to the credit.

  **The result.**
  - The credit line is now 62 to 89 characters, about one line, for example "Photo: Smt. Shaik Aliya's piece, the Centre's 2026 workshop, IIT Kharagpur".
  - A list item is 104 to 152 characters, against 40 to 64 words before.
  - The five Sundharamoorthy micrograph entries were shortened the same way: "Sundharamoorthy and others, Pharmacognosy Research 15(1), 2023", `via` null.
  - Nothing else in `credits.json` changed.

  **For the lead.** The licence field now names the rights holder, IIT Kharagpur, in place of "IIT Kharagpur project documentation". The source link still goes to the Drive. If the owner prefers the old wording, it adds about four words to each line.

## Facts

- No new sentence cites a fact. The D3 line and the panel 4 caption are plain text: the drawing's reading and a picture caption.
- No sentence was cut, and no fact became uncited: still 619 cited sentences.

## Where this falls short

- **Nothing was seen in a browser.** CI must confirm:
  - the bands' colours through `color-mix`;
  - the column heights of Figs. 1 and 27 at 1440;
  - the chapter 7 opener's plate at 1440 and 360;
  - Fig. 11's label boxes at 360.
- **Fig. 1's right column grows by about two lines at 1440** (the D3 line, less the removed row). That is about 40 px against the left, which was level.
- **Wide bridges.** Bridges wider than 3.4 tracing units get a band narrower than the bridge, so the band reads as the bridge's path through a wider piece of wood.
- **Some bands overlap** where four openings meet. The narrower bridge is drawn on top.
- **D7 and D8** belong to the lead.

## Tokens and minutes

About 30 minutes, 11:45 to about 12:15 local. About 230k tokens of context read, about 15k of them images, and about 45k output tokens (an estimate). No KalaVigyan calls and no proposals.
