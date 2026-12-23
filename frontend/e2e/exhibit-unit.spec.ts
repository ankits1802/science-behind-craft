import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";

import type { LandingContent } from "@/components/landing/landingContent";
import { MOMENTS, type FilmDefinition } from "@/components/landing/moments/momentList";
import { filmMoment } from "@/components/landing/moments/resolveMoment";
import { AJRAKH_FACTS, KUTCH_AJRAKH_MAKING } from "@/components/making/ajrakh/script";
import type { CraftPage } from "@/lib/craftPageContract";
import { chunked, exhibitCraft, fittedScenes, sceneKey, holdMs, receivedShow, sceneSources, showScenes, SHORTEST_HOLD_MS, type ExhibitCraft, type ExhibitParts } from "@/lib/exhibit";
import { exhibitFilm, exhibitStill, type ExhibitShape } from "@/lib/exhibitFilm";
import { OFFLINE_SCOPE, OFFLINE_WORKER, OFFLINE_WORKER_OFF } from "@/lib/exhibitOffline";
import { PLAYER_START, playerState } from "@/lib/exhibitPlayer";
import { makingView } from "@/lib/making";
import { stageAfters } from "@/lib/makingRecord";
import { isSignedOutRoute } from "@/lib/session";

import nextConfig from "../next.config";
import { CRAFT_PAGE_GOLDEN, curatedPage } from "./craftPageFixture";
import { momentPage } from "./momentFixtures";

const LINK = { address: "kalavigyan.vercel.app/crafts/X", path: "", side: 29 };
const NOTHING: ExhibitParts = { slug: "X", name: "X", link: LINK, vat: null, film: null, made: null, caption: "" };

const film = (slug: string) => MOMENTS.find((moment) => moment.slug === slug) as FilmDefinition;
const filmCraft = (slug: string, page: CraftPage = momentPage(slug)) => exhibitCraft({ ...NOTHING, slug, film: filmMoment(page, film(slug)) });
const afters = () => stageAfters(JSON.parse(readFileSync(CRAFT_PAGE_GOLDEN, "utf8")));
const madeCraft = (page: CraftPage = curatedPage()) => exhibitCraft({ ...NOTHING, made: makingView(page, KUTCH_AJRAKH_MAKING, afters()) });

test("a film with one cited sentence is one scene, and a sentence for each step is a scene for each step", () => {
  expect(filmCraft("Nizamabad-Black-Pottery")?.scenes.map((scene) => scene.step)).toEqual([null]);
  expect(filmCraft("Agra-Marble-Inlay")?.scenes.map((scene) => [scene.step, scene.title])).toEqual([
    [0, "Outline marked"],
    [1, "Grooves cut"],
    [2, "Filled with stone"]
  ]);
});

test("a craft whose cited fact has left the page has no film scene, and a craft with no scene is not offered", () => {
  const page = momentPage("Agra-Marble-Inlay");
  const without = { ...page, claims: page.claims.filter((claim) => claim.id !== "fd8c4422-fbab-4daf-b6af-071eb21b8189") };
  expect(filmCraft("Agra-Marble-Inlay", without)).toBeNull();
  expect(exhibitCraft(NOTHING)).toBeNull();
});

test("a fact withdrawn from the craft page is in no making scene", () => {
  const said = (page: CraftPage) => madeCraft(page)?.scenes.flatMap((scene) => scene.sentences.map((sentence) => sentence.id)) ?? [];
  const page = curatedPage();
  expect(said(page)).toContain(AJRAKH_FACTS.fourColours);
  page.claims = page.claims.filter((claim) => claim.id !== AJRAKH_FACTS.fourColours);
  expect(said(page)).not.toContain(AJRAKH_FACTS.fourColours);
  expect(said(page).length).toBeGreaterThan(10);
});

