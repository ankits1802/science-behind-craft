import type { ExploreDoor } from "@/lib/exploreDoors";
import type { CoverRead } from "@/lib/exploreView";
import { serverIdeas } from "@/lib/scienceViewServer";
import { coverLand } from "@/lib/server/trailsLand";
import { serverSounds } from "@/lib/soundsServer";
import { serverTrails } from "@/lib/trailsServer";
import { coverOfTrail } from "@/lib/trailsView";

import { madeRecord } from "../crafts/[slug]/made/madeRecord";

const MADE_CRAFT = "Kutch-Ajrakh";
const SHOWN_STAGES: readonly string[] = ["outline", "indigo-air", "red"];

async function makingCover(): Promise<CoverRead | null> {
  const view = await madeRecord(MADE_CRAFT);
  const whole = view?.beats[0];
  const said = whole?.said[0];
  if (!view || !whole || !said) return null;
  const stages = view.beats.filter((beat) => SHOWN_STAGES.includes(beat.id));
  return { cover: { kind: "making", slug: view.slug, whole, stages: stages.map(({ id, label, state }) => ({ id, label, state })), said }, sources: view.sources };
}

async function scienceCover(): Promise<CoverRead | null> {
  const [idea] = await serverIdeas();
  if (!idea) return null;
  const [change] = idea.changes;
  return { cover: { kind: "science", idea: idea.title, change: { ...change, lanes: change.lanes.slice(0, 1) } }, sources: idea.sources };
}

async function trailCover(): Promise<CoverRead | null> {
  const [trail] = await serverTrails();
  return trail ? { cover: { kind: "trail", trail: coverOfTrail(trail), land: await coverLand(trail) }, sources: [] } : null;
}

async function soundCover(): Promise<CoverRead | null> {
  const { places, sources } = await serverSounds();
  const heard = places.flatMap((place) => place.sounds.map((sound) => ({ kind: "sound" as const, sound, place: place.name })));
  const cover = heard.find(({ sound }) => sound.origin === "RECORDED") ?? heard[0];
  return cover ? { cover, sources } : null;
}

export const COVER_READS: Readonly<Record<string, () => Promise<CoverRead | null>>> = {
  making: makingCover,
  science: scienceCover,
  trails: trailCover,
  sounds: soundCover
};

export async function readDoors(doors: readonly ExploreDoor[]): Promise<{ door: ExploreDoor; found: CoverRead | null }[]> {
  const reads = await Promise.allSettled(
    doors.map(async (door) => (door.still ? { cover: { kind: "still" as const, still: door.still }, sources: [] } : COVER_READS[door.key]()))
  );
  return doors.map((door, index) => {
    const read = reads[index];
    return { door, found: read.status === "fulfilled" ? read.value : null };
  });
}
