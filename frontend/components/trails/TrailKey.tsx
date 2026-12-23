import { DatasetCredit } from "@/components/DatasetCredit";
import { MapSourceLine } from "@/components/map/MapSourceLine";
import { LandLegend } from "@/components/trails/LandLegend";
import { GROUND_DATASETS } from "@/lib/trailsGround";
import { PLACE_SOURCES } from "@/lib/trailPlaces";
import type { LandSeen, TrailLand } from "@/lib/trailsLandView";
import type { TrailView } from "@/lib/trailsView";
import { cn } from "@/lib/utils";

export function TrailKey({ view, land, seen, className }: { view: TrailView; land: TrailLand; seen: LandSeen; className?: string }) {
  const { ground, still } = land;
  return (
    <div className={cn("min-w-0 content-start gap-3 font-ui text-caption text-ink-3", className)} data-testid="trail-key">
      <p>
        Each stop is placed at its town. Lines join the towns in trail order; distances are straight lines, not roads. <MapSourceLine caption={view.boundaryCaption} counts={false} />
      </p>
      <LandLegend title="Height of the land" seen={seen} ground={ground} rivers={ground !== null && Boolean(still.waters || still.rivers?.length)} />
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
