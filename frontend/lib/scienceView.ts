import { UUID, sourceRefShape } from "@/lib/answerShapes";
import { explainerSentenceShape, type ExplainerSentence } from "@/lib/explainerBlockBase";
import type { PlateMaterial } from "@/components/editorial/TypographicPlate";
import type { IdeaFigure, IdeaRow, IdeaStripData, MarkLine, ScienceIdea, SpanLine } from "@/lib/scienceViewIdeas";
import { list, object, oneOf, type Shape } from "@/lib/shape";
import type { SourceRef } from "@/lib/types";

export const SCIENCE_PATH = "/science";
export const IDEA_CRAFTS_MIN = 3;
export const COMPARED_MAX = 2;
export const ROWS: readonly IdeaRow[] = ["in", "done", "out", "differs"];
export const ROW_PHRASES: Readonly<Record<IdeaRow, string>> = {
  in: "What goes in",
  done: "What is done",
  out: "What comes out",
  differs: "Particular to this craft"
};

export const scienceHref = (key: string) => `${SCIENCE_PATH}/${encodeURIComponent(key)}`;
export const SCIENCE_FACTS_PATH = (ids: readonly string[]) => `/science/facts?${ids.map((id) => `id=${encodeURIComponent(id)}`).join("&")}`;

export type ScienceFact = { claimId: string; sentence: ExplainerSentence };
export type ScienceFacts = { schemaVersion: 1; facts: ScienceFact[]; sources: SourceRef[] };

export const scienceFactsShape: Shape<ScienceFacts> = object<ScienceFacts>({
  schemaVersion: oneOf([1] as const),
  facts: list(object<ScienceFact>({ claimId: UUID, sentence: explainerSentenceShape })),
  sources: list(sourceRefShape)
});

export type SciencePhotograph = { url: string; width: number | null; height: number | null; alt: string; credit: string; rights: string | null };
export type ScienceCraft = { slug: string; name: string; photograph: SciencePhotograph | null; material: PlateMaterial };
export type IdeaCraftView = ScienceCraft & { cells: Partial<Record<IdeaRow, ExplainerSentence[]>>; opening?: IdeaRow };
export type StripEntry<T> = T & { sentence: ExplainerSentence };
export type StripRow<T> = { slug: string; name: string; entries: StripEntry<T>[] };
export type IdeaStripView =
  | { form: "range"; title: string; unit: string; max: number; rows: StripRow<SpanLine>[] }
  | { form: "marks"; title: string; columns: readonly string[]; rows: StripRow<MarkLine>[] };
export type IdeaView = {
  slug: string;
  title: string;
  lede: ExplainerSentence;
  picture: IdeaCraftView;
  figure: IdeaFigure | null;
  strip: IdeaStripView | null;
  crafts: IdeaCraftView[];
  sources: SourceRef[];
};

export function ideaFactIds(idea: ScienceIdea): string[] {
  const cells = idea.crafts.flatMap((craft) => ROWS.flatMap((row) => craft.cells[row] ?? []));
  return [...new Set([idea.lede, ...cells, ...(idea.strip?.lines.map((line) => line.claim) ?? [])])];
}

export function citedSourceIdsOf(sentences: readonly ExplainerSentence[]): Set<string> {
  return new Set(sentences.flatMap((sentence) => sentence.citations.map((citation) => citation.sourceId)));
}

export function ideaRows(crafts: readonly IdeaCraftView[]): IdeaRow[] {
  return ROWS.filter((row) => crafts.some((craft) => craft.cells[row]));
}

function stripRows<T extends { craft: string; claim: string }>(lines: readonly T[], crafts: readonly IdeaCraftView[], sentences: ReadonlyMap<string, ExplainerSentence>): StripRow<T>[] {
  return crafts.flatMap((craft) => {
    const entries = lines.filter((line) => line.craft === craft.slug).flatMap((line) => {
      const sentence = sentences.get(line.claim);
      return sentence ? [{ ...line, sentence }] : [];
    });
    return entries.length > 0 ? [{ slug: craft.slug, name: craft.name, entries }] : [];
  });
}

export function stripView(strip: IdeaStripData, crafts: readonly IdeaCraftView[], sentences: ReadonlyMap<string, ExplainerSentence>): IdeaStripView | null {
  if (strip.form === "range") {
    const { form, title, unit, max } = strip;
    const rows = stripRows(strip.lines, crafts, sentences);
    return rows.length > 1 ? { form, title, unit, max, rows } : null;
  }
  const { form, title, columns } = strip;
  const rows = stripRows(strip.lines, crafts, sentences);
  return rows.length > 1 ? { form, title, columns, rows } : null;
}

