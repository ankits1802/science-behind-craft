import type { CraftPage, PageClaim, PagePlate, PageSource } from "@/lib/craftPageContract";
import type { PageStage } from "@/lib/craftPageProcess";
import type { Citation } from "@/lib/types";

export const NO_COLOUR = "The sources give no colour for this stage, so the drawing keeps the colours the last one left.";
export const UNNUMBERED_STAGE = "Recorded without a stage number";

export type MakingPaint = { parts: readonly string[]; token: string; name: string; claim: string; raised?: boolean };
export type CitedWords = { text: string; claims: readonly string[] };
export type InnerMarks = Readonly<Record<string, string>>;
export type MakingInner = { place: string; part: string; acts: readonly InnerMarks[]; claims: readonly string[]; large?: boolean };
export type MakingBeat = {
  id: string;
  label: string;
  stage: string | null;
  start?: "finished" | "bare";
  kicker?: string;
  heading?: string;
  move: string;
  form?: string;
  paints: readonly MakingPaint[];
  raises?: readonly string[];
  lowers?: readonly string[];
  said: readonly string[];
  inside: readonly string[];
  inner: MakingInner | null;
  colourSaid?: readonly CitedWords[];
  colourNote?: string;
};
export type MakingScript = {
  slug: string;
  title: string;
  intro: string;
  about: readonly string[];
  bare: string;
  parts: readonly string[];
  beats: readonly MakingBeat[];
};

export type PartPaint = { token: string; raised: boolean };
export type MakingSurface = Readonly<Record<string, PartPaint>>;
export type MakingState = { surface: MakingSurface; form: string | null };
export type SaidFact = { id: string; text: string; citations: Citation[] };
export type StageAfters = Readonly<Record<string, { text: string; citations: Citation[] }>>;
export type ColourEntry = { token: string; name: string; citations: Citation[] };
export type DifferNote = { key: string; about: string; readings: SaidFact[] };
export type BeatView = {
  id: string;
  label: string;
  kicker: string | null;
  heading: string;
  localName: string | null;
  timing: SaidFact[];
  said: SaidFact[];
  inside: SaidFact[];
  after: SaidFact | null;
  colours: ColourEntry[];
  colourSaid: SaidFact[];
  colourNote: string | null;
  differs: DifferNote[];
  move: string;
  state: MakingState;
  inner: MakingInner | null;
};
export type AsideStage = { id: string; name: string; said: SaidFact[] };
export type MakingView = {
  slug: string;
  craftName: string;
  craftPath: string;
  title: string;
  intro: string;
  differs: DifferNote[];
  beats: BeatView[];
  aside: AsideStage[];
  picture: PagePlate | null;
  numbers: [string, number][];
  sources: PageSource[];
};

type Reading = { page: CraftPage; script: MakingScript; afters: StageAfters; claims: ReadonlyMap<string, PageClaim>; placed: ReadonlySet<string> };

function saidFact(claim: PageClaim): SaidFact {
  return { id: claim.id, text: claim.text, citations: claim.citations };
}

function saidFacts(claims: ReadonlyMap<string, PageClaim>, ids: readonly string[]): SaidFact[] {
  return ids.flatMap((id) => {
    const claim = claims.get(id);
    return claim ? [saidFact(claim)] : [];
  });
}

export function placedClaims(script: MakingScript): Set<string> {
  return new Set(script.beats.flatMap((beat) => [...beat.said, ...beat.inside]));
}

function lastBeatOf(script: MakingScript, stage: string): string | undefined {
  return script.beats.filter((beat) => beat.stage === stage).at(-1)?.id;
}

function firstBeatOf(script: MakingScript, stage: string): string | undefined {
  return script.beats.find((beat) => beat.stage === stage)?.id;
}

function ownFacts(beat: MakingBeat): string[] {
  return [...beat.said, ...beat.inside, ...beat.paints.map((paint) => paint.claim)];
}

function toldFacts(script: MakingScript, beat: MakingBeat): string[] {
  if (beat.stage === null) return ownFacts(beat);
  return script.beats.filter((entry) => entry.stage === beat.stage).flatMap(ownFacts);
}

