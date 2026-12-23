import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";

import { arrivalOf } from "@/lib/arrival";
import { PIECE_READINGS, factAddresses, pieceReading } from "@/lib/pieceReadings";
import { SCANS, isUnnamed, scanByPiece } from "@/lib/scans";
import { citedPiece, craftOf, factsAt, scanFactPageShape, sourcesOf, type FactPages } from "@/lib/scansView";
import { SCAN_WAYS, citedWays } from "@/lib/scansWays";
import { parseShape } from "@/lib/shape";

import { scansPages } from "./scansSmokeApi";

const PAGES: FactPages = new Map(
  Object.entries(scansPages()).map(([slug, page]) => [slug, parseShape(scanFactPageShape, page, "ignore")])
);
const PLACES =
  /udayagiri|assam|krishna?nagar|bankura|jaipur|nizamabad|kutch|ghurni|bareilly|tripura|longpi|manipur|bengal|gujarat|rajasthan/i;

test("every scan has one reading, and it compares the piece only with other scans", () => {
  expect(PIECE_READINGS.map((one) => one.piece).sort()).toEqual(SCANS.map((scan) => scan.piece).sort());
  for (const { piece, kin } of PIECE_READINGS) {
    expect(kin, piece).not.toContain(piece);
    for (const other of kin) expect(scanByPiece(other), `${piece}: ${other}`).toBeDefined();
  }
});

test("every fact a reading names is published, cited and shown with its source", () => {
  for (const reading of PIECE_READINGS) {
    const addresses = factAddresses(reading);
    expect(new Set(addresses).size, reading.piece).toBe(addresses.length);
    expect(factsAt(addresses, PAGES), reading.piece).toHaveLength(addresses.length);
    const listed = citedPiece(reading, PAGES).sources.map((source) => source.id);
    for (const fact of factsAt(addresses, PAGES))
      for (const citation of fact.citations) expect(listed, fact.id).toContain(citation.sourceId);
  }
});

const CRAFT_SOURCE = /craft|journal|geographical indication|cutlery|science behind/i;
const SHAPED_HOW = /\b(wheels?|thrown|coils?|armature|frame|made by hand|moulds?)\b/i;
const MADE_HOW = /\b(wheels?|thrown|coils?|armature|frame|made|moulds?|slip|fired|firing|polished)\b/i;

test("a general heading over an unnamed piece never rests on one craft’s own method", () => {
  const unnamed = SCANS.filter(isUnnamed).map((scan) => pieceReading(scan.piece));
  const told = [...unnamed.map((reading) => citedPiece(reading, PAGES).sources), citedMaterials()];
  for (const source of told.flat()) {
    expect(source.title).not.toMatch(CRAFT_SOURCE);
    expect(source.title).not.toMatch(PLACES);
  }
});

function citedMaterials() {
  const facts = SCAN_WAYS.filter((way) => way.pieces.some((piece) => isUnnamed(scanByPiece(piece)!))).flatMap((way) => way.facts);
  return sourcesOf(factsAt(facts, PAGES), PAGES);
}

test("a way in never tells the shaping of a piece whose page says no account does", () => {
  for (const way of citedWays(PAGES).ways) {
    const silent = way.pieces.filter((piece) => scanByPiece(piece)?.craft && pieceReading(piece).gap);
    if (silent.length === 0) continue;
    for (const line of [way.title, ...way.facts.map((fact) => fact.text)]) expect(line, silent.join()).not.toMatch(SHAPED_HOW);
  }
});

test("a way in tells no forming or finishing of a piece whose page holds no fact on its making", () => {
  const untold = PIECE_READINGS.filter((reading) => /itself is made|tell no making/.test(reading.gap ?? "")).map((reading) => reading.piece);
  expect(untold).toEqual(expect.arrayContaining(["bankura-horse", "harvest-guardian"]));
  for (const way of citedWays(PAGES).ways.filter((one) => one.pieces.some((piece) => untold.includes(piece))))
    for (const line of [way.title, ...way.facts.map((fact) => fact.text)]) expect(line, way.way).not.toMatch(MADE_HOW);
});

test("only facts whose sources differ stand under the accounts that differ", () => {
  for (const reading of PIECE_READINGS)
    for (const fact of factsAt(reading.differ, PAGES)) expect(fact.sourcesDiffer, `${reading.piece}: ${fact.text}`).toBe(true);
});

test("facts that come at once are ready, and late ones leave the page free to show", async () => {
  expect((await arrivalOf(Promise.resolve("facts"), 50)).ready).toBe("facts");
  const late = new Promise<string>((resolve) => setTimeout(resolve, 200, "facts"));
  const arrival = await arrivalOf(late, 10);
  expect(arrival.ready).toBeNull();
  expect(await arrival.pending).toBe("facts");
});

