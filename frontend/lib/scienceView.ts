import { UUID, sourceRefShape } from "@/lib/answerShapes";
import { explainerSentenceShape, type ExplainerSentence } from "@/lib/explainerBlockBase";
import { changeViews, coverCitations, stateClaims, type ChangeLaneView, type IdeaChangeView } from "@/lib/scienceChange";
import { depthLines, depthSentences, depthView, type DepthView } from "@/lib/scienceDepth";
import type { IdeaRow, IdeaStripData, MarkLine, ScienceIdea, SpanLine, StripLine } from "@/lib/scienceViewIdeas";
import { list, object, oneOf, type Shape } from "@/lib/shape";
import type { SourceRef } from "@/lib/types";

export const SCIENCE_PATH = "/science";
export const SCIENCE_FACTS_MAX = 60;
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

export type ScienceCraft = { slug: string; name: string };
export type IdeaCraftView = ScienceCraft & { cells: Partial<Record<IdeaRow, ExplainerSentence[]>> };
export type StripEntry<T> = T & { sentence: ExplainerSentence };
export type StripRow<T> = { slug: string; name: string; entries: StripEntry<T>[] };
export type IdeaStripView =
  | { form: "range"; title: string; unit: string; max: number; rows: StripRow<SpanLine>[] }
  | { form: "marks"; title: string; columns: readonly string[]; rows: StripRow<MarkLine>[] };
export type IdeaView = {
  slug: string;
  title: string;
  lede: ExplainerSentence;
  changes: IdeaChangeView[];
  strip: IdeaStripView | null;
  crafts: IdeaCraftView[];
  depth: DepthView | null;
  sources: SourceRef[];
};
export type IdeaCard = { slug: string; title: string; question: string; lede: ExplainerSentence; lane: ChangeLaneView; crafts: ScienceCraft[]; sources: SourceRef[] };

const openingClaims = (idea: ScienceIdea) => idea.changes.flatMap((change) => change.lanes.flatMap((lane) => lane.states.flatMap(stateClaims)));

export function ideaFactIds(idea: ScienceIdea): string[] {
  const cells = idea.crafts.flatMap((craft) => ROWS.flatMap((row) => craft.cells[row] ?? []));
  return [...new Set([idea.lede, ...cells, ...(idea.strip?.lines.map((line) => line.claim) ?? []), ...(idea.wording?.quoted.map((quoted) => quoted.claim) ?? []), ...openingClaims(idea)])];
}

export function wholeIdeaFactIds(idea: ScienceIdea): string[] {
  return [...new Set([...ideaFactIds(idea), ...(idea.depth ? depthLines(idea.depth).flatMap((line) => line.claims) : [])])];
}

export function joinedFacts(reads: readonly ScienceFacts[]): ScienceFacts {
  return { schemaVersion: 1, facts: reads.flatMap((read) => read.facts), sources: joinedSources(...reads.map((read) => read.sources)) };
}

export function citedSourceIdsOf(sentences: readonly ExplainerSentence[]): Set<string> {
  return new Set(sentences.flatMap((sentence) => sentence.citations.map((citation) => citation.sourceId)));
}

export function ideaRows(crafts: readonly IdeaCraftView[]): IdeaRow[] {
  return ROWS.filter((row) => crafts.some((craft) => craft.cells[row]));
}

function stripRows<T extends StripLine>(lines: readonly T[], crafts: readonly IdeaCraftView[], sentences: ReadonlyMap<string, ExplainerSentence>): StripRow<T>[] {
  const heldOf = (kept: readonly T[]): StripEntry<T>[] =>
    kept.flatMap((line) => {
      const sentence = sentences.get(line.claim);
      return sentence ? [{ ...line, sentence }] : [];
    });
  const ofCrafts = crafts.map(({ slug, name }) => ({ slug, name, entries: heldOf(lines.filter((line) => "craft" in line && line.craft === slug)) }));
  const inGeneral = lines.flatMap((line) => ("general" in line ? [{ slug: line.claim, name: line.general, entries: heldOf([line]) }] : []));
  return [...ofCrafts, ...inGeneral].filter((row) => row.entries.length > 0);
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
    return { ...craft, cells };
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

function wordedLede(idea: ScienceIdea, sentences: ReadonlyMap<string, ExplainerSentence>): ExplainerSentence | null {
  if (!idea.wording) return null;
  const held = idea.wording.quoted.flatMap((quoted) => sentences.get(quoted.claim) ?? []);
  if (held.length < idea.wording.quoted.length) return null;
  return { ...held[0], id: `lede.${idea.slug}`, text: idea.wording.text, terms: [], citations: held.flatMap((sentence) => sentence.citations) };
}

function openedFirst(crafts: readonly IdeaCraftView[], opened: readonly string[]): IdeaCraftView[] {
  const place = (slug: string) => (opened.includes(slug) ? opened.indexOf(slug) : opened.length);
  return [...crafts].sort((one, other) => place(one.slug) - place(other.slug));
}

export function ideaView(idea: ScienceIdea, read: ScienceFacts, known: ReadonlyMap<string, ScienceCraft>, titles: ReadonlyMap<string, string> = new Map()): IdeaView | null {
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
  const lede = wordedLede(idea, sentences) ?? sentences.get(idea.lede) ?? found[0].cells[states.get(found[0].slug)!]![0];
  const opened = idea.changes.flatMap((change) => change.lanes.map((lane) => lane.craft));
  const crafts = openedFirst(comparedCells(found, lede), opened);
  const changes = changeViews(idea.changes, crafts, sentences);
  if (changes.length === 0) return null;
  const strip = idea.strip ? stripView(idea.strip, crafts, sentences) : null;
  const depth = idea.depth ? depthView(idea.depth, { sentences, crafts: [...known.values()], titles }) : null;
  const cited = citedSourceIdsOf([
    lede,
    ...(depth ? depthSentences(depth) : []),
    ...crafts.flatMap((craft) => ROWS.flatMap((row) => craft.cells[row] ?? [])),
    ...changes.flatMap((change) => change.lanes.flatMap((lane) => lane.states.flatMap((state) => stateClaims(state).flatMap((claim) => sentences.get(claim) ?? [])))),
    ...(strip?.rows.flatMap((row) => row.entries.map((entry) => entry.sentence)) ?? [])
  ]);
  return {
    slug: idea.slug,
    title: idea.title,
    lede,
    changes,
    strip,
    crafts,
    depth,
    sources: read.sources.filter((source) => cited.has(source.id))
  };
}

export function ideaCard(view: IdeaView, question: string): IdeaCard {
  const lane = view.changes[0].lanes[0];
  const cited = citedSourceIdsOf([view.lede]);
  for (const { sourceId } of coverCitations(lane)) cited.add(sourceId);
  return {
    slug: view.slug,
    title: view.title,
    question,
    lede: view.lede,
    lane,
    crafts: view.crafts.map(({ slug, name }) => ({ slug, name })),
    sources: view.sources.filter((source) => cited.has(source.id))
  };
}

export type CraftIdeas = ScienceCraft & { ideas: { slug: string; title: string }[] };

export function ideasByCraft(cards: readonly IdeaCard[]): CraftIdeas[] {
  const crafts = new Map(cards.flatMap((card) => card.crafts).map((craft) => [craft.slug, craft]));
  return [...crafts.values()]
    .map((craft) => ({ ...craft, ideas: cards.filter((card) => card.crafts.some((one) => one.slug === craft.slug)).map(({ slug, title }) => ({ slug, title })) }))
    .sort((one, other) => one.name.localeCompare(other.name, "en"));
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