function differsAbout(reading: Reading, facts: readonly string[], keys: readonly string[] = []): DifferNote[] {
  return reading.page.sourcesDiffer
    .filter((row) => keys.includes(row.key) || row.claimIds.some((id) => facts.includes(id)))
    .map((row) => ({ key: row.key, about: row.about, readings: saidFacts(reading.claims, row.claimIds) }))
    .filter((note) => note.readings.length > 1);
}

function differNotes(reading: Reading, beat: MakingBeat, stage: PageStage | null): DifferNote[] {
  if (stage && lastBeatOf(reading.script, stage.id) !== beat.id) return [];
  return differsAbout(reading, [...toldFacts(reading.script, beat), ...(stage?.claimIds ?? [])], stage?.differ);
}

function unplacedClaims(reading: Reading, beat: MakingBeat, stage: PageStage | null, shown: readonly DifferNote[]): string[] {
  if (!stage || lastBeatOf(reading.script, stage.id) !== beat.id) return [];
  const inNotes = new Set(shown.flatMap((note) => note.readings.map((fact) => fact.id)));
  return stage.claimIds.filter((id) => !reading.placed.has(id) && !inNotes.has(id));
}

function stageTiming(reading: Reading, beat: MakingBeat, stage: PageStage | null): SaidFact[] {
  if (!stage || firstBeatOf(reading.script, stage.id) !== beat.id) return [];
  return stage.timing.flatMap((timing) => {
    const claim = reading.claims.get(timing.claimId);
    return claim ? [{ id: `${stage.id}-${timing.kind}`, text: timing.text, citations: claim.citations }] : [];
  });
}

function stageAfter(reading: Reading, beat: MakingBeat, stage: PageStage | null): SaidFact | null {
  const after = stage ? reading.afters[stage.id] : undefined;
  if (!stage || !after || lastBeatOf(reading.script, stage.id) !== beat.id) return null;
  return { id: `${stage.id}-after`, text: after.text, citations: after.citations };
}

function beatKicker(beat: MakingBeat, stage: PageStage | null): string | null {
  if (!stage) return beat.kicker ?? null;
  return stage.order === null ? UNNUMBERED_STAGE : `Stage ${stage.order}`;
}

function statedPaints(reading: Reading, beat: MakingBeat): MakingPaint[] {
  return beat.paints.filter((paint) => reading.claims.has(paint.claim));
}

function colourEntries(reading: Reading, paints: readonly MakingPaint[]): ColourEntry[] {
  return paints.map((paint) => ({ token: paint.token, name: paint.name, citations: reading.claims.get(paint.claim)?.citations ?? [] }));
}

function citedWords(reading: Reading, beat: MakingBeat): SaidFact[] {
  return (beat.colourSaid ?? []).flatMap(({ text, claims }) => {
    const held = claims.flatMap((claim) => reading.claims.get(claim) ?? []);
    return held.length === claims.length ? [{ id: `${beat.id}-${claims.join("-")}`, text, citations: held.flatMap((claim) => claim.citations) }] : [];
  });
}

function beatView(reading: Reading, beat: MakingBeat, state: MakingState): BeatView | null {
  const stage = reading.page.process.stages.find((entry) => entry.id === beat.stage) ?? null;
  if (beat.stage && !stage) return null;
  const differs = differNotes(reading, beat, stage);
  const said = saidFacts(reading.claims, [...beat.said, ...unplacedClaims(reading, beat, stage, differs)]);
  if (said.length === 0) return null;
  const colours = colourEntries(reading, statedPaints(reading, beat));
  const after = stageAfter(reading, beat, stage);
  const heldInner = beat.inner && beat.inner.claims.every((id) => reading.claims.has(id)) ? beat.inner : null;
  return {
    id: beat.id,
    label: stage?.order ? `${stage.order} ${beat.label}` : beat.label,
    kicker: beatKicker(beat, stage),
    heading: beat.heading ?? stage?.name ?? beat.label,
    localName: stage?.localName ?? null,
    timing: stageTiming(reading, beat, stage),
    said,
    inside: saidFacts(reading.claims, beat.inside),
    after,
    colours,
    colourSaid: citedWords(reading, beat),
    colourNote: beat.colourNote ?? (colours.length === 0 && !after ? NO_COLOUR : null),
    differs,
    move: beat.move,
    state,
    inner: heldInner
  };
}

