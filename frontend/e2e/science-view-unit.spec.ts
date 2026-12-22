import { readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";

import { isReadingRoute } from "@/lib/readingRoutes";
import { IDEA_CRAFTS_MIN, REQUIRED_ROLES, SCIENCE_FACTS_PATH, comparedSlugs, ideaFactIds, ideaView, materialView, partLabel, scienceFactsShape, sharedMaterialsShape, shownCrafts, toggledSlugs, type ScienceFacts } from "@/lib/scienceView";
import { SCIENCE_IDEAS, type ScienceIdea } from "@/lib/scienceViewIdeas";
import { parseShape } from "@/lib/shape";

const SCIENCE_FACTS_QUERY_MAX = 60;

const IDEA: ScienceIdea = {
  slug: "heat",
  title: "Heat",
  crafts: [
    { slug: "A", parts: [{ roles: ["in", "done", "out"], facts: ["a1"] }] },
    { slug: "B", parts: [{ roles: ["in"], facts: ["b1", "b2"] }, { roles: ["done", "out"], facts: ["b3"] }] },
    { slug: "C", parts: [{ roles: ["in", "done", "out"], facts: ["c1"] }, { roles: ["differs"], facts: ["c2"] }] },
    { slug: "D", parts: [{ roles: ["in", "done"], facts: ["d1"] }, { roles: ["out"], facts: ["d2"] }] }
  ]
};

const NAMES = new Map([
  ["A", "Craft A"],
  ["B", "Craft B"],
  ["C", "Craft C"],
  ["D", "Craft D"]
]);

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

const ALL = ["a1", "b1", "b2", "b3", "c1", "c2", "d1", "d2"];
const without = (...gone: string[]) => read(ALL.filter((id) => !gone.includes(id)));
const slugsOf = (view: ReturnType<typeof ideaView>) => view?.crafts.map((craft) => craft.slug);

test("an idea shows every craft whose facts cover what goes in, what is done and what comes out", () => {
  const view = ideaView(IDEA, read(ALL), NAMES);
  expect(slugsOf(view)).toEqual(["A", "B", "C", "D"]);
  expect(view?.crafts[1].parts.map((part) => part.label)).toEqual(["What goes in", "What is done, what comes out"]);
  expect(view?.sources.map((source) => source.id)).toEqual(ALL.map((id) => `source-${id}`));
});

test("a withdrawn fact drops out by itself and takes its source with it", () => {
  const view = ideaView(IDEA, without("b2", "c2"), NAMES);
  expect(view?.crafts[1].parts[0].sentences.map((sentence) => sentence.text)).toEqual(["Text b1"]);
  expect(view?.crafts[2].parts.map((part) => part.label)).toEqual(["What goes in, what is done, what comes out"]);
  expect(view?.sources.map((source) => source.id)).toEqual(["source-a1", "source-b1", "source-b3", "source-c1", "source-d1", "source-d2"]);
});

test("a craft that loses one of the three parts leaves the idea", () => {
  expect(slugsOf(ideaView(IDEA, without("d2"), NAMES))).toEqual(["A", "B", "C"]);
});

test("an idea left with two crafts is not shown at all", () => {
  expect(IDEA_CRAFTS_MIN).toBe(3);
  expect(ideaView(IDEA, without("d2", "a1"), NAMES)).toBeNull();
  expect(ideaView(IDEA, read([]), NAMES)).toBeNull();
});

test("a craft the catalogue no longer lists is left out", () => {
  const names = new Map([...NAMES].filter(([slug]) => slug !== "A"));
  expect(slugsOf(ideaView(IDEA, read(ALL), names))).toEqual(["B", "C", "D"]);
});

test("every listed idea has three or more crafts, each with all three parts, within one read", () => {
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
  expect(new Set(SCIENCE_IDEAS.map((idea) => idea.slug)).size).toBe(SCIENCE_IDEAS.length);
  for (const idea of SCIENCE_IDEAS) {
    expect(new Set(idea.crafts.map((craft) => craft.slug)).size, idea.slug).toBeGreaterThanOrEqual(3);
    for (const craft of idea.crafts) {
      const covered = new Set(craft.parts.flatMap((part) => part.roles));
      expect(REQUIRED_ROLES.filter((role) => !covered.has(role)), `${idea.slug} ${craft.slug}`).toEqual([]);
    }
    const ids = ideaFactIds(idea);
    expect(ids.length, idea.slug).toBeLessThanOrEqual(SCIENCE_FACTS_QUERY_MAX);
    expect(ids.filter((id) => !uuid.test(id)), idea.slug).toEqual([]);
  }
});

test("the facts of an idea are asked for by id", () => {
  expect(SCIENCE_FACTS_PATH(["x", "y"])).toBe("/science/facts?id=x&id=y");
  expect(partLabel(["differs"])).toBe("Particular to this craft");
});

test("choosing two crafts shows those two, and a third choice replaces the oldest", () => {
  const crafts = [{ slug: "A" }, { slug: "B" }, { slug: "C" }];
  expect(comparedSlugs("A,Z,A,C", crafts)).toEqual(["A", "C"]);
  expect(comparedSlugs(null, crafts)).toEqual([]);
  expect(toggledSlugs(["A", "B"], "C")).toEqual(["B", "C"]);
  expect(toggledSlugs(["A", "B"], "A")).toEqual(["B"]);
  expect(shownCrafts(crafts, ["A"])).toEqual(crafts);
  expect(shownCrafts(crafts, ["C", "A"])).toEqual([{ slug: "A" }, { slug: "C" }]);
});

test("the pages of a shared material are joined and each source listed once", () => {
  const source = (id: string) => ({ ...read([id]).sources[0] });
  const page = (offset: number, ids: string[]) => ({ schemaVersion: 1 as const, termKey: "alum", label: "Alum", craftCount: 3, offset, crafts: [], sources: ids.map(source) });
  const view = materialView([page(0, ["one", "two"]), page(2, ["two", "three"])]);
  expect([view.key, view.label, view.craftCount]).toEqual(["alum", "Alum", 3]);
  expect(view.sources.map((one) => one.id)).toEqual(["source-one", "source-two", "source-three"]);
});

test("the answers the backend writes are the ones the pages read", () => {
  const golden = JSON.parse(readFileSync(join(__dirname, "..", "..", "shared", "science.view.golden.json"), "utf8"));
  expect(parseShape(scienceFactsShape, golden.facts, "refuse")).toEqual(golden.facts);
  expect(parseShape(sharedMaterialsShape, golden.materials, "refuse")).toEqual(golden.materials);
});

test("a signed-out reader may open the science pages", () => {
  expect(isReadingRoute("/science")).toBe(true);
  expect(isReadingRoute("/science/alum")).toBe(true);
});