test("the vat opens the craft, and each scene's numerals name the sources listed under it", () => {
  const source = (id: string) => ({ id, kind: "BOOK", title: `Title ${id}`, authors: [], year: 2020, doi: null, url: null, publisher: "Press", licence: null, attribution: null, reliability: "A" as const });
  const vat = { id: "v", text: "Out of the vat the cloth is green.", citations: [{ sourceId: "b" }, { sourceId: "a" }, { sourceId: "b" }] };
  const content = { vat, sources: [source("a"), source("b")] } as unknown as LandingContent;
  const made = makingView(curatedPage(), KUTCH_AJRAKH_MAKING, afters());
  const craft = exhibitCraft({ ...NOTHING, vat: content, made });
  if (!craft) throw new Error("no craft");
  expect(craft.scenes[0].kind).toBe("vat");
  expect(craft.scenes[0].sentences[0].mark).toBe("1,2");
  expect(sceneSources(craft, craft.scenes[0]).map((entry) => [entry.number, entry.title, entry.byline])).toEqual([
    [1, "Title b", "Press, 2020"],
    [2, "Title a", "Press, 2020"]
  ]);
  for (const scene of craft.scenes) {
    const listed = sceneSources(craft, scene).map((entry) => entry.number);
    for (const sentence of scene.sentences) expect(listed).toEqual(expect.arrayContaining(sentence.numbers));
    expect(sceneSources(craft, scene).length, scene.id).toBeGreaterThan(0);
  }
});

test("a scene holds two sentences at most and as long as it takes to read them", () => {
  const texts = (lengths: number[]) => chunked(lengths.map((length) => ({ text: "a".repeat(length) }))).map((chunk) => chunk.length);
  expect(texts([100, 100, 100])).toEqual([2, 1]);
  expect(texts([200, 100])).toEqual([1, 1]);
  expect(texts([500])).toEqual([1]);
  expect(holdMs([{ text: "one two three" }])).toBe(SHORTEST_HOLD_MS);
  expect(holdMs([{ text: "word ".repeat(40) }])).toBe(22_000);
});

test("the show goes round, a visitor steps it, and idleness puts it back to the start", () => {
  const next = { type: "next", count: 3 } as const;
  const last = playerState(playerState(PLAYER_START, next), next);
  expect(last).toMatchObject({ index: 2, round: 0 });
  expect(playerState(last, next)).toMatchObject({ index: 0, round: 1 });
  expect(playerState(PLAYER_START, { type: "back", count: 3 })).toMatchObject({ index: 2, round: 0 });
  const held = playerState(playerState(last, { type: "touch" }), { type: "pause" });
  expect(held).toMatchObject({ awake: true, paused: true, index: 2 });
  expect(playerState(held, { type: "idle" })).toMatchObject({ index: 0, paused: false, awake: false, round: 1 });
  expect(playerState(held, { type: "restart" })).toMatchObject({ index: 0, paused: false, awake: true });
  expect(playerState(PLAYER_START, { type: "next", count: 0 })).toBe(PLAYER_START);
});

test("a refreshed show is taken only in the shape this page knows, and the exhibit asks for no session", () => {
  expect(receivedShow({ version: 2, crafts: [] })).toEqual({ version: 2, offline: true, crafts: [] });
  expect(receivedShow({ version: 2, offline: false, crafts: [] })).toEqual({ version: 2, offline: false, crafts: [] });
  expect(receivedShow({ version: 1, crafts: [] })).toBeNull();
  expect(receivedShow(null)).toBeNull();
  expect(isSignedOutRoute("/exhibit/all")).toBe(true);
});

