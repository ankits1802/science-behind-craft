import { PlatePicture } from "@/components/editorial/Plate";
import { NOTE, Pressed } from "@/components/explore/coverParts";
import { NearChange, NearDoorSound, NearTrailCover } from "@/components/explore/nearDoors";
import { SaidSentence } from "@/components/making/MakingReading";
import { MAKING_SCENES } from "@/components/making/scenes";
import type { DoorStill } from "@/lib/exploreDoors";
import type { DoorCover, DoorView } from "@/lib/exploreView";
import { localSrcSet } from "@/lib/localPicture";

type CoverOf<K extends DoorCover["kind"]> = Extract<DoorCover, { kind: K }>;

const STILL_SIZES = "(min-width: 640px) 768px, 180vw";

function MakingPicture({ cover, href }: { cover: CoverOf<"making">; href: string }) {
  const scene = MAKING_SCENES[cover.slug];
  return (
    <figure className="grid min-w-0 gap-3">
      <scene.Symbols />
      <Pressed href={href} className="grid min-w-0 grid-cols-[minmax(0,3fr)_minmax(0,1fr)] items-start gap-2 p-px sm:max-lg:w-5/6">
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
        <span className={NOTE}>
          {still.creditHref ? (
            <a href={still.creditHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-indigo-hover">
              {still.credit}
            </a>
          ) : (
            still.credit
          )}
        </span>
      </figcaption>
    </figure>
  );
}

export function DoorPicture({ view: { door, cover }, priority }: { view: DoorView; priority: boolean }) {
  switch (cover.kind) {
    case "making":
      return <MakingPicture cover={cover} href={door.href} />;
    case "science":
      return <NearChange change={cover.change} priority={priority} />;
    case "trail":
      return <NearTrailCover trail={cover.trail} land={cover.land} href={door.href} priority={priority} />;
    case "sound":
      return <NearDoorSound sound={cover.sound} place={cover.place} />;
    case "still":
      return <StillPicture still={cover.still} href={door.href} priority={priority} />;
  }
}
