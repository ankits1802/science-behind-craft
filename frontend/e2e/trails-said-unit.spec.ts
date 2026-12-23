import { expect, test } from "@playwright/test";

import { WHOLE_MAP } from "@/components/map/layout";
import { allSeen, covers, landSeen } from "@/lib/landSeen";
import { coverLand, trailLand } from "@/lib/server/trailsLand";
import { TOWNS } from "@/lib/trailPlaces";
import { TRAILS, type Trail } from "@/lib/trails";
import { badgeSpots, indexSources, kmRange, madeRows, seasonRows, trailLine, trailRows } from "@/lib/trailsIndex";
import { coverOfTrail, trailView } from "@/lib/trailsView";

import { long, named, reads, withdraw } from "./trailsReads";
import { trailsFixture } from "./trailsSmokeApi";

const jaipur = named("jaipur-in-the-sun");

const authored = (trail: Trail) => [...trail.choose, ...trail.why, ...trail.stops.flatMap((stop) => stop.change?.said ?? []), ...trail.asks.flatMap((row) => row.cells)];

test("every written sentence names its facts, and only what is left out may speak of the trail itself", () => {
  for (const trail of TRAILS) {
    expect(authored(trail).filter((line) => line.claims.length === 0), trail.slug).toEqual([]);
    expect(trail.asks.every((row) => row.cells.length === trail.stops.length), trail.slug).toBe(true);
    for (const [index, stop] of trail.stops.entries()) expect(stop.change?.from ?? trail.stops[index - 1]?.craft, trail.slug).toBe(trail.stops[index - 1]?.craft);
  }
});

test("no sentence is printed twice on a trail and every source listed is one it cites", () => {
  for (const trail of TRAILS) {
    const view = trailView(trail, reads(trailsFixture()))!;
    const lines = [...view.why, ...view.leaves, ...view.asks.flatMap((row) => row.cells), ...view.stops.flatMap((stop) => [...(stop.change?.said ?? []), ...stop.see, ...stop.tell.flatMap((telling) => telling.claims), ...(stop.season ? [stop.season.claim] : [])])];
    const texts = lines.map((line) => line.text);
    expect(texts.filter((text, index) => texts.indexOf(text) !== index), trail.slug).toEqual([]);
    const cited = new Set(lines.flatMap((line) => line.citations.map((citation) => citation.sourceId)));
    expect(new Set(view.sources.map((source) => source.id)), trail.slug).toEqual(cited);
  }
});

test("a withdrawn fact takes the sentences that rest on it, a section keeps the rest without its title", () => {
  const shape = jaipur.stops[1].tell[0];
  const fixture = withdraw(trailsFixture(), "Sanganeri-Hand-Block-Printing", [shape.claims[0]]);
  const view = trailView(jaipur, reads(fixture))!;
  expect(view.stops[1].tell[0]).toMatchObject({ part: shape.part, title: null });
  expect(view.stops[1].tell[0].claims.map((claim) => claim.id)).toEqual(shape.claims.slice(1));
  const resting = (lines: readonly { text: string; claims: readonly string[] }[]) => lines.filter((line) => !line.claims.includes(shape.claims[0])).map((line) => line.text);
  expect(view.asks.map((row) => row.ask)).toEqual(jaipur.asks.filter((row) => resting(row.cells).length === row.cells.length).map((row) => row.ask));
  expect(view.asks.length).toBeLessThan(jaipur.asks.length);
});

test("what changes between two stops is told only while both stand next to each other", () => {
  const kept = trailView(long, reads(trailsFixture()))!;
  expect(kept.stops[2].change?.from).toBe(TOWNS.sanganer.name);
  const view = trailView(long, reads(withdraw(trailsFixture(), "Sanganeri-Hand-Block-Printing", jaipur.stops[1].see)))!;
  expect(view.stops.map((stop) => stop.change)).toEqual([null, null, null]);
  expect(view.asks).toEqual([]);
});

const allViews = () => {
  const fixture = trailsFixture();
  return TRAILS.map((trail) => trailView(trail, reads(fixture))!);
};

test("the index says why to choose each trail, with its sources, and numbers local trails first", () => {
  const views = allViews();
  const rows = trailRows(views);
  expect(rows.map((row) => row.number)).toEqual(TRAILS.map((_, index) => index + 1));
  const kinds = rows.map((row) => row.view.kind);
  expect(kinds.lastIndexOf("local")).toBeLessThan(kinds.indexOf("ideas"));
  for (const [index, trail] of TRAILS.entries()) {
    expect(views[index].choose.map((line) => line.text)).toEqual(trail.choose.map((line) => line.text));
    expect(trail.made.length).toBeGreaterThan(0);
  }
  const listed = new Set(indexSources(views).map((source) => source.id));
  expect(listed).toEqual(new Set(views.flatMap((view) => view.choose.flatMap((line) => line.citations.map((citation) => citation.sourceId)))));
});

