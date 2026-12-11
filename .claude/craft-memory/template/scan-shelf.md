# The scan shelf

A craft's 3D scans, turned in the reader's hand (lessons 83 to 87). The kit's `frontend/public/monographs/kit/scan.js` does the work; this page holds what a builder copies.

## What it does

- **First paint.** The reader sees the chosen piece's poster: a still rendered by the shelf's own camera, so it matches the live view.
- **Without script or WebGL.** The poster stays, and the buttons switch the posters.
- **Loading.** The page's figure loader fetches the figure's script once the figure is within 1,200 px of the screen. The shelf then loads the chosen scan over its poster, and the shelf's other scans one at a time after it, unless the reader has asked to save data.
- **Controls.** A sideways drag or swipe turns the piece. A pinch or Ctrl+wheel brings it closer. On the focused stage, the arrow keys turn it, `+` and `−` zoom, and Home returns to the front view.
- **Scrolling.** A plain wheel and a vertical swipe still scroll the page.
- **Motion.** The piece turns by itself only when motion is allowed, and only until the reader touches it.
- **Textures.** The site's content policy allows no `blob:` URLs, so the shelf decodes each `.glb`'s own textures from their bytes.
- **The backdrop.** The stage keeps a fixed light backdrop in both themes, like a photograph, so black pottery never sinks into the dark panel (lesson 61).

## Where it goes

Put it in the chapter on the objects, well below the page's first screen, so the 3 MB first load holds (lesson 84). Replace `{slug}`, `{Craft}`, the pieces, the title and the caption.

- **Buttons.** Each one names one scan in `.claude/craft-memory/scans.json`:
  - `data-scan` is its `.glb` in `/scans/`;
  - `data-poster` is its poster, copied into the page's `img/` as `scan-<piece>.webp`;
  - `data-alt` is its alt text;
  - `data-finish="plain"` marks a shape-only scan (`"finish": "plain"`). Say in the caption that the scan keeps the shape and not the colour.
