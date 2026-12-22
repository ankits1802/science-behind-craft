import { readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";

import { isReadingRoute } from "@/lib/readingRoutes";
import {
  IDEA_CRAFTS_MIN,
  SCIENCE_FACTS_PATH,
  choiceStatus,
  chosenCrafts,
  ideaFactIds,
  ideaRows,
  ideaView,
  scienceFactsShape,
  settledIdeas,
  shownCrafts,
  toggledChoice,
  type ScienceCraft,
  type ScienceFacts
} from "@/lib/scienceView";
import { pagePhotograph, scienceFigure } from "@/lib/scienceViewFigure";
import { SCIENCE_IDEAS, SCIENCE_PHOTOGRAPHS, type ScienceIdea } from "@/lib/scienceViewIdeas";
import { parseShape } from "@/lib/shape";

import { scienceFixture } from "./scienceSmokeApi";

const SCIENCE_FACTS_QUERY_MAX = 60;

const IDEA: ScienceIdea = {
  slug: "heat",
  title: "Heat",
  lede: "a2",
  picture: "A",
  figure: { craft: "D", kind: "indigo_vat" },
  crafts: [
    { slug: "A", states: "done", cells: { done: ["a1"], out: ["a2"] } },
    { slug: "B", states: "done", cells: { in: ["b1", "b2"], done: ["b3"] } },
    { slug: "C", states: "out", cells: { out: ["c1"], differs: ["c2"] } },
    { slug: "D", states: "done", cells: { done: ["d1"] } }
  ]
};

const KNOWN = new Map<string, ScienceCraft>(["A", "B", "C", "D"].map((slug) => [slug, { slug, name: `Craft ${slug}`, photograph: null, material: "misc" }]));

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

test("an idea shows its crafts in aligned rows, leaving out a row nobody fills", () => {
  const view = ideaView(IDEA, read(ALL), KNOWN);
  expect(slugsOf(view)).toEqual(["A", "B", "C", "D"]);
  expect(view && ideaRows(view.crafts)).toEqual(["in", "done", "out", "differs"]);
  expect(view?.crafts[1].cells.in?.map((sentence) => sentence.text)).toEqual(["Text b1", "Text b2"]);
  expect(view?.crafts[1].cells.out).toBeUndefined();
  expect(view?.lede.text).toBe("Text a2");
});

test("a withdrawn fact drops out by itself and takes its source with it", () => {
  const view = ideaView(IDEA, without("b2", "c2"), KNOWN);
  expect(view?.crafts[1].cells.in?.map((sentence) => sentence.text)).toEqual(["Text b1"]);
  expect(view?.crafts[2].cells.differs).toBeUndefined();
  expect(view?.sources.map((source) => source.id)).toEqual(["source-a1", "source-a2", "source-b1", "source-b3", "source-c1", "source-d1"]);
});

test("a craft that loses the fact stating the idea leaves it, and its figure with it", () => {
  const view = ideaView(IDEA, without("d1"), KNOWN);
  expect(slugsOf(view)).toEqual(["A", "B", "C"]);
  expect(view?.figure).toBeNull();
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
    expect(slugs, idea.slug).toContain(idea.picture);
    if (idea.figure) expect(slugs, idea.slug).toContain(idea.figure.craft);
    const ids = ideaFactIds(idea);
    expect(ids.length, idea.slug).toBeLessThanOrEqual(SCIENCE_FACTS_QUERY_MAX);
    expect(ids.filter((id) => !facts[id]), idea.slug).toEqual([]);
  }
});

test("each idea's figure is read from its craft page, keeping only the steps about the idea", () => {
  const { pages } = scienceFixture();
  for (const idea of SCIENCE_IDEAS) {
    if (!idea.figure) continue;
    const figure = scienceFigure(pages[idea.figure.craft], idea.figure);
    expect(figure?.block.kind, idea.slug).toBe(idea.figure.kind);
    expect(figure?.sources.length, idea.slug).toBeGreaterThan(0);
    if (figure?.block.kind === "reaction_player") expect(figure.block.steps.length, idea.slug).toBe(2);
  }
  expect(scienceFigure({}, { craft: "A", kind: "indigo_vat" })).toBeNull();
});

test("a photograph chosen from a craft page is the page's own, credited, and goes when the page drops it", () => {
  const { pages } = scienceFixture();
  for (const [slug, id] of Object.entries(SCIENCE_PHOTOGRAPHS)) {
    const photograph = pagePhotograph(pages[slug], id);
    expect(photograph?.url, slug).toMatch(/^https:\/\//);
    expect(photograph?.credit, slug).toMatch(/^Photo: /);
    if (id.startsWith("FIELD_REPOSITORY:")) expect(photograph?.credit, slug).toContain("Not openly licensed");
    expect(pagePhotograph({ pictures: [], fieldPhotos: [] }, id), slug).toBeNull();
  }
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
});

test("the answer the backend writes is the one the pages read", () => {
  const golden = JSON.parse(readFileSync(join(__dirname, "..", "..", "shared", "science.view.golden.json"), "utf8"));
  expect(parseShape(scienceFactsShape, golden, "refuse")).toEqual(golden);
});

test("a signed-out reader may open the science pages", () => {
  expect(isReadingRoute("/science")).toBe(true);
  expect(isReadingRoute("/science/air-turns-the-dye-blue")).toBe(true);
});
