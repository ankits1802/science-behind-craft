"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { CitationChips } from "@/components/answer/CitationContext";
import { LABEL_FONT, LABEL_HALO } from "@/components/map/MapLabelLayer";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import { TrailMap } from "@/components/trails/TrailMap";
import { Button } from "@/components/ui/button";
import { DatasetCredit } from "@/components/DatasetCredit";
import { MONTHS, MONTH_NAMES, monthInitial, monthsText, rainText } from "@/lib/seasonsView";
import type { TrailLand } from "@/lib/trailsLandView";
import { yearFrame } from "@/lib/trailsMap";
import { HEAT_LABELS, climateRows, climateStops, heatStep, mostRain, readingText, wettestOnTrail, yearFinding, type ClimateStop } from "@/lib/trailsYear";
import type { TrailView } from "@/lib/trailsView";
import { cn } from "@/lib/utils";

const MONTH_MS = 1100;
const GAUGE_PX = 64;
const GAUGE_BOX = { width: 42, height: 92 };
const YEAR_MAP_PX = 320;

function Gauge({ number, stop, month, most }: { number: number; stop: ClimateStop; month: number; most: number }) {
  const rain = stop.climate.rain[month];
  const height = Math.max(2, (rain / most) * GAUGE_PX);
  return (
    <g data-testid="trail-gauge">
      <rect x={13} y={12 - GAUGE_PX} width={9} height={GAUGE_PX} fill="var(--map-label-halo)" stroke="var(--map-marker-ring)" strokeWidth={1} />
      <rect x={13} y={12 - height} width={9} height={height} fill="var(--series-rain)" className="kv-trail-water" />
      <circle r={13} fill={`var(--heat-${heatStep(stop.climate.temperature[month])})`} stroke="var(--map-marker-ring)" strokeWidth={1.5} className="kv-trail-water" />
      <circle r={8} fill="var(--map-marker)" />
      <text textAnchor="middle" dominantBaseline="central" fill="var(--map-label)" className="font-ui font-semibold [font-variant-numeric:lining-nums_tabular-nums]" style={{ fontSize: LABEL_FONT }} data-map-label="">
        {number}
      </text>
      <text y={28} textAnchor="middle" fill="var(--map-label)" stroke="var(--map-label-halo)" strokeWidth={LABEL_HALO} strokeLinejoin="round" paintOrder="stroke" className="font-ui [font-variant-numeric:lining-nums_tabular-nums]" style={{ fontSize: LABEL_FONT }} data-map-label="">
        {Math.round(stop.climate.temperature[month])}°
      </text>
    </g>
  );
}

function useYearClock(start: number) {
  const host = useRef<HTMLDivElement | null>(null);
  const moving = useMotionAllowed();
  const [month, setMonth] = useState(start);
  const [wanted, setWanted] = useState(true);
  const [seen, setSeen] = useState(false);
  const playing = moving && wanted && seen;

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setMonth((now) => (now + 1) % 12), MONTH_MS);
    return () => window.clearInterval(timer);
  }, [playing]);

  const choose = (next: number) => {
    setWanted(false);
    setMonth(next);
  };
  return { host, month, moving, wanted, playing, choose, toggle: () => setWanted((now) => !now) };
}

