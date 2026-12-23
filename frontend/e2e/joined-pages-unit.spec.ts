import { expect, test } from "@playwright/test";

import { checkedCraftPage } from "@/lib/craftPageChecks";
import { craftPageShape } from "@/lib/craftPageContract";
import { parseShape } from "@/lib/shape";
import { soundPageShape } from "@/lib/soundsView";
import { trailPageShape } from "@/lib/trailsView";

import { momentPages } from "./momentFixtures";
import { realPages } from "./realSmokeApi";
import { NATIVE_CRAFT, smokeCraftPages } from "./smokeApi";
import { soundsPages } from "./soundsSmokeApi";
import { trailsFixture } from "./trailsSmokeApi";

const WHOLE_CRAFTS = [...new Set([NATIVE_CRAFT, ...Object.keys(momentPages())])];

for (const slug of WHOLE_CRAFTS) {
  test(`the smoke API's ${slug} page passes the site's own checks`, () => {
    expect(() => checkedCraftPage(parseShape(craftPageShape, smokeCraftPages().get(slug)))).not.toThrow();
  });

  test(`the smoke API's ${slug} page holds every feature's facts`, () => {
    const held = new Set(smokeCraftPages().get(slug)?.claims.map((claim) => claim.id));
    const features = [momentPages(), trailsFixture().pages, soundsPages(), realPages()] as Record<string, { claims: { id: string }[] }>[];
    const wanted = features.flatMap((pages) => pages[slug]?.claims ?? []);
    expect(wanted.filter((claim) => !held.has(claim.id))).toEqual([]);
  });
}

for (const slug of Object.keys(soundsPages())) {
  test(`Sounds reads the smoke API's ${slug} page as the built site does`, () => {
    const page = smokeCraftPages().get(slug);
    expect(() => parseShape(soundPageShape, page, "ignore")).not.toThrow();
  });
}

for (const slug of Object.keys(trailsFixture().pages)) {
  test(`Trails reads the smoke API's ${slug} page as the built site does`, () => {
    expect(() => parseShape(trailPageShape, smokeCraftPages().get(slug), "ignore")).not.toThrow();
  });
}
