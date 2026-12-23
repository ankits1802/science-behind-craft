import { NOTE, Pressed } from "@/components/explore/coverParts";
import { TrailMap } from "@/components/trails/TrailMap";
import { PictureCredit, rightsAnchor, TrailImage } from "@/components/trails/TrailPhoto";
import type { CoverLand } from "@/lib/trailsLandView";
import { coverFrame } from "@/lib/trailsMap";
import { kmText, type TrailView } from "@/lib/trailsView";

export type TrailCoverProps = { trail: TrailView; land: CoverLand; href: string; priority: boolean };

export function TrailCover({ trail, land, href, priority }: TrailCoverProps) {
  const stops = trail.stops.map((stop) => ({ key: stop.craft.slug, name: stop.town, latitude: stop.latitude, longitude: stop.longitude }));
  return (
    <figure className="grid min-w-0 gap-3">
      <Pressed href={href} className="grid min-w-0 grid-cols-2 items-stretch gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="kv-trail-cardmap min-w-0 overflow-hidden rounded-plate border border-rule">
          <TrailMap stops={stops} frame={coverFrame(stops)} land={land} gapPx={26} widthPx={155} />
        </div>
        {trail.cover ? (
          <div className="relative min-w-0">
            <TrailImage picture={trail.cover} sizes="(min-width: 1024px) 32vw, 48vw" priority={priority} className="absolute inset-0 border border-rule" />
          </div>
        ) : null}
      </Pressed>
      <figcaption className="grid gap-1">
        <span className="font-reading text-body-sm text-ink-1">
          {trail.title}: {trail.stops.map((stop, index) => `${index + 1} ${stop.town}`).join(", ")}
        </span>
        <span className={NOTE}>
          {kmText(trail.totalKm)} in straight lines.{" "}
          {trail.cover ? <PictureCredit picture={trail.cover} anchor={trail.slug} /> : null}
        </span>
        {trail.cover?.rights ? (
          <span id={rightsAnchor(trail.slug)} className={NOTE}>
            {trail.cover.rights}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
