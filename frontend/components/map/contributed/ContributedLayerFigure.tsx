"use client";

import { useCallback, useMemo, type ReactNode } from "react";

import { DataTable, type DataColumn, type DataRow } from "@/components/charts/DataTable";
import { DatasetCredit } from "@/components/DatasetCredit";
import { failureMessage, useRemote } from "@/components/hooks/useRemote";
import { CONTRIBUTED_POINT_PX, contributedDrawing, shapeFill, strokeTone } from "@/components/map/contributed/contributedDrawing";
import { LAYER_LAYOUT, LayerMap, type LayerView } from "@/components/map/LayerMap";
import { MapRetry } from "@/components/map/MapRetry";
import { MapSourceLine } from "@/components/map/MapSourceLine";
import { Figure } from "@/components/ui/Figure";
import { Skeleton } from "@/components/ui/Skeleton";
import { CLASS_NOUNS, contributedDek, fetchContributedLayer, type ServedLayer, type ServedLayerSummary } from "@/lib/contributedLayers";
import type { PlaceMarker } from "@/lib/mapFamilies";
import { sentenceCase } from "@/lib/mapPhysical";

export const NO_READING = "No reading";

export function contributedView(layer: ServedLayer): LayerView {
  const drawing = contributedDrawing(layer);
  const tone = strokeTone(layer.layer.layerClass);
  const under = (
    <g className="pointer-events-none" data-testid="contributed-under">
      {drawing.shapes ? <path d={drawing.shapes} fillRule="evenodd" fill={shapeFill(layer.layer.layerClass)} stroke={tone} strokeWidth={1.1} vectorEffect="non-scaling-stroke" /> : null}
      {drawing.lines ? <path d={drawing.lines} fill="none" stroke={tone} strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /> : null}
    </g>
  );
  const over = ({ scale }: { scale: number }) =>
    drawing.points.length ? (
      <g className="pointer-events-none" data-testid="contributed-points">
        {drawing.points.map((at, index) => (
          <circle key={index} cx={at.x} cy={at.y} r={CONTRIBUTED_POINT_PX * scale} fill={tone} stroke="var(--map-marker-ring)" strokeWidth={0.75} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    ) : null;
  return { under, over, dek: contributedDek(layer.layer) };
}

function shownValue(value: number | null, unit: string | null): string {
  if (value === null) return NO_READING;
  return unit ? `${value.toLocaleString("en-IN")} ${unit}` : value.toLocaleString("en-IN");
}

export function contributedRows(layer: ServedLayer): { columns: DataColumn[]; rows: DataRow[] } {
  const summary = layer.layer;
  const points = summary.geometry === "POINT";
  const columns: DataColumn[] = [{ key: "feature", label: "Feature", numeric: true }];
  if (points) columns.push({ key: "where", label: "Where" });
  if (summary.variable) columns.push({ key: "value", label: summary.variable, numeric: true });
  if (columns.length === 1) return { columns, rows: [] };
  const rows = layer.features.map((feature, index) => {
    const [longitude, latitude] = feature.paths[0][0];
    const cells: Record<string, ReactNode> = { feature: String(index + 1), value: shownValue(feature.value, summary.unit) };
    if (points) cells.where = `${latitude.toFixed(3)}° N, ${longitude.toFixed(3)}° E`;
    return { key: String(index), cells };
  });
  return { columns, rows };
}

function GeometryKey({ summary }: { summary: ServedLayerSummary }) {
  const tone = strokeTone(summary.layerClass);
  return (
    <p className="inline-flex items-center gap-2 font-ui text-caption text-ink-2" data-testid="contributed-key">
      <svg width={18} height={12} aria-hidden className="shrink-0 [forced-color-adjust:none]">
        {summary.geometry === "POINT" ? <circle cx={9} cy={6} r={4} fill={tone} stroke="var(--map-marker-ring)" /> : null}
        {summary.geometry === "LINE" ? <path d="M1 9 L17 3" stroke={tone} strokeWidth={1.6} fill="none" /> : null}
        {summary.geometry === "SHAPE" ? <rect x={1} y={1} width={16} height={10} fill={shapeFill(summary.layerClass)} stroke={tone} /> : null}
      </svg>
      {sentenceCase(CLASS_NOUNS[summary.layerClass])}
    </p>
  );
}

function ContributedSide({ layer }: { layer: ServedLayer }) {
  return (
    <>
      <GeometryKey summary={layer.layer} />
      <div className="border-t border-rule pt-3" data-testid="layer-credits">
        <DatasetCredit dataset={layer.dataset} methods={[layer.layer.method]} />
      </div>
    </>
  );
}

export function ContributedLayerFigure({ summary, markers, controls }: { summary: ServedLayerSummary; markers: readonly PlaceMarker[]; controls?: ReactNode }) {
  const load = useCallback(() => fetchContributedLayer(summary.code), [summary.code]);
  const layer = useRemote(load);
  const view = useMemo(() => (layer.data ? contributedView(layer.data) : null), [layer.data]);
  const table = useMemo(() => (layer.data ? contributedRows(layer.data) : null), [layer.data]);
  const node = table?.rows.length ? <DataTable caption={summary.title} columns={table.columns} rows={table.rows} /> : undefined;
  return (
    <Figure number={1} kind="map" id="map-figure" title={summary.title} dek={contributedDek(summary)} source={<MapSourceLine caption={layer.data?.caption ?? null} counts={false} />} table={node} valueCount={node ? table?.rows.length : undefined}>
      <div className={LAYER_LAYOUT} data-testid="contributed-layer" data-layer={summary.code}>
        <div className="min-w-0">{view ? <LayerMap title={summary.title} view={view} markers={markers} /> : <Skeleton shape="chart" label="Drawing the layer" />}</div>
        <div className="grid content-start gap-[18px]">
          {controls}
          {layer.failure ? <MapRetry message={failureMessage(layer.failure, "This layer could not be drawn. Try again in a moment.")} onRetry={layer.retry} /> : layer.data ? <ContributedSide layer={layer.data} /> : null}
        </div>
      </div>
    </Figure>
  );
}
