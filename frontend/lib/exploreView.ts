import type { ExploreDoor, DoorStill } from "@/lib/exploreDoors";
import type { MakingState, SaidFact } from "@/lib/making";
import { indiaDay, wrapped } from "@/lib/momentDay";
import type { IdeaChangeView } from "@/lib/scienceChange";
import type { Sound } from "@/lib/soundsView";
import type { CoverLand } from "@/lib/trailsLandView";
import type { TrailCoverView } from "@/lib/trailsView";
import type { Citation, SourceRef } from "@/lib/types";

export type MakingFrame = { id: string; label: string; state: MakingState };
export type DoorCover =
  | { kind: "making"; slug: string; whole: MakingFrame; stages: MakingFrame[]; said: SaidFact }
  | { kind: "science"; idea: string; change: IdeaChangeView }
  | { kind: "trail"; trail: TrailCoverView; land: CoverLand }
  | { kind: "sound"; sound: Sound; place: string }
  | { kind: "still"; still: DoorStill };
export type CoverRead = { cover: DoorCover; sources: readonly SourceRef[] };
export type DoorView = { door: ExploreDoor; cover: DoorCover };
export type ExploreView = { lead: DoorView | null; rest: DoorView[]; sources: SourceRef[]; today: boolean };

export function coverCited(cover: DoorCover): Citation[] {
  if (cover.kind === "making") return cover.said.citations;
  if (cover.kind === "science") return cover.change.lanes.flatMap((lane) => lane.states.flatMap((state) => state.citations));
  if (cover.kind === "sound" && cover.sound.origin === "GENERATED") return cover.sound.claim.citations;
  return [];
}

export function leadIndex(keys: readonly string[], at: Date, asked: string | null): number {
  const chosen = asked === null ? -1 : keys.indexOf(asked);
  return chosen >= 0 || keys.length === 0 ? chosen : wrapped(indiaDay(at), keys.length);
}

export function exploreView(read: readonly { door: ExploreDoor; found: CoverRead | null }[], at: Date, asked: string | null): ExploreView {
  const whole = read.flatMap(({ door, found }) => (found ? [{ door, found }] : []));
  const first = leadIndex(whole.map(({ door }) => door.key), at, asked);
  const views = whole.map(({ door, found }) => ({ door, cover: found.cover }));
  const lead = views[first] ?? null;
  const rest = views.filter((view) => view !== lead);
  const held = new Map(whole.flatMap(({ found }) => found.sources).map((source) => [source.id, source]));
  const cited = new Set((lead ? [lead, ...rest] : []).flatMap(({ cover }) => coverCited(cover).map((citation) => citation.sourceId)));
  return { lead, rest, sources: [...cited].flatMap((id) => held.get(id) ?? []), today: lead !== null && lead.door.key !== asked };
}
