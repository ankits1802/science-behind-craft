import { existsSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { AuthProvider } from "@/components/AuthProvider";
import { curatedClaimId } from "@/components/landing/curatedClaim";
import { Landing } from "@/components/landing/Landing";
import { LANDING_CRAFT_SLUG, emptyLanding, landingContent } from "@/components/landing/landingContent";
import { heroMoment } from "@/components/landing/moments/heroMoment";
import { MOMENTS, type PhotoDefinition } from "@/components/landing/moments/momentList";
import { creditLine, photoMoment } from "@/components/landing/moments/resolveMoment";
import type { CraftPage } from "@/lib/craftPageContract";
import { firstWhole, indiaDay, momentOfDay } from "@/lib/momentDay";

import { rawPage } from "./craftPageFixture";
import { FRONTEND } from "./moduleGraph";

const PHOTOS = MOMENTS.filter((moment): moment is PhotoDefinition => moment.kind === "photos");
const AJRAKH = landingContent(rawPage(), (key) => curatedClaimId(LANDING_CRAFT_SLUG, key));
const SENTENCE = "Dense smoke in the sealed space turns the pottery deep black.";

function pageFor(definition: PhotoDefinition, level = "PROVISIONAL"): CraftPage {
  const base = rawPage();
  const cited = base.claims.find((claim) => claim.citations.length > 0)!;
  return { ...base, claims: [{ ...cited, id: definition.claimId, level, text: SENTENCE } as CraftPage["claims"][number]] };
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

test("a moment that is not whole gives way to the next one that is, round the end of the list", async () => {
  const load = async (value: number) => (value % 2 === 0 ? value : null);
  expect(await firstWhole([1, 2, 3, 4], 2, load)).toEqual({ index: 3, value: 4 });
  expect(await firstWhole([2, 1, 3], 1, load)).toEqual({ index: 0, value: 2 });
  expect(await firstWhole([1, 3], 0, load)).toBeNull();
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

test("a link opens on its moment, an unknown one on today's, and a broken one on the next that is whole", async () => {
  const at = new Date("2026-12-22T12:00:00Z");
  const hero = (asked: string | undefined, broken: readonly string[] = []) => heroMoment({ content: AJRAKH, asked, at, readPage: reading(broken) });
  const today = MOMENTS[20809 % MOMENTS.length];
  expect((await hero(undefined)).days?.current.slug).toBe(today.slug);
  expect((await hero("No-Such-Craft")).days?.current.slug).toBe(today.slug);
  const asked = await hero(PHOTOS[0].slug);
  expect(asked.moment?.slug).toBe(PHOTOS[0].slug);
  expect(asked.days).toMatchObject({ previous: { slug: "Kutch-Ajrakh" }, next: { slug: PHOTOS[1].slug } });
  expect((await hero(PHOTOS[0].slug, [PHOTOS[0].slug])).moment?.slug).toBe(PHOTOS[1].slug);
  const vat = await hero("Kutch-Ajrakh");
  expect([vat.moment, vat.days?.current.slug]).toEqual([null, "Kutch-Ajrakh"]);
  const none = await heroMoment({ content: emptyLanding(), asked: undefined, at, readPage: async () => null });
  expect([none.moment, none.days]).toEqual([null, null]);
});

test("a photograph moment is drawn at rest with its cited sentence, one picture and the way to other days", async () => {
  const hero = await heroMoment({ content: AJRAKH, asked: PHOTOS[0].slug, at: new Date("2026-12-22T12:00:00Z"), readPage: reading() });
  const markup = renderToStaticMarkup(createElement(AuthProvider, null, createElement(Landing, { craftCount: 461, content: hero.content, collection: null, fields: null, moment: hero.moment, days: hero.days })));
  const section = markup.match(/<section[^>]*data-testid="landing-hero"[\s\S]*?<\/section>/)![0];
  expect(section).toContain(SENTENCE);
  expect(section).toContain("kv-cite");
  expect(section.match(/<img/g)).toHaveLength(1);
  expect(section).toMatch(/aria-current="step"[^>]*>(?:(?!<\/li>)[\s\S])*Out black/);
  expect(section).toContain(`href="/?moment=Kutch-Ajrakh"`);
  expect(section).toContain(`href="/?moment=${PHOTOS[1].slug}"`);
  expect(section).not.toContain("vat-tint");
  expect(markup.match(/<h1/g)).toHaveLength(1);
});
