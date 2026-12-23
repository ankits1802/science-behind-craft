import { expect, test } from "@playwright/test";

import { REAL_CRAFTS } from "@/lib/real";
import { REAL_GUIDE } from "@/lib/realGuide";
import { guideNumbers, guideSlugs, realGuideView } from "@/lib/realGuideView";
import { listedReal, readPages } from "@/lib/realServer";
import type { Area, GuideFact, Point } from "@/lib/realTypes";
import { detailWindow, leaderEnd, MIN_FACTS, realHref, realView, type RealPageRead, type RealView } from "@/lib/realView";
import { isReadingRoute } from "@/lib/readingRoutes";

import { realPages } from "./realSmokeApi";

const [bandhani] = REAL_CRAFTS;
const DOTS = "3e64c536-458d-505b-976e-1cf3d65f4391";

const inShare = (value: number) => value >= 0 && value <= 1;
const inside = ([x, y]: Point, [left, top, width, height]: Area) => x >= left && x <= left + width && y >= top && y <= top + height;

test("every craft draws each of its marks, copies and checks from its stored facts", () => {
  const pages = realPages();
  expect(REAL_CRAFTS.length).toBeGreaterThanOrEqual(12);
  for (const craft of REAL_CRAFTS) {
    const view = realView(craft, pages[craft.slug])!;
    expect(view.marks.map((mark) => mark.claims.map((claim) => claim.id))).toEqual(craft.marks.map((mark) => mark.facts));
    expect(view.copies).toHaveLength(craft.copies.length);
    expect(view.shop).toHaveLength(craft.shop.length);
    expect(view.limits.map((limit) => limit.claim?.id)).toEqual(craft.limits.map((limit) => limit.fact));
    expect(view.picture.creditHref).toContain("commons.wikimedia.org");
  }
});

test("every craft draws each fact of its longer reading, and ties a step only to a mark it shows", () => {
  const pages = realPages();
  const idsOf = (claims: readonly { id: string }[]) => claims.map((claim) => claim.id);
  for (const craft of REAL_CRAFTS) {
    const view = realView(craft, pages[craft.slug])!;
    expect(view.marks.map((mark) => idsOf(mark.how)), craft.slug).toEqual(craft.marks.map((mark) => mark.how));
    expect(view.inHand.map((note) => idsOf(note.claims)), craft.slug).toEqual(craft.inHand.map((note) => note.facts));
    expect(view.making.map((step) => idsOf(step.claims)), craft.slug).toEqual(craft.making.map((step) => step.facts));
    expect(view.making.map((step) => step.mark?.title), craft.slug).toEqual(craft.making.map((step) => step.mark));
    expect(view.differ.map((group) => idsOf(group.claims)), craft.slug).toEqual(craft.differ.map((group) => group.facts));
    expect([idsOf(view.market), idsOf(view.tag), idsOf(view.care?.claims ?? [])], craft.slug).toEqual([craft.market, craft.tag, craft.care?.facts ?? []]);
    expect(view.scene !== null, craft.slug).toBe(craft.scene !== undefined);
    expect(view.kin.map((one) => one.slug), craft.slug).toEqual(craft.kin);
    expect(craft.kin, craft.slug).not.toContain(craft.slug);
  }
});

test("no fact is told twice in the reading of one craft", () => {
  for (const { slug, marks, inHand, making, copies, market, tag, care, differ, limits } of REAL_CRAFTS) {
    const told = [
      ...marks.flatMap((mark) => [...mark.facts, ...mark.how]),
      ...[...inHand, ...making, ...differ].flatMap((entry) => entry.facts),
      ...copies.flatMap((pair) => [pair.hand, pair.copy]),
      ...market,
      ...tag,
      ...(care?.facts ?? []),
      ...limits.flatMap((limit) => limit.fact ?? [])
    ];
    expect(told.filter((id, index) => told.indexOf(id) !== index), slug).toEqual([]);
  }
});

test("our own words carry no numeral and pass no verdict", () => {
  for (const { slug, note, makingLede, marks, inHand, limits, unknown, ask } of REAL_CRAFTS) {
    const ours = [note ?? "", makingLede ?? "", ...marks.map((mark) => mark.look), ...inHand.map((note) => note.look), ...limits.filter((limit) => !limit.fact).map((limit) => limit.text), ...unknown, ...ask];
    for (const said of ours) expect(said, slug).not.toMatch(/\d|authentic|genuine|guarantee/i);
  }
  const guided = [...REAL_GUIDE.looks.map((look) => look.look), ...REAL_GUIDE.pairs.map((pair) => pair.caution ?? ""), ...REAL_GUIDE.ask.map((question) => question.text), ...REAL_GUIDE.blind.map((entry) => entry.title)];
  for (const said of guided) expect(said, "the guide").not.toMatch(/\d|authentic|genuine|guarantee/i);
});

