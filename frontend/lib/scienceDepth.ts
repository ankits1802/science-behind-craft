import type { ExplainerSentence } from "@/lib/explainerBlockBase";
import { sentenceMark } from "@/lib/answerEssay";
import type { ChangePicture } from "@/lib/scienceChange";
import type { SceneName } from "@/lib/scienceScenes";

export type CitedLine = { text?: string; claims: readonly string[] };
export type NamedLine = CitedLine & { name: string };
export type CraftLine = NamedLine & { craft: string };
export type GeneralLine = NamedLine & { general: string };
export type RowLine = CraftLine | GeneralLine;
export type FigurePanel = NamedLine & { scene: SceneName };
export type SceneKey = { swatch: string; label: string };
export type DepthFigure = { title: string; note: string; keys: readonly SceneKey[]; panels: readonly FigurePanel[] };
export type DepthPlate = CitedLine & { picture: ChangePicture };
export type Disagreement = { question: string; readings: readonly CitedLine[] };
export type RelatedIdea = { slug: string; why: string };

export type IdeaDepth = {
  happening: { title: string; paragraphs: readonly (readonly CitedLine[])[]; figure: DepthFigure };
  steps: { title: string; crafts: readonly { craft: string; steps: readonly NamedLine[] }[]; plates?: readonly DepthPlate[] };
  controls: { title: string; rows: readonly RowLine[] };
  faults: { title: string; rows: readonly RowLine[] };
  found: { title: string; lines: readonly CitedLine[] };
  differ?: { title: string; questions: readonly Disagreement[] };
  unknown?: { title: string; lines: readonly CitedLine[] };
  related: readonly RelatedIdea[];
};

type Held = { sentence: ExplainerSentence };
export type NamedView = Held & { name: string };
export type RowView = NamedView & { about: string; craft: string | null };
export type PanelView = NamedView & { scene: SceneName };
export type DepthView = {
  happening: { title: string; paragraphs: ExplainerSentence[][]; figure: Omit<DepthFigure, "panels"> & { panels: PanelView[] } };
  steps: { title: string; crafts: { slug: string; name: string; steps: NamedView[] }[]; plates: (Held & { picture: ChangePicture })[] };
  controls: { title: string; rows: RowView[] };
  faults: { title: string; rows: RowView[] };
  found: { title: string; lines: ExplainerSentence[] };
  differ: { title: string; questions: { question: string; readings: ExplainerSentence[] }[] };
  unknown: { title: string; lines: ExplainerSentence[] };
  related: (RelatedIdea & { title: string })[];
};

export const said = (text: string, ...claims: string[]): CitedLine => ({ text, claims });
export const named = (name: string, text: string, ...claims: string[]): NamedLine => ({ name, text, claims });
export const ofCraft = (craft: string, name: string, text: string, ...claims: string[]): CraftLine => ({ craft, name, text, claims });
export const inGeneral = (general: string, name: string, text: string, ...claims: string[]): GeneralLine => ({ general, name, text, claims });
export const panel = (scene: SceneName, name: string, text: string, ...claims: string[]): FigurePanel => ({ scene, name, text, claims });

export function depthLines(depth: IdeaDepth): CitedLine[] {
  const { happening, steps, controls, faults, found, differ, unknown } = depth;
  return [
    ...happening.figure.panels,
    ...happening.paragraphs.flat(),
    ...steps.crafts.flatMap((craft) => craft.steps),
    ...(steps.plates ?? []),
    ...controls.rows,
    ...faults.rows,
    ...found.lines,
    ...(differ?.questions.flatMap((one) => one.readings) ?? []),
    ...(unknown?.lines ?? [])
  ];
}

export function craftLines({ steps, controls, faults }: IdeaDepth): { craft: string; claims: readonly string[] }[] {
  const stepped = steps.crafts.flatMap(({ craft, steps: listed }) => listed.map(({ claims }) => ({ craft, claims })));
  return [...stepped, ...[...controls.rows, ...faults.rows].flatMap((row) => ("craft" in row ? [{ craft: row.craft, claims: row.claims }] : []))];
}

