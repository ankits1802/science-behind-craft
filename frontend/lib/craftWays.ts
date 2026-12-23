import { makingScript } from "@/components/making/scripts";
import { presentDoors, type ExploreDoor } from "@/lib/exploreDoors";
import { REAL_CRAFTS } from "@/lib/real";
import { SCIENCE_IDEAS } from "@/lib/scienceViewIdeas";
import { GENERATED_CLIPS } from "@/lib/soundsClips";
import { RECORDINGS } from "@/lib/soundsRecorded";
import { placeAnchor } from "@/lib/soundsView";
import { TRAILS } from "@/lib/trails";

export const WAYS_HEADING = "More ways into this craft";

export type CraftWay = { key: string; door: string; label: string; href: string };
type Way = Pick<CraftWay, "label" | "href">;
type WaysOf = (slug: string, door: ExploreDoor) => Way[];

const same = (one: string, other: string) => one.toLowerCase() === other.toLowerCase();

function soundWays(slug: string, door: ExploreDoor): Way[] {
  const recorded = RECORDINGS.filter((one) => same(one.craft.slug, slug));
  const generated = GENERATED_CLIPS.filter((clip) => clip.source.kind === "craft" && same(clip.source.slug, slug));
  const [first] = [...recorded, ...generated];
  return first ? [{ label: door.title, href: `${door.href}#${placeAnchor(first.place)}` }] : [];
}

const WAYS: Readonly<Record<string, WaysOf>> = {
  making: (slug, door) => (makingScript(slug) ? [{ label: door.title, href: `/crafts/${makingScript(slug)!.slug}/made` }] : []),
  science: (slug, door) => SCIENCE_IDEAS.filter((idea) => idea.crafts.some((craft) => same(craft.slug, slug))).map((idea) => ({ label: idea.title, href: `${door.href}/${idea.slug}` })),
  trails: (slug, door) => TRAILS.filter((trail) => trail.stops.some((stop) => same(stop.craft, slug))).map((trail) => ({ label: trail.title, href: `${door.href}/${trail.slug}` })),
  sounds: soundWays,
  real: (slug, door) => REAL_CRAFTS.filter((craft) => same(craft.slug, slug)).map((craft) => ({ label: door.title, href: `${door.href}/${craft.slug}` }))
};

const listedWays: WaysOf = (slug, door) => (door.crafts?.some((craft) => same(craft, slug)) ? [{ label: door.title, href: door.href }] : []);

export function craftWays(slug: string, doors: readonly ExploreDoor[] = presentDoors()): CraftWay[] {
  return doors.flatMap((door) => (WAYS[door.key] ?? listedWays)(slug, door).map((way) => ({ ...way, key: door.key, door: door.opens })));
}
