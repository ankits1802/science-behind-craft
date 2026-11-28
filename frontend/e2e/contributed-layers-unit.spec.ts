import { expect, test } from "@playwright/test";
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { contributedRows, contributedView, NO_READING } from "@/components/map/contributed/ContributedLayerFigure";
import { contributedDrawing } from "@/components/map/contributed/contributedDrawing";
import { pickerOptions } from "@/components/map/LayerPicker";
import { project } from "@/components/map/projection";
import { chosenContributed, CONTRIBUTED_GROUP, CONTRIBUTED_LAYER_PATH, contributedDek, contributedValue, servedLayerListShape, servedLayerShape, type ServedLayer, type ServedLayerList, type ServedLayerSummary } from "@/lib/contributedLayers";
import { parseShape } from "@/lib/shape";

const DATASET = { code: "KV_CLAY_PITS", title: "Clay pits of Kachchh", publisher: "A state geological survey", edition: "2025", period: "2025", nativeResolution: "point sites", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0/", attribution: "A state geological survey", citation: "A state geological survey (2025). Clay pits of Kachchh.", url: "https://example.org/clay-pits.geojson", version: "1", crs: "EPSG:4326", redistributable: true, landingUrl: "https://example.org/clay-pits", readOn: "2026-11-23", sha256: "a".repeat(64) };
const PITS: ServedLayerSummary = { code: "KV_CLAY_PITS", title: "Clay pits of Kachchh", layerClass: "POINT_SITES", geometry: "POINT", features: 2, variable: "clay pits recorded at the site", unit: "count", valueProperty: "pits", method: "counted from the survey's site records" };
const LAKES: ServedLayerSummary = { code: "KV_TANKS", title: "Village tanks", layerClass: "LAKES", geometry: "SHAPE", features: 1, variable: null, unit: null, valueProperty: null, method: "traced from the survey sheets" };
const RIVERS: ServedLayerSummary = { ...LAKES, code: "KV_STREAMS", title: "Seasonal streams", layerClass: "RIVERS", geometry: "LINE" };
const LIST: ServedLayerList = { schemaVersion: 1, layers: [PITS, LAKES], datasets: [DATASET], outlineCaption: "External boundaries of India as depicted by Survey of India." };

function served(layer: ServedLayerSummary, features: ServedLayer["features"]): ServedLayer {
  return { schemaVersion: 1, layer, dataset: DATASET, caption: LIST.outlineCaption, features, version: "b".repeat(64) };
}

const SITES = served(PITS, [
  { paths: [[[69.75, 23.25]]], value: 4 },
  { paths: [[[72.5, 22.5]]], value: null }
]);
const TANK = served(LAKES, [{ paths: [[[70, 23], [71, 23], [71, 24], [70, 23]]], value: null }]);
const STREAM = served(RIVERS, [{ paths: [[[70, 23], [70.5, 23.5]]], value: null }]);

test("the client parses an approved layer as the backend writes it and refuses a position that is not a pair", () => {
  expect(parseShape(servedLayerShape, JSON.parse(JSON.stringify(SITES)))).toEqual(SITES);
  expect(parseShape(servedLayerListShape, JSON.parse(JSON.stringify(LIST)))).toEqual(LIST);
  const tripled = { ...SITES, features: [{ paths: [[[69.75, 23.25, 4]]], value: 4 }] };
  expect(() => parseShape(servedLayerShape, tripled)).toThrow(/longitude, latitude/);
  expect(CONTRIBUTED_LAYER_PATH("KV_CLAY_PITS")).toBe("/map/contributed-layers/KV_CLAY_PITS");
});

test("only a layer the server lists as approved is chosen, by its prefixed code", () => {
  expect(chosenContributed(LIST, contributedValue("KV_CLAY_PITS"))).toEqual(PITS);
  expect(chosenContributed(LIST, contributedValue("KV_WAITING_PITS"))).toBeNull();
  expect(chosenContributed(LIST, "KV_CLAY_PITS")).toBeNull();
  expect(chosenContributed(null, contributedValue("KV_CLAY_PITS"))).toBeNull();
});

test("the picker offers the approved layers last, in their own group, and nothing more without them", () => {
  const options = pickerOptions(null, LIST);
  expect(options.slice(3).map((option) => [option.value, option.group, option.hint])).toEqual([
    ["contributed:KV_CLAY_PITS", CONTRIBUTED_GROUP, "A state geological survey"],
    ["contributed:KV_TANKS", CONTRIBUTED_GROUP, "Lakes"]
  ]);
  expect(pickerOptions(null, null)).toHaveLength(3);
});

test("points are drawn as discs at their projected places, a lake as a filled ring, a stream as a line", () => {
  const sites = contributedDrawing(SITES);
  expect(sites.points).toEqual([project(69.75, 23.25), project(72.5, 22.5)]);
  expect([sites.lines, sites.shapes]).toEqual(["", ""]);
  const over = renderToStaticMarkup(createElement(Fragment, null, contributedView(SITES).over({ frame: { x: 0, y: 0, width: 10, height: 10 }, scale: 1 })));
  expect(over.match(/<circle/g)).toHaveLength(2);
  const lake = renderToStaticMarkup(createElement(Fragment, null, contributedView(TANK).under));
  expect(lake).toContain('fill-rule="evenodd"');
  expect(lake).toContain('fill="var(--map-water)"');
  const stream = renderToStaticMarkup(createElement(Fragment, null, contributedView(STREAM).under));
  expect(stream).toContain('fill="none"');
  expect(stream).toContain('stroke="var(--map-river)"');
  expect(contributedDrawing(STREAM).lines.startsWith("M")).toBe(true);
});

test("the table lists each site where it is and its value, and a null reading in words", () => {
  const { columns, rows } = contributedRows(SITES);
  expect(columns.map((column) => column.label)).toEqual(["Feature", "Where", "clay pits recorded at the site"]);
  expect(rows.map((row) => [row.cells.feature, row.cells.where, row.cells.value])).toEqual([
    ["1", "23.250° N, 69.750° E", "4 count"],
    ["2", "22.500° N, 72.500° E", NO_READING]
  ]);
  expect(contributedRows(STREAM).rows).toEqual([]);
  expect(contributedDek(PITS)).toBe("2 sites, each with its clay pits recorded at the site in count as the dataset states it.");
  expect(contributedDek(LAKES)).toBe("1 lake, as the dataset records it.");
  expect(contributedDek({ ...RIVERS, features: 12 })).toBe("12 rivers, as the dataset records them.");
});