- **One poster and one credit per piece.** The stage holds one `<img>` per button, in the buttons' order, each with its own `img/credits.json` entry. All but the chosen one carry `hidden`, and the shelf shows the chosen piece's. The same goes for the credit lines under the stage: one `<p class="credit" data-credit="scan-<piece>">` per piece, all but the first `hidden`. The stitch credits only what an `<img>` shows, so a poster swapped in by script alone would go uncredited.
- **The first piece.** It is the button with `aria-pressed="true"`; its poster and credit are the ones not `hidden`.
- **No thumbnails.** The buttons carry none: a page shows each picture once.
- **Credits.** In `img/credits.json`:
  - for a workshop scan, the author is "a still of the 3D scan by the Centre's workshop team", with no `changes` line (a shape-only scan's excepted, below), since the author already says what the still is;
  - for a museum scan, the author is a still of that scan, with its own credit;
  - `shows` says what the piece is and ends without a full stop, since the stitch adds one; it does not open with "A still of the 3D scan", which the author already says;
  - a shape-only scan's entry says `"changes": "in one plain finish"`, since the scan file itself carries the walkthrough's stand-in colour.
- **One piece.** Give the `scan-pick` row `hidden`.
- **Captions.** They describe what the scans show, or are cited sentences. The workshop's caption in `scans.json` is the team's words and is never cited.
- **The frame's `VENDOR`** needs `addons: '/monographs/kit/vendor/three-addons-0.187.0.min.js'` and `scan: '/monographs/kit/scan.js'`.

## A new scan

1. Make its web copy, keeping every triangle and capping its textures at 2048 px:
   ```
   node .claude/craft-memory/tools/scan-prepare.mjs --modules <virtual walkthrough>/node_modules --out frontend/public/scans/<Craft> <scan.glb>
   ```
2. Add its entry to `scans.json`, with its credit, its alt text, the workshop's caption, its finish, and what is still to confirm.
3. Its poster comes from the `Scan posters` workflow. On a pull request it renders every scan, so the posters always match the shelf's framing; dispatched by hand, it renders only the scans with no poster yet, unless `all` is set. Unzip its `scan-posters` artifact at the repository's root.

All three go through the lead's pull request to main.

## The figure's script: `figures/fig-scans.js`

```js
BP.figure('fig-scans', function (fig, kit) {
  'use strict';
  kit.need('three')
    .then(function () { return Promise.all([kit.need('addons'), kit.need('scan')]); })
    .then(function () { if (window.KVScan) window.KVScan.shelf(fig, kit); }, function () {});
});
```

## The chapter's styles

The stitch refuses a chapter's selector that names neither the chapter nor an id inside it, so every rule is scoped to the figure's id. A second shelf on the page copies them under its own id.

```css
#fig-scans .scan-stage { position: relative; width: 100%; max-width: 960px; aspect-ratio: 4 / 3; margin: 0 auto; overflow: hidden; border-radius: 12px; background: radial-gradient(ellipse at 50% 60%, #f6f3ed 0%, #e4ddd2 62%, #d3cbbe 100%); touch-action: pan-y; }
#fig-scans .scan-stage > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
#fig-scans .scan-canvas { position: absolute; inset: 0; width: 100%; height: 100%; visibility: hidden; cursor: grab; }
#fig-scans .scan-canvas:active { cursor: grabbing; }
#fig-scans .scan-stage[data-live] .scan-canvas { visibility: visible; }
#fig-scans .scan-stage[data-live] > img { visibility: hidden; }
#fig-scans .scan-pick, #fig-scans .scan-ctl { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 12px; }
#fig-scans .scan-pick[hidden], #fig-scans .scan-ctl[hidden], #fig-scans .scan-ctl button[hidden], #fig-scans .scan-stage > img[hidden], #fig-scans .credit[hidden] { display: none; }
#fig-scans .scan-pick button, #fig-scans .scan-ctl button { display: inline-flex; align-items: center; min-height: 44px; padding: 4px 16px; border: 1px solid var(--rule-strong); border-radius: 999px; background: var(--raised); color: var(--ink-1); font: 500 var(--text-label)/1.2 var(--font-ui); cursor: pointer; }
#fig-scans .scan-pick button[aria-pressed="true"], #fig-scans .scan-ctl button[aria-pressed="true"] { background: var(--indigo-wash); border-color: var(--indigo); color: var(--indigo-hover); }
#fig-scans .credit { margin-top: 8px; font: 400 var(--text-caption)/1.4 var(--font-ui); color: var(--ink-3); }
#fig-scans .credit a { color: var(--indigo); text-underline-offset: 2px; }
@media print { #fig-scans .scan-canvas, #fig-scans .scan-pick, #fig-scans .scan-ctl { display: none; } #fig-scans .scan-stage > img { visibility: visible; } }
```

## The figure

```html
<figure class="kv-fig wide scan-shelf" id="fig-scans" data-script="/monographs/{slug}/figures/fig-scans.js" aria-labelledby="fig-scans-t">
<figcaption>
<p class="fig-no">Fig. <b data-fig-no></b></p>
<h3 class="chart-title" id="fig-scans-t">Pieces from the Centre’s workshops, scanned: turn them in your hand</h3>
<p class="chart-dek">What the scans show.</p>
</figcaption>
<div class="fig-body">
<div class="scan-stage" data-stage role="img" aria-label="The first piece’s alt text." aria-describedby="fig-scans-status">
<img src="/monographs/{slug}/img/scan-first-piece.webp" alt="The first piece’s alt text." width="1200" height="900" loading="lazy" decoding="async">
<img src="/monographs/{slug}/img/scan-second-piece.webp" alt="The second piece’s alt text." width="1200" height="900" loading="lazy" decoding="async" hidden>
</div>
<div class="scan-pick" role="toolbar" aria-label="Choose a scanned piece">
<button type="button" aria-pressed="true" data-scan="/scans/{Craft}/first-piece.glb" data-poster="/monographs/{slug}/img/scan-first-piece.webp" data-alt="The first piece’s alt text.">First piece</button>
<button type="button" aria-pressed="false" tabindex="-1" data-scan="/scans/{Craft}/second-piece.glb" data-poster="/monographs/{slug}/img/scan-second-piece.webp" data-alt="The second piece’s alt text.">Second piece</button>
</div>
<div class="scan-ctl" data-scan-controls hidden><button type="button" data-reset>Front view</button><button type="button" data-play aria-pressed="false" hidden>Turn it</button></div>
</div>
<div class="fig-foot">
<p class="fig-status" id="fig-scans-status" data-fig-status role="status"></p>
<p class="credit" data-credit="scan-first-piece"></p>
<p class="credit" data-credit="scan-second-piece" hidden></p>
</div>
</figure>
```
