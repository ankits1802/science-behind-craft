import type { LandingContent, LandingSentence } from "@/components/landing/landingContent";
import type { FilmMoment } from "@/components/landing/moments/resolveMoment";
import { clusterEntries, clusterLabel, entryByline, entryRights } from "@/lib/citationCluster";
import type { BeatView, MakingView } from "@/lib/making";
import type { Citation, SourceRef } from "@/lib/types";

export const EXHIBIT_VERSION = 2;
export const EXHIBIT_ALL = "all";
export const CHUNK_SENTENCES = 2;
export const CHUNK_CHARACTERS = 240;
export const SHORTEST_HOLD_MS = 12_000;
const HOLD_LEAD_MS = 4_000;
const HOLD_WORD_MS = 450;

export type Marked = { id: string; text: string; mark: string; numbers: number[] };
export type ExhibitColour = Marked & { token: string };
export type SceneKind = "vat" | "film" | "made";
export type ExhibitScene = {
  id: string;
  kind: SceneKind;
  title: string;
  sentences: Marked[];
  colours: ExhibitColour[];
  differs: boolean;
  holdMs: number;
  step: number | null;
  beat: number;
};
export type ExhibitSource = { number: number; title: string; byline: string; rights: string };
export type DrawingBeat = Pick<BeatView, "id" | "label" | "state" | "move" | "inner">;
export type ExhibitLink = { address: string; path: string; side: number };
export type ExhibitCraft = {
  slug: string;
  name: string;
  link: ExhibitLink;
  sources: ExhibitSource[];
  film: FilmMoment | null;
  made: { beats: DrawingBeat[]; caption: string } | null;
  scenes: ExhibitScene[];
};
export type ExhibitShow = { version: typeof EXHIBIT_VERSION; offline: boolean; crafts: ExhibitCraft[] };

export type ExhibitParts = {
  slug: string;
  name: string;
  link: ExhibitLink;
  vat: LandingContent | null;
  film: FilmMoment | null;
  made: MakingView | null;
  caption: string;
};

type Stated = { id: string; text: string; citations: readonly Citation[] };
type Marker = (statement: Stated) => Marked;

function sourceBook(parts: ExhibitParts): { mark: Marker; listed: () => ExhibitSource[] } {
  const held = new Map<string, SourceRef>([...(parts.vat?.sources ?? []), ...(parts.film?.sources ?? []), ...(parts.made?.sources ?? [])].map((source) => [source.id, source]));
  const numbers = new Map<string, number>();
  const mark: Marker = ({ id, text, citations }) => {
    for (const { sourceId } of citations) if (held.has(sourceId) && !numbers.has(sourceId)) numbers.set(sourceId, numbers.size + 1);
    const entries = clusterEntries(citations.filter((citation) => held.has(citation.sourceId)), numbers, held);
    return { id, text, mark: clusterLabel(entries), numbers: entries.flatMap((entry) => entry.number ?? []) };
  };
  const listed = () =>
    [...numbers].map(([id, number]) => {
      const source = held.get(id) as SourceRef;
      return { number, title: source.title, byline: entryByline(source), rights: entryRights(source) };
    });
  return { mark, listed };
}

export function holdMs(statements: readonly { text: string }[]): number {
  const words = statements.reduce((sum, { text }) => sum + text.split(/\s+/).filter(Boolean).length, 0);
  return Math.max(SHORTEST_HOLD_MS, HOLD_LEAD_MS + words * HOLD_WORD_MS);
}

export function chunked<T extends { text: string }>(statements: readonly T[]): T[][] {
  return statements.reduce<T[][]>((chunks, statement) => {
    const last = chunks.at(-1);
    const length = last?.reduce((sum, { text }) => sum + text.length, statement.text.length) ?? Infinity;
    if (last && last.length < CHUNK_SENTENCES && length <= CHUNK_CHARACTERS) last.push(statement);
    else chunks.push([statement]);
    return chunks;
  }, []);
}