export function bareSurface({ parts, bare }: Pick<MakingScript, "parts" | "bare">): MakingSurface {
  return Object.fromEntries(parts.map((part) => [part, { token: bare, raised: false }]));
}

export function paintedSurface(before: MakingSurface, beat: MakingBeat, paints: readonly MakingPaint[]): MakingSurface {
  const next: Record<string, PartPaint> = { ...before };
  for (const paint of paints) for (const part of paint.parts) next[part] = { token: paint.token, raised: paint.raised ?? false };
  for (const part of beat.raises ?? []) next[part] = { ...next[part], raised: true };
  for (const part of beat.lowers ?? []) next[part] = { ...next[part], raised: false };
  return next;
}

export function beatSurfaces(script: MakingScript, stated: (beat: MakingBeat) => readonly MakingPaint[], shown: (beat: MakingBeat) => boolean): MakingSurface[] {
  let current = bareSurface(script);
  const surfaces = script.beats.map((beat) => {
    if (beat.start === "bare") current = bareSurface(script);
    else if (!beat.start && shown(beat)) current = paintedSurface(current, beat, stated(beat));
    return current;
  });
  return script.beats.map((beat, index) => (beat.start === "finished" ? current : surfaces[index]));
}

export function beatForms(script: MakingScript): (string | null)[] {
  let current: string | null = null;
  return script.beats.map((beat) => {
    current = beat.form ?? current;
    return current;
  });
}

function shownFacts(differs: readonly DifferNote[], beats: readonly BeatView[], aside: readonly AsideStage[]): Citation[] {
  const inBeats = beats.flatMap((beat) => [
    ...beat.timing.flatMap((fact) => fact.citations),
    ...beat.said.flatMap((fact) => fact.citations),
    ...beat.inside.flatMap((fact) => fact.citations),
    ...(beat.after?.citations ?? []),
    ...beat.colours.flatMap((entry) => entry.citations),
    ...beat.colourSaid.flatMap((fact) => fact.citations),
    ...beat.differs.flatMap((note) => note.readings.flatMap((fact) => fact.citations))
  ]);
  const inIntro = differs.flatMap((note) => note.readings.flatMap((fact) => fact.citations));
  return [...inIntro, ...inBeats, ...aside.flatMap((stage) => stage.said.flatMap((fact) => fact.citations))];
}

function numberedSources(page: CraftPage, citations: readonly Citation[]): Pick<MakingView, "numbers" | "sources"> {
  const held = new Map(page.sources.map((source) => [source.id, source]));
  const ids = [...new Set(citations.map((citation) => citation.sourceId))].filter((id) => held.has(id));
  return { numbers: ids.map((id, index) => [id, index + 1]), sources: ids.flatMap((id) => held.get(id) ?? []) };
}

function asideStages(reading: Reading): AsideStage[] {
  const told = new Set(reading.script.beats.map((beat) => beat.stage));
  return reading.page.process.stages
    .filter((stage) => !told.has(stage.id))
    .map((stage) => ({ id: stage.id, name: stage.name, said: saidFacts(reading.claims, stage.claimIds) }))
    .filter((stage) => stage.said.length > 0);
}

export function makingView(page: CraftPage, script: MakingScript, afters: StageAfters = {}): MakingView {
  const claims = new Map(page.claims.map((claim) => [claim.id, claim]));
  const reading: Reading = { page, script, afters, claims, placed: placedClaims(script) };
  const stages = new Set(page.process.stages.map((stage) => stage.id));
  const surfaces = beatSurfaces(script, (beat) => statedPaints(reading, beat), (beat) => beat.stage === null || stages.has(beat.stage));
  const forms = beatForms(script);
  const beats = script.beats.flatMap((beat, index) => beatView(reading, beat, { surface: surfaces[index], form: forms[index] }) ?? []);
  const aside = asideStages(reading);
  const differs = differsAbout(reading, script.about);
  return {
    slug: script.slug,
    craftName: page.craft.name,
    craftPath: page.craft.path,
    title: script.title,
    intro: script.intro,
    differs,
    beats,
    aside,
    picture: page.masthead.picture,
    ...numberedSources(page, shownFacts(differs, beats, aside))
  };
}
