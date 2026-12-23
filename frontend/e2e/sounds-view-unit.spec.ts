import { existsSync, statSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";

import { SOUND_PEAKS } from "@/lib/soundPeaks";
import { GENERATED_CLIPS, GENERATED_LABEL } from "@/lib/soundsClips";
import { HEARD_GROUPS } from "@/lib/soundsHeard";
import { PLACES } from "@/lib/soundsPlaces";
import { RECORDINGS } from "@/lib/soundsRecorded";
import { readSounds } from "@/lib/soundsServer";
import { soundNumbers, soundsView, spreadPins, steppedSound, type SoundReads } from "@/lib/soundsView";

import { soundsFixture, soundsRoutes } from "./soundsSmokeApi";

const PUBLIC = join(__dirname, "..", "public");

function reads(): SoundReads {
  const fixture = soundsFixture();
  return {
    pages: new Map(Object.entries(fixture.pages)),
    photos: new Map(Object.values(fixture.images).flat().map((photo) => [photo.itemId, photo])),
    words: new Map(Object.values(fixture.quotes).flat().map((words) => [words.itemId, words])),
    outlineCaption: fixture.layers.outlineCaption,
    spots: fixture.spots
  };
}

const soundIds = (given: SoundReads) => soundsView(given).places.flatMap((place) => place.sounds.map((sound) => sound.id));

test("the generated clips stay within the owner's limits, ask for no music or voices and are on disk", () => {
  expect(GENERATED_LABEL).toBe("Generated sound, not a recording of this workshop");
  expect(GENERATED_CLIPS.length).toBeLessThanOrEqual(30);
  expect(new Set(GENERATED_CLIPS.map((clip) => clip.id)).size).toBe(GENERATED_CLIPS.length);
  for (const clip of GENERATED_CLIPS) {
    expect(clip.origin).toBe("GENERATED");
    expect(clip.seconds).toBeGreaterThanOrEqual(4);
    expect(clip.seconds).toBeLessThanOrEqual(10);
    expect(clip.prompt).toMatch(/, no music, no voices$/);
    expect(clip.generatedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(statSync(join(PUBLIC, clip.file)).size).toBeGreaterThan(10_000);
    expect(SOUND_PEAKS[clip.id]).toHaveLength(56);
    expect(PLACES[clip.place]).toBeDefined();
    expect(clip.id).not.toBe("madur-loom");
  }
});

test("the one recording is the published film clip, never a generated file", () => {
  expect(RECORDINGS.map((recording) => recording.origin)).toEqual(["RECORDED"]);
  for (const file of RECORDINGS[0].files) {
    expect(file.src).toContain("/monographs/nizamabad-black-pottery/audio/");
    expect(existsSync(join(PUBLIC, file.src))).toBe(true);
  }
});

test("a recording comes first, at its place and on the page", () => {
  const view = soundsView(reads());
  expect(view.places[0].key).toBe("nizamabad");
  expect(view.places[0].sounds[0].origin).toBe("RECORDED");
  expect(view.recorded).toBe(1);
  expect(view.generated).toBe(19);
});

test("every generated sound carries its cited sentence, and each source it cites has a number", () => {
  const view = soundsView(reads());
  const numbers = soundNumbers(view);
  const made = view.places.flatMap((place) => place.sounds).flatMap((sound) => (sound.origin === "GENERATED" ? [sound] : []));
  expect(made).toHaveLength(19);
  for (const sound of made) {
    expect(sound.claim.citations.length).toBeGreaterThan(0);
    for (const citation of sound.claim.citations) expect(numbers.has(citation.sourceId)).toBe(true);
  }
});

test("what makers listen for is cited in full, and a lost line takes the note that compares it", () => {
  const given = reads();
  const view = soundsView(given);
  const numbers = soundNumbers(view);
  expect(view.heard.map((group) => group.claims.length)).toEqual(HEARD_GROUPS.map((group) => group.facts.length));
  for (const claim of view.heard.flatMap((group) => group.claims)) {
    expect(claim.citations.length).toBeGreaterThan(0);
    for (const citation of claim.citations) expect(numbers.has(citation.sourceId)).toBe(true);
  }
  const named = HEARD_GROUPS.find((group) => group.note !== null)!;
  const key = `craft:${named.facts[0].slug}`;
  const page = given.pages.get(key)!;
  const claims = page.claims.filter((claim) => claim.id !== named.facts[0].claimId);
  const changed = soundsView({ ...given, pages: new Map(given.pages).set(key, { ...page, claims }) });
  expect(changed.heard.find((group) => group.key === named.key)?.note).toBeNull();
});

test("a report's suggestion never stands under what makers listen for", () => {
  const under = (part: string) => HEARD_GROUPS.filter((group) => group.part === part).flatMap((group) => group.facts.map((fact) => fact.slug));
  expect(under("makers")).not.toContain("Udayagiri-Wooden-Cutlery");
  expect(new Set(under("report"))).toEqual(new Set(["Udayagiri-Wooden-Cutlery"]));
  for (const group of soundsView(reads()).heard.filter((one) => one.part === "makers"))
    for (const claim of group.claims) expect(claim.text).not.toMatch(/report suggests|hypothes/i);
});

test("a withdrawn or hypothetical sentence takes its sound with it, and a place with no sound leaves the map", () => {
  const given = reads();
  const key = "craft:Bidriware";
  const page = given.pages.get(key)!;
  const [clip] = GENERATED_CLIPS.filter((one) => one.source.slug === "Bidriware");
  for (const claims of [page.claims.filter((claim) => claim.id !== clip.claimId), page.claims.map((claim) => ({ ...claim, level: "HYPOTHESIS" }))]) {
    const changed = { ...given, pages: new Map(given.pages).set(key, { ...page, claims }) };
    expect(soundIds(changed)).not.toContain(clip.id);
    expect(soundsView(changed).places.map((place) => place.key)).not.toContain("bidar");
  }
  expect(soundIds(given)).toContain(clip.id);
});

test("one craft that cannot be read drops only its own sounds, and a missing photograph drops only the photograph", () => {
  const given = reads();
  const changed = { ...given, pages: new Map(given.pages).set("craft:Agra-Marble-Inlay", null), photos: new Map() };
  const lost = soundIds(given).filter((id) => !soundIds(changed).includes(id));
  expect(lost.sort()).toEqual(["agra-diamond-chisel", "agra-emery-wheel"]);
  const sounds = soundsView(changed).places.flatMap((place) => place.sounds);
  expect(sounds.every((sound) => sound.origin === "RECORDED" || sound.photo === null)).toBe(true);
});

function served(broken: ReadonlyMap<string, Response>): typeof fetch {
  const routes = new Map(soundsRoutes());
  return (async (input: string | URL | Request) => {
    const url = new URL(String(input));
    const failed = broken.get(url.pathname);
    if (failed) return failed.clone();
    const answer = routes.get(url.pathname)?.(url.searchParams);
    return new Response(answer?.body ?? "{}", { status: answer?.status ?? 404 });
  }) as typeof fetch;
}

const ENV = { API_ORIGIN: "https://api.example.test", NODE_ENV: "production" };

test("a craft the server answers with an error or a wrong shape drops its own sounds and no others", async () => {
  const whole = await readSounds({ fetcher: served(new Map()), env: ENV });
  const broken = new Map([
    ["/api/crafts/Agra-Marble-Inlay/page", new Response("", { status: 500 })],
    ["/api/crafts/Konark-Stone-Carving/page", new Response('{"claims":"none"}', { status: 200 })]
  ]);
  const view = await readSounds({ fetcher: served(broken), env: ENV });
  expect(whole.generated).toBe(19);
  expect(view.generated).toBe(14);
  expect(view.recorded).toBe(1);
  expect(view.places.map((place) => place.key)).not.toContain("agra");
});

test("a generated sound's picture says what it shows and who holds it, and nothing about a generated sound says recorded or names a maker", () => {
  const made = soundsView(reads()).places.flatMap((place) => place.sounds).flatMap((sound) => (sound.origin === "GENERATED" ? [sound] : []));
  const notes = new Map(made.flatMap((sound) => (sound.photo ? [[sound.id, sound.photo.note] as const] : [])));
  expect(notes.get("konark-chisel-split")).toBe("Photograph from the workshop\u2019s tool table, labelled \u201cChisel\u201d. Held by Centre of Excellence for Unified AI-Enabled Craft Ecosystem Platform, IIT Kharagpur.");
  expect(notes.get("bamboo-chisel")).toContain("Line drawing from the workshop\u2019s tool table");
  expect(notes.size).toBe(5);
  for (const note of notes.values()) expect(note).not.toMatch(/recorded|Behera|Prajapati|Fahim/i);
  expect(made.every((sound) => sound.photo === null || sound.photo.credit.length > 0)).toBe(true);
  for (const { claim: _claim, photo: _photo, ...card } of made) expect(JSON.stringify(card)).not.toMatch(/recorded as|Behera|Prajapati|Fahim/i);
});

test("stepping walks every sound once, round to the start, in the places' order", () => {
  const view = soundsView(reads());
  const all = view.places.flatMap((place) => place.sounds.map((sound) => sound.id));
  expect(steppedSound(view, all[0], -1).sound.id).toBe(all[all.length - 1]);
  expect(steppedSound(view, all[all.length - 1], 1).sound.id).toBe(all[0]);
  expect(steppedSound(view, "nizamabad-plate", 0)).toMatchObject({ number: 1, count: 20 });
  expect(view.places.map((place) => place.key)).toEqual(["nizamabad", "tripura", "bhubaneswar", "andhra", "channapatna", "bidar", "ajrakhpur", "jaipur", "agra"]);
});

test("pins closer than a finger are moved apart and a lone pin stays where it is", () => {
  const spots = spreadPins([{ x: 100, y: 100 }, { x: 110, y: 100 }, { x: 500, y: 500 }], 50);
  expect(Math.hypot(spots[1].x - spots[0].x, spots[1].y - spots[0].y)).toBeGreaterThan(49.9);
  expect(spots[2]).toEqual({ x: 500, y: 500 });
});