export function TrailYear({ view, land }: { view: TrailView; land: TrailLand }) {
  const stops = useMemo(() => climateStops(view.stops), [view.stops]);
  const { host, month, moving, wanted, playing, choose, toggle } = useYearClock(stops.length ? wettestOnTrail(stops) : 0);
  const mapStops = useMemo(() => stops.map((stop) => ({ key: stop.craft.slug, name: stop.town, latitude: stop.latitude, longitude: stop.longitude })), [stops]);
  const frame = useMemo(() => yearFrame(mapStops), [mapStops]);
  const names = useMemo(() => ({ states: view.states, cities: [] }), [view.states]);
  if (stops.length === 0) return null;
  const most = mostRain(stops);
  const rows = climateRows(stops);
  const mapped = rows.length > 1;
  const finding = yearFinding(rows.map((row) => row[0]));
  const numberOf = (stop: ClimateStop) => view.stops.indexOf(stop) + 1;

  return (
    <section id="trail-year" aria-labelledby="trail-year-h" className="grid min-w-0 gap-6 border-t border-ink-1 pt-6" data-testid="trail-year">
      <div className="grid gap-2">
        <p className="kicker">Climate, not advice</p>
        <h2 id="trail-year-h" className="font-headline text-h2 text-ink-1">
          A year of heat and rain along the trail
        </h2>
        {finding ? <p className="max-w-measure font-reading text-lede text-ink-2">{finding}.</p> : null}
      </div>
      <div ref={host} className={cn("grid min-w-0 items-start gap-8", mapped && "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]")}>
        <figure className="kv-trail-yearmap grid gap-3" data-testid="trail-year-head">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-headline text-h3 text-ink-1" data-testid="trail-month" aria-live={playing ? "off" : "polite"}>
              {MONTH_NAMES[month]}
            </p>
            {moving ? (
              <Button type="button" variant="quiet" size="sm" onClick={toggle} className="print:hidden">
                {wanted ? "Pause" : "Play the year"}
              </Button>
            ) : null}
          </div>
          {mapped ? (
            <>
              <TrailMap stops={mapStops} frame={frame} land={land} names={names} markBox={GAUGE_BOX} widthPx={YEAR_MAP_PX} mark={({ index }) => <Gauge number={numberOf(stops[index])} stop={stops[index]} month={month} most={most} />} />
              <figcaption className="font-ui text-caption text-ink-3">Ring: how warm the month is. Column: its rain; a full column is {rainText(most)}.</figcaption>
            </>
          ) : (
            <figcaption className="font-ui text-caption text-ink-3">The stops share one district, so they share one year. A full column is {rainText(most)} of rain.</figcaption>
          )}
        </figure>
        <div className="grid min-w-0 gap-4">
          <div className="kv-trail-months print:hidden" role="group" aria-label="Choose a month">
            {MONTHS.map((number) => (
              <button key={number} type="button" className="kv-trail-month" aria-pressed={month === number - 1} onClick={() => choose(number - 1)}>
                <span aria-hidden="true">{monthInitial(number)}</span>
                <span className="sr-only">{MONTH_NAMES[number - 1]}</span>
              </button>
            ))}
          </div>
          <ul className="grid gap-6">
            {rows.map((row) => (
              <li key={row[0].craft.slug} className="grid gap-2" data-testid="trail-row">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 font-ui text-ui text-ink-1">
                  <ul className="grid">
                    {row.map((stop) => (
                      <li key={stop.craft.slug} className="font-semibold">
                        {numberOf(stop)} · {stop.craft.name}, {stop.town}
                      </li>
                    ))}
                  </ul>
                  <span className="text-ink-2 [font-variant-numeric:lining-nums_tabular-nums]">
                    {MONTH_NAMES[month].slice(0, 3)} · {readingText(row[0], month)}
                  </span>
                </div>
                <div className="kv-trail-strip" aria-hidden="true">
                  {MONTHS.map((number) => (
                    <span key={number} className={cn("kv-trail-cell", month === number - 1 && "kv-trail-cell-on")}>
                      <span className="kv-trail-heat" style={{ background: `var(--heat-${heatStep(row[0].climate.temperature[number - 1])})` }} />
                      <span className="kv-trail-rain">
                        <span style={{ blockSize: `${(row[0].climate.rain[number - 1] / most) * 100}%` }} />
                      </span>
                      <span className={cn("kv-trail-mark", row.some((stop) => stop.season?.months.includes(number)) && "kv-trail-mark-on")} />
                    </span>
                  ))}
                </div>
                {row.map((stop) =>
                  stop.season ? (
                    <p key={stop.craft.slug} className="font-ui text-label text-ink-2" data-cite-host="">
                      {row.length > 1 ? `${numberOf(stop)} · ` : ""}
                      <span className="font-semibold text-ink-1">{stop.season.tag}</span>
                      <CitationChips citations={stop.season.claim.citations} />
                      {stop.season.months.length ? ` (${monthsText(stop.season.months)}, underlined)` : ""}
                    </p>
                  ) : null
                )}
              </li>
            ))}
          </ul>
          <p className="kv-trail-letters font-ui text-caption text-ink-3" aria-hidden="true">
            {MONTHS.map((number) => (
              <span key={number}>{monthInitial(number)}</span>
            ))}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-ui text-caption text-ink-3">
            <span>Mean temperature, °C:</span>
            {HEAT_LABELS.map((label, index) => (
              <span key={label} className="inline-flex items-center gap-1">
                <span className="kv-trail-swatch" style={{ background: `var(--heat-${index + 1})` }} />
                {label}
              </span>
            ))}
          </div>
          <details className="font-ui text-label text-ink-2">
            <summary className="cursor-pointer text-indigo">All the monthly values</summary>
            <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="Monthly values">
              <table className="w-full text-start [font-variant-numeric:lining-nums_tabular-nums]">
                <thead>
                  <tr>
                    <th scope="col" className="pe-3 text-start">Month</th>
                    {rows.map((row) => (
                      <th key={row[0].craft.slug} scope="col" className="pe-3 text-start">{row[0].districtName}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MONTHS.map((number) => (
                    <tr key={number} className="border-t border-rule">
                      <th scope="row" className="pe-3 text-start">{MONTH_NAMES[number - 1]}</th>
                      {rows.map((row) => (
                        <td key={row[0].craft.slug} className="whitespace-nowrap pe-3">{readingText(row[0], number - 1)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </div>
      <p className="max-w-measure font-ui text-caption text-ink-3">
        Temperature by month: CHELSA, 1981–2010. Rain by month: CHIRPS, 1981–2025. Each is averaged over the whole district.
      </p>
      <div className="grid gap-3">
        {view.datasets
          .filter((dataset) => dataset.code.startsWith("CHELSA") || dataset.code.startsWith("CHIRPS"))
          .map((dataset) => (
            <DatasetCredit key={dataset.code} dataset={dataset} />
          ))}
      </div>
    </section>
  );
}