type Draft = Omit<ExhibitScene, "holdMs" | "colours" | "differs" | "step" | "beat"> & Partial<Pick<ExhibitScene, "colours" | "differs" | "step" | "beat">>;

function scene(draft: Draft): ExhibitScene {
  const { colours = [], differs = false, step = null, beat = 0, ...rest } = draft;
  return { ...rest, colours, differs, step, beat, holdMs: holdMs([...rest.sentences, ...colours]) };
}

function vatScenes(content: LandingContent | null, mark: Marker): ExhibitScene[] {
  const vat: LandingSentence | null = content?.vat ?? null;
  return vat ? [scene({ id: "vat", kind: "vat", title: "Out of the vat", sentences: [mark(vat)] })] : [];
}

function filmScenes(film: FilmMoment | null, mark: Marker): ExhibitScene[] {
  if (!film) return [];
  const sentence = (id: string) => film.sentences.filter((entry) => entry.id === id).map(mark);
  if (film.sentences.length === 1) return [scene({ id: "film", kind: "film", title: film.steps.map((step) => step.label).join(" · "), sentences: film.sentences.map(mark) })];
  return film.steps.map((step, index) => scene({ id: `film-${index}`, kind: "film", title: step.label, sentences: sentence(step.sentenceId), step: index }));
}

function beatStatements(beat: BeatView): Stated[] {
  const timing = beat.timing.map((fact) => ({ ...fact, text: `Time: ${fact.text}` }));
  return [...beat.said, ...timing, ...beat.inside, ...(beat.after ? [beat.after] : []), ...beat.colourSaid];
}

type Beat = { beat: BeatView; index: number; statements: Stated[] };

function isBlank({ state, inner }: BeatView): boolean {
  return inner === null && new Set(Object.values(state.surface).map((part) => part.token)).size < 2;
}

function foldedBeats(beats: readonly BeatView[]): Beat[][] {
  return beats.reduce<Beat[][]>((runs, beat, index) => {
    const held = { beat, index, statements: beatStatements(beat) };
    const last = runs.at(-1);
    if (last && isBlank(beat) && isBlank(last[0].beat)) last.push(held);
    else runs.push([held]);
    return runs;
  }, []);
}

function beatScenes(run: readonly Beat[], mark: Marker): ExhibitScene[] {
  const [{ beat, index }] = run;
  const folded = run.length > 1;
  const chunks = folded ? [run.flatMap((held) => held.statements.slice(0, 1)).slice(0, CHUNK_SENTENCES)] : chunked(run[0].statements);
  const title = folded ? [...new Set(run.map((held) => held.beat.heading))].join(" · ") : beat.heading;
  return chunks.map((statements, part) => {
    const sentences = statements.map(mark);
    const colours = beat.colours.map((colour) => ({ ...mark({ id: colour.name, text: colour.name, citations: colour.citations }), token: colour.token }));
    return scene({ id: `${beat.id}-${part}`, kind: "made", title, sentences, colours, differs: beat.differs.length > 0, beat: index });
  });
}

export function exhibitCraft(parts: ExhibitParts): ExhibitCraft | null {
  const { slug, name, link, film, made, caption } = parts;
  const book = sourceBook(parts);
  const scenes = [...vatScenes(parts.vat, book.mark), ...filmScenes(film, book.mark), ...foldedBeats(made?.beats ?? []).flatMap((run) => beatScenes(run, book.mark))];
  if (scenes.length === 0) return null;
  const beats = made?.beats.map(({ id, label, state, move, inner }) => ({ id, label, state, move, inner }));
  return { slug, name, link, sources: book.listed(), film, made: beats?.length ? { beats, caption } : null, scenes };
}

export function sceneSources(craft: ExhibitCraft, shown: ExhibitScene): ExhibitSource[] {
  const cited = new Set([...shown.sentences, ...shown.colours].flatMap((entry) => entry.numbers));
  return craft.sources.filter((source) => cited.has(source.number));
}