test("Explore's door is handed a trail's cover and none of its facts", () => {
  const view = trailView(jaipur, reads(trailsFixture()))!;
  const cover = coverOfTrail(view);
  expect(Object.keys(cover).sort()).toEqual(["cover", "slug", "stops", "title", "totalKm"]);
  expect(cover.stops.map((stop) => stop.name)).toEqual(view.stops.map((stop) => stop.town));
  expect(JSON.stringify(cover)).not.toContain(view.why[0].text);
});

test("a reason to choose falls with a fact it rests on", () => {
  const view = trailView(jaipur, reads(withdraw(trailsFixture(), "Blue-Pottery-Of-Jaipur", [jaipur.choose[1].claims[0]])))!;
  expect(view.choose.map((line) => line.text)).toEqual(jaipur.choose.filter((line) => !line.claims.includes(jaipur.choose[1].claims[0])).map((line) => line.text));
  expect(view.choose.length).toBeLessThan(jaipur.choose.length);
});

test("the index sums each trail and sorts it by what is made and by season", () => {
  const rows = trailRows(allViews());
  const printing = rows.find((row) => row.view.slug === "printing-and-the-rains")!;
  expect(printing.longest.km).toBe(Math.max(...printing.view.stops.map((stop) => stop.legKm ?? 0)));
  expect(printing.states).toEqual(["Gujarat", "Rajasthan", "Madhya Pradesh"]);
  expect(printing.wettest).toBe("July");
  expect(seasonRows(rows).map((row) => row.view.slug)).toContain("printing-and-the-rains");
  expect(seasonRows(rows).map((row) => row.view.slug)).not.toContain("kachchh-keeping-out");
  expect(madeRows(rows).find((row) => row.made === "Cloth")!.rows).toContain(printing);
  const { least, most } = kmRange(rows);
  expect(rows.every((row) => row.view.totalKm >= least && row.view.totalKm <= most)).toBe(true);
});

test("the numbers on the map of all trails stand at a stop, never touch and never leave it", () => {
  const rows = trailRows(allViews());
  const badges = badgeSpots(rows, WHOLE_MAP, 26, 300);
  const px = 300 / WHOLE_MAP.width;
  for (const [index, { at, spot }] of badges.entries()) {
    expect(trailLine(rows[index].view)).toContainEqual(at);
    expect(Math.hypot(at.x - spot.x, at.y - spot.y) * px).toBeLessThan(1);
    expect(spot.x * px).toBeGreaterThan(12);
    expect(spot.x * px).toBeLessThan(288);
    expect(spot.y * px).toBeGreaterThan(12);
    expect(spot.y * px).toBeLessThan(WHOLE_MAP.height * px - 12);
    for (const other of badges.slice(index + 1)) expect(Math.hypot(other.spot.x - spot.x, other.spot.y - spot.y) * px).toBeGreaterThan(24);
  }
});

const square = (from: number, to: number) => [
  { x: from, y: from },
  { x: to, y: from },
  { x: to, y: to },
  { x: from, y: to }
];

test("the key lists only the land a map shows", () => {
  const layers = { relief: [[square(0, 100)], [square(20, 60)], [square(30, 40)]], neighbours: [[...square(100, 140)]] };
  expect(covers([square(0, 10), square(4, 6)], { x: 5, y: 5 })).toBe(false);
  expect(landSeen(layers, { x: 5, y: 5, width: 10, height: 10 }, false)).toEqual({ classes: [0], sea: false, foreign: false, salt: false });
  expect(landSeen(layers, { x: 32, y: 32, width: 6, height: 6 }, false).classes).toEqual([2]);
  expect(landSeen(layers, { x: 10, y: 10, width: 60, height: 60 }, true)).toEqual({ classes: [0, 1, 2], sea: false, foreign: false, salt: true });
  expect(landSeen(layers, { x: 90, y: 60, width: 60, height: 80 }, false)).toEqual({ classes: [0], sea: true, foreign: true, salt: false });
  expect(allSeen([landSeen(layers, { x: 5, y: 5, width: 10, height: 10 }, false), landSeen(layers, { x: 32, y: 32, width: 6, height: 6 }, true)])).toEqual({ classes: [0, 2], sea: false, foreign: false, salt: true });
});

test("a stop far from the sea has no sea in its key, and a cover map has its ground", async () => {
  const view = trailView(named("wheel-and-heat"), reads(trailsFixture()))!;
  const land = await trailLand(view);
  expect(land.views).toHaveLength(view.stops.length + 1);
  expect(land.views[1].sea).toBe(false);
  expect(land.views[1].classes.length).toBeGreaterThan(0);
  for (const seen of land.views) expect(land.seen.classes).toEqual(expect.arrayContaining(seen.classes));
  const cover = await coverLand(view);
  expect(cover.still.relief?.some((band) => band !== "")).toBe(true);
});
