import { expect, test } from "@playwright/test";

import { REAL_CRAFTS, type Area, type Point } from "@/lib/real";
import { listedReal } from "@/lib/realServer";
import { detailWindow, leaderEnd, MIN_FACTS, realHref, realView } from "@/lib/realView";
import { isReadingRoute } from "@/lib/readingRoutes";

import { realPages } from "./realSmokeApi";

const [bandhani] = REAL_CRAFTS;
const DOTS = "3e64c536-458d-505b-976e-1cf3d65f4391";

const inShare = (value: number) => value >= 0 && value <= 1;
const inside = ([x, y]: Point, [left, top, width, height]: Area) => x >= left && x <= left + width && y >= top && y <= top + height;

test("every craft draws each of its marks, copies and checks from its stored facts", () => {
  const pages = realPages();
  expect(REAL_CRAFTS.length).toBeGreaterThanOrEqual(4);
  for (const craft of REAL_CRAFTS) {
    const view = realView(craft, pages[craft.slug])!;
    expect(view.marks.map((mark) => mark.claims.map((claim) => claim.id))).toEqual(craft.marks.map((mark) => mark.facts));
    expect(view.copies).toHaveLength(craft.copies.length);
    expect(view.shop).toHaveLength(craft.shop.length);
    expect(view.limits.map((limit) => limit.claim?.id)).toEqual(craft.limits.map((limit) => limit.fact));
    expect(view.picture.creditHref).toContain("commons.wikimedia.org");
  }
});

test("every mark lies on its photograph, its number stands off the area and no two marks share a title", () => {
  for (const craft of REAL_CRAFTS) {
    expect(new Set(craft.marks.map((mark) => mark.title)).size).toBe(craft.marks.length);
    expect(craft.marks.length).toBeLessThanOrEqual(4);
    for (const { area, pin } of craft.marks) {
      const [x, y, width, height] = area;
      for (const share of [x, y, x + width, y + height, ...pin]) expect(inShare(share), `${craft.slug} ${share}`).toBe(true);
      expect(inside(pin, area), `${craft.slug} ${pin}`).toBe(false);
    }
  }
});

test("every mark and number lies inside the part of the photograph shown, and its close view holds it", () => {
  for (const craft of REAL_CRAFTS) {
    const [left, top, wide, high] = craft.photo.window;
    for (const { area, pin } of craft.marks) {
      const [x, y, width, height] = area;
      for (const [across, down] of [[x, y], [x + width, y + height], pin]) expect(inside([across, down], [left, top, wide, high]), `${craft.slug} ${across} ${down}`).toBe(true);
      const [from, above, across, down] = detailWindow(area);
      expect(from <= x && above <= y && from + across >= x + width - 1e-9 && above + down >= y + height - 1e-9).toBe(true);
      for (const share of [from, above, from + across, above + down]) expect(share >= -1e-9 && share <= 1 + 1e-9).toBe(true);
    }
  }
});

test("our own cautions carry no source and count toward nothing", () => {
  const page = realPages()[bandhani.slug];
  const oneFact = { ...page, claims: page.claims.filter((claim) => claim.id === DOTS) };
  const cautioned = { ...bandhani, limits: [{ text: "First." }, { text: "Second." }, { text: "Third." }] };
  expect(realView(cautioned, oneFact)).toBeNull();
  expect(realView(cautioned, page)!.limits.map((limit) => limit.claim)).toEqual([null, null, null]);
});

test("a leader line ends at the point of the area nearest its number", () => {
  const area: Area = [0.2, 0.4, 0.3, 0.2];
  expect(leaderEnd([0.1, 0.1], area)).toEqual([0.2, 0.4]);
  expect(leaderEnd([0.3, 0.9], area)).toEqual([0.3, 0.6000000000000001]);
  expect(leaderEnd([0.9, 0.5], area)).toEqual([0.5, 0.5]);
});

test("a mark whose fact was withdrawn or lost its citation is not drawn", () => {
  const page = realPages()[bandhani.slug];
  const withdrawn = { ...page, claims: page.claims.filter((claim) => claim.id !== DOTS) };
  const uncited = { ...page, claims: page.claims.map((claim) => (claim.id === DOTS ? { ...claim, citations: [] } : claim)) };
  for (const held of [withdrawn, uncited]) {
    expect(realView(bandhani, held)!.marks.map((mark) => mark.title)).toEqual(bandhani.marks.slice(1).map((mark) => mark.title));
  }
});

test("a shop line goes with the fact behind it", () => {
  const page = realPages()[bandhani.slug];
  const PUCKERED = "552a8945-3901-5532-90a3-2575ccb06547";
  const shop = realView(bandhani, { ...page, claims: page.claims.filter((claim) => claim.id !== PUCKERED) })!.shop;
  expect(shop.map((check) => check.text)).toEqual(bandhani.shop.filter((check) => check.fact !== PUCKERED).map((check) => check.text));
  expect(shop).toHaveLength(bandhani.shop.length - 1);
});

test("a craft without its photograph, without a mark or with too few facts is not shown", () => {
  const page = realPages()[bandhani.slug];
  const marked = bandhani.marks.flatMap((mark) => mark.facts);
  expect(realView(bandhani, null)).toBeNull();
  expect(realView(bandhani, { ...page, pictures: [] })).toBeNull();
  expect(realView(bandhani, { ...page, claims: page.claims.filter((claim) => !marked.includes(claim.id)) })).toBeNull();
  expect(realView(bandhani, { ...page, claims: page.claims.filter((claim) => claim.id === DOTS) })).toBeNull();
  expect(MIN_FACTS).toBe(3);
});

test("the page is open to a reader who has not signed in", () => {
  expect(isReadingRoute("/real")).toBe(true);
  expect(isReadingRoute(realHref(bandhani.slug))).toBe(true);
});

test("one craft that cannot be read is left out, and none read is an error", async () => {
  const pages = realPages();
  const listed = await listedReal(async (craft) => {
    if (craft === bandhani) throw new Error("unread");
    return realView(craft, pages[craft.slug]);
  });
  expect(listed.map((view) => view.slug)).toEqual(REAL_CRAFTS.slice(1).map((craft) => craft.slug));
  await expect(
    listedReal(async () => {
      throw new Error("unread");
    })
  ).rejects.toThrow("unread");
});
