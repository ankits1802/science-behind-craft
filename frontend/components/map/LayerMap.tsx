"use client";

import type { ReactNode } from "react";

import { MapCanvas, type MapScene } from "@/components/map/MapCanvas";
import { MarkControls } from "@/components/map/MarkControls";
import { PlaceMarkers, placeMapMarks } from "@/components/map/PlaceMarkers";
import { useMarkFocus } from "@/components/map/useStateRanking";
import type { PlaceMarker } from "@/lib/mapFamilies";

export const LAYER_LAYOUT = "grid gap-8 lg:grid-cols-[minmax(0,6.6fr)_minmax(0,4.4fr)] lg:items-start lg:gap-12";
export const PLACE_MARKS_LABEL = "Craft places on the map";

export type LayerView = { under: ReactNode; over: (scene: MapScene) => ReactNode; dek: string };

export function LayerMap({ title, view, markers }: { title: string; view: LayerView; markers: readonly PlaceMarker[] }) {
  const focus = useMarkFocus();
  return (
    <MapCanvas
      title={title}
      description={markers.length ? `${view.dek} Craft places are marked as discs.` : view.dek}
      under={view.under}
      over={(scene) => (
        <>
          {view.over(scene)}
          <PlaceMarkers markers={markers} scene={scene} active={focus.active} />
        </>
      )}
      controls={(scene) => (markers.length ? <MarkControls marks={placeMapMarks(markers, scene.scale)} scene={scene} focus={focus} label={PLACE_MARKS_LABEL} /> : null)}
    />
  );
}
