import { WHOLE_MAP } from "@/components/map/layout";
import { PictureCredit, TrailImage, rightsAnchor } from "@/components/trails/TrailPhoto";
import { TrailMap } from "@/components/trails/TrailMap";
import { SiteLink } from "@/components/ui/SiteLink";
import { OVERVIEW_SHARE, frameFor } from "@/lib/trailsMap";
import { kmText, trailHref, type TrailView } from "@/lib/trailsView";

function TrailCard({ view, priority }: { view: TrailView; priority: boolean }) {
  const mapStops = view.stops.map((stop) => ({ key: stop.craft.slug, name: stop.place, latitude: stop.latitude, longitude: stop.longitude }));
  return (
    <li className="grid min-w-0 grid-rows-[auto_1fr_auto] gap-3 border-t border-ink-1 pt-4" data-testid="trail-card">
      <div className="grid min-w-0 grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-stretch gap-2">
        {view.cover ? (
          <div className="kv-trail-cover overflow-hidden rounded-plate border border-rule">
            <TrailImage picture={view.cover} sizes="(min-width: 1024px) 28vw, 60vw" priority={priority} />
          </div>
        ) : null}
        <div className="kv-trail-cardmap overflow-hidden rounded-plate border border-rule" aria-hidden="true">
          <TrailMap stops={mapStops} frame={frameFor(mapStops, OVERVIEW_SHARE, WHOLE_MAP.width, 1.75)} gapPx={24} widthPx={220} />
        </div>
      </div>
      <div className="grid content-start gap-2">
        <h2 className="font-headline text-h2 text-ink-1">
          <SiteLink href={trailHref(view.slug)} className="hover:text-indigo-hover underline-offset-4 hover:underline">
            {view.title}
          </SiteLink>
        </h2>
        <p className="font-reading text-body text-ink-2">{view.idea}</p>
        <p className="font-ui text-ui text-ink-1">{view.stops.map((stop) => stop.place).join(" → ")}</p>
        <p className="font-ui text-label text-ink-3">
          {view.stops.length} stops · {kmText(view.totalKm)} in straight lines
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SiteLink href={trailHref(view.slug)} className="kv-link font-ui text-ui pointer-coarse:min-h-11">
          Follow this trail
        </SiteLink>
        {view.cover ? (
          <span className="font-ui text-caption text-ink-3">
            <PictureCredit picture={view.cover} anchor={view.slug} />
          </span>
        ) : null}
      </div>
    </li>
  );
}

export function TrailsIndex({ views }: { views: readonly TrailView[] }) {
  const rights = views.filter((view) => view.cover?.rights);
  return (
    <div className="grid min-w-0 gap-8 pb-section">
      <header className="grid gap-3 pt-6">
        <p className="kicker">Across India</p>
        <h1 className="font-headline text-h1 text-ink-1">Craft trails</h1>
        <p className="max-w-[54ch] font-reading text-lede text-ink-2">A few crafts, one thing that joins them, and the year of heat and rain they work through.</p>
      </header>
      <ul className="grid min-w-0 gap-10 lg:grid-cols-2">
        {views.map((view, index) => (
          <TrailCard key={view.slug} view={view} priority={index === 0} />
        ))}
      </ul>
      {rights.length > 0 ? (
        <ul className="grid gap-2 border-t border-rule pt-4 font-ui text-caption text-ink-3">
          {rights.map((view) => (
            <li key={view.slug} id={rightsAnchor(view.slug)}>
              {view.cover?.rights}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