export function comparedCells(crafts: readonly IdeaCraftView[], lede: ExplainerSentence): IdeaCraftView[] {
  const unsaid = crafts.map((craft) => {
    const cells: IdeaCraftView["cells"] = {};
    for (const row of ROWS) {
      const rest = (craft.cells[row] ?? []).filter((sentence) => sentence.id !== lede.id);
      if (rest.length > 0) cells[row] = rest;
    }
    return { ...craft, cells, opening: ROWS.find((row) => craft.cells[row]?.some((sentence) => sentence.id === lede.id)) };
  });
  const thin = ROWS.filter((row) => row !== "differs" && unsaid.filter((craft) => craft.cells[row]).length * 2 < unsaid.length);
  return unsaid.map((craft) => {
    const cells = { ...craft.cells };
    const moved = thin.flatMap((row) => cells[row] ?? []);
    for (const row of thin) delete cells[row];
    if (moved.length > 0) cells.differs = [...moved, ...(cells.differs ?? [])];
    return { ...craft, cells };
  });
}

export function ideaView(idea: ScienceIdea, read: ScienceFacts, known: ReadonlyMap<string, ScienceCraft>): IdeaView | null {
  const sentences = new Map(read.facts.map((fact) => [fact.claimId, fact.sentence]));
  const found = idea.crafts.flatMap((entry): IdeaCraftView[] => {
    const craft = known.get(entry.slug);
    const cells: IdeaCraftView["cells"] = {};
    for (const row of ROWS) {
      const live = (entry.cells[row] ?? []).flatMap((id) => sentences.get(id) ?? []);
      if (live.length > 0) cells[row] = live;
    }
    return craft && cells[entry.states] ? [{ ...craft, cells }] : [];
  });
  if (found.length < IDEA_CRAFTS_MIN) return null;
  const states = new Map(idea.crafts.map((entry) => [entry.slug, entry.states]));
  const lede = sentences.get(idea.lede) ?? found[0].cells[states.get(found[0].slug)!]![0];
  const crafts = comparedCells(found, lede);
  const listed = (slug: string) => crafts.find((craft) => craft.slug === slug);
  const chosen = listed(idea.picture);
  const picture = chosen?.photograph ? chosen : (crafts.find((craft) => craft.photograph) ?? crafts[0]);
  const strip = idea.strip ? stripView(idea.strip, crafts, sentences) : null;
  const cited = citedSourceIdsOf([
    lede,
    ...crafts.flatMap((craft) => ROWS.flatMap((row) => craft.cells[row] ?? [])),
    ...(strip?.rows.flatMap((row) => row.entries.map((entry) => entry.sentence)) ?? [])
  ]);
  return {
    slug: idea.slug,
    title: idea.title,
    lede,
    picture,
    figure: idea.figure && listed(idea.figure.craft) ? idea.figure : null,
    strip,
    crafts,
    sources: read.sources.filter((source) => cited.has(source.id))
  };
}

export function phoneCrafts(crafts: readonly { slug: string }[], chosen: readonly string[]): ReadonlySet<string> {
  const first = [...chosen, ...crafts.map((craft) => craft.slug).filter((slug) => !chosen.includes(slug))];
  return new Set(first.slice(0, COMPARED_MAX));
}

export function settledIdeas(results: readonly PromiseSettledResult<IdeaView | null>[]): IdeaView[] {
  const failed = results.filter((result) => result.status === "rejected");
  if (failed.length > 0 && failed.length === results.length) throw failed[0].reason;
  return results.flatMap((result) => (result.status === "fulfilled" && result.value ? [result.value] : []));
}

export function joinedSources(...lists: readonly (readonly SourceRef[])[]): SourceRef[] {
  return [...new Map(lists.flat().map((source) => [source.id, source])).values()];
}

export function chosenCrafts(value: string | null, crafts: readonly { slug: string }[]): string[] {
  const known = new Set(crafts.map((craft) => craft.slug));
  return [...new Set((value ?? "").split(","))].filter((slug) => known.has(slug)).slice(-COMPARED_MAX);
}

export function toggledChoice(chosen: readonly string[], slug: string): string[] {
  if (chosen.includes(slug)) return chosen.filter((one) => one !== slug);
  return [...chosen, slug].slice(-COMPARED_MAX);
}

export function shownCrafts<T extends { slug: string }>(crafts: readonly T[], chosen: readonly string[]): readonly T[] {
  return chosen.length === COMPARED_MAX ? crafts.filter((craft) => chosen.includes(craft.slug)) : crafts;
}

export function choiceStatus(names: readonly string[], total: number): string {
  if (names.length === COMPARED_MAX) return `Showing ${names.join(" and ")}`;
  if (names.length === 1) return `${names[0]} chosen. Choose one more.`;
  return `Showing all ${total} crafts`;
}
