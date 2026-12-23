import { existsSync, statSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";

import { SOUND_PEAKS } from "@/lib/soundPeaks";
import { GENERATED_CLIPS, GENERATED_LABEL } from "@/lib/soundsClips";
import { PLACES } from "@/lib/soundsPlaces";
import { RECORDINGS } from "@/lib/soundsRecorded";
import { soundNumbers, soundsView, spreadPins, type SoundReads } from "@/lib/soundsView";

import { soundsFixture } from "./soundsSmokeApi";

const PUBLIC = join(__dirname, "..", "public");

function reads(): SoundReads {
  const fixture = soundsFixture();
  return {
    pages: new Map(Object.entries(fixture.pages)),
    photos: new Map(Object.values(fixture.images).flat().map((photo) => [photo.itemId, photo])),
    words: new Map(Object.values(fixture.quotes).flat().map((words) => [words.itemId, words])),
    outlineCaption: fixture.layers.outlineCaption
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
  expect(view.generated).toBe(20);
});

test("every generated sound carries its cited sentence, and each source it cites has a number", () => {
  const view = soundsView(reads());
  const numbers = soundNumbers(view);
  const made = view.places.flatMap((place) => place.sounds).flatMap((sound) => (sound.origin === "GENERATED" ? [sound] : []));
  expect(made).toHaveLength(20);
  for (const sound of made) {
    expect(sound.claim.citations.length).toBeGreaterThan(0);
    for (const citation of sound.claim.citations) expect(numbers.has(citation.sourceId)).toBe(true);
  }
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

test("pins closer than a finger are moved apart and a lone pin stays where it is", () => {
  const spots = spreadPins([{ x: 100, y: 100 }, { x: 110, y: 100 }, { x: 500, y: 500 }], 50);
  expect(Math.hypot(spots[1].x - spots[0].x, spots[1].y - spots[0].y)).toBeGreaterThan(49.9);
  expect(spots[2]).toEqual({ x: 500, y: 500 });
});
