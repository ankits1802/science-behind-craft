"use client";

import { useMemo } from "react";

import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { ExplainerSentence } from "@/components/answer/ExplainerSentence";
import { ScienceHeader } from "@/components/science/ScienceHeader";
import { SiteLink } from "@/components/ui/SiteLink";
import { TextLink } from "@/components/ui/TextLink";
import { listedSourceNumbers } from "@/lib/citations";
import { SCIENCE_PATH, type MaterialView } from "@/lib/scienceView";

export function MaterialReading({ material }: { material: MaterialView }) {
  const numbers = useMemo(() => listedSourceNumbers(material.sources), [material]);
  return (
    <div className="grid min-w-0 gap-8 pb-section">
      <ScienceHeader
        above={
          <TextLink href={SCIENCE_PATH} standalone>
            Science across crafts
          </TextLink>
        }
        title={material.label}
      >
        {material.craftCount} crafts
      </ScienceHeader>
      <CitedReading sources={material.sources} numbers={numbers}>
        <ul className="grid min-w-0 gap-x-6 gap-y-6 sm:grid-cols-2">
          {material.crafts.map(({ craft, sentence }) => (
            <li key={craft.slug} className="grid min-w-0 content-start gap-2 border-t border-ink-1 pt-3" data-testid="science-craft">
              <h2 className="font-reading text-h3 text-ink-1">
                <SiteLink href={craft.path} className="hover:text-indigo hover:underline hover:underline-offset-3">
                  {craft.name}
                </SiteLink>
              </h2>
              <p className="font-reading text-body text-ink-1">
                <ExplainerSentence sentence={sentence} />
              </p>
            </li>
          ))}
        </ul>
        <ListedSources sources={material.sources} idPrefix="science-source" />
      </CitedReading>
    </div>
  );
}
