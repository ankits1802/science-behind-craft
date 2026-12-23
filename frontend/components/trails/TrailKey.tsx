import { FOREIGN_EXTRA, MapLegend, WATER_EXTRA } from "@/components/map/ChoroplethLegend";
import { reliefSteps } from "@/components/map/physical/PhysicalSide";
import { DatasetCredit } from "@/components/DatasetCredit";
import { MapSourceLine } from "@/components/map/MapSourceLine";
import { GROUND_DATASETS, groundSteps } from "@/lib/trailsGround";
import { PLACE_SOURCES } from "@/lib/trailPlaces";
import type { LandSeen, TrailLand } from "@/lib/trailsLandView";
import type { TrailView } from "@/lib/trailsView";
import { cn } from "@/lib/utils";

const RIVER_EXTRA = { key: "rivers", label: "Rivers and streams", fill: "var(--map-river)" };
const RANN_EXTRA = { key: "salt", label: "Salt flat: the Great and Little Rann", fill: "var(--map-salt)", edge: "var(--map-salt-hatch)", dashed: true };

export function landKey(seen: LandSeen) {
  return {
    steps: reliefSteps().filter((_, at) => seen.classes.includes(at)),
    extras: [...(seen.salt ? [RANN_EXTRA] : []), ...(seen.foreign ? [FOREIGN_EXTRA] : []), ...(seen.sea ? [WATER_EXTRA] : [])]
  };
}

export function TrailKey({ view, land, seen, className }: { view: TrailView; land: TrailLand; seen: LandSeen; className?: string }) {
  const { ground, still } = land;
  const key = landKey(seen);
  const steps = ground ? groundSteps(ground) : key.steps;
  const waters = ground && (still.waters || still.rivers?.length) ? [RIVER_EXTRA] : [];
  const extras = [...waters, ...key.extras];
  return (
    <div className={cn("min-w-0 content-start gap-3 font-ui text-caption text-ink-3", className)} data-testid="trail-key">
      <p>
        Each stop is placed at its town. Lines join the towns in trail order; distances are straight lines, not roads. <MapSourceLine caption={view.boundaryCaption} counts={false} />
      </p>
      <MapLegend title="Height of the land" steps={steps} extras={extras} />
      <details>
        <summary className="cursor-pointer text-indigo">Sources of the map</summary>
        <div className="mt-2 grid gap-2">
          <p>
            Town positions:{" "}
            {Object.values(PLACE_SOURCES).map((source, index) => (
              <span key={source.title}>
                {index > 0 ? "; " : ""}
                <a className="kv-link" href={source.url}>
                  © {source.title}
                </a>{" "}
                ({source.licence}, read {source.read})
              </span>
            ))}
            .
          </p>
          {ground ? GROUND_DATASETS.map((dataset) => <DatasetCredit key={dataset.code} dataset={dataset} />) : null}
          {land.still.credits?.map((dataset) => <DatasetCredit key={dataset.code} dataset={dataset} />)}
        </div>
      </details>
    </div>
  );
}
