import { readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";

import { FIBRE, FIBRE_LABELS, placedMarks, shownMarks } from "@/components/making/ajrakh/fibre";
import { lensPose } from "@/components/making/ajrakh/fibreMotion";
import { AJRAKH_FACTS, AJRAKH_STAGES, KUTCH_AJRAKH_MAKING } from "@/components/making/ajrakh/script";
import { MAKING_SCENES } from "@/components/making/scenes";
import { drawnScript, madeParams, madePath, MAKING_SCRIPTS, makingScript } from "@/components/making/scripts";
import { bareSurface, beatSurfaces, makingView, NO_COLOUR, UNNUMBERED_STAGE, type BeatView, type MakingScript, type MakingView } from "@/lib/making";
import { stageAfters } from "@/lib/makingRecord";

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
  const ground = view.beats.map((entry) => entry.state.surface.ground.token);
  expect(ground).toEqual(["dye-indigo-second", "dye-cotton-bare", "dye-cloth", "dye-harda", "dye-harda", "dye-harda", "dye-harda", "dye-harda", "dye-harda", "dye-leuco", "dye-indigo", "dye-indigo", "dye-indigo", "dye-indigo-second", "dye-indigo-second", "dye-indigo-second"]);
  for (const id of ["drying", "washing", "final-wash"]) {
    const index = view.beats.findIndex((entry) => entry.id === id);
    expect(view.beats[index].state).toEqual(view.beats[index - 1].state);
    expect(view.beats[index].colourNote).toBe(NO_COLOUR);
  }
  expect(beat(view, "alum").state.surface.red).toEqual({ token: "dye-harda", raised: true });
  expect(view.beats[0].state).toEqual(view.beats.at(-1)?.state);
});

test("a colour whose fact leaves the page leaves the drawing too", () => {
  const without = (body: ReturnType<typeof curatedPage>) => {
    body.claims = body.claims.filter((claim) => claim.id !== AJRAKH_FACTS.yellowTinge);
    return body;
  };
  const view = makingView(without(curatedPage()), KUTCH_AJRAKH_MAKING);
  expect(beat(view, "myrobalan").state.surface.ground.token).toBe("dye-cloth");
  expect(beat(view, "myrobalan").colours).toEqual([]);
  expect(beat(view, "myrobalan").colourNote).toBe(NO_COLOUR);
});

test("disagreeing sources stay beside the stage they are about", () => {
  const about = beat(ajrakh(), "red").differs.map((note) => note.about);
  expect(about).toContain("Whether the first red dyeing comes before or after the gach resists and indigo dyeing");
  expect(about).toContain("Whether synthetic alizarin is chemically the same as natural madder");
  expect(beat(ajrakh(), "indigo-vat").differs).toEqual([]);
  expect(beat(ajrakh(), "indigo-air").differs.map((note) => note.about)).toEqual(["How long a natural indigo vat ferments"]);
});

test("the page's own count of stages carries the sources that count them otherwise, and no disagreement about the making is left out", () => {
  const view = ajrakh();
  expect(view.differs.map((note) => note.about)).toEqual(["How many stages the ajrakh process has"]);
  expect(view.differs[0].readings).toHaveLength(3);
  expect(view.intro).not.toContain("every stage");
  const listed = new Set(view.sources.map((source) => source.id));
  expect(view.differs.flatMap((note) => note.readings.flatMap((fact) => fact.citations)).filter((citation) => !listed.has(citation.sourceId))).toEqual([]);
  const shown = new Set([...view.differs, ...view.beats.flatMap((entry) => entry.differs)].map((note) => note.key));
  expect(curatedPage().sourcesDiffer.filter((row) => row.weight > 1 && !shown.has(row.key))).toEqual([]);
});

test("a stage's stored colour line is read from the served page, and a page without one still draws", () => {
  expect(beat(ajrakh(), "scouring").after?.text).toBe("Bright white and soft");
  expect(beat(ajrakh(), "indigo-vat").after).toBeNull();
  expect(beat(ajrakh(), "indigo-air").after?.text).toBe("Rich blue, built up by immersions in the vat");
  expect(stageAfters({})).toEqual({});
  expect(stageAfters({ chapters: [{ items: [{ block: { kind: "process_ladder" } }] }] })).toEqual({});
});

test("a second craft needs only its script: the engine passes its moves and forms on and draws no cloth of its own", () => {
  const [first] = curatedPage().process.stages;
  const script: MakingScript = {
    slug: "A-Stone",
    title: "A stone",
    intro: "A stone.",
    about: [],
    bare: "dye-lime",
    parts: ["body"],
    beats: [
      { id: "end", label: "End", stage: null, start: "finished", move: "still", form: "carved", paints: [], said: [AJRAKH_FACTS.fourColours], inside: [], inner: null },
      { id: "raw", label: "Raw", stage: null, start: "bare", move: "quarry", form: "rough", paints: [], said: [AJRAKH_FACTS.fourColours], inside: [], inner: null },
      { id: "cut", label: "Cut", stage: first.id, move: "chisel", form: "carved", paints: [{ parts: ["body"], token: "dye-cloth", name: "Cut", claim: AJRAKH_FACTS.brightWhite }], said: [], inside: [], inner: null }
    ]
  };
  const view = makingView(curatedPage(), script);
  expect(view.beats.map((entry) => entry.state.surface.body.token)).toEqual(["dye-cloth", "dye-lime", "dye-cloth"]);
  expect(view.beats.map((entry) => [entry.move, entry.state.form])).toEqual([["still", "carved"], ["quarry", "rough"], ["chisel", "carved"]]);
  expect(view.aside).toHaveLength(curatedPage().process.stages.length - 1);
  expect(beatSurfaces(script, () => [], () => true)[2]).toEqual(bareSurface(script));
});

