import { readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";

import { MAKING_SCENES } from "@/components/making/scenes";
import { bareSurface, beatSurfaces, makingView, NO_COLOUR, UNNUMBERED_STAGE, type BeatView, type MakingScript, type MakingView } from "@/lib/making";
import { AJRAKH_FACTS, AJRAKH_STAGES, KUTCH_AJRAKH_MAKING } from "@/lib/makingAjrakh";
import { placedMarks, shownMarks } from "@/lib/makingAjrakhFibre";
import { stageAfters } from "@/lib/makingRecord";
import { madeParams, madePath, makingScript } from "@/lib/makingScripts";

import { CRAFT_PAGE_GOLDEN, curatedPage } from "./craftPageFixture";

const ROOT = join(__dirname, "..", "..");
const json = (path: string): unknown => JSON.parse(readFileSync(path, "utf8"));
const afters = () => stageAfters(json(CRAFT_PAGE_GOLDEN));
const ajrakh = (): MakingView => makingView(curatedPage(), KUTCH_AJRAKH_MAKING, afters());

function beat(view: MakingView, id: string): BeatView {
  const found = view.beats.find((entry) => entry.id === id);
  if (!found) throw new Error(`no beat ${id}`);
  return found;
}

test("the page tells the cloth's stages in the recorded order, each once, the vat as two steps", () => {
  expect(ajrakh().beats.map((entry) => entry.label)).toEqual([
    "Finished",
    "Bare cotton",
    "1 Scouring",
    "2 Myrobalan",
    "3 Outline resist",
    "4 Drying",
    "5 Iron black",
    "6 Alum mordant",
    "7 Clay resist",
    "8 In the vat",
    "8 In the air",
    "9 Washing",
    "10 Red dyeing",
    "11 Second round",
    "Sun bleaching",
    "Final wash"
  ]);
  expect(beat(ajrakh(), "sun-bleaching").kicker).toBe(UNNUMBERED_STAGE);
  expect(beat(ajrakh(), "outline").localName).toBe("rekh, khariyanu");
});

test("a stage that is not the cloth's stands beside it, so no recorded stage is dropped", () => {
  const view = ajrakh();
  expect(view.aside.map((stage) => stage.name)).toEqual(["Block carving"]);
  expect(view.aside[0].said).toHaveLength(3);
  const shown = new Set([
    ...view.beats.flatMap((entry) => [...entry.said, ...entry.inside, ...entry.differs.flatMap((note) => note.readings)].map((fact) => fact.id)),
    ...view.aside.flatMap((stage) => stage.said.map((fact) => fact.id))
  ]);
  const stages = curatedPage().process.stages.flatMap((stage) => stage.claimIds);
  expect(stages.filter((id) => !shown.has(id))).toEqual([]);
});

test("every sentence and every colour shown carries a citation to a source in the list", () => {
  const view = ajrakh();
  const listed = new Set(view.sources.map((source) => source.id));
  const cited = view.beats.flatMap((entry) => [...entry.timing, ...entry.said, ...entry.inside, ...entry.colours, ...(entry.after ? [entry.after] : [])]);
  expect(cited.filter((fact) => fact.citations.length === 0)).toEqual([]);
  expect(cited.flatMap((fact) => fact.citations).filter((citation) => !listed.has(citation.sourceId))).toEqual([]);
  expect(view.numbers.map(([, number]) => number)).toEqual(view.sources.map((_, index) => index + 1));
});

test("every fact the scene names is one the craft's page holds", () => {
  const held = new Set(curatedPage().claims.map((claim) => claim.id));
  expect(Object.entries(AJRAKH_FACTS).filter(([, id]) => !held.has(id))).toEqual([]);
  const stages = new Set(curatedPage().process.stages.map((stage) => stage.id));
  expect(Object.entries(AJRAKH_STAGES).filter(([, id]) => !stages.has(id))).toEqual([]);
});

type Material = { token: string; craft: string; claims: string[] };
type Dossier = { claims: { id: string; text: string }[] };

test("each colour a stage paints is the specimen recorded for its fact, but two whose fact states the colour and whose record names another fact", () => {
  const { materials } = json(join(ROOT, "tools", "design", "materials.json")) as { materials: Material[] };
  const dossier = json(join(ROOT, "backend", "app", "data", "curation", "Kutch-Ajrakh.json")) as Dossier;
  const texts = new Map(curatedPage().claims.map((claim) => [claim.id, claim.text]));
  const number = (id: string) => dossier.claims.find((claim) => claim.text === texts.get(id))?.id ?? id;
  const recorded = new Set(materials.filter((entry) => entry.craft === "Kutch-Ajrakh").flatMap((entry) => entry.claims.map((claim) => `${entry.token} ${claim}`)));
  const painted = KUTCH_AJRAKH_MAKING.beats.filter((entry) => entry.stage).flatMap((entry) => entry.paints.map((paint) => `${paint.token} ${number(paint.claim)}`));
  expect(painted.filter((pair) => !recorded.has(pair))).toEqual(["dye-indigo C086", "dye-cloth C098"]);
});

test("the same cloth changes only where a stage's facts say so", () => {
  const view = ajrakh();
  const ground = view.beats.map((entry) => entry.surface.ground.token);
  expect(ground).toEqual(["dye-indigo-deep", "making-bare", "dye-cloth", "dye-harda", "dye-harda", "dye-harda", "dye-harda", "dye-harda", "dye-harda", "dye-leuco", "dye-indigo", "dye-indigo", "dye-indigo", "dye-indigo-deep", "dye-indigo-deep", "dye-indigo-deep"]);
  for (const id of ["drying", "washing", "final-wash"]) {
    const index = view.beats.findIndex((entry) => entry.id === id);
    expect(view.beats[index].surface).toEqual(view.beats[index - 1].surface);
    expect(view.beats[index].colourNote).toBe(NO_COLOUR);
  }
  expect(beat(view, "alum").surface.red).toEqual({ token: "dye-harda", raised: true });
  expect(view.beats[0].surface).toEqual(view.beats.at(-1)?.surface);
});

test("a colour whose fact leaves the page leaves the drawing too", () => {
  const without = (body: ReturnType<typeof curatedPage>) => {
    body.claims = body.claims.filter((claim) => claim.id !== AJRAKH_FACTS.yellowTinge);
    return body;
  };
  const view = makingView(without(curatedPage()), KUTCH_AJRAKH_MAKING);
  expect(beat(view, "myrobalan").surface.ground.token).toBe("dye-cloth");
  expect(beat(view, "myrobalan").colours).toEqual([]);
  expect(beat(view, "myrobalan").colourNote).toBe(NO_COLOUR);
});

test("disagreeing sources stay beside the stage they are about", () => {
  const about = beat(ajrakh(), "red").differs.map((note) => note.about);
  expect(about).toContain("Whether the first red dyeing comes before or after the gach resists and indigo dyeing");
  expect(beat(ajrakh(), "indigo-vat").differs).toEqual([]);
  expect(beat(ajrakh(), "indigo-air").differs.map((note) => note.about)).toEqual(["How long a natural indigo vat ferments"]);
});

test("a stage's stored colour line is read from the served page, and a page without one still draws", () => {
  expect(beat(ajrakh(), "scouring").after?.text).toBe("Bright white and soft");
  expect(beat(ajrakh(), "indigo-vat").after).toBeNull();
  expect(beat(ajrakh(), "indigo-air").after?.text).toBe("Rich blue, built up by immersions in the vat");
  expect(stageAfters({})).toEqual({});
  expect(stageAfters({ chapters: [{ items: [{ block: { kind: "process_ladder" } }] }] })).toEqual({});
});

test("a second craft needs only its script: the engine draws no cloth of its own", () => {
  const [first] = curatedPage().process.stages;
  const script: MakingScript = {
    slug: "A-Stone",
    title: "A stone",
    intro: "A stone.",
    parts: ["body"],
    beats: [
      { id: "end", label: "End", stage: null, start: "finished", move: "still", paints: [], said: [AJRAKH_FACTS.fourColours], inside: [], inner: null },
      { id: "raw", label: "Raw", stage: null, start: "bare", move: "still", paints: [], said: [AJRAKH_FACTS.fourColours], inside: [], inner: null },
      { id: "cut", label: "Cut", stage: first.id, move: "fall", paints: [{ parts: ["body"], token: "dye-cloth", name: "Cut", claim: AJRAKH_FACTS.brightWhite }], said: [], inside: [], inner: null }
    ]
  };
  const view = makingView(curatedPage(), script);
  expect(view.beats.map((entry) => entry.surface.body.token)).toEqual(["dye-cloth", "making-bare", "dye-cloth"]);
  expect(view.aside).toHaveLength(curatedPage().process.stages.length - 1);
  expect(beatSurfaces(script, () => [], () => true)[2]).toEqual(bareSurface(["body"]));
});

test("only a craft with a script and a scene has the page, in either letter case", () => {
  expect(makingScript("kutch-ajrakh")?.slug).toBe("Kutch-Ajrakh");
  expect(makingScript("Bastar-Dhokra")).toBeNull();
  expect(Object.keys(MAKING_SCENES)).toEqual(["Kutch-Ajrakh"]);
  expect(madeParams([{ slug: "Bastar-Dhokra" }, { slug: "Kutch-Ajrakh" }])).toEqual([{ slug: "Kutch-Ajrakh" }]);
  expect(madePath("/crafts/Kutch-Ajrakh")).toBe("/crafts/Kutch-Ajrakh/made");
});

test("the fibre keeps every mark in the page and shows only the ones a stage names", () => {
  const before = placedMarks({ tannin: "in" });
  const after = placedMarks({ tannin: "in", alum: "joined" });
  expect(after.map((mark) => mark.key)).toEqual(before.map((mark) => mark.key));
  expect(new Set(after.filter((mark) => mark.shown).map((mark) => mark.mark))).toEqual(new Set(["tannin", "alum"]));
  expect(shownMarks({ clay: "over", tannin: "in", unknown: "in" })).toEqual(["tannin", "clay"]);
});