test("a named piece is told only from its own craft’s facts, and an open scan says whose they are", () => {
  for (const scan of SCANS) {
    const crafts = new Set(factAddresses(pieceReading(scan.piece)).map(craftOf));
    if (scan.craft) expect([...crafts], scan.piece).toEqual([scan.craft.slug]);
  }
  const teapot = pieceReading("sf-longpi-teapot");
  expect(teapot.title).toBe("Longpi pottery");
  for (const fact of factsAt(factAddresses(teapot), PAGES)) expect(fact.text).toContain("Longpi");
});

test("an unnamed piece borrows no craft or place in its own words or its facts", () => {
  for (const scan of SCANS.filter(isUnnamed)) {
    const reading = pieceReading(scan.piece);
    const own = [...reading.seen, ...reading.parts.flatMap((part) => [part.title, part.text]), reading.gap ?? ""];
    const facts = factsAt(factAddresses(reading), PAGES).map((fact) => fact.text);
    for (const line of [...own, ...facts]) expect(line, scan.piece).not.toMatch(PLACES);
    expect(Boolean(reading.material), scan.piece).toBe(facts.length > 0);
  }
  for (const way of citedWays(PAGES).ways) {
    if (!way.pieces.some((piece) => isUnnamed(scanByPiece(piece)!))) continue;
    for (const fact of way.facts) expect(fact.text, way.way).not.toMatch(PLACES);
  }
});

test("a pin sits on the picture of the front it describes", () => {
  for (const { piece, parts } of PIECE_READINGS)
    for (const { side, title, pin } of parts) {
      if (!pin) continue;
      expect(side, `${piece}: ${title}`).toBe("front");
      for (const share of pin) expect(share > 0 && share < 1, `${piece}: ${title}`).toBe(true);
    }
});

test("a fact that is only a hypothesis, or carries no citation, is left out", () => {
  const [address] = factAddresses(pieceReading("black-elephant"));
  const page = PAGES.get(craftOf(address))!;
  const changed = (change: object) =>
    new Map([[craftOf(address), { ...page, claims: page.claims.map((claim) => ({ ...claim, ...change })) }]]);
  expect(factsAt([address], PAGES)).toHaveLength(1);
  expect(factsAt([address], changed({ level: "HYPOTHESIS" }))).toEqual([]);
  expect(factsAt([address], changed({ citations: [] }))).toEqual([]);
  expect(citedPiece(pieceReading("black-elephant"), new Map()).sources).toEqual([]);
});

test("each way in leads to pieces of the craft its facts tell, and skips a piece with nothing to tell", () => {
  expect(citedWays(PAGES).ways).toHaveLength(SCAN_WAYS.length);
  const led = SCAN_WAYS.flatMap((way) => way.pieces);
  expect([...led, "harvest-guardian"].sort()).toEqual(SCANS.map((scan) => scan.piece).sort());
  const near = new Map([["Ghurni-Clay-Doll-Craft", "Krishnanagar-Terracotta"]]);
  for (const way of SCAN_WAYS)
    for (const { craft } of way.pieces.map((piece) => scanByPiece(piece)!))
      if (craft) expect(way.facts.map(craftOf), way.way).toContain(near.get(craft.slug) ?? craft.slug);
});

const WAY_CRAFTS: Record<string, string[]> = {
  slip: ["Nizamabad-Black-Pottery"],
  mould: ["Blue-Pottery-Of-Jaipur"],
  clay: ["Ghurni-Clay-Doll-Craft", "Krishnanagar-Terracotta"],
  relief: ["Mud-Mirror-Work-Lippon-Painting"],
  stone: [],
  bamboo: [],
  wood: []
};

test("every piece in a craft’s way in has that craft in its record, and a craft has one way in", () => {
  expect(SCAN_WAYS.map((way) => way.way)).toEqual(Object.keys(WAY_CRAFTS));
  const named = Object.values(WAY_CRAFTS).flat();
  expect(new Set(named).size).toBe(named.length);
  for (const { way, pieces } of SCAN_WAYS) {
    const recorded = pieces.flatMap((piece) => scanByPiece(piece)?.craft?.slug ?? []);
    expect([...new Set(recorded)].sort(), way).toEqual(WAY_CRAFTS[way]);
    expect(recorded.length, way).toBe(WAY_CRAFTS[way].length > 0 ? pieces.length : 0);
  }
});

test("no reading claims a size nobody measured", () => {
  const folder = join(__dirname, "..", "lib", "pieceReadings");
  for (const name of readdirSync(folder))
    expect(readFileSync(join(folder, name), "utf8"), name).not.toMatch(/\b(real|actual|true|life)[- ]size/i);
});
