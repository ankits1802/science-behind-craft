"use client";

import { useMemo } from "react";

import { FieldBlock } from "@/components/FormControls";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { contributedOptions, type ServedLayerList } from "@/lib/contributedLayers";
import { physicalOptions } from "@/lib/mapPhysical";
import type { MapLayerList } from "@/lib/regionContract";
import { layerOptions } from "@/lib/regionView";

export const CRAFT_PLACES_LABEL = "Craft places";

export function pickerOptions(list: MapLayerList | null, contributed: ServedLayerList | null = null): ReturnType<typeof physicalOptions> {
  return [...physicalOptions(), ...(list ? layerOptions(list) : []), ...contributedOptions(contributed)];
}

type PickerProps = { list: MapLayerList | null; contributed: ServedLayerList | null; value: string | null; onChange: (id: string | null) => void };

export function LayerPicker({ list, contributed, value, onChange }: PickerProps) {
  const options = useMemo(() => pickerOptions(list, contributed), [list, contributed]);
  return (
    <div className="w-full sm:max-w-sm" data-testid="layer-picker">
      <FieldBlock label="Show on the map">
        <SearchableSelect
          value={value ?? ""}
          options={options}
          noneLabel={CRAFT_PLACES_LABEL}
          onChange={(next) => onChange(next || null)}
          searchable
          advanceOnSelect={false}
        />
      </FieldBlock>
    </div>
  );
}
