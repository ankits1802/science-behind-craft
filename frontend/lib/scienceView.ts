import { UUID, sourceRefShape } from "@/lib/answerShapes";
import { TERM_KEY, explainerSentenceShape, type ExplainerSentence } from "@/lib/explainerBlockBase";
import type { IdeaRole, ScienceIdea } from "@/lib/scienceViewIdeas";
import { list, object, oneOf, positive, text, type Shape } from "@/lib/shape";
import type { ConceptCraftsPage } from "@/lib/sharedScienceContract";
import type { SourceRef } from "@/lib/types";

export const SCIENCE_PATH = "/science";
export const IDEA_CRAFTS_MIN = 3;
export const COMPARED_MAX = 2;
export const MATERIALS_SHOWN = 24;
export const REQUIRED_ROLES: readonly IdeaRole[] = ["in", "done", "out"];
export const ROLE_PHRASES: Readonly<Record<IdeaRole, string>> = {
  in: "What goes in",
  done: "What is done",
  out: "What comes out",
  differs: "Particular to this craft"
};

export const scienceHref = (key: string) => `${SCIENCE_PATH}/${encodeURIComponent(key)}`;
export const SCIENCE_FACTS_PATH = (ids: readonly string[]) => `/science/facts?${ids.map((id) => `id=${encodeURIComponent(id)}`).join("&")}`;
export const SCIENCE_MATERIALS_PATH = "/science/materials";

export type ScienceFact = { claimId: string; sentence: ExplainerSentence };
export type ScienceFacts = { schemaVersion: 1; facts: ScienceFact[]; sources: SourceRef[] };
export type SharedMaterial = { key: string; label: string; craftCount: number };
export type SharedMaterials = { schemaVersion: 1; materials: SharedMaterial[] };

export const scienceFactsShape: Shape<ScienceFacts> = object<ScienceFacts>({
  schemaVersion: oneOf([1] as const),
  facts: list(object<ScienceFact>({ claimId: UUID, sentence: explainerSentenceShape })),
  sources: list(sourceRefShape)
});

export const sharedMaterialsShape: Shape<SharedMaterials> = object<SharedMaterials>({
  schemaVersion: oneOf([1] as const),
  materials: list(object<SharedMaterial>({ key: TERM_KEY, label: text, craftCount: positive }))
});

export type IdeaPartView = { roles: readonly IdeaRole[]; label: string; sentences: ExplainerSentence[] };
export type IdeaCraftView = { slug: string; name: string; parts: IdeaPartView[] };
export type IdeaView = { slug: string; title: string; crafts: IdeaCraftView[]; sources: SourceRef[] };

export function ideaFactIds(idea: ScienceIdea): string[] {
  return [...new Set(idea.crafts.flatMap((craft) => craft.parts.flatMap((part) => part.facts)))];
}

export function partLabel(roles: readonly IdeaRole[]): string {
  const [first, ...rest] = roles.map((role) => ROLE_PHRASES[role]);
  return [first, ...rest.map((phrase) => phrase.charAt(0).toLowerCase() + phrase.slice(1))].join(", ");
}

export function ideaView(idea: ScienceIdea, read: ScienceFacts, names: ReadonlyMap<string, string>): IdeaView | null {
  const sentences = new Map(read.facts.map((fact) => [fact.claimId, fact.sentence]));
  const crafts = idea.crafts.flatMap((craft): IdeaCraftView[] => {
    const name = names.get(craft.slug);
    const parts = craft.parts.flatMap((part): IdeaPartView[] => {
      const live = part.facts.flatMap((id) => sentences.get(id) ?? []);
      return live.length > 0 ? [{ roles: part.roles, label: partLabel(part.roles), sentences: live }] : [];
    });
    const covered = new Set(parts.flatMap((part) => part.roles));
    return name && REQUIRED_ROLES.every((role) => covered.has(role)) ? [{ slug: craft.slug, name, parts }] : [];
  });
  if (crafts.length < IDEA_CRAFTS_MIN) return null;
  const cited = new Set(crafts.flatMap((craft) => craft.parts.flatMap((part) => part.sentences.flatMap((sentence) => sentence.citations.map((citation) => citation.sourceId)))));
  return { slug: idea.slug, title: idea.title, crafts, sources: read.sources.filter((source) => cited.has(source.id)) };
}

export function comparedSlugs(value: string | null, crafts: readonly { slug: string }[]): string[] {
  const known = new Set(crafts.map((craft) => craft.slug));
  return [...new Set((value ?? "").split(","))].filter((slug) => known.has(slug)).slice(-COMPARED_MAX);
}

export function toggledSlugs(compared: readonly string[], slug: string): string[] {
  if (compared.includes(slug)) return compared.filter((one) => one !== slug);
  return [...compared, slug].slice(-COMPARED_MAX);
}

export function shownCrafts<T extends { slug: string }>(crafts: readonly T[], compared: readonly string[]): readonly T[] {
  return compared.length === COMPARED_MAX ? crafts.filter((craft) => compared.includes(craft.slug)) : crafts;
}

export type MaterialView = { key: string; label: string; craftCount: number; crafts: ConceptCraftsPage["crafts"]; sources: SourceRef[] };

export function materialView(pages: readonly ConceptCraftsPage[]): MaterialView {
  const [first] = pages;
  const sources = new Map(pages.flatMap((page) => page.sources).map((source) => [source.id, source]));
  return { key: first.termKey, label: first.label, craftCount: first.craftCount, crafts: pages.flatMap((page) => page.crafts), sources: [...sources.values()] };
}