type Reader = (line: CitedLine) => ExplainerSentence[];

function lineReader(sentences: ReadonlyMap<string, ExplainerSentence>): Reader {
  let at = 0;
  return ({ text, claims }) => {
    const held = claims.flatMap((claim) => sentences.get(claim) ?? []);
    if (claims.length === 0 || held.length < claims.length) return [];
    const weakest = held.find((sentence) => sentenceMark(sentence)) ?? held[0];
    const id = `depth.${(at += 1)}`;
    return [text ? { ...weakest, id, text, terms: [], translated: false, citations: held.flatMap((sentence) => sentence.citations) } : { ...held[0], id }];
  };
}

export type DepthContext = { sentences: ReadonlyMap<string, ExplainerSentence>; crafts: readonly { slug: string; name: string }[]; titles: ReadonlyMap<string, string> };

export function depthView(depth: IdeaDepth, { sentences, crafts, titles }: DepthContext): DepthView {
  const read = lineReader(sentences);
  const nameOf = new Map(crafts.map((craft) => [craft.slug, craft.name]));
  const namedOf = (line: NamedLine): NamedView[] => read(line).map((sentence) => ({ name: line.name, sentence }));
  const rowsOf = (rows: readonly RowLine[]): RowView[] =>
    rows.flatMap((row) => {
      const craft = "craft" in row ? row.craft : null;
      const about = "craft" in row ? nameOf.get(row.craft) : row.general;
      return about ? namedOf(row).map((line) => ({ ...line, about, craft })) : [];
    });
  const { happening, steps, controls, faults, found, differ, unknown, related } = depth;
  return {
    happening: {
      title: happening.title,
      figure: { ...happening.figure, panels: happening.figure.panels.flatMap((one) => namedOf(one).map((line) => ({ ...line, scene: one.scene }))) },
      paragraphs: happening.paragraphs.map((lines) => lines.flatMap(read)).filter((lines) => lines.length > 0)
    },
    steps: {
      title: steps.title,
      crafts: steps.crafts.flatMap(({ craft, steps: listed }) => {
        const held = nameOf.has(craft) ? listed.flatMap(namedOf) : [];
        return held.length > 0 ? [{ slug: craft, name: nameOf.get(craft)!, steps: held }] : [];
      }),
      plates: (steps.plates ?? []).flatMap((plate) => read(plate).map((sentence) => ({ picture: plate.picture, sentence })))
    },
    controls: { title: controls.title, rows: rowsOf(controls.rows) },
    faults: { title: faults.title, rows: rowsOf(faults.rows) },
    found: { title: found.title, lines: found.lines.flatMap(read) },
    differ: {
      title: differ?.title ?? "",
      questions: (differ?.questions ?? []).flatMap(({ question, readings }) => {
        const held = readings.flatMap(read);
        return held.length > 1 ? [{ question, readings: held }] : [];
      })
    },
    unknown: { title: unknown?.title ?? "", lines: (unknown?.lines ?? []).flatMap(read) },
    related: related.flatMap((idea) => (titles.has(idea.slug) ? [{ ...idea, title: titles.get(idea.slug)! }] : []))
  };
}

export function depthSentences(view: DepthView): ExplainerSentence[] {
  const { happening, steps, controls, faults, found, differ, unknown } = view;
  const held: Held[] = [...happening.figure.panels, ...steps.crafts.flatMap((craft) => craft.steps), ...steps.plates, ...controls.rows, ...faults.rows];
  return [...held.map((line) => line.sentence), ...happening.paragraphs.flat(), ...found.lines, ...differ.questions.flatMap((one) => one.readings), ...unknown.lines];
}

export function factBatches(ids: readonly string[], size: number): string[][] {
  return Array.from({ length: Math.ceil(ids.length / size) }, (_, at) => ids.slice(at * size, (at + 1) * size));
}
