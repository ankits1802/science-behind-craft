import { existsSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";

import { expect, test } from "@playwright/test";

import { isReadingRoute } from "@/lib/readingRoutes";
import {
  IDEA_CRAFTS_MIN,
  SCIENCE_FACTS_PATH,
  choiceStatus,
  chosenCrafts,
  comparedCells,
  ideaFactIds,
  ideaRows,
  ideaView,
  phoneCrafts,
  scienceFactsShape,
  settledIdeas,
  shownCrafts,
  stripView,
  toggledChoice,
  type ScienceCraft,
  type ScienceFacts
} from "@/lib/scienceView";
import { changeStatus, changeViews, restingStep, shownState } from "@/lib/scienceChange";
import { SCIENCE_IDEAS, type ScienceIdea } from "@/lib/scienceViewIdeas";
import { parseShape } from "@/lib/shape";

import { scienceFixture } from "./scienceSmokeApi";

const SCIENCE_FACTS_QUERY_MAX = 60;

const IDEA: ScienceIdea = {
  slug: "heat",
  title: "Heat",
  lede: "a2",
  changes: [
    {
      title: "Heat it",
      steps: ["Before", "After"],
      lanes: [
        { craft: "A", states: [{ step: 0, label: "Red", claim: "a1", words: "q" }, { step: 1, label: "Blue", claim: "a2", words: "q" }] },
        { craft: "D", states: [{ step: 1, label: "Black", claim: "d1", words: "q" }] }
      ]
    }
  ],
  crafts: [
    { slug: "A", states: "done", cells: { done: ["a1"], out: ["a2"] } },
    { slug: "B", states: "done", cells: { in: ["b1", "b2"], done: ["b3"] } },
    { slug: "C", states: "out", cells: { out: ["c1"], differs: ["c2"] } },
    { slug: "D", states: "done", cells: { done: ["d1"] } }
  ]
};

const KNOWN = new Map<string, ScienceCraft>(["A", "B", "C", "D"].map((slug) => [slug, { slug, name: `Craft ${slug}` }]));

function read(ids: readonly string[]): ScienceFacts {
  return {
    schemaVersion: 1,
    facts: ids.map((id) => ({
      claimId: id,
      sentence: { id: `fact.${id}`, text: `Text ${id}`, level: "PROVISIONAL", translated: false, terms: [], citations: [{ sourceId: `source-${id}`, quote: "q", locator: "l" }] }
    })),
    sources: ids.map((id) => ({ id: `source-${id}`, kind: "BOOK", title: id, authors: [], year: null, doi: null, url: null, publisher: null, licence: null, attribution: null }))
  } as unknown as ScienceFacts;
}

const ALL = ["a1", "a2", "b1", "b2", "b3", "c1", "c2", "d1"];
const without = (...gone: string[]) => read(ALL.filter((id) => !gone.includes(id)));
const slugsOf = (view: ReturnType<typeof ideaView>) => view?.crafts.map((craft) => craft.slug);

test("an idea shows its crafts in aligned rows and never repeats its opening sentence as a cell", () => {
  const view = ideaView(IDEA, read(ALL), KNOWN);
  expect(slugsOf(view)).toEqual(["A", "B", "C", "D"]);
  expect(view && ideaRows(view.crafts)).toEqual(["done", "differs"]);
  expect(view?.lede.text).toBe("Text a2");
  expect(view?.crafts[0].cells.out).toBeUndefined();
  expect(view?.crafts[1].cells.differs?.map((sentence) => sentence.text)).toEqual(["Text b1", "Text b2"]);
});

test("a row is drawn when half the crafts fill it, and a lone fact moves to what is particular", () => {
  const cell = (id: string) => [read([id]).facts[0].sentence];
  const craft = (slug: string, cells: Record<string, ReturnType<typeof cell>>) => ({ ...KNOWN.get(slug)!, cells });
  const crafts = [craft("A", { done: cell("a1"), in: cell("a3") }), craft("B", { done: cell("b1") }), craft("C", { out: cell("c1") }), craft("D", { out: cell("d1") })];
  const compared = comparedCells(crafts, read(["x"]).facts[0].sentence);
  expect(ideaRows(compared)).toEqual(["done", "out", "differs"]);
  expect(compared[0].cells.differs?.map((sentence) => sentence.text)).toEqual(["Text a3"]);
});

test("a withdrawn fact drops out by itself and takes its source with it", () => {
  const view = ideaView(IDEA, without("b2", "c2"), KNOWN);
  expect(view?.crafts[1].cells.differs?.map((sentence) => sentence.text)).toEqual(["Text b1"]);
  expect(view?.crafts[2].cells.differs?.map((sentence) => sentence.text)).toEqual(["Text c1"]);
  expect(view?.sources.map((source) => source.id)).toEqual(["source-a1", "source-a2", "source-b1", "source-b3", "source-c1", "source-d1"]);
});

test("a strip draws the crafts whose facts are still held, and nothing for one craft alone", () => {
  const span = (craft: string) => ({ craft, claim: `${craft.toLowerCase()}1`, quote: "q", label: "1 day", low: 1, high: 1 });
  const strip = { form: "range" as const, title: "Days", unit: "days", max: 4, lines: [span("A"), span("B")] };
  const crafts = ideaView(IDEA, read(ALL), KNOWN)!.crafts;
  const sentences = (ids: readonly string[]) => new Map(read(ids).facts.map((fact) => [fact.claimId, fact.sentence]));
  expect(stripView(strip, crafts, sentences(["a1", "b1"]))?.rows.map((row) => row.slug)).toEqual(["A", "B"]);
  expect(stripView(strip, crafts, sentences(["a1"]))).toBeNull();
});

test("a craft that loses the fact stating the idea leaves it, and its lane with it", () => {
  const view = ideaView(IDEA, without("d1"), KNOWN);
  expect(slugsOf(view)).toEqual(["A", "B", "C"]);
  expect(view?.changes[0].lanes.map((lane) => lane.slug)).toEqual(["A"]);
});

test("a withdrawn opening fact is replaced by a fact of the first craft", () => {
  expect(ideaView(IDEA, without("a2"), KNOWN)?.lede.text).toBe("Text a1");
});

test("an idea left with two crafts is not shown at all", () => {
  expect(IDEA_CRAFTS_MIN).toBe(3);
  expect(ideaView(IDEA, without("d1", "a1"), KNOWN)).toBeNull();
  expect(ideaView(IDEA, read([]), KNOWN)).toBeNull();
});

test("one idea that cannot be read is left out; none readable is a failure", () => {
  const view = ideaView(IDEA, read(ALL), KNOWN);
  const failed: PromiseRejectedResult = { status: "rejected", reason: new Error("down") };
  expect(settledIdeas([failed, { status: "fulfilled", value: view }, { status: "fulfilled", value: null }])).toEqual([view]);
  expect(() => settledIdeas([failed, failed])).toThrow("down");
  expect(settledIdeas([])).toEqual([]);
});

test("every listed idea states itself in three or more crafts, within one read", () => {
  const facts = scienceFixture().facts;
  expect(new Set(SCIENCE_IDEAS.map((idea) => idea.slug)).size).toBe(SCIENCE_IDEAS.length);
  for (const idea of SCIENCE_IDEAS) {
    const slugs = idea.crafts.map((craft) => craft.slug);
    expect(new Set(slugs).size, idea.slug).toBeGreaterThanOrEqual(3);
    for (const craft of idea.crafts) expect(craft.cells[craft.states]?.length, `${idea.slug} ${craft.slug}`).toBeGreaterThan(0);
    expect(idea.changes.length, `${idea.slug} shows its change`).toBeGreaterThan(0);
    expect(idea.changes.flatMap((change) => change.lanes).length, `${idea.slug} shows two crafts`).toBeGreaterThanOrEqual(2);
    for (const line of idea.strip?.lines ?? []) {
      const quotes = facts[line.claim].citations.map((citation) => citation.quote);
      expect(quotes.some((quote) => quote?.includes(line.quote)), `${idea.slug} ${line.craft}: ${line.quote}`).toBe(true);
      expect(slugs, idea.slug).toContain(line.craft);
    }
    const ids = ideaFactIds(idea);
    expect(ids.length, idea.slug).toBeLessThanOrEqual(SCIENCE_FACTS_QUERY_MAX);
    expect(ids.filter((id) => !facts[id]), idea.slug).toEqual([]);
  }
});

test("every state of an opening is stated by its fact's own words", () => {
  const { facts } = scienceFixture();
  for (const idea of SCIENCE_IDEAS) {
    const slugs = idea.crafts.map((craft) => craft.slug);
    for (const change of idea.changes) {
      for (const lane of change.lanes) {
        expect(slugs, `${idea.slug} ${change.title}`).toContain(lane.craft);
        const steps = lane.states.map((state) => state.step);
        expect(steps, `${idea.slug} ${lane.craft}`).toEqual([...new Set(steps)].sort());
        for (const state of lane.states) {
          expect(change.steps[state.step], `${idea.slug} ${state.label}`).toBeTruthy();
          expect(Boolean(state.picture) !== Boolean(state.drawing), `${idea.slug} ${state.label} is a photograph or a drawing`).toBe(true);
          const quotes = facts[state.claim].citations.map((citation) => citation.quote);
          expect(quotes.some((quote) => quote?.includes(state.words)), `${idea.slug} ${lane.craft}: ${state.words}`).toBe(true);
        }
      }
    }
  }
});

test("every photograph of an opening is on the site with its maker named", () => {
  const states = SCIENCE_IDEAS.flatMap((idea) => idea.changes.flatMap((change) => change.lanes.flatMap((lane) => lane.states)));
  for (const picture of states.flatMap((state) => state.picture ?? [])) {
    const file = join(__dirname, "..", "public", picture.src);
    expect(existsSync(file), picture.src).toBe(true);
    if (picture.src.startsWith("/landing/")) continue;
    const { pictures } = JSON.parse(readFileSync(join(dirname(file), "credits.json"), "utf8")) as { pictures: Record<string, { files: string[]; author: string; licence: string }> };
    const held = Object.values(pictures).find((entry) => entry.files.includes(basename(file)));
    expect(held, picture.src).toBeTruthy();
    expect(picture.credit, picture.src).toContain(held!.author);
    if (!held!.author.startsWith("a still")) expect(picture.credit, picture.src).toContain(held!.licence);
  }
});

test("an opening rests on its last step, and a craft without a step keeps the state it has", () => {
  const states = [{ step: 0 }, { step: 2 }];
  expect([0, 1, 2].map((step) => shownState(states, step))).toEqual([0, 0, 1]);
  expect(shownState([{ step: 1 }], 0)).toBe(0);
  const [change] = changeViews(IDEA.changes, [...KNOWN.values()], new Map(read(ALL).facts.map((fact) => [fact.claimId, fact.sentence])));
  expect(restingStep(change)).toBe(1);
  expect(changeStatus(change, 0)).toBe("Before. Craft A: Red. Craft D: Black.");
  expect(changeStatus(change, 1)).toBe("After. Craft A: Blue. Craft D: Black.");
});

test("the facts of an idea are asked for by id", () => {
  expect(SCIENCE_FACTS_PATH(["x", "y"])).toBe("/science/facts?id=x&id=y");
});

test("choosing two crafts shows those two, and a third choice replaces the oldest", () => {
  const crafts = [{ slug: "A" }, { slug: "B" }, { slug: "C" }];
  expect(chosenCrafts("A,Z,A,C", crafts)).toEqual(["A", "C"]);
  expect(chosenCrafts(null, crafts)).toEqual([]);
  expect(toggledChoice(["A", "B"], "C")).toEqual(["B", "C"]);
  expect(toggledChoice(["A", "B"], "A")).toEqual(["B"]);
  expect(shownCrafts(crafts, ["A"])).toEqual(crafts);
  expect(shownCrafts(crafts, ["C", "A"])).toEqual([{ slug: "A" }, { slug: "C" }]);
  expect(choiceStatus(["Kutch Ajrakh"], 4)).toBe("Kutch Ajrakh chosen. Choose one more.");
  expect(choiceStatus([], 4)).toBe("Showing all 4 crafts");
  expect([...phoneCrafts(crafts, [])]).toEqual(["A", "B"]);
  expect([...phoneCrafts(crafts, ["C"])]).toEqual(["C", "A"]);
});

test("the answer the backend writes is the one the pages read", () => {
  const golden = JSON.parse(readFileSync(join(__dirname, "..", "..", "shared", "science.view.golden.json"), "utf8"));
  expect(parseShape(scienceFactsShape, golden, "refuse")).toEqual(golden);
});

test("a signed-out reader may open the science pages", () => {
  expect(isReadingRoute("/science")).toBe(true);
  expect(isReadingRoute("/science/air-turns-the-dye-blue")).toBe(true);
});
