import { statSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { generateStaticParams } from "@/app/moment/[slug]/page";
import { AuthProvider } from "@/components/AuthProvider";
import { curatedClaimId } from "@/components/landing/curatedClaim";
import { Landing } from "@/components/landing/Landing";
import { LANDING_CRAFT_SLUG, emptyLanding, landingContent } from "@/components/landing/landingContent";
import { heroMoments, type HeroMoments } from "@/components/landing/moments/heroMoment";
import { momentView } from "@/components/landing/moments/momentLinks";
import { FILM_FORMATS, filmFile, stillFile, type FilmShape } from "@/components/landing/moments/filmFiles";
import { stepAt } from "@/components/landing/moments/filmSteps";
import { MOMENTS, WAITING_MOMENTS, type FilmDefinition } from "@/components/landing/moments/momentList";
import { claimIdsOf, filmMoment } from "@/components/landing/moments/resolveMoment";
import type { CraftPage } from "@/lib/craftPageContract";
import { indiaDay, momentOfDay, nextWhole } from "@/lib/momentDay";

import { rawPage } from "./craftPageFixture";
import { momentPage } from "./momentFixtures";
import { FRONTEND } from "./moduleGraph";

const FILMS = MOMENTS.filter((moment): moment is FilmDefinition => moment.kind === "film");
const PREPARED = [...FILMS, ...WAITING_MOMENTS];
const MEGABYTE = 1_000_000;
const MOST_BYTES: Record<FilmShape, number> = { desktop: 4 * MEGABYTE, phone: 1.5 * MEGABYTE };
const SHAPES = Object.keys(MOST_BYTES) as FilmShape[];
const AJRAKH = landingContent(rawPage(), (key) => curatedClaimId(LANDING_CRAFT_SLUG, key));
const SENTENCE = "Dense smoke in the sealed space turns the pottery deep black.";

const OWN_SOURCE = "00000000-0000-4000-8000-0000000000aa";

function pageFor(definition: FilmDefinition, level = "PROVISIONAL"): CraftPage {
  const base = rawPage();
  const cited = base.claims.find((claim) => claim.citations.length > 0)!;
  const source = { ...base.sources[0], id: OWN_SOURCE };
  const citations = [{ ...cited.citations[0], sourceId: OWN_SOURCE }];
  const claims = claimIdsOf(definition).map((id) => ({ ...cited, id, level, text: SENTENCE, citations }) as CraftPage["claims"][number]);
  return { ...base, sources: [source], claims };
}

const reading = (broken: readonly string[] = []) => async (slug: string) => {
  const definition = FILMS.find((entry) => entry.slug === slug);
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

test("every moment is a film on file with a still for each step, light enough to follow the first screen", () => {
  expect(MOMENTS[0]).toMatchObject({ kind: "vat", slug: "Kutch-Ajrakh" });
  expect(new Set([...MOMENTS, ...WAITING_MOMENTS].map((moment) => moment.slug)).size).toBe(MOMENTS.length + WAITING_MOMENTS.length);
  const bytes = (file: string) => statSync(join(FRONTEND, "public", file)).size;
  for (const { folder, steps } of PREPARED) {
    expect(steps, folder).toHaveLength(3);
    for (const shape of SHAPES) {
      for (const { extension } of FILM_FORMATS) expect(bytes(filmFile(folder, shape, extension)), `${folder} ${shape} ${extension}`).toBeLessThan(MOST_BYTES[shape]);
      for (const index of steps.keys()) expect(bytes(stillFile(folder, shape, index)), `${folder} ${shape} still ${index}`).toBeGreaterThan(0);
    }
  }
});

test("a film's step is the last one begun, and each step's still lies inside it", () => {
  for (const { folder, steps } of PREPARED) {
    expect(steps.map((step) => stepAt(steps, step.from)), folder).toEqual([0, 1, 2]);
    expect(steps.map((step) => stepAt(steps, step.still)), folder).toEqual([0, 1, 2]);
  }
  expect(stepAt(FILMS[0].steps, 600)).toBe(2);
});

test("a moment without its stored fact, or with only a hypothesis, is not whole", () => {
  const definition = FILMS[0];
  const page = pageFor(definition);
  expect(filmMoment(page, definition)?.steps).toHaveLength(3);
  expect(filmMoment(null, definition)).toBeNull();
  expect(filmMoment({ ...page, claims: [] }, definition)).toBeNull();
  expect(filmMoment(pageFor(definition, "HYPOTHESIS"), definition)).toBeNull();
  expect(filmMoment({ ...page, sources: [] }, definition)).toBeNull();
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
  const broken = await heroMoments({ content: AJRAKH, at, readPage: reading([FILMS[0].slug]) });
  expect(broken.slots.find((entry) => entry.slug === FILMS[0].slug)?.whole).toBe(false);
  const none = await heroMoments({ content: emptyLanding(), at, readPage: async () => null });
  expect(none.slots.some((entry) => entry.whole)).toBe(false);
});

const drawn = (hero: HeroMoments) => {
  const markup = renderToStaticMarkup(createElement(AuthProvider, null, createElement(Landing, { craftCount: 461, content: AJRAKH, collection: null, fields: null, hero })));
  return { markup, section: markup.match(/<section[^>]*data-testid="landing-hero"[\s\S]*?<\/section>/)![0] };
};

const shownOn = async (index: number) => {
  const day = 20809 - (20809 % MOMENTS.length) + index;
  const hero = await heroMoments({ content: AJRAKH, at: new Date(day * 86_400_000), readPage: reading() });
  return drawn(hero);
};

test("a film moment is drawn at rest with its cited sentence, one picture and the way to other days", async () => {
  const { markup, section } = await shownOn(1);
  expect(section).toContain(`data-moment="${FILMS[0].slug}"`);
  expect(section).toContain(SENTENCE);
  expect(section).toContain("kv-cite");
  expect(section.match(/<img/g)).toHaveLength(1);
  expect(section).toMatch(/aria-current="step"[^>]*>(?:(?!<\/li>)[\s\S])*Deep black/);
  expect(section).toContain(`href="/moment/${FILMS[0].slug}"`);
  expect(section).toContain('aria-label="Previous moment"');
  expect(section).toContain('aria-label="Next moment"');
  expect(section).not.toContain("vat-tint");
  expect(section).not.toContain("<video");
  expect(section).toContain(FILMS[0].film.credit);
  expect(section).toContain("Registered geographical indication");
  expect(markup.match(/<h1/g)).toHaveLength(1);
});

test("a moment's own address draws that moment on any day, before any script runs", async () => {
  expect(generateStaticParams()).toEqual(MOMENTS.map(({ slug }) => ({ slug })));
  for (const { slug } of FILMS) {
    const { section } = drawn(await heroMoments({ content: AJRAKH, at: new Date("2026-12-22T12:00:00Z"), asked: slug, readPage: reading() }));
    expect(section).toContain(`data-moment="${slug}"`);
  }
});

test("the vat moment keeps its citations among the other days", async () => {
  const { section } = await shownOn(0);
  expect(section).toContain("vat-tint");
  expect(section).toContain("kv-cite");
  expect(section).toContain("Next moment");
});

test("every moment is whole from the stored facts the smoke run serves", () => {
  for (const definition of PREPARED) {
    const moment = filmMoment(momentPage(definition.slug), definition);
    expect(moment?.sentences.map((sentence) => sentence.id), definition.slug).toEqual(claimIdsOf(definition));
    expect(moment?.gi?.text, definition.slug).toContain("Registered geographical indication");
  }
  const ajrakh = landingContent(momentPage(LANDING_CRAFT_SLUG), (key) => curatedClaimId(LANDING_CRAFT_SLUG, key));
  expect(ajrakh.vat).not.toBeNull();
});
