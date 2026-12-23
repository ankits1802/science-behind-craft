import type { ExplainerSentence } from "@/lib/explainerBlockBase";
import type { SceneName } from "@/lib/scienceScenes";
import type { Citation } from "@/lib/types";

export type ChangePicture = { src: string; width: number; height: number; alt: string; credit: string; focus?: string; tint?: "leuco" };

export type MarkMotif = "flower" | "star" | "paisley" | "cluster";
export type MarkStyle = "solid" | "line" | "unseen" | "knot";
export type ClothMark = { motif: MarkMotif; style: MarkStyle; colour?: string };
export type ChangeDrawing =
  | { kind: "cloth"; ground: string; marks: readonly ClothMark[]; hung?: boolean }
  | { kind: "wax-mould" | "mirror-mould"; stage: "before" | "pour" | "out" }
  | { kind: "cast-disc" }
  | { kind: "scene"; scene: SceneName }
  | { kind: "words" };

export type QuotedWords = { claim: string; words: string };
export type ChangeState = { step: number; label: string; claim: string; words: string; also?: QuotedWords; picture?: ChangePicture; drawing?: ChangeDrawing };
export type ChangeLane = { craft: string; note?: string; states: readonly ChangeState[] };
export type IdeaChange = { title: string; steps: readonly string[]; lanes: readonly ChangeLane[] };

export function shownState(states: readonly { step: number }[], step: number): number {
  return states.filter((state) => state.step <= step).length - 1;
}

export function restingStep(change: { steps: readonly string[] }): number {
  return change.steps.length - 1;
}

export type ChangeStateView = ChangeState & { citations: Citation[] };
export type ChangeLaneView = { slug: string; name: string; note?: string; states: ChangeStateView[] };
export type IdeaChangeView = { title: string; steps: readonly string[]; lanes: ChangeLaneView[] };

export const stateClaims = (state: ChangeState): string[] => (state.also ? [state.claim, state.also.claim] : [state.claim]);

export function changeViews(changes: readonly IdeaChange[], crafts: readonly { slug: string; name: string }[], sentences: ReadonlyMap<string, ExplainerSentence>): IdeaChangeView[] {
  return changes.flatMap(({ title, steps, lanes }) => {
    const live = lanes.flatMap(({ craft, note, states }): ChangeLaneView[] => {
      const known = crafts.find((one) => one.slug === craft);
      const stated = states.flatMap((state) => {
        const held = stateClaims(state).flatMap((claim) => sentences.get(claim) ?? []);
        return held.length === stateClaims(state).length ? [{ ...state, citations: held.flatMap((sentence) => sentence.citations) }] : [];
      });
      return known && stated.length === states.length ? [{ slug: craft, name: known.name, note, states: stated }] : [];
    });
    return live.length > 0 ? [{ title, steps, lanes: live }] : [];
  });
}

export function changeStatus(change: IdeaChangeView, step: number): string {
  const lanes = change.lanes.flatMap((lane) => {
    const shown = lane.states[shownState(lane.states, step)];
    return shown ? [`${lane.name}: ${shown.label}`] : [];
  });
  return `${[change.steps[step], ...lanes].join(". ")}.`;
}

export function laneCaption(lane: ChangeLaneView): string {
  const credits = new Set(lane.states.flatMap((state) => (state.picture ? [`${state.picture.credit}.`] : [])));
  return [...(lane.note ? [lane.note] : []), ...credits].join(" ");
}

export function coverSummary(lane: ChangeLaneView): string {
  return `${lane.name}: ${lane.states.map(({ label }, at) => (at === 0 ? label : label.charAt(0).toLowerCase() + label.slice(1))).join(", then ")}.`;
}

export function coverCitations(lane: ChangeLaneView): Citation[] {
  return [...new Map(lane.states.flatMap((state) => state.citations).map((citation) => [citation.sourceId, citation])).values()];
}
