import { FOREIGN_EXTRA, MapLegend, WATER_EXTRA } from "@/components/map/ChoroplethLegend";
import { reliefSteps } from "@/components/map/physical/PhysicalSide";
import { DatasetCredit } from "@/components/DatasetCredit";
import { MapSourceLine } from "@/components/map/MapSourceLine";
import { PLACE_SOURCES } from "@/lib/trailPlaces";
import type { TrailLand } from "@/lib/trailsLandView";
import type { TrailView } from "@/lib/trailsView";
import { cn } from "@/lib/utils";

const RANN_EXTRA = { key: "salt", label: "Salt flat: the Great and Little Rann", fill: "var(--map-salt)", edge: "var(--map-salt-hatch)", dashed: true };

export function TrailKey({ view, land, className }: { view: TrailView; land: TrailLand; className?: string }) {
  return (
    <div className={cn("min-w-0 content-start gap-3 font-ui text-caption text-ink-3", className)} data-testid="trail-key">
      <p>
        Each stop is placed at its town. Lines join the towns in trail order; distances are straight lines, not roads. <MapSourceLine caption={view.boundaryCaption} counts={false} />
      </p>
      <MapLegend title="Height of the land" steps={reliefSteps()} extras={land.salt ? [RANN_EXTRA, FOREIGN_EXTRA, WATER_EXTRA] : [FOREIGN_EXTRA, WATER_EXTRA]} />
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
          {land.still.credits?.map((dataset) => <DatasetCredit key={dataset.code} dataset={dataset} />)}
        </div>
      </details>
    </div>
  );
}
