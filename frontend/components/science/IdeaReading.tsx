"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";

import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { ExplainerSentence } from "@/components/answer/ExplainerSentence";
import { useUrlSearch } from "@/components/hooks/useUrlSearch";
import { IdeaLead } from "@/components/science/IdeaLead";
import { IdeaTable } from "@/components/science/IdeaTable";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/Chip";
import { TextLink } from "@/components/ui/TextLink";
import { listedSourceNumbers } from "@/lib/citations";
import { SCIENCE_PATH, choiceStatus, chosenCrafts, joinedSources, shownCrafts, toggledChoice, type IdeaView } from "@/lib/scienceView";
import type { ScienceFigure } from "@/lib/scienceViewFigure";

const COMPARE_QUERY = "compare";

function IdeaCraftPicker({ idea, chosen, onToggle, onClear }: { idea: IdeaView; chosen: readonly string[]; onToggle: (slug: string) => void; onClear: () => void }) {
  const names = idea.crafts.filter((craft) => chosen.includes(craft.slug)).map((craft) => craft.name);
  return (
    <div className="grid min-w-0 gap-2 print:hidden" role="group" aria-labelledby="science-compare">
      <p id="science-compare" className="font-ui text-label font-semibold text-ink-2">
        Choose two crafts to compare
      </p>
      <div className="flex min-w-0 flex-wrap gap-2">
        {idea.crafts.map((craft) => (
          <Chip key={craft.slug} pressed={chosen.includes(craft.slug)} onClick={() => onToggle(craft.slug)}>
            {craft.name}
          </Chip>
        ))}
      </div>
      <p className="flex flex-wrap items-center gap-3 font-ui text-label font-normal text-ink-3">
        <span role="status">{choiceStatus(names, idea.crafts.length)}</span>
        <Button variant="text" size="sm" disabled={chosen.length === 0} onClick={onClear}>
          Show all crafts
        </Button>
      </p>
    </div>
  );
}

export function IdeaReading({ idea, figure, asked }: { idea: IdeaView; figure: ScienceFigure | null; asked: string | null }) {
  const pathname = usePathname();
  const { params, known, reader } = useUrlSearch();
  const chosen = chosenCrafts(known ? params.get(COMPARE_QUERY) : asked, idea.crafts);
  const sources = useMemo(() => joinedSources(idea.sources, figure?.sources ?? []), [idea, figure]);
  const numbers = useMemo(() => listedSourceNumbers(sources), [sources]);
  const choose = (next: readonly string[]) => window.history.replaceState(null, "", next.length > 0 ? `${pathname}?${COMPARE_QUERY}=${next.map(encodeURIComponent).join(",")}` : pathname);

  return (
    <div className="grid min-w-0 gap-8 pb-section">
      {reader}
      <CitedReading sources={sources} numbers={numbers}>
        <header className="grid gap-3 pt-6">
          <div className="justify-self-start">
            <TextLink href={SCIENCE_PATH} standalone>
              Science across crafts
            </TextLink>
          </div>
          <p className="kicker">{idea.crafts.length} crafts</p>
          <h1 className="font-headline text-h1 text-ink-1">{idea.title}</h1>
          <p className="max-w-[52ch] font-reading text-lede text-ink-1">
            <ExplainerSentence sentence={idea.lede} />
          </p>
        </header>
        <IdeaLead idea={idea} figure={figure} />
        <IdeaCraftPicker idea={idea} chosen={chosen} onToggle={(slug) => choose(toggledChoice(chosen, slug))} onClear={() => choose([])} />
        <IdeaTable title={idea.title} crafts={shownCrafts(idea.crafts, chosen)} all={idea.crafts} />
        <ListedSources sources={sources} idPrefix="science-source" />
      </CitedReading>
    </div>
  );
}