test("blank cloth is one scene, and in the whole show each craft's film comes early between the drawings", () => {
  const made = madeCraft() as ExhibitCraft;
  expect(made.scenes[1].title).toContain(" · ");
  expect(made.scenes[1].sentences).toHaveLength(2);
  const films = ["Nizamabad-Black-Pottery", "Agra-Marble-Inlay"].map((slug) => filmCraft(slug) as ExhibitCraft);
  const order = showScenes({ version: 2, offline: true, crafts: [made, ...films] }).map(({ craft, scene }) => `${craft.slug}/${scene.kind}`);
  expect(order.slice(0, 2)).toEqual(["Nizamabad-Black-Pottery/film", "X/made"]);
  expect(order.lastIndexOf("Agra-Marble-Inlay/film")).toBeLessThan(order.length - 5);
  expect(order).toHaveLength(made.scenes.length + 4);
});

test("every film of a moment has the exhibit's own cut, both shapes, both formats and a still for each step, within 30 MB", () => {
  let bytes = 0;
  for (const moment of MOMENTS.filter((entry): entry is FilmDefinition => entry.kind === "film")) {
    for (const shape of ["landscape", "portrait"] as ExhibitShape[]) {
      const files = [...["webm", "mp4"].map((extension) => exhibitFilm(moment.folder, shape, extension)), ...moment.steps.map((_, step) => exhibitStill(moment.folder, shape, step))];
      for (const file of files) {
        const path = join(process.cwd(), "public", file);
        expect(existsSync(path), file).toBe(true);
        bytes += statSync(path).size;
      }
    }
  }
  expect(bytes).toBeLessThan(30 * 1024 * 1024);
});

test("a scene too long for its screen is shown in parts that lose no word and keep their own sources", () => {
  const craft = madeCraft() as ExhibitCraft;
  const clause = (colour: string) => `the cloth is dipped in the ${colour} bath and left there until it has taken the whole of the colour,`;
  const long = ["first", "second", "third", "fourth"].map(clause).join(" ");
  const scene = { ...craft.scenes[0], sentences: [{ ...craft.scenes[0].sentences[0], text: long }], colours: [] };
  const whole = [{ craft, scene }];
  const key = sceneKey(whole[0]);
  const said = [...scene.sentences, ...scene.colours].map((entry) => entry.text).join(" ");
  const keys = new Set([key]);
  const parts = fittedScenes(whole, keys);
  expect(parts.map(sceneKey)).toEqual([`${key}~1`, `${key}~2`]);
  expect(parts.flatMap(({ scene: part }) => [...part.sentences, ...part.colours].map((entry) => entry.text)).join(" ").replace(/ … …/g, "")).toBe(said);
  for (const { scene: part } of parts) expect(sceneSources(craft, part).length).toBeGreaterThan(0);
  expect(parts[0].scene.sentences[0].text).toBe(`${clause("first")} ${clause("second")} …`);
  const short = { ...scene, sentences: [{ ...scene.sentences[0], text: "Washed, then dried in the sun." }] };
  expect(fittedScenes([{ craft, scene: short }], keys)).toHaveLength(1);
  keys.add(`${key}~1`);
  expect(fittedScenes(whole, keys).length).toBeGreaterThan(2);
});

test("the offline worker's scope takes the player pages and not the setup page", () => {
  expect("/exhibit".startsWith(OFFLINE_SCOPE)).toBe(false);
  expect("/exhibit/all".startsWith(OFFLINE_SCOPE)).toBe(true);
});

test("the offline switch puts the retiring worker at the worker's address, and only when it is off", async () => {
  const held = process.env.EXHIBIT_OFFLINE;
  const served = async (value: string) => {
    process.env.EXHIBIT_OFFLINE = value;
    const rewrites = await nextConfig.rewrites?.();
    return rewrites && !Array.isArray(rewrites) ? (rewrites.beforeFiles ?? []).filter((rewrite) => rewrite.source === OFFLINE_WORKER).map((rewrite) => rewrite.destination) : [];
  };
  try {
    expect(await served("off")).toEqual([OFFLINE_WORKER_OFF]);
    expect(await served("on")).toEqual([]);
  } finally {
    if (held === undefined) delete process.env.EXHIBIT_OFFLINE;
    else process.env.EXHIBIT_OFFLINE = held;
  }
});
