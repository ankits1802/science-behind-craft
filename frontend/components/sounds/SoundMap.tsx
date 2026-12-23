"use client";

import { IndiaMapBase } from "@/components/map/IndiaMap";
import { WHOLE_MAP } from "@/components/map/layout";
import { project } from "@/components/map/projection";
import { originLabel } from "@/components/sounds/OriginLine";
import { useSoundPlayer } from "@/components/sounds/useSoundPlayer";
import { placeAnchor, spreadPins, type SoundPlace } from "@/lib/soundsView";
import { cn } from "@/lib/utils";

const NARROWEST_MAP_PX = 288;
const PIN_PX = 44;

function pinName(place: SoundPlace, heard: boolean): string {
  const [first] = place.sounds;
  const count = `${place.sounds.length} ${place.sounds.length === 1 ? "sound" : "sounds"}`;
  return `${heard ? "Stop" : "Play"} ${place.name}, ${count}. First: ${first.title}. ${originLabel(first)}`;
}

export function SoundMap({ places }: { places: readonly SoundPlace[] }) {
  const { playing, play, stop } = useSoundPlayer();
  const truth = places.map((place) => project(place.longitude, place.latitude));
  const spots = spreadPins(truth, (WHOLE_MAP.width * PIN_PX) / NARROWEST_MAP_PX);
  const unit = WHOLE_MAP.width / 420;
  return (
    <div className="relative" data-testid="sound-map">
      <svg viewBox={`0 0 ${WHOLE_MAP.width} ${WHOLE_MAP.height}`} className="block h-auto w-full rounded-plate" aria-hidden="true" focusable="false">
        <IndiaMapBase />
        {spots.map((spot, index) => (
          <g key={places[index].key}>
            <line x1={truth[index].x} y1={truth[index].y} x2={spot.x} y2={spot.y} className="stroke-ink-1" strokeWidth={unit} />
            <circle cx={truth[index].x} cy={truth[index].y} r={2.5 * unit} className="fill-ink-1" />
          </g>
        ))}
      </svg>
      <ol className="absolute inset-0" aria-label="Places with a sound">
        {spots.map((spot, index) => {
          const place = places[index];
          const recorded = place.sounds[0].origin === "RECORDED";
          const heard = place.sounds.some((sound) => sound.id === playing);
          return (
            <li key={place.key} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(spot.x / WHOLE_MAP.width) * 100}%`, top: `${(spot.y / WHOLE_MAP.height) * 100}%` }}>
              <a
                href={`#${placeAnchor(place.key)}`}
                aria-label={pinName(place, heard)}
                className="grid size-11 place-items-center"
                onClick={(event) => {
                  event.preventDefault();
                  if (heard) stop();
                  else play(place.sounds[0]);
                }}
                data-testid="sound-pin"
              >
                <span
                  className={cn(
                    "grid size-8 place-items-center border-2 border-indigo font-ui text-ui font-semibold [font-variant-numeric:lining-nums_tabular-nums]",
                    recorded ? "bg-indigo text-indigo-on" : "rounded-full border-dashed bg-raised text-indigo",
                    heard && "outline-2 outline-offset-2 outline-ink-1"
                  )}
                >
                  {index + 1}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
