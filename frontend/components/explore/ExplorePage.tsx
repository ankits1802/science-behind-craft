import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { DoorPicture } from "@/components/explore/DoorPicture";
import { buttonLook } from "@/components/ui/button";
import { SiteLink } from "@/components/ui/SiteLink";
import { listedSourceNumbers } from "@/lib/citations";
import type { DoorCover, DoorView, ExploreView } from "@/lib/exploreView";
import { cn } from "@/lib/utils";

const COLUMNS: Readonly<Record<DoorCover["kind"], { picture: string; words: string }>> = {
  making: { picture: "lg:col-span-5", words: "lg:col-span-7" },
  science: { picture: "lg:col-span-8", words: "lg:col-span-4" },
  trail: { picture: "lg:col-span-7", words: "lg:col-span-5" },
  sound: { picture: "lg:col-span-8", words: "lg:col-span-4" },
  still: { picture: "lg:col-span-5", words: "lg:col-span-7" }
};
const LEAD_COLUMNS = { picture: "lg:col-span-7", words: "lg:col-span-5" } as const;

function DoorWords({ view: { door }, lead, kicker }: { view: DoorView; lead: boolean; kicker: string }) {
  return (
    <div className="grid min-w-0 content-start justify-items-start gap-3">
      <p className="kicker">{kicker}</p>
      <h2 id={`door-${door.key}`} className={cn("font-headline text-ink-1", lead ? "text-h2 lg:text-h1" : "text-h2")}>
        {door.title}
      </h2>
      <p className="max-w-[44ch] font-reading text-body text-ink-2">{door.line}</p>
      <SiteLink href={door.href} {...buttonLook({ variant: lead ? "primary" : "quiet", className: "max-sm:w-full" })} data-testid="door-link">
        {door.action}
      </SiteLink>
    </div>
  );
}

function Door({ view, lead = false, turned = false, kicker }: { view: DoorView; lead?: boolean; turned?: boolean; kicker: string }) {
  const columns = lead ? LEAD_COLUMNS : COLUMNS[view.cover.kind];
  const picture = (
    <div key="picture" className={cn("min-w-0", columns.picture)}>
      <DoorPicture view={view} priority={lead} />
    </div>
  );
  const words = (
    <div key="words" className={cn("min-w-0", columns.words)}>
      <DoorWords view={view} lead={lead} kicker={kicker} />
    </div>
  );
  return (
    <section
      aria-labelledby={`door-${view.door.key}`}
      className={cn("grid min-w-0 gap-5 break-inside-avoid lg:grid-cols-12 lg:items-center lg:gap-10", lead ? null : "border-t border-ink-1 pt-6 lg:pt-10")}
      data-testid="explore-door"
      data-door={view.door.key}
      data-lead={lead ? "" : undefined}
    >
      {turned ? [words, picture] : [picture, words]}
    </section>
  );
}

export function ExplorePage({ view }: { view: ExploreView }) {
  const { lead, rest, sources, today } = view;
  return (
    <div className="grid min-w-0 gap-10 pb-section lg:gap-16" data-testid="explore">
      <div className="grid min-w-0 gap-4 lg:gap-6">
        <h1 className="font-headline text-h2 text-ink-1">Explore</h1>
        {lead ? null : (
          <p className="font-ui text-ui">
            <SiteLink href="/crafts" className="kv-link pointer-coarse:min-h-11">
              Browse every craft
            </SiteLink>
          </p>
        )}
        <CitedReading sources={sources} numbers={listedSourceNumbers(sources)}>
          <div className="grid min-w-0 gap-12 lg:gap-16">
            {lead ? <Door view={lead} lead kicker={today ? `Today’s way in · ${lead.door.opens}` : lead.door.opens} /> : null}
            {rest.map((door, index) => (
              <Door key={door.door.key} view={door} turned={index % 2 === 0} kicker={door.door.opens} />
            ))}
            <ListedSources sources={sources} idPrefix="explore-source" />
          </div>
        </CitedReading>
      </div>
    </div>
  );
}