test("a difference between sources goes when one side of it is withdrawn", () => {
  const page = realPages()[bandhani.slug];
  const [first] = bandhani.differ;
  const without = { ...page, claims: page.claims.filter((claim) => claim.id !== first.facts[0]) };
  expect(realView(bandhani, without)!.differ.map((group) => group.title)).toEqual(bandhani.differ.slice(1).map((group) => group.title));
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

test("facts on the making, the market and the tag do not count toward a page", () => {
  const page = realPages()[bandhani.slug];
  const held = new Set([DOTS, ...bandhani.market, ...bandhani.tag, ...bandhani.making.flatMap((step) => step.facts)]);
  expect(held.size).toBeGreaterThan(MIN_FACTS);
  expect(realView(bandhani, { ...page, claims: page.claims.filter((claim) => held.has(claim.id)) })).toBeNull();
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

const guidePages = () => new Map<string, RealPageRead>(Object.entries(realPages()));
const everyView = (): RealView[] => REAL_CRAFTS.map((craft) => realView(craft, realPages()[craft.slug])!);
const factIds = (facts: readonly GuideFact[]) => facts.map((one) => one.fact);
const saidIds = (said: readonly { claim: { id: string } }[]) => said.map((one) => one.claim.id);

test("every craft page carries a caution of ours", () => {
  for (const { slug, limits } of REAL_CRAFTS) expect(limits.some((limit) => !limit.fact), slug).toBe(true);
});

test("the guide draws every step, pair, question and limit from its stored facts", () => {
  const guide = realGuideView(REAL_GUIDE, guidePages(), everyView());
  expect(guide.looks.map((look) => saidIds(look.said))).toEqual(REAL_GUIDE.looks.map((look) => factIds(look.facts)));
  expect(guide.looks.map((look) => look.view?.of.slug)).toEqual(REAL_GUIDE.looks.map((look) => look.view?.slug));
  expect(guide.pairs.map((pair) => saidIds([pair.hand, pair.other]))).toEqual(REAL_GUIDE.pairs.map((pair) => factIds([pair.hand, pair.other])));
  expect(guide.pairs.map((pair) => pair.caution)).toEqual(REAL_GUIDE.pairs.map((pair) => pair.caution));
  for (const part of ["both", "flaws", "tagSays", "tagLeaves"] as const) expect(saidIds(guide[part]), part).toEqual(factIds(REAL_GUIDE[part]));
  expect(guide.ask.map((question) => question.because?.claim.id)).toEqual(REAL_GUIDE.ask.map((question) => question.because.fact));
  expect(guide.blind.map((entry) => saidIds(entry.said))).toEqual(REAL_GUIDE.blind.map((entry) => factIds(entry.facts)));
});

test("every source the guide cites has a number, and no other source is listed", () => {
  const guide = realGuideView(REAL_GUIDE, guidePages(), everyView());
  const said = [guide.looks, guide.blind].flatMap((entries) => entries.flatMap((one) => one.said));
  const all = [...said, ...guide.pairs.flatMap((pair) => [pair.hand, pair.other]), ...guide.both, ...guide.flaws, ...guide.tagSays, ...guide.tagLeaves, ...guide.ask.flatMap((question) => question.because ?? [])];
  const cited = new Set(all.flatMap((one) => one.claim.citations.map((citation) => citation.sourceId)));
  expect(new Set(guideNumbers(guide).keys())).toEqual(cited);
});

test("a withdrawn fact leaves the guide, and a craft that cannot be read takes only its own lines", () => {
  const pages = guidePages();
  const [look] = REAL_GUIDE.looks;
  const [gone, kept] = look.facts;
  const page = pages.get(gone.slug)!;
  pages.set(gone.slug, { ...page, claims: page.claims.filter((claim) => claim.id !== gone.fact) });
  expect(saidIds(realGuideView(REAL_GUIDE, pages, everyView()).looks[0].said)).toEqual([kept.fact]);
  pages.delete(kept.slug);
  expect(realGuideView(REAL_GUIDE, pages, everyView()).looks.map((one) => one.title)).not.toContain(look.title);
});

test("the guide reads each page it needs once and goes on without one that fails", async () => {
  const slugs = guideSlugs(REAL_GUIDE);
  expect(new Set(slugs).size).toBe(slugs.length);
  const pages = await readPages(slugs, async (slug) => {
    if (slug === slugs[0]) throw new Error("unread");
    return realPages()[slug];
  });
  expect([...pages.keys()]).toEqual(slugs.slice(1));
});
