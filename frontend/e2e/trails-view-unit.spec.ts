import { expect, test } from "@playwright/test";

import { readTrail, TRAILS_UNAVAILABLE } from "@/lib/trailsServer";
import { frameFor, labelSides, legPoints, spreadBoxes, spreadSpots, within } from "@/lib/trailsMap";
import { TRAILS, type Trail } from "@/lib/trails";
import { MIN_STOPS, kmText, shownKm, straightKm, trailClimate, trailView, type TrailReads } from "@/lib/trailsView";
import { heatStep, readingText, climateStops, yearFinding } from "@/lib/trailsYear";

import { trailsFixture, type TrailsFixture } from "./trailsSmokeApi";

const printing = TRAILS.find((trail) => trail.slug === "printing-and-the-rains")!;

function reads(fixture: TrailsFixture): TrailReads {
  return {
    points: fixture.points,
    pages: new Map(Object.entries(fixture.pages)),
    districts: new Map(Object.entries(fixture.districts).map(([lgd, district]) => [Number(lgd), district]))
  };
}

const crafts = (trail: Trail, fixture: TrailsFixture) => trailView(trail, reads(fixture))?.stops.map((stop) => stop.craft.slug) ?? null;

function withdraw(fixture: TrailsFixture, craft: string, claims: readonly string[]): TrailsFixture {
  fixture.pages[craft].claims = fixture.pages[craft].claims.filter((claim) => !claims.includes(claim.id));
  return fixture;
}

test("every trail holds four to seven stops, no neighbouring pair in one district and no photograph twice", () => {
  const photographs = TRAILS.flatMap((trail) => trail.stops.map((stop) => stop.photo.id));
  expect(new Set(photographs).size).toBe(photographs.length);
  for (const trail of TRAILS) {
    expect(trail.stops.length).toBeGreaterThanOrEqual(4);
    expect(trail.stops.length).toBeLessThanOrEqual(7);
    expect(trail.stops.map((stop) => stop.craft)).toContain(trail.cover);
    trail.stops.slice(1).forEach((stop, index) => expect(stop.district).not.toBe(trail.stops[index].district));
  }
});

test("every trail draws every stop with its sentences, its photograph and its climate", () => {
  const fixture = trailsFixture();
  for (const trail of TRAILS) {
    const view = trailView(trail, reads(fixture))!;
    expect(view.stops.map((stop) => stop.craft.slug)).toEqual(trail.stops.map((stop) => stop.craft));
    for (const [index, stop] of view.stops.entries()) {
      expect(stop.see.map((claim) => claim.id)).toEqual(trail.stops[index].see);
      expect(stop.season?.claim.id).toBe(trail.stops[index].season?.claim);
      expect(stop.picture, `${trail.slug} ${stop.craft.slug}`).not.toBeNull();
      expect(stop.climate).not.toBeNull();
    }
    expect(view.cover).not.toBeNull();
  }
});

test("a stop whose sentences are all withdrawn drops by itself and the rest stay in order", () => {
  const fixture = withdraw(trailsFixture(), "Bagru-Hand-Block-Print", printing.stops[1].see);
  expect(crafts(printing, fixture)).toEqual(["Kutch-Ajrakh", "Dabu-Hand-Block-Printing", "Bagh-Prints-Of-Madhya-Pradesh"]);
});

test("on a trail joined by the rains, a withdrawn season fact takes its stop", () => {
  const fixture = withdraw(trailsFixture(), "Kutch-Ajrakh", [printing.stops[0].season!.claim]);
  expect(crafts(printing, fixture)).toEqual(["Bagru-Hand-Block-Print", "Dabu-Hand-Block-Printing", "Bagh-Prints-Of-Madhya-Pradesh"]);
});

test("on any other trail, a withdrawn season fact leaves the stop and takes only its season", () => {
  const polished = TRAILS.find((trail) => trail.slug === "polished-until-it-shines")!;
  const fixture = withdraw(trailsFixture(), "Mahabalipuram-Stone-Sculpture", [polished.stops[0].season!.claim]);
  const view = trailView(polished, reads(fixture))!;
  expect(view.stops[0].season).toBeNull();
  expect(view.stops).toHaveLength(polished.stops.length);
});

test("a craft that leaves its district on the map drops its stop", () => {
  const fixture = trailsFixture();
  fixture.points = fixture.points.map((point) => (point.key === "district-95" ? { ...point, crafts: [] } : point));
  expect(crafts(printing, fixture)).toEqual(["Kutch-Ajrakh", "Bagru-Hand-Block-Print", "Bagh-Prints-Of-Madhya-Pradesh"]);
});

test("a trail left under three stops is not a trail", () => {
  expect(MIN_STOPS).toBe(3);
  const fixture = trailsFixture();
  delete fixture.pages["Kutch-Ajrakh"];
  delete fixture.pages["Bagru-Hand-Block-Print"];
  expect(trailView(printing, reads(fixture))).toBeNull();
});

