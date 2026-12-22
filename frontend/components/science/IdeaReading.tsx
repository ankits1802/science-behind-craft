"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";

import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { ExplainerSentence } from "@/components/answer/ExplainerSentence";
import { useUrlSearch } from "@/components/hooks/useUrlSearch";
import { ScienceHeader } from "@/components/science/ScienceHeader";
import { Chip } from "@/components/ui/Chip";
import { SiteLink } from "@/components/ui/SiteLink";
import { TextLink } from "@/components/ui/TextLink";
import { craftHref } from "@/lib/atlasCollection";
import { listedSourceNumbers } from "@/lib/citations";
import { COMPARED_MAX, SCIENCE_PATH, comparedSlugs, shownCrafts, toggledSlugs, type IdeaCraftView, type IdeaView } from "@/lib/scienceView";

const COMPARE_QUERY = "compare";

function CraftColumn({ craft }: { craft: IdeaCraftView }) {
  return (
    <article className="grid min-w-0 content-start gap-4 border-t border-ink-1 pt-3" data-testid="science-craft">
      <h2 className="font-reading text-h3 text-ink-1">
        <SiteLink href={craftHref(craft)} className="hover:text-indigo hover:underline hover:underline-offset-3">
          {craft.name}
        </SiteLink>
      </h2>
      <dl className="grid min-w-0 gap-4">
        {craft.parts.map((part) => (
          <div key={part.label} className="grid min-w-0 gap-1">
            <dt className="font-ui text-label font-semibold text-ink-2">{part.label}</dt>
            <dd className="font-reading text-body text-ink-1">
              {part.sentences.map((sentence) => (
                <ExplainerSentence key={sentence.id} sentence={sentence} />
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

function ComparePicker({ idea, compared, onToggle, onClear }: { idea: IdeaView; compared: readonly string[]; onToggle: (slug: string) => void; onClear: () => void }) {
  const names = idea.crafts.filter((craft) => compared.includes(craft.slug)).map((craft) => craft.name);
  const status = compared.length === COMPARED_MAX ? `Showing ${names.join(" and ")}` : `Showing all ${idea.crafts.length} crafts`;
  return (
    <div className="grid min-w-0 gap-2" role="group" aria-labelledby="science-compare">
      <p id="science-compare" className="font-ui text-label font-semibold text-ink-2">
        Choose two crafts to compare
      </p>
      <div className="flex min-w-0 flex-wrap gap-2">
        {idea.crafts.map((craft) => (
          <Chip key={craft.slug} pressed={compared.includes(craft.slug)} onClick={() => onToggle(craft.slug)}>
            {craft.name}
          </Chip>
        ))}
      </div>
      <p className="flex flex-wrap items-center gap-3 font-ui text-label font-normal text-ink-3">
        <span role="status">{status}</span>
        {compared.length > 0 ? (
          <TextLink onClick={onClear} standalone>
            Show all crafts
          </TextLink>
        ) : null}
      </p>
    </div>
  );
}

export function IdeaReading({ idea, asked }: { idea: IdeaView; asked: string | null }) {
  const pathname = usePathname();
  const { params, known, reader } = useUrlSearch();
  const compared = comparedSlugs(known ? params.get(COMPARE_QUERY) : asked, idea.crafts);
  const numbers = useMemo(() => listedSourceNumbers(idea.sources), [idea]);
  const choose = (next: readonly string[]) => window.history.replaceState(null, "", next.length > 0 ? `${pathname}?${COMPARE_QUERY}=${next.map(encodeURIComponent).join(",")}` : pathname);

  return (
    <div className="grid min-w-0 gap-8 pb-section">
      {reader}
      <ScienceHeader
        above={
          <TextLink href={SCIENCE_PATH} standalone>
            Science across crafts
          </TextLink>
        }
        title={idea.title}
      >
        {idea.crafts.length} crafts
      </ScienceHeader>
      <ComparePicker idea={idea} compared={compared} onToggle={(slug) => choose(toggledSlugs(compared, slug))} onClear={() => choose([])} />
      <CitedReading sources={idea.sources} numbers={numbers}>
        <div className="grid min-w-0 gap-x-6 gap-y-8 sm:grid-cols-2">
          {shownCrafts(idea.crafts, compared).map((craft) => (
            <CraftColumn key={craft.slug} craft={craft} />
          ))}
        </div>
        <ListedSources sources={idea.sources} idPrefix="science-source" />
      </CitedReading>
    </div>
  );
}
