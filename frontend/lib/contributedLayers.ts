import { apiFetch } from "@/lib/api";
import { sentenceCase } from "@/lib/mapPhysical";
import { datasetShape, type RegionDataset } from "@/lib/regionContract";
import { list, nullable, number, object, oneOf, parseShape, positive, ShapeError, text, type Shape } from "@/lib/shape";

export const CONTRIBUTED_LAYERS_PATH = "/map/contributed-layers";
export const CONTRIBUTED_LAYER_PATH = (code: string) => `${CONTRIBUTED_LAYERS_PATH}/${encodeURIComponent(code)}`;
export const CONTRIBUTED_PREFIX = "contributed:";
export const CONTRIBUTED_GROUP = "Contributed layers";
export const LAYER_CLASSES = ["RIVERS", "BASIN_REACHES", "LAKES", "COUNTRY_OUTLINES", "RELIEF_BANDS", "DISTRICT_SHAPES", "POINT_SITES"] as const;
export const GEOMETRIES = ["POINT", "LINE", "SHAPE"] as const;

export type LayerClassName = (typeof LAYER_CLASSES)[number];
export type Geometry = (typeof GEOMETRIES)[number];
export type Position = [number, number];
export type ServedFeature = { paths: Position[][]; value: number | null };
export type ServedLayerSummary = {
  code: string;
  title: string;
  layerClass: LayerClassName;
  geometry: Geometry;
  features: number;
  variable: string | null;
  unit: string | null;
  valueProperty: string | null;
  method: string;
};
export type ServedLayerList = { schemaVersion: 1; layers: ServedLayerSummary[]; datasets: RegionDataset[]; outlineCaption: string };
export type ServedLayer = { schemaVersion: 1; layer: ServedLayerSummary; dataset: RegionDataset; caption: string; features: ServedFeature[]; version: string };

export const CLASS_NOUNS: Record<LayerClassName, string> = {
  RIVERS: "rivers",
  BASIN_REACHES: "basin reaches",
  LAKES: "lakes",
  COUNTRY_OUTLINES: "country outlines",
  RELIEF_BANDS: "relief bands",
  DISTRICT_SHAPES: "district shapes",
  POINT_SITES: "sites"
};

const CLASS_NOUN_ONE: Record<LayerClassName, string> = {
  RIVERS: "river",
  BASIN_REACHES: "basin reach",
  LAKES: "lake",
  COUNTRY_OUTLINES: "country outline",
  RELIEF_BANDS: "relief band",
  DISTRICT_SHAPES: "district shape",
  POINT_SITES: "site"
};

const PAIR = "a [longitude, latitude] pair";
const position: Shape<Position> = {
  expected: PAIR,
  parse(value, path) {
    const pair = list(number).parse(value, path);
    if (pair.length !== 2) throw new ShapeError(path, PAIR);
    return [pair[0], pair[1]];
  }
};

const summaryShape = object<ServedLayerSummary>({
  code: text,
  title: text,
  layerClass: oneOf(LAYER_CLASSES),
  geometry: oneOf(GEOMETRIES),
  features: positive,
  variable: nullable(text),
  unit: nullable(text),
  valueProperty: nullable(text),
  method: text
});

export const servedLayerListShape = object<ServedLayerList>({
  schemaVersion: oneOf([1] as const),
  layers: list(summaryShape),
  datasets: list(datasetShape),
  outlineCaption: text
});

export const servedLayerShape = object<ServedLayer>({
  schemaVersion: oneOf([1] as const),
  layer: summaryShape,
  dataset: datasetShape,
  caption: text,
  features: list(object<ServedFeature>({ paths: list(list(position, 1), 1), value: nullable(number) }), 1),
  version: text
});

export async function fetchContributedLayers(): Promise<ServedLayerList> {
  return parseShape(servedLayerListShape, await apiFetch<unknown>(CONTRIBUTED_LAYERS_PATH, {}, { revalidateFromHttpCache: true }));
}

export async function fetchContributedLayer(code: string): Promise<ServedLayer> {
  return parseShape(servedLayerShape, await apiFetch<unknown>(CONTRIBUTED_LAYER_PATH(code), {}, { revalidateFromHttpCache: true }));
}

export function contributedValue(code: string): string {
  return `${CONTRIBUTED_PREFIX}${code}`;
}

export function chosenContributed(list: ServedLayerList | null, requested: string | null): ServedLayerSummary | null {
  if (!list || !requested?.startsWith(CONTRIBUTED_PREFIX)) return null;
  const code = requested.slice(CONTRIBUTED_PREFIX.length);
  return list.layers.find((layer) => layer.code === code) ?? null;
}

export function contributedOptions(list: ServedLayerList | null): { value: string; label: string; group: string; hint: string }[] {
  if (!list) return [];
  const publishers = new Map(list.datasets.map((dataset) => [dataset.code, dataset.publisher ?? dataset.title]));
  return list.layers.map((layer) => ({ value: contributedValue(layer.code), label: layer.title, group: CONTRIBUTED_GROUP, hint: publishers.get(layer.code) ?? sentenceCase(CLASS_NOUNS[layer.layerClass]) }));
}

export function contributedDek(layer: ServedLayerSummary): string {
  const one = layer.features === 1;
  const counted = `${layer.features.toLocaleString("en-IN")} ${(one ? CLASS_NOUN_ONE : CLASS_NOUNS)[layer.layerClass]}`;
  if (!layer.variable) return `${counted}, as the dataset records ${one ? "it" : "them"}.`;
  return `${counted}, ${one ? "with" : "each with"} its ${layer.variable}${layer.unit ? ` in ${layer.unit}` : ""} as the dataset states it.`;
}
