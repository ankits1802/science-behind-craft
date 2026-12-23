import { viewBoxOf } from "@/components/map/basemap";
import { IndiaMapBase } from "@/components/map/IndiaMap";
import { WHOLE_MAP } from "@/components/map/layout";
import { MapAt, MapLabelLayer } from "@/components/map/MapLabelLayer";
import { MapSourceLine } from "@/components/map/MapSourceLine";
import { TrailPin } from "@/components/trails/TrailMap";
import { SiteLink } from "@/components/ui/SiteLink";
import { NARROWEST_PX } from "@/lib/trailsLabels";
import { badgeSpots, trailLine, type TrailRow } from "@/lib/trailsIndex";
import { kmText, trailHref } from "@/lib/trailsView";

const BADGE_GAP_PX = 26;
const UNIT = WHOLE_MAP.width / 420;

function Lines({ rows }: { rows: readonly TrailRow[] }) {
  return rows.map(({ view }) => {
    const points = trailLine(view);
    return (
      <g key={view.slug} data-testid="trail-all-line">
        <path d={points.map((point, index) => `${index === 0 ? "M" : "L"}${point.x} ${point.y}`).join("")} fill="none" stroke="var(--map-label)" strokeWidth={1.4 * UNIT} strokeLinejoin="round" />
        {points.map((point, index) => (
          <circle key={view.stops[index].craft.slug} cx={point.x} cy={point.y} r={2.6 * UNIT} fill="var(--map-marker)" stroke="var(--map-marker-ring)" strokeWidth={0.8 * UNIT} />
        ))}
      </g>
    );
  });
}

function AllMap({ rows }: { rows: readonly TrailRow[] }) {
  const badges = badgeSpots(rows, WHOLE_MAP, BADGE_GAP_PX, NARROWEST_PX);
  return (
    <div className="relative" data-testid="trails-map">
      <svg viewBox={viewBoxOf(WHOLE_MAP)} className="block h-auto w-full rounded-plate" aria-hidden="true" focusable="false">
        <IndiaMapBase />
        <Lines rows={rows} />
        {badges.map(({ at, spot }, index) => (
          <line key={rows[index].view.slug} x1={at.x} y1={at.y} x2={spot.x} y2={spot.y} stroke="var(--map-marker-ring)" strokeWidth={UNIT} />
        ))}
      </svg>
      <MapLabelLayer>
        {badges.map(({ spot }, index) => (
          <MapAt key={rows[index].view.slug} frame={WHOLE_MAP} at={spot}>
            <TrailPin number={rows[index].number} />
          </MapAt>
        ))}
      </MapLabelLayer>
    </div>
  );
}

export function TrailsAll({ rows }: { rows: readonly TrailRow[] }) {
  return (
    <section id="trails-map" aria-labelledby="trails-map-h" className="grid min-w-0 gap-4">
      <h2 id="trails-map-h" className="font-headline text-h2 text-ink-1">
        Every trail on one map
      </h2>
      <div className="grid min-w-0 gap-6 lg:grid-cols-2 lg:gap-10">
        <figure className="grid min-w-0 content-start gap-2">
          <AllMap rows={rows} />
          <figcaption className="font-ui text-caption text-ink-3">
            A dot is a stop, a line joins the stops of one trail, and the number, set at one of a trail&rsquo;s stops, is its place in the list. The lines are straight and follow no road. <MapSourceLine caption={rows[0].view.boundaryCaption} counts={false} />
          </figcaption>
        </figure>
        <ol className="grid min-w-0 content-start">
          {rows.map(({ number, view }) => (
            <li key={view.slug} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2 border-t border-rule py-3">
              <span className="font-ui text-ui font-semibold text-ink-1 [font-variant-numeric:lining-nums_tabular-nums]" aria-hidden="true">
                {number}
              </span>
              <div className="grid min-w-0 gap-1">
                <SiteLink href={trailHref(view.slug)} className="kv-link font-reading text-body pointer-coarse:min-h-11">
                  {view.title}
                </SiteLink>
                <p className="font-ui text-label text-ink-3">
                  {view.stops.map((stop) => stop.town).join(", ")} · {kmText(view.totalKm)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
