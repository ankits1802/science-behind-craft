import { expect, test } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { PictureView } from "@/components/answer/ImageStrip";
import { MediaPlate } from "@/components/answer/MediaPlate";
import { SpecPicture } from "@/components/monograph/kinds/plates/SpecPicture";
import type { Picture } from "@/lib/componentSpecsPlates";
import type { MediaRef } from "@/lib/explainerBlockBase";
import { shownWhole } from "@/lib/pictureTerms";

const WHOLE = /<img [^>]*style="object-fit:contain"/;

const media = (licence: string | null, licenceUrl: string | null = null): MediaRef => ({
  id: "6f0b7c1e-2d4a-4c55-9a51-3f3b0c1d2e4f",
  display: "INLINE",
  provider: "openverse",
  pageUrl: "https://www.flickr.com/photos/nevilzaveri/339988080/",
  imageUrl: "https://live.staticflickr.com/146/339988080_a98e6b2091.jpg",
  width: 375,
  height: 500,
  title: "On the drying rack, Sanganer",
  alt: "Printed cloth drying on a rack",
  author: "nevil zaveri",
  site: "Flickr",
  credit: null,
  licence,
  licenceUrl,
  sourceId: null,
  retrievedAt: "2026-11-28T00:00:00Z"
});

const PICTURE: Picture = {
  src: "https://upload.wikimedia.org/wikipedia/commons/a/ab/P0.jpg",
  width: 1600,
  height: 1200,
  alt: "A printer at the table",
  loading: null,
  fetchPriority: null,
  decoding: null,
  focal: { x: 0.1, y: 0.1, width: 0.5, height: 0.5 }
};

test("ND terms, by name or by address, ask for the picture whole, and NC, open, missing or other words do not", () => {
  const whole: [string | null, string | null][] = [
    ["CC BY-ND 2.0", null],
    ["CC BY-NC-ND 4.0", null],
    ["Attribution-NoDerivs License", null],
    ["Creative Commons Attribution-No Derivatives 4.0", null],
    ["CC BY 2.0", "https://creativecommons.org/licenses/by-nd/2.0/"]
  ];
  for (const [licence, licenceUrl] of whole) expect(shownWhole({ licence, licenceUrl }), `${licence} ${licenceUrl}`).toBe(true);
  const filled: [string | null, string | null][] = [
    ["CC BY-NC-SA 2.0", "https://creativecommons.org/licenses/by-nc-sa/2.0/"],
    ["CC BY-SA 4.0", null],
    [null, null],
    ["Second edition, 2nd printing", null]
  ];
  for (const [licence, licenceUrl] of filled) expect(shownWhole({ licence, licenceUrl }), `${licence} ${licenceUrl}`).toBe(false);
});

test("an answer's ND picture is fitted whole in its plate and its strip, and an NC one fills its frame", () => {
  expect(renderToStaticMarkup(createElement(MediaPlate, { media: media("CC BY-NC-ND 2.0") }))).toMatch(WHOLE);
  expect(renderToStaticMarkup(createElement(PictureView, { media: media("CC BY-ND 4.0"), onBroken: () => undefined }))).toMatch(WHOLE);
  const filled = renderToStaticMarkup(createElement(MediaPlate, { media: media("CC BY-NC-SA 2.0") }));
  expect(filled).toContain("<img ");
  expect(filled).not.toContain("object-fit");
});

test("a page's picture marked whole ignores its focal box and is fitted whole, and any other keeps its focus", () => {
  expect(renderToStaticMarkup(createElement(SpecPicture, { picture: { ...PICTURE, whole: true } }))).toMatch(WHOLE);
  const focused = renderToStaticMarkup(createElement(SpecPicture, { picture: PICTURE }));
  expect(focused).toContain('style="object-position:35% 35%"');
  expect(focused).not.toContain("object-fit");
});