export type Played = { craft: ExhibitCraft; scene: ExhibitScene };

export function showScenes(show: ExhibitShow): Played[] {
  const all = show.crafts.flatMap((craft) => craft.scenes.map((entry) => ({ craft, scene: entry })));
  const opening = all.filter(({ scene }) => scene.kind === "vat");
  const drawn = all.filter(({ scene }) => scene.kind === "made");
  const films = show.crafts.map((craft) => all.filter((played) => played.craft === craft && played.scene.kind === "film")).filter((film) => film.length > 0);
  if (films.length === 0) return all;
  const share = Math.ceil(drawn.length / films.length);
  return [...opening, ...films.flatMap((film, index) => [...film, ...drawn.slice(index * share, (index + 1) * share)])];
}

export const sceneKey = ({ craft, scene: shown }: Played): string => `${craft.slug}/${shown.id}`;

const SHORTEST_PART = 70;
const CLAUSE_END = /[,;:.!?]$/;
const CLAUSE_START = /^(which|while|where|whereas|because|but)$/;

function halvedText<T extends Marked>(entry: T): T[] | null {
  const words = entry.text.split(" ");
  const headLength = (count: number): number => words.slice(0, count).join(" ").length;
  const roomy = words.map((_, count) => count).filter((count) => headLength(count) >= SHORTEST_PART && entry.text.length - headLength(count) > SHORTEST_PART);
  const clauses = roomy.filter((count) => CLAUSE_END.test(words[count - 1]) || CLAUSE_START.test(words[count]));
  const offCentre = (count: number): number => Math.abs(headLength(count) - entry.text.length / 2);
  const [at] = (clauses.length > 0 ? clauses : roomy).sort((left, right) => offCentre(left) - offCentre(right));
  if (at === undefined) return null;
  return [
    { ...entry, id: `${entry.id}~1`, text: `${words.slice(0, at).join(" ")} …` },
    { ...entry, id: `${entry.id}~2`, text: `… ${words.slice(at).join(" ")}` }
  ];
}

type Entries = Pick<ExhibitScene, "sentences" | "colours">;

function halves({ sentences, colours }: Entries): Entries[] | null {
  const count = sentences.length + colours.length;
  if (count > 1) {
    const half = Math.ceil(count / 2);
    const spare = Math.max(0, half - sentences.length);
    return [
      { sentences: sentences.slice(0, half), colours: colours.slice(0, spare) },
      { sentences: sentences.slice(half), colours: colours.slice(spare) }
    ];
  }
  if (sentences.length === 1) return halvedText(sentences[0])?.map((entry) => ({ sentences: [entry], colours: [] })) ?? null;
  return colours.length === 1 ? (halvedText(colours[0])?.map((entry) => ({ sentences: [], colours: [entry] })) ?? null) : null;
}

export function fittedScenes(scenes: readonly Played[], split: ReadonlySet<string>): Played[] {
  return scenes.flatMap((played) => {
    const parts = split.has(sceneKey(played)) ? halves(played.scene) : null;
    if (!parts) return [played];
    const shown = parts.map((part, index) => ({
      craft: played.craft,
      scene: { ...played.scene, ...part, id: `${played.scene.id}~${index + 1}`, differs: played.scene.differs && index === parts.length - 1, holdMs: holdMs([...part.sentences, ...part.colours]) }
    }));
    return fittedScenes(shown, split);
  });
}

export function receivedShow(body: unknown): ExhibitShow | null {
  if (typeof body !== "object" || body === null) return null;
  const { version, offline, crafts } = body as Partial<ExhibitShow>;
  return version === EXHIBIT_VERSION && Array.isArray(crafts) ? { version, offline: offline !== false, crafts } : null;
}

export function minutesOf(scenes: readonly ExhibitScene[]): number {
  return Math.max(1, Math.round(scenes.reduce((sum, entry) => sum + entry.holdMs, 0) / 60_000));
}
