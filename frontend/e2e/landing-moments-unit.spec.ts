import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { AuthProvider } from "@/components/AuthProvider";
import { curatedClaimId } from "@/components/landing/curatedClaim";
import { Landing } from "@/components/landing/Landing";
import { LANDING_CRAFT_SLUG, emptyLanding, landingContent } from "@/components/landing/landingContent";
import { heroMoments } from "@/components/landing/moments/heroMoment";
import { momentView } from "@/components/landing/moments/momentLinks";
import { MOMENTS, type PhotoDefinition } from "@/components/landing/moments/momentList";
import { claimIdsOf, creditLine, frameOf, photoMoment } from "@/components/landing/moments/resolveMoment";
import type { CraftPage } from "@/lib/craftPageContract";
import { indiaDay, momentOfDay, nextWhole } from "@/lib/momentDay";

import { rawPage } from "./craftPageFixture";
import { momentPage } from "./momentFixtures";
import { FRONTEND } from "./moduleGraph";

const PHOTOS = MOMENTS.filter((moment): moment is PhotoDefinition => moment.kind === "photos");
const AJRAKH = landingContent(rawPage(), (key) => curatedClaimId(LANDING_CRAFT_SLUG, key));
const SENTENCE = "Dense smoke in the sealed space turns the pottery deep black.";

const OWN_SOURCE = "00000000-0000-4000-8000-0000000000aa";

function pageFor(definition: PhotoDefinition, level = "PROVISIONAL"): CraftPage {
  const base = rawPage();
  const cited = base.claims.find((claim) => claim.citations.length > 0)!;
  const source = { ...base.sources[0], id: OWN_SOURCE };
  const citations = [{ ...cited.citations[0], sourceId: OWN_SOURCE }];
  const claims = claimIdsOf(definition).map((id) => ({ ...cited, id, level, text: SENTENCE, citations }) as CraftPage["claims"][number]);
  return { ...base, sources: [source], claims };
}

const reading = (broken: readonly string[] = []) => async (slug: string) => {
  const definition = PHOTOS.find((entry) => entry.slug === slug);
  return definition && !broken.includes(slug) ? pageFor(definition) : null;
};

test("the day is the date in India: it turns at 18:30 UTC, across a year's end too", () => {
  expect(indiaDay(new Date("2026-12-22T12:00:00Z"))).toBe(20809);
  expect(indiaDay(new Date("2026-12-31T18:29:59Z"))).toBe(20818);
  expect(indiaDay(new Date("2026-12-31T18:30:00Z"))).toBe(20819);
});

test("the day picks a moment by its place in the list, and a longer list shares the days out again", () => {
  const before = new Date("2026-12-31T18:29:59Z");
  const after = new Date("2026-12-31T18:30:00Z");
  expect([momentOfDay(before, 5), momentOfDay(after, 5)]).toEqual([3, 4]);
  expect([momentOfDay(before, 6), momentOfDay(after, 6)]).toEqual([4, 5]);
  expect(momentOfDay(new Date("1969-12-31T00:00:00Z"), 5)).toBe(4);
});

test("a moment that is not whole gives way to the next one that is, either way round the list", () => {
  const even = (value: number) => value % 2 === 0;
  expect(nextWhole([1, 2, 3, 4], 2, even)).toBe(3);
  expect(nextWhole([2, 1, 3], 1, even)).toBe(0);
  expect(nextWhole([2, 1, 4, 3], 1, even, -1)).toBe(0);
  expect(nextWhole([1, 3], 0, even)).toBe(-1);
});

test("every moment's step shows a photograph on file, with a licence that allows showing it", () => {
  expect(MOMENTS[0]).toMatchObject({ kind: "vat", slug: "Kutch-Ajrakh" });
  expect(new Set(MOMENTS.map((moment) => moment.slug)).size).toBe(MOMENTS.length);
  for (const definition of PHOTOS) {
    const moment = photoMoment(pageFor(definition), definition);
    expect(moment?.steps, definition.slug).toHaveLength(3);
    for (const step of moment!.steps) {
      expect(existsSync(join(FRONTEND, "public", step.src)), step.src).toBe(true);
      expect(step.credit).not.toMatch(/\bND\b/);
      expect(step.alt.length).toBeGreaterThan(10);
    }
  }
  expect(creditLine({ files: [], shows: "", author: "A", licence: "CC BY-SA 4.0", source: "", changes: "cropped" })).toBe("A, CC BY-SA 4.0, cropped");
});

test("a moment without its stored fact, with only a hypothesis, or with an ND or missing picture is not whole", () => {
  const definition = PHOTOS[0];
  const page = pageFor(definition);
  expect(photoMoment(null, definition)).toBeNull();
  expect(photoMoment({ ...page, claims: [] }, definition)).toBeNull();
  expect(photoMoment(pageFor(definition, "HYPOTHESIS"), definition)).toBeNull();
  expect(photoMoment({ ...page, sources: [] }, definition)).toBeNull();
  const nd = Object.fromEntries(Object.entries(definition.credits).map(([key, record]) => [key, { ...record, licence: "CC BY-ND 4.0" }]));
  expect(photoMoment(page, { ...definition, credits: nd })).toBeNull();
  expect(photoMoment(page, { ...definition, credits: {} })).toBeNull();
});

