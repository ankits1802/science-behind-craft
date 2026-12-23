import { FOREIGN_EXTRA, MapLegend, WATER_EXTRA } from "@/components/map/ChoroplethLegend";
import { reliefSteps } from "@/components/map/physical/PhysicalSide";
import { DatasetCredit } from "@/components/DatasetCredit";
import { MapSourceLine } from "@/components/map/MapSourceLine";
import { GROUND_DATASETS, groundSteps } from "@/lib/trailsGround";
import { PLACE_SOURCES } from "@/lib/trailPlaces";
import type { TrailLand } from "@/lib/trailsLandView";
import type { TrailView } from "@/lib/trailsView";
import { cn } from "@/lib/utils";

const RIVER_EXTRA = { key: "rivers", label: "Rivers and streams", fill: "var(--map-river)" };
const RANN_EXTRA = { key: "salt", label: "Salt flat: the Great and Little Rann", fill: "var(--map-salt)", edge: "var(--map-salt-hatch)", dashed: true };

export function TrailKey({ view, land, className }: { view: TrailView; land: TrailLand; className?: string }) {
  const { ground, still } = land;
  const steps = ground ? groundSteps(ground) : reliefSteps().filter((_, at) => still.relief?.[at]);
  const waters = ground && (still.waters || still.rivers?.length) ? [RIVER_EXTRA] : [];
  const extras = [...waters, ...(land.salt ? [RANN_EXTRA] : []), ...(still.neighbours ? [FOREIGN_EXTRA] : []), ...(!ground || ground.sea ? [WATER_EXTRA] : [])];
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
