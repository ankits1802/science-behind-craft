import { expect, test } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { AgentCritique } from "@/components/review/AgentCritique";
import { chapterLabel, designCritiqueShape, DRAWING_ONLY, DRAWING_TITLE, drawingHeading, NO_NOTES, noteHeading, notesLine } from "@/lib/designCritique";
import { reviewQueuePageShape, type LayoutItem } from "@/lib/reviewQueueContract";
import { parseShape } from "@/lib/shape";

const CRITIQUE = {
  verdict: "The making chapter is a wall of prose.",
  notes: [
    { chapter: "made", where: "the eight paragraphs on washing", problem: "A wall of text with no figure beside it.", fix: "Step through the washes with a stage player." },
    { chapter: "why-kachchh", where: "Figure 4, the map", problem: "It frames all of India.", fix: "Frame it to the district the story is about." }
  ]
};

const DRAWING = [
  { width: 390, label: "sanganeri/chemistry/alum-table", problem: "an icon of 24 units draws 239px wide", answer: "The icon is the kit's alum crystal; it now draws at 24 px." },
  { width: 1440, label: "page", problem: "is 12px wider than the screen", answer: "The fact table now wraps inside the column." }
];

const REVIEW = {
  subject: { kind: "craft", slug: "Sanganeri-Hand-Block-Printing" },
  subjectName: "Sanganeri Hand Block Printing",
  pageUrl: "/crafts/Sanganeri-Hand-Block-Printing",
  baseVersion: 0,
  currentVersion: 0,
  stale: false,
  note: null,
  entryCount: 0,
  changes: []
};

function page(layout: object) {
  return {
    schemaVersion: 1,
    kinds: ["LAYOUTS"],
    counts: { LAYOUTS: 1 },
    total: 1,
    items: [
      {
        id: "00000000-0000-4000-8000-000000000011",
        origin: "AGENT",
        submittedAt: "2026-11-26T09:00:00Z",
        craft: { slug: "Sanganeri-Hand-Block-Printing", name: "Sanganeri Hand Block Printing", path: "/crafts/Sanganeri-Hand-Block-Printing" },
        proposer: null,
        kind: "LAYOUTS",
        layout
      }
    ],
    nextCursor: null
  };
}

test("a layout proposal carries the agent's critique to the reviewer, and reads whole without one", () => {
  const carried = parseShape(reviewQueuePageShape, page({ ...REVIEW, critique: CRITIQUE })).items[0] as LayoutItem;
  expect(carried.layout.critique).toEqual(CRITIQUE);
  const bare = parseShape(reviewQueuePageShape, page({ ...REVIEW, critique: null })).items[0] as LayoutItem;
  expect(bare.layout.critique).toBeNull();
  const older = parseShape(reviewQueuePageShape, page(REVIEW)).items[0] as LayoutItem;
  expect(older.layout.critique).toBeUndefined();
});

test("a critique off its shape is refused", () => {
  expect(() => parseShape(designCritiqueShape, { notes: [] })).toThrow();
  expect(() => parseShape(designCritiqueShape, { verdict: "Set well.", notes: [{ chapter: "made", where: "x" }] })).toThrow();
});

test("each note is headed by its chapter in words and the count reads in order", () => {
  expect(noteHeading(CRITIQUE.notes[1])).toBe("Why kachchh: Figure 4, the map");
  expect(chapterLabel("opening")).toBe("Opening");
  expect(notesLine(CRITIQUE)).toBe("2 notes, in reading order.");
  expect(notesLine({ verdict: "One.", notes: [CRITIQUE.notes[0]] })).toBe("1 note, in reading order.");
  expect(notesLine({ verdict: "Set well.", notes: [] })).toBe(NO_NOTES);
});

test("a layout proposal carries each drawing fault with the proposer's answer, and a fault without one is off its shape", () => {
  const carried = parseShape(reviewQueuePageShape, page({ ...REVIEW, critique: { ...CRITIQUE, drawing: DRAWING } })).items[0] as LayoutItem;
  expect(carried.layout.critique?.drawing).toEqual(DRAWING);
  expect(() => parseShape(designCritiqueShape, { ...CRITIQUE, drawing: [{ width: 390, label: "page", problem: "is wide" }] })).toThrow();
});

test("an answered fault is headed by its part and width, and a critique of faults alone says so", () => {
  expect(drawingHeading(DRAWING[0])).toBe("sanganeri/chemistry/alum-table at 390 px");
  expect(drawingHeading(DRAWING[1])).toBe("The page at 1440 px");
  expect(notesLine({ verdict: "Answered.", notes: [], drawing: DRAWING })).toBe(DRAWING_ONLY);
  expect(notesLine({ verdict: "Set well.", notes: [], drawing: [] })).toBe(NO_NOTES);
});

const markup = (text: string): string => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;");

test("the reviewer reads every answered fault under the critique, and none without them", () => {
  const shown = renderToStaticMarkup(createElement(AgentCritique, { critique: { ...CRITIQUE, drawing: DRAWING } }));
  expect(shown).toContain('data-testid="drawing-answers"');
  expect(shown).toContain(markup(DRAWING_TITLE));
  for (const note of DRAWING) {
    expect(shown).toContain(markup(drawingHeading(note)));
    expect(shown).toContain(markup(note.problem));
  }
  expect(shown).toContain(markup("The fact table now wraps inside the column."));
  expect(renderToStaticMarkup(createElement(AgentCritique, { critique: CRITIQUE }))).not.toContain("drawing-answers");
});
