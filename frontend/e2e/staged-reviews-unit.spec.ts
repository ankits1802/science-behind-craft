import { readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { StagedItemEditor, StagedItemResult } from "@/components/review/StagedItemRow";
import { parseShape, ShapeError } from "@/lib/shape";
import {
  isKnownStagedItem,
  parseStagedBatch,
  parseStagedBatchList,
  STAGED_KINDS,
  stagedBatchListShape,
  stagedBatchPath,
  type StagedBatchList,
  type StagedItemView
} from "@/lib/stagedReviewContract";
import {
  actsOnPublished,
  batchHeading,
  changesOf,
  batchTally,
  confirmBody,
  confirmedItemOf,
  confirmProblem,
  decisionShown,
  draftOf,
  isTakedown,
  kindLabel,
  outcomeLine,
  pageLine,
  reasonProblem,
  sourceProblem,
  STAGED_KIND_ACTIONS,
  stagedActions,
  TAKEDOWN_LINE,
  takesPage,
  withBatch,
  withDraft,
  type SourceDraft
} from "@/lib/stagedReviewView";

const SHARED = join(__dirname, "..", "..", "shared");
const BATCH_ID = "6f1c2a4e-8d3b-4c5a-9e7f-0a1b2c3d4e01";
const FACT_ITEM = "6f1c2a4e-8d3b-4c5a-9e7f-0a1b2c3d4e11";
const SOURCE_ITEM = "6f1c2a4e-8d3b-4c5a-9e7f-0a1b2c3d4e12";
const BLANK_SOURCE: SourceDraft = { title: "", authors: "", year: "", containerTitle: "", kind: "" };

const golden = (): StagedBatchList => JSON.parse(readFileSync(join(SHARED, "review.staged.golden.json"), "utf8")) as StagedBatchList;
const items = (): StagedItemView[] => golden().batches[0].items;

function withItems(extra: unknown[]): unknown {
  const list = golden();
  return { ...list, batches: [{ ...list.batches[0], items: [...extra, ...list.batches[0].items] }] };
}

test("the staged batches parse exactly as the backend writes them", () => {
  const list = parseStagedBatchList(golden());
  expect(list).toEqual(golden());
  expect(list.batches).toHaveLength(1);
  expect(list.batches[0].items.map((item) => item.decision.kind)).toEqual(["FACTS", "SOURCES", "SOURCES_DIFFER", "COMPONENTS", "IMAGES", "STRUCTURE"]);
  expect(list.batches[0].items.map((item) => item.state)).toEqual(["STAGED", "STAGED", "REFUSED", "STAGED", "STAGED", "STAGED"]);
});

test("a staged list off its contract is refused", () => {
  const [first] = items();
  expect(() => parseStagedBatchList({ ...golden(), schemaVersion: 2 })).toThrow(ShapeError);
  expect(() => parseStagedBatchList({ ...golden(), batches: [{ ...golden().batches[0], status: "PENDING" }] })).toThrow(ShapeError);
  expect(() => parseStagedBatchList({ ...golden(), batches: [{ ...golden().batches[0], createdAt: "yesterday" }] })).toThrow(ShapeError);
  expect(() => parseStagedBatchList(withItems([{ ...first, position: -1 }]))).toThrow(ShapeError);
  expect(() => parseStagedBatchList(withItems([{ ...first, email: "x@example.org" }]))).toThrow(ShapeError);
});

test("the live web leaves out a staged item of a kind it does not know and keeps the rest", () => {
  const [first, second] = items();
  const laterKind = { ...first, id: "6f1c2a4e-8d3b-4c5a-9e7f-0a1b2c3d4e19", decision: { ...first.decision, kind: "LATER_KIND" } };
  const laterSource = { ...second, id: "6f1c2a4e-8d3b-4c5a-9e7f-0a1b2c3d4e18", decision: { ...second.decision, source: { kind: "PREPRINT" } } };
  const raw = withItems([laterKind, laterSource]);
  const live = parseShape(stagedBatchListShape, raw, "ignore");
  expect(live.batches[0].items.map((item) => item.id)).toEqual(items().map((item) => item.id));
  expect(() => parseShape(stagedBatchListShape, raw, "refuse")).toThrow(ShapeError);
  expect(() => parseShape(stagedBatchListShape, withItems([laterKind]), "refuse")).toThrow(ShapeError);
});

test("an item is known only when its kind, action and source kind are all known", () => {
  const [first, second] = items();
  expect(isKnownStagedItem(first)).toBe(true);
  expect(isKnownStagedItem(second)).toBe(true);
  expect(isKnownStagedItem({ ...first, decision: { ...first.decision, kind: "LATER_KIND" } })).toBe(false);
  expect(isKnownStagedItem({ ...first, decision: { ...first.decision, action: "publish" } })).toBe(false);
  expect(isKnownStagedItem({ ...second, decision: { ...second.decision, source: { kind: "PREPRINT" } } })).toBe(false);
  expect(isKnownStagedItem({ ...first, applied: { ...first.decision, kind: "LATER_KIND" } })).toBe(false);
  expect(isKnownStagedItem(null)).toBe(true);
});

test("each kind offers only the actions the backend allows it", () => {
  const pair = ["approve", "reject"];
  expect(STAGED_KIND_ACTIONS).toEqual({
    FACTS: ["approve", "raise", "reject", "retract", "edit"],
    COMPONENTS: [...pair, "remove", "edit"],
    LAYOUTS: [...pair, "remove"],
    STRUCTURE: [...pair, "remove", "edit"],
    READINGS: [...pair, "remove"],
    LAYERS: [...pair, "remove"],
    STAGES: [...pair, "remove"],
    PICTURE_CHECKS: pair,
    SECTIONS: pair,
    SOURCES: ["correct", "remove"],
    SOURCES_DIFFER: ["clear"],
    IMAGES: [...pair, "remove", "edit"],
    PAGES: pair
  });
  expect(Object.keys(STAGED_KIND_ACTIONS).sort()).toEqual([...STAGED_KINDS].sort());
});

test("a removal of published content stays a removal and keeps the one page it names", () => {
  const removal = items()[3];
  expect(stagedActions("COMPONENTS", "remove")).toEqual(["remove"]);
  expect(stagedActions("COMPONENTS", "approve")).toEqual(["approve", "reject"]);
  expect([actsOnPublished("COMPONENTS", "remove"), actsOnPublished("COMPONENTS", "approve"), actsOnPublished("FACTS", "approve")]).toEqual([true, false, false]);
  expect(confirmedItemOf(draftOf(removal))).toEqual({
    id: removal.id,
    action: "remove",
    reason: "Its units cite only Kutch Ajrakh's facts, none this page holds.",
    craft: "Sanganeri-Hand-Block-Printing",
    family: null,
    source: null
  });
  expect(pageLine(removal.decision)).toBe("The page of Sanganeri-Hand-Block-Printing");
  expect(pageLine({ ...removal.decision, craft: null })).toBe("Every page that places it");
  const markup = renderToStaticMarkup(createElement(StagedItemResult, { item: removal }));
  expect(markup).toContain("Published component");
  expect(markup).toContain("Take it off its pages");
  expect(markup).toContain("The page of Sanganeri-Hand-Block-Printing");
  expect(markup).not.toContain("File under");
});

test("a legal takedown reads as one and an ordinary removal does not", () => {
  const removal = items()[3];
  const takedown = { ...removal, decision: { ...removal.decision, takedown: true } };
  const batch = { ...golden().batches[0], items: [takedown] };
  expect(parseStagedBatch(batch).items[0].decision.takedown).toBe(true);
  expect([isTakedown(takedown), isTakedown(removal)]).toEqual([true, false]);
  expect(renderToStaticMarkup(createElement(StagedItemResult, { item: takedown }))).toContain(TAKEDOWN_LINE);
  expect(renderToStaticMarkup(createElement(StagedItemResult, { item: removal }))).not.toContain(TAKEDOWN_LINE);
});

test("a draft starts as the staged decision, selected", () => {
  const [fact, source] = items().map(draftOf);
  expect(fact).toEqual({
    id: FACT_ITEM,
    kind: "FACTS",
    selected: true,
    action: "approve",
    reason: "Both quotes state the reduction in the vat.",
    fileUnder: "craft:Kutch-Ajrakh",
    source: null
  });
  expect(source.source).toEqual({
    title: "Sanganer dyes and their effluents",
    authors: "A. Sharma\nR. Gupta",
    year: "2007",
    containerTitle: "Journal of Environmental Biology",
    kind: "PAPER"
  });
});

test("an unchanged item is confirmed as it was staged", () => {
  for (const item of items()) {
    const { action, reason, craft, family, source } = item.decision;
    expect(confirmedItemOf(draftOf(item))).toEqual({ id: item.id, action, reason, craft, family, source });
  }
});

test("the confirm body keeps each changed item's id, drops nothing and skips the unselected", () => {
  const [fact, source, differ] = items().map(draftOf);
  const refiled = { ...fact, fileUnder: "family:textiles", reason: "  Both quotes state it; it belongs to the family.  " };
  const corrected = { ...source, source: { ...BLANK_SOURCE, ...source.source, year: "2008", authors: "A. Sharma\n\n R. Gupta \n" } };
  const body = confirmBody([refiled, corrected, { ...differ, selected: false }]);
  expect(body).toEqual({
    items: [
      { id: FACT_ITEM, action: "approve", reason: "Both quotes state it; it belongs to the family.", craft: null, family: "textiles", source: null },
      {
        id: SOURCE_ITEM,
        action: "correct",
        reason: "The first page names the journal and the issue year.",
        craft: null,
        family: null,
        source: { title: "Sanganer dyes and their effluents", authors: ["A. Sharma", "R. Gupta"], year: 2008, containerTitle: "Journal of Environmental Biology", kind: "PAPER" }
      }
    ]
  });
  expect(body.items.map((item) => Object.keys(item).sort())).toEqual([0, 1].map(() => ["action", "craft", "family", "id", "reason", "source"]));
});

test("a fact turned away from approval is filed nowhere", () => {
  const [fact] = items().map(draftOf);
  expect(confirmedItemOf({ ...fact, action: "reject" })).toMatchObject({ action: "reject", craft: null, family: null });
  expect(confirmedItemOf({ ...fact, fileUnder: "" })).toMatchObject({ craft: null, family: null });
});

test("a draft's problems are found before it is sent", () => {
  expect(reasonProblem("Too short")).toBe("Give the reason in at least 12 characters.");
  expect(reasonProblem("twelve chars")).toBeNull();
  expect(reasonProblem("x".repeat(501))).toBe("Keep the reason to 500 characters.");
  expect(sourceProblem(BLANK_SOURCE)).toBe("Give at least one corrected field.");
  expect(sourceProblem({ ...BLANK_SOURCE, year: "0999" })).toBe("Give the year in four digits, from 1000 to 2100.");
  expect(sourceProblem({ ...BLANK_SOURCE, year: "207" })).toBe("Give the year in four digits, from 1000 to 2100.");
  expect(sourceProblem({ ...BLANK_SOURCE, year: "2007" })).toBeNull();
  const [fact, source] = items().map(draftOf);
  expect(confirmProblem([{ ...fact, selected: false }])).toBe("Select at least one item to confirm.");
  expect(confirmProblem([fact, { ...source, reason: "short" }])).toBe("Correct the items marked above, then confirm.");
  expect(confirmProblem([fact, { ...source, reason: "short", selected: false }])).toBeNull();
});

test("a batch is headed by its client and proposer, and a decided batch is tallied", () => {
  const batch = golden().batches[0];
  expect(batchHeading(batch)).toBe("Proposed through Claude by Admin Reviewer");
  expect(batchHeading({ ...batch, proposedBy: null })).toBe("Proposed through Claude");
  expect(batchTally(batch)).toBe("0 applied · 1 refused · 0 skipped");
  expect(stagedBatchPath(BATCH_ID, "confirm")).toBe(`/review-queue/staged/${BATCH_ID}/confirm`);
});

test("each item's outcome says what happened to it", () => {
  const [fact, , differ] = items();
  expect(outcomeLine(fact)).toBeNull();
  expect(outcomeLine(differ)).toBe("This fact is not marked as one whose sources differ.");
  expect(outcomeLine({ ...fact, state: "APPLIED" })).toBe("Applied as proposed.");
  expect(outcomeLine({ ...fact, state: "APPLIED", applied: fact.decision })).toBe("Applied as you changed it.");
  expect(outcomeLine({ ...fact, state: "SKIPPED" })).toBe("Not applied, so nothing changed.");
  expect(decisionShown(differ).reason).toBe("The two values are for different stages, so both hold.");
  const markup = renderToStaticMarkup(createElement(StagedItemResult, { item: differ }));
  expect(markup).toContain("Refused");
  expect(markup).toContain("This fact is not marked as one whose sources differ.");
  expect(markup).toContain("Clear the mark");
});

test("a confirmed batch replaces the open one, and an edited draft replaces its own", () => {
  const batch = golden().batches[0];
  const confirmed = parseStagedBatch({
    ...batch,
    status: "CONFIRMED",
    decidedBy: "Admin Reviewer",
    decidedAt: "2026-11-23T07:00:00Z",
    refresh: "Refreshing the 2 pages these decisions touched now.",
    items: batch.items.map((item) => ({ ...item, state: "APPLIED", outcome: null }))
  });
  expect(withBatch([batch], confirmed)).toEqual([confirmed]);
  expect(batchTally(confirmed)).toBe("6 applied · 0 refused · 0 skipped");
  const drafts = items().map(draftOf);
  const edited = withDraft(drafts, { ...drafts[1], selected: false });
  expect(edited.map((draft) => draft.selected)).toEqual([true, false, true, true, true, true]);
});

test("an edit of published content shows each field before and after and stays the edit it was staged as", () => {
  const picture = items()[4];
  expect(picture.decision.edit?.fields).toEqual({ alt_text: "A clay vat of indigo turning yellow-green", focal: null });
  expect(changesOf(picture).map((change) => [change.field, change.before, change.after])).toEqual([
    ["Alt text", "A copper pot of yellow-green liquid", "A clay vat of indigo turning yellow-green"],
    ["Focal", '{"height": 0.5, "width": 0.5, "x": 0.1, "y": 0.2}', null]
  ]);
  expect([stagedActions("IMAGES", "edit"), stagedActions("FACTS", "edit"), stagedActions("FACTS", "retract")]).toEqual([["edit"], ["edit"], ["approve", "raise", "reject", "retract"]]);
  expect([kindLabel("IMAGES", "edit"), takesPage("IMAGES", "remove"), takesPage("COMPONENTS", "remove")]).toEqual(["Published picture", false, true]);
  expect(confirmedItemOf(draftOf(picture))).toEqual({ id: picture.id, action: "edit", reason: "The alt text names the wrong vessel.", craft: null, family: null, source: null });
  const result = renderToStaticMarkup(createElement(StagedItemResult, { item: picture }));
  for (const shown of ["Published picture", "Change it as shown", "What the edit changes", "Before", "A copper pot of yellow-green liquid", "After", "A clay vat of indigo turning yellow-green", "None"]) {
    expect(result).toContain(shown);
  }
  expect(result).not.toContain("Off");
  const editor = renderToStaticMarkup(createElement(StagedItemEditor, { item: picture, draft: draftOf(picture), problems: null, onChange: () => undefined }));
  expect(editor).toContain("What the edit changes");
  expect(editor).toContain("Change it as shown");
});

test("a structure entry's removal names its entry and leaves the page line to a component's removal", () => {
  const entry = items()[5];
  expect([entry.decision.entry, entry.changes]).toEqual(["NATIVE_NAME", undefined]);
  expect(changesOf(entry)).toEqual([]);
  const markup = renderToStaticMarkup(createElement(StagedItemResult, { item: entry }));
  expect(markup).toContain("Published structure entry");
  expect(markup).toContain("Take it off its pages");
  expect(markup).not.toContain("Every page that places it");
  expect(markup).not.toContain("What the edit changes");
});