test("only a craft with a script and a scene has the page, in either letter case", () => {
  expect(makingScript("kutch-ajrakh")?.slug).toBe("Kutch-Ajrakh");
  expect(makingScript("Bastar-Dhokra")).toBeNull();
  expect(madeParams([{ slug: "Bastar-Dhokra" }, { slug: "Kutch-Ajrakh" }])).toEqual([{ slug: "Kutch-Ajrakh" }]);
  expect(madePath("/crafts/Kutch-Ajrakh")).toBe("/crafts/Kutch-Ajrakh/made");
});

test("every script has a scene and every scene a script, and a script alone has no page", () => {
  expect(Object.keys(MAKING_SCRIPTS).sort()).toEqual(Object.keys(MAKING_SCENES).sort());
  expect(Object.entries(MAKING_SCRIPTS).filter(([key, script]) => script.slug !== key)).toEqual([]);
  const scripts = { "A-Stone": { ...KUTCH_AJRAKH_MAKING, slug: "A-Stone" } };
  expect(drawnScript("a-stone", scripts, {})).toBeNull();
  expect(drawnScript("a-stone", scripts, { "A-Stone": {} })?.slug).toBe("A-Stone");
});

const TANNIN = { tannin: "in" } as const;

test("the thread keeps every mark in the page and shows only the ones an act names", () => {
  const before = placedMarks([TANNIN], 0);
  const after = placedMarks([TANNIN, { ...TANNIN, alum: "joined" }], 1);
  expect(after.map((mark) => mark.key)).toEqual(before.map((mark) => mark.key));
  expect(new Set(after.filter((mark) => mark.shown === 1).map((mark) => mark.mark))).toEqual(new Set(["tannin", "alum"]));
  expect(after.filter((mark) => mark.shown > 0 && mark.shown < 1)).toEqual([]);
  expect(shownMarks({ clay: "over", tannin: "in", unknown: "in" })).toEqual(["tannin", "clay"]);
});

test("a substance comes from outside the thread to its own place, and leucoindigo turns to indigo where it lies", () => {
  const entering = placedMarks([{}, TANNIN], 0.3).find((mark) => mark.key === "tannin-0");
  const arrived = placedMarks([{}, TANNIN], 1).find((mark) => mark.key === "tannin-0");
  const reach = (mark?: { x: number; y: number }) => Math.hypot(((mark?.x ?? 0) - FIBRE.x) / FIBRE.across, ((mark?.y ?? 0) - FIBRE.y) / FIBRE.down);
  expect(reach(entering)).toBeGreaterThan(reach(arrived));
  const turning = placedMarks([{ leuco: "in" }, { indigo: "in" }], 0.5);
  const spot = (key: string) => turning.filter((mark) => mark.key === key).map(({ x, y }) => [x, y]);
  expect(spot("indigo-2")).toEqual(spot("leuco-2"));
  expect(turning.filter((mark) => mark.key === "indigo-7").map((mark) => mark.shown)).toEqual([0]);
});

test("the second round's leucoindigo carries its name on a dot that shows, and only while it shows", () => {
  const { acts } = beat(ajrakh(), "second-round").inner ?? { acts: [] };
  const again = FIBRE_LABELS.find((label) => label.key === "leuco-again");
  const shown = (at: number) => placedMarks(acts, at).find((mark) => mark.key === `leuco-${again?.copy}`)?.shown;
  expect([shown(0), shown(1), shown(acts.length - 1)]).toEqual([0, 1, 0]);
});

test("the window rests on a stage's finished thread, carries on in the same thread and closes before it shows another", () => {
  const inner = (id: string) => beat(ajrakh(), id).inner;
  const [vat, air, washing] = [inner("indigo-vat"), inner("indigo-air"), inner("washing")];
  expect(lensPose(vat, air, 0)).toEqual({ inner: vat, at: 1, open: 1 });
  expect(lensPose(vat, air, 0.01)).toEqual({ inner: vat, at: 1, open: 1 });
  expect(lensPose(vat, air, 0.5).open).toBe(1);
  expect(lensPose(air, washing, 0.13).open).toBe(0);
  expect(lensPose(air, washing, 0.99)).toEqual({ inner: washing, at: 0, open: 1 });
  expect(lensPose(null, air, 0.99)).toEqual({ inner: air, at: 2, open: 1 });
  expect(lensPose(washing, null, 0.5).open).toBe(0);
});

test("the second round quotes both sources' words, each with its source, and its blue is no lighter than the first dip", () => {
  const round = beat(ajrakh(), "second-round");
  expect(round.colourSaid).toHaveLength(1);
  const [{ text, citations }] = round.colourSaid;
  const words = Array.from(text.matchAll(/“([^”]+)”/g), (found) => found[1]);
  expect(words).toEqual(["brighter and more brilliant", "deeper"]);
  for (const word of words) expect(citations.some((citation) => citation.quote?.includes(word)), word).toBe(true);
  const { materials } = json(join(ROOT, "tools", "design", "materials.json")) as { materials: (Material & { oklch?: number[] })[] };
  const shade = (token: string) => materials.find((entry) => entry.token === token)?.oklch ?? [];
  expect(shade("dye-indigo-second")[0]).toBeLessThanOrEqual(shade("dye-indigo")[0]);
  expect(shade("dye-indigo-second")[1]).toBeGreaterThan(shade("dye-indigo")[1]);
  expect(shade("dye-madder-second")[0] - shade("dye-madder")[0]).toBeLessThanOrEqual(0.05);
  expect(shade("dye-madder-second")[1]).toBeGreaterThan(shade("dye-madder")[1]);
});
