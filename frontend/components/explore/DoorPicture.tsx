import type { ReactNode } from "react";

import { DoorSound } from "@/components/explore/DoorSound";
import { PlatePicture } from "@/components/editorial/Plate";
import { SaidSentence } from "@/components/making/MakingReading";
import { MAKING_SCENES } from "@/components/making/scenes";
import { Change } from "@/components/science/ChangeOpening";
import { PictureCredit, rightsAnchor, TrailImage } from "@/components/trails/TrailPhoto";
import { TrailMap } from "@/components/trails/TrailMap";
import { SiteLink } from "@/components/ui/SiteLink";
import type { DoorStill } from "@/lib/exploreDoors";
import type { DoorCover, DoorView } from "@/lib/exploreView";
import { localSrcSet } from "@/lib/localPicture";
import { coverFrame } from "@/lib/trailsMap";
import { kmText } from "@/lib/trailsView";

type CoverOf<K extends DoorCover["kind"]> = Extract<DoorCover, { kind: K }>;
type PressedProps = { href: string; className?: string; children: ReactNode };

const NOTE = "font-ui text-caption text-ink-3";
const STILL_SIZES = "(min-width: 640px) 768px, 180vw";

function Pressed({ href, className, children }: PressedProps) {
  return (
    <SiteLink href={href} tabIndex={-1} aria-hidden className={className}>
      {children}
    </SiteLink>
  );
}

function MakingPicture({ cover, href }: { cover: CoverOf<"making">; href: string }) {
  const scene = MAKING_SCENES[cover.slug];
  return (
    <figure className="grid min-w-0 gap-3">
      <scene.Symbols />
      <Pressed href={href} className="grid min-w-0 grid-cols-[minmax(0,3fr)_minmax(0,1fr)] items-start gap-2 p-px">
        <scene.Still state={cover.whole.state} />
        <div className="grid min-w-0 gap-2">
          {cover.stages.map((stage) => (
            <scene.Still key={stage.id} state={stage.state} />
          ))}
        </div>
      </Pressed>
      <figcaption className="grid gap-1">
        <span className="font-reading text-body-sm text-ink-1">
          <SaidSentence fact={cover.said} />
        </span>
        <span className={NOTE}>
          Drawings: the finished cloth, and beside it {cover.stages.map((stage) => stage.label).join(", ")}. No source gives an exact shade, so each is chosen within the colour named.
        </span>
      </figcaption>
    </figure>
  );
}

function SciencePicture({ cover, priority }: { cover: CoverOf<"science">; priority: boolean }) {
  return <Change change={cover.change} priority={priority} />;
}

function TrailPicture({ cover, href, priority }: { cover: CoverOf<"trail">; href: string; priority: boolean }) {
  const { trail, land } = cover;
  const stops = trail.stops.map((stop) => ({ key: stop.craft.slug, name: stop.town, latitude: stop.latitude, longitude: stop.longitude }));
  return (
    <figure className="grid min-w-0 gap-3">
      <Pressed href={href} className="grid min-w-0 grid-cols-2 items-stretch gap-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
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

export function StillPicture({ still, href, priority }: { still: DoorStill; href: string; priority: boolean }) {
  const [left, top, width, height] = still.crop;
  return (
    <figure className="grid min-w-0 gap-3">
      <Pressed href={href} className="block rounded-plate border border-rule bg-sunk p-4">
        <PlatePicture
          alt=""
          sources={{ src: still.src, srcSet: localSrcSet(still.src, still.width), sizes: STILL_SIZES, largest: still.src }}
          size={{ width: still.width, height: still.height }}
          focal={[left / still.width, top / still.height, width / still.width, height / still.height]}
          ratio={`${width} / ${height}`}
          priority={priority}
          className="mx-auto max-w-96"
        />
      </Pressed>
      <figcaption className="grid gap-1">
        <span className="font-reading text-body-sm text-ink-1">
          {still.name}. {still.alt}
        </span>
        <span className={NOTE}>{still.credit}</span>
      </figcaption>
    </figure>
  );
}

export function DoorPicture({ view: { door, cover }, priority }: { view: DoorView; priority: boolean }) {
  switch (cover.kind) {
    case "making":
      return <MakingPicture cover={cover} href={door.href} />;
    case "science":
      return <SciencePicture cover={cover} priority={priority} />;
    case "trail":
      return <TrailPicture cover={cover} href={door.href} priority={priority} />;
    case "sound":
      return <DoorSound sound={cover.sound} place={cover.place} />;
    case "still":
      return <StillPicture still={cover.still} href={door.href} priority={priority} />;
  }
}