const slot = (slug: string, whole = true) => ({ slug, name: slug, whole, moment: null });

test("today's moment shows unless another is asked for, and a stale page's day is left behind", () => {
  const slots = [slot("a"), slot("b"), slot("c")];
  expect(momentView(slots, 20809)).toEqual({ index: 1, today: 1 });
  expect(momentView(slots, 20810)).toEqual({ index: 2, today: 2 });
  expect(momentView(slots, 20809, "a")).toEqual({ index: 0, today: 1 });
  expect(momentView(slots, 20809, "unknown")).toEqual({ index: 1, today: 1 });
  expect(momentView([slot("a"), slot("b", false), slot("c")], 20809)).toEqual({ index: 2, today: 2 });
  expect(momentView([slot("a"), slot("b"), slot("c", false)], 20809, "c")).toEqual({ index: 0, today: 1 });
  expect(momentView([], 20809)).toEqual({ index: -1, today: -1 });
});

test("every moment is read for the day in India, and a broken one is not whole", async () => {
  const at = new Date("2026-12-22T12:00:00Z");
  const hero = await heroMoments({ content: AJRAKH, at, readPage: reading() });
  expect(hero.day).toBe(20809);
  expect(hero.slots.map((entry) => [entry.slug, entry.whole])).toEqual(MOMENTS.map((moment) => [moment.slug, true]));
  expect(hero.slots[0].moment).toBeNull();
  const broken = await heroMoments({ content: AJRAKH, at, readPage: reading([PHOTOS[0].slug]) });
  expect(broken.slots.find((entry) => entry.slug === PHOTOS[0].slug)?.whole).toBe(false);
  const none = await heroMoments({ content: emptyLanding(), at, readPage: async () => null });
  expect(none.slots.some((entry) => entry.whole)).toBe(false);
});

const shownOn = async (index: number) => {
  const day = 20809 - (20809 % MOMENTS.length) + index;
  const hero = await heroMoments({ content: AJRAKH, at: new Date(day * 86_400_000), readPage: reading() });
  const markup = renderToStaticMarkup(createElement(AuthProvider, null, createElement(Landing, { craftCount: 461, content: AJRAKH, collection: null, fields: null, hero })));
  return { markup, section: markup.match(/<section[^>]*data-testid="landing-hero"[\s\S]*?<\/section>/)![0] };
};

test("a photograph moment is drawn at rest with its cited sentence, one picture and the way to other days", async () => {
  const { markup, section } = await shownOn(1);
  expect(section).toContain(`data-moment="${PHOTOS[0].slug}"`);
  expect(section).toContain(SENTENCE);
  expect(section).toContain("kv-cite");
  expect(section.match(/<img/g)).toHaveLength(1);
  expect(section).toMatch(/aria-current="step"[^>]*>(?:(?!<\/li>)[\s\S])*Deep black/);
  expect(section).toContain(`href="/?moment=${PHOTOS[0].slug}"`);
  expect(section).toContain("Previous moment");
  expect(section).toContain("Next moment");
  expect(section).not.toContain("vat-tint");
  expect(markup.match(/<h1/g)).toHaveLength(1);
});

test("the vat moment keeps its citations among the other days", async () => {
  const { section } = await shownOn(0);
  expect(section).toContain("vat-tint");
  expect(section).toContain("kv-cite");
  expect(section).toContain("Next moment");
});

function jpegSize(path: string): [number, number] {
  const bytes = readFileSync(path);
  for (let at = 2; at < bytes.length; at += 2 + bytes.readUInt16BE(at + 2)) {
    const marker = bytes[at + 1];
    if (marker >= 0xc0 && marker <= 0xc3) return [bytes.readUInt16BE(at + 7), bytes.readUInt16BE(at + 5)];
  }
  throw new Error(`${path} states no size`);
}

test("a moment's stills have the sizes recorded for them and share a shape", () => {
  for (const definition of PHOTOS) {
    for (const step of definition.steps) {
      const file = definition.credits[step.picture].files.find((name) => name.includes("-960."))!;
      expect(jpegSize(join(FRONTEND, "public", "monographs", definition.folder, "img", file)), step.picture).toEqual([...step.size]);
    }
    const steps = definition.steps.map((step) => ({ width: step.size[0], height: step.size[1] }));
    const frame = frameOf(steps);
    for (const step of steps) expect(Math.abs(step.width / step.height / frame.ratio - 1), definition.slug).toBeLessThan(0.15);
    expect(frame.width).toBeLessThanOrEqual(Math.min(...steps.map((step) => step.width)));
  }
});

test("every moment is whole from the stored facts the smoke run serves", () => {
  for (const definition of PHOTOS) {
    const moment = photoMoment(momentPage(definition.slug), definition);
    expect(moment?.sentences.map((sentence) => sentence.id), definition.slug).toEqual(claimIdsOf(definition));
  }
  const ajrakh = landingContent(momentPage(LANDING_CRAFT_SLUG), (key) => curatedClaimId(LANDING_CRAFT_SLUG, key));
  expect(ajrakh.vat).not.toBeNull();
});
