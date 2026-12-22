"use client";

import { useState } from "react";

import { SiteLink } from "@/components/ui/SiteLink";
import { TextLink } from "@/components/ui/TextLink";
import { MATERIALS_SHOWN, scienceHref, type SharedMaterial } from "@/lib/scienceView";

export function MaterialList({ materials }: { materials: readonly SharedMaterial[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? materials : materials.slice(0, MATERIALS_SHOWN);
  return (
    <section className="grid min-w-0 gap-3" aria-labelledby="science-materials">
      <h2 id="science-materials" className="font-headline text-h2 text-ink-1">
        Shared materials
      </h2>
      <ul id="science-material-list" className="grid min-w-0 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((material) => (
          <li key={material.key} className="border-t border-rule">
            <SiteLink href={scienceHref(material.key)} className="flex min-h-target items-center justify-between gap-3 py-2 font-reading text-body text-ink-1 hover:text-indigo">
              <span className="min-w-0 break-words">{material.label}</span>
              <span className="shrink-0 font-ui text-label font-normal text-ink-3">{material.craftCount} crafts</span>
            </SiteLink>
          </li>
        ))}
      </ul>
      {materials.length > MATERIALS_SHOWN ? (
        <TextLink onClick={() => setAll(!all)} expanded={all} controls="science-material-list" standalone className="w-fit">
          {all ? "Show fewer" : `All ${materials.length} materials`}
        </TextLink>
      ) : null}
    </section>
  );
}
