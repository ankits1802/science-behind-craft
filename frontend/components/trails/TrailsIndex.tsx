import { PictureCredit, TrailImage, rightsAnchor } from "@/components/trails/TrailPhoto";
import { TrailMap } from "@/components/trails/TrailMap";
import { SiteLink } from "@/components/ui/SiteLink";
import type { CoverLand } from "@/lib/trailsLandView";
import { coverFrame } from "@/lib/trailsMap";
import { kmText, trailHref, type TrailView } from "@/lib/trailsView";
import type { TrailKind } from "@/lib/trails";

type Listed = { view: TrailView; land: CoverLand };

const GROUPS: readonly { kind: TrailKind; title: string; note: string }[] = [
  { kind: "local", title: "Trails within one district", note: "Towns near one another. The distances are straight lines, not roads." },
  { kind: "ideas", title: "Ideas across India, not routes", note: "Crafts far apart that share one idea." }
];

function TrailCard({ view, land, priority }: Listed & { priority: boolean }) {
  const mapStops = view.stops.map((stop) => ({ key: stop.craft.slug, name: stop.town, latitude: stop.latitude, longitude: stop.longitude }));
  return (
    <li className="grid min-w-0 grid-rows-[auto_1fr_auto] gap-3 border-t border-ink-1 pt-4" data-testid="trail-card">
      <div className="grid min-w-0 grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-stretch gap-2">
        {view.cover ? (
          <TrailImage picture={view.cover} sizes="(min-width: 1024px) 28vw, 60vw" priority={priority} className="kv-trail-cover border border-rule" />
        ) : null}
        <div className="kv-trail-cardmap overflow-hidden rounded-plate border border-rule" aria-hidden="true">
          <TrailMap stops={mapStops} frame={coverFrame(mapStops)} land={land} gapPx={22} widthPx={130} />
        </div>
      </div>
      <div className="grid content-start gap-2">
        <h3 className="font-headline text-h2 text-ink-1">
          <SiteLink href={trailHref(view.slug)} className="hover:text-indigo-hover underline-offset-4 hover:underline">
            {view.title}
          </SiteLink>
        </h3>
        <p className="font-reading text-body text-ink-2">{view.idea}</p>
        <p className="font-ui text-ui text-ink-1">{view.stops.map((stop) => stop.town).join(" → ")}</p>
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

export function TrailsIndex({ trails }: { trails: readonly Listed[] }) {
  const rights = trails.filter(({ view }) => view.cover?.rights);
  const groups = GROUPS.map((group) => ({ ...group, trails: trails.filter(({ view }) => view.kind === group.kind) })).filter((group) => group.trails.length > 0);
  return (
    <div className="grid min-w-0 gap-10 pb-section">
      <header className="grid gap-3 pt-6">
        <h1 className="font-headline text-h1 text-ink-1">Craft trails</h1>
        <p className="max-w-[54ch] font-reading text-lede text-ink-2">A few crafts, one thing that joins them, and the year of heat and rain where they are practised.</p>
      </header>
      {groups.length === 0 ? (
        <p className="font-ui text-ui">
          <SiteLink href="/crafts" className="kv-link pointer-coarse:min-h-11">
            Browse every craft
          </SiteLink>
        </p>
      ) : null}
      {groups.map((group, at) => (
        <section key={group.kind} aria-labelledby={`trails-${group.kind}`} className="grid min-w-0 gap-6">
          <div className="grid gap-1">
            <h2 id={`trails-${group.kind}`} className="font-headline text-h2 text-ink-1">
              {group.title}
            </h2>
            <p className="font-ui text-label text-ink-3">{group.note}</p>
          </div>
          <ul className="grid min-w-0 gap-10 lg:grid-cols-2">
            {group.trails.map(({ view, land }, index) => (
              <TrailCard key={view.slug} view={view} land={land} priority={at === 0 && index === 0} />
            ))}
          </ul>
        </section>
      ))}
      {rights.length > 0 ? (
        <ul className="grid gap-2 border-t border-rule pt-4 font-ui text-caption text-ink-3">
          {rights.map(({ view }) => (
            <li key={view.slug} id={rightsAnchor(view.slug)}>
              {view.cover?.rights}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