function served(fixture: TrailsFixture, failing: string, status: number) {
  const fetcher = (async (input: RequestInfo | URL) => {
    const path = new URL(String(input)).pathname;
    if (path === failing) return new Response("{}", { status });
    const page = /^\/api\/crafts\/(.+)\/page$/.exec(path);
    const district = /^\/api\/map\/districts\/(\d+)$/.exec(path);
    const body = page ? fixture.pages[page[1]] : district ? fixture.districts[district[1]] : fixture.points;
    return new Response(JSON.stringify(body), { status: 200 });
  }) as typeof fetch;
  return { fetcher, env: { API_ORIGIN: "http://127.0.0.1:8000" } };
}

test("a craft page that is gone drops the stop, and a read that fails is not taken for one", async () => {
  const path = "/api/crafts/Bagru-Hand-Block-Print/page";
  const gone = await readTrail(printing, served(trailsFixture(), path, 404));
  expect(gone?.stops.map((stop) => stop.craft.slug)).not.toContain("Bagru-Hand-Block-Print");
  expect(gone?.stops).toHaveLength(3);
  await expect(readTrail(printing, served(trailsFixture(), path, 500))).rejects.toThrow(TRAILS_UNAVAILABLE);
});

test("distance is the straight line between the district points", () => {
  expect(straightKm({ latitude: 0, longitude: 0 }, { latitude: 0, longitude: 1 })).toBeCloseTo(111.19, 1);
  expect(straightKm({ latitude: 10, longitude: 75 }, { latitude: 11, longitude: 75 })).toBeCloseTo(111.19, 1);
  expect(kmText(shownKm(111.19))).toBe("110 km");
  expect(kmText(shownKm(42))).toBe("40 km");
  const view = trailView(printing, reads(trailsFixture()))!;
  expect(view.totalKm).toBe(view.stops.reduce((total, stop) => total + (stop.legKm ?? 0), 0));
});

test("the year is the twelve stored months, and is left out when a month is missing", () => {
  const district = trailsFixture().districts["449"];
  const climate = trailClimate(district)!;
  expect(climate.temperature).toHaveLength(12);
  expect(climate.temperature[4]).toBeCloseTo(31.93, 1);
  expect(climate.rain[6]).toBeCloseTo(181.46, 1);
  district.land!.facets[0].values = district.land!.facets[0].values.filter((value) => !value.period.endsWith("-03"));
  expect(trailClimate(district)).toBeNull();
});

test("heat falls into six steps and the month reads in degrees and millimetres", () => {
  expect([17.9, 18, 25.9, 26, 31.9, 32].map(heatStep)).toEqual([1, 2, 3, 4, 5, 6]);
  const stops = climateStops(trailView(printing, reads(trailsFixture()))!.stops);
  expect(readingText(stops[0], 6)).toBe("30 °C · 181 mm");
  expect(yearFinding(stops)).toMatch(/at least \d+% of the year's rain falls between June and September$/);
});

test("the camera holds the leg being walked and marks never sit on one another", () => {
  expect(legPoints(["a", "b", "c", "d"], -1)).toEqual(["a", "b", "c", "d"]);
  expect(legPoints(["a", "b", "c", "d"], 0)).toEqual(["a"]);
  expect(legPoints(["a", "b", "c", "d"], 2)).toEqual(["b", "c"]);
  const frame = frameFor([{ latitude: 20, longitude: 75 }, { latitude: 22, longitude: 80 }], 0.1, 1000);
  expect(frame.height).toBeCloseTo(frame.width * 0.9, 5);
  const [first, second] = spreadSpots([{ x: 10, y: 10 }, { x: 10, y: 10 }], { x: 0, y: 0, width: 420, height: 378 }, 30);
  expect(Math.hypot(second.x - first.x, second.y - first.y)).toBeCloseTo(30, 1);
});

test("a stop's name is written away from its nearest neighbour and inside the frame", () => {
  const frame = { x: 0, y: 0, width: 100, height: 90 };
  expect(labelSides([{ x: 45, y: 40 }, { x: 55, y: 40 }], frame)).toEqual(["end", "start"]);
  expect(labelSides([{ x: 90, y: 10 }, { x: 10, y: 10 }], frame)).toEqual(["end", "start"]);
});

test("a mark outside the frame is not drawn and two gauges never share a column of the map", () => {
  const frame = { x: 0, y: 0, width: 320, height: 320 };
  expect([{ x: 10, y: 10 }, { x: -1, y: 10 }, { x: 10, y: 321 }].map((spot) => within(spot, frame))).toEqual([true, false, false]);
  const [upper, lower, far] = spreadBoxes([{ x: 100, y: 100 }, { x: 104, y: 160 }, { x: 104, y: 300 }], frame, { width: 40, height: 90 }, 320);
  expect(lower.x - upper.x).toBeCloseTo(40, 1);
  expect([upper.y, lower.y, far.x]).toEqual([100, 160, 104]);
});
