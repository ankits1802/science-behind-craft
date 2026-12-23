import { TrailLines, TrailSentence } from "@/components/trails/TrailSentence";
import { PictureCredit, TrailImage } from "@/components/trails/TrailPhoto";
import { SiteLink } from "@/components/ui/SiteLink";
import { TextLink } from "@/components/ui/TextLink";
import { PART_NAMES, type TellingView } from "@/lib/trailsSaid";
import { kmText, type TrailPicture, type TrailStopView } from "@/lib/trailsView";

export const stopAnchor = (index: number) => `stop-${index + 1}`;
export const detailKey = (slug: string) => `${slug}-detail`;

const TOLD_BEFORE_THE_DETAIL = 2;

function StepPicture({ picture, anchor, priority }: { picture: TrailPicture; anchor: string; priority: boolean }) {
  return (
    <figure className="grid gap-2">
      <TrailImage picture={picture} sizes="(min-width: 1024px) 40vw, 100vw" priority={priority} className="kv-trail-photo border border-rule" />
      <figcaption className="font-reading text-figcaption italic text-ink-2">
        {picture.caption}{" "}
        <span className="font-ui text-caption not-italic text-ink-3">
          <PictureCredit picture={picture} anchor={anchor} />
        </span>
      </figcaption>
    </figure>
  );
}

function Telling({ telling }: { telling: TellingView }) {
  const name = PART_NAMES[telling.part];
  return (
    <section className="grid gap-2 border-t border-rule pt-4" data-testid="trail-telling">
      {telling.title ? <p className="kicker">{name}</p> : null}
      <h3 className="font-reading text-h3 text-ink-1">{telling.title ?? name}</h3>
      <TrailLines lines={telling.claims} />
    </section>
  );
}

function Change({ stop }: { stop: TrailStopView }) {
  return stop.change ? (
    <section className="grid gap-1 bg-sunk p-4" data-testid="trail-change">
      <h3 className="font-ui text-ui font-semibold text-ink-1">
        What changes from {stop.change.from} to {stop.town}
      </h3>
      <TrailLines lines={stop.change.said} className="text-body-sm" />
    </section>
  ) : null;
}

function Season({ season }: { season: NonNullable<TrailStopView["season"]> }) {
  return (
    <div className="grid gap-1 border-s-2 border-ink-1 ps-4" data-testid="trail-season">
      <p className="font-ui text-ui font-semibold text-ink-1">{season.tag}</p>
      <TrailSentence claim={season.claim} className="font-reading text-body-sm text-ink-2" />
    </div>
  );
}

function StepHead({ stop, index, stops }: { stop: TrailStopView; index: number; stops: readonly TrailStopView[] }) {
  const where = [stop.town, stop.districtName === stop.town ? null : `${stop.districtName} district`, stop.stateName].filter(Boolean).join(", ");
  return (
    <>
      <p className="kicker">
        Stop {index + 1} of {stops.length}
        {stop.legKm === null ? "" : ` · ${kmText(stop.legKm)} in a straight line from ${stops[index - 1].town}`}
      </p>
      <div>
        <h2 className="font-headline text-h2 text-ink-1">{stop.craft.name}</h2>
        <p className="mt-1 font-ui text-label text-ink-3">{where}</p>
      </div>
    </>
  );
}

function Onward({ stop, next, nextAnchor }: { stop: TrailStopView; next: TrailStopView | undefined; nextAnchor: string }) {
  return (
    <p className="flex flex-wrap items-center gap-x-6 gap-y-2 font-ui text-ui">
      <SiteLink href={stop.craft.path} className="kv-link pointer-coarse:min-h-11">
        Read about {stop.craft.name}
      </SiteLink>
      <span className="kv-trail-onward">
        <TextLink href={next ? `#${nextAnchor}` : "#trail-year"} standalone>
          {next ? `Next: ${next.town}` : "The year on this trail"}
        </TextLink>
      </span>
    </p>
  );
}

export function TrailStep({ stop, index, stops }: { stop: TrailStopView; index: number; stops: readonly TrailStopView[] }) {
  return (
    <div className="grid min-w-0 content-start gap-5">
      <StepHead stop={stop} index={index} stops={stops} />
      {stop.picture ? <StepPicture picture={stop.picture} anchor={stop.craft.slug} priority={index === 0} /> : null}
      <Change stop={stop} />
      <div className="grid gap-3 font-reading text-body text-ink-1">
        {stop.see.map((claim) => (
          <TrailSentence key={claim.id} claim={claim} />
        ))}
      </div>
      {stop.tell.slice(0, TOLD_BEFORE_THE_DETAIL).map((telling) => (
        <Telling key={telling.part} telling={telling} />
      ))}
      {stop.detail ? <StepPicture picture={stop.detail} anchor={detailKey(stop.craft.slug)} priority={false} /> : null}
      {stop.tell.slice(TOLD_BEFORE_THE_DETAIL).map((telling) => (
        <Telling key={telling.part} telling={telling} />
      ))}
      {stop.season ? <Season season={stop.season} /> : null}
      {stop.curated ? null : <p className="font-ui text-label text-ink-3">This craft has a short page.</p>}
      <Onward stop={stop} next={stops[index + 1]} nextAnchor={stopAnchor(index + 1)} />
    </div>
  );
}
