"use client";

import { useMemo, type MouseEvent } from "react";
import { usePathname } from "next/navigation";

import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { ExplainerSentence } from "@/components/answer/ExplainerSentence";
import { useUrlSearch } from "@/components/hooks/useUrlSearch";
import { PictureRights } from "@/components/science/CraftPhoto";
import { IdeaLead } from "@/components/science/IdeaLead";
import { IdeaStrip } from "@/components/science/IdeaStrip";
import { IdeaTable } from "@/components/science/IdeaTable";
import { SiteLink } from "@/components/ui/SiteLink";
import { TextLink } from "@/components/ui/TextLink";
import { listedSourceNumbers } from "@/lib/citations";
import { SCIENCE_PATH, choiceStatus, chosenCrafts, joinedSources, phoneCrafts, scienceHref, shownCrafts, toggledChoice, type IdeaView } from "@/lib/scienceView";
import type { ScienceFigure } from "@/lib/scienceViewFigure";
import { cn } from "@/lib/utils";

const COMPARE_QUERY = "compare";

const compareHref = (slug: string, chosen: readonly string[]) => (chosen.length > 0 ? `${scienceHref(slug)}?${COMPARE_QUERY}=${chosen.map(encodeURIComponent).join(",")}` : scienceHref(slug));

function IdeaCraftPicker({ idea, chosen, onChoose }: { idea: IdeaView; chosen: readonly string[]; onChoose: (next: readonly string[]) => void }) {
  const names = idea.crafts.filter((craft) => chosen.includes(craft.slug)).map((craft) => craft.name);
  const phone = phoneCrafts(idea.crafts, chosen);
  const onPhone = idea.crafts.filter((craft) => phone.has(craft.slug)).map((craft) => craft.name);
  const drawn = figure !== null && idea.figure !== null;
  const choose = (next: readonly string[]) => (event: MouseEvent) => {
    event.preventDefault();
    onChoose(next);
  };
  return (
    <div className="grid min-w-0 gap-2 print:hidden" role="group" aria-labelledby="science-compare">
      <p id="science-compare" className="font-ui text-label font-semibold text-ink-2">
        Choose two crafts to compare
      </p>
      <div className="flex min-w-0 flex-wrap gap-2">
        {idea.crafts.map((craft) => {
          const next = toggledChoice(chosen, craft.slug);
          return (
            <SiteLink key={craft.slug} href={compareHref(idea.slug, next)} onClick={choose(next)} aria-current={chosen.includes(craft.slug) ? "true" : undefined} className="kv-chip">
              {craft.name}
            </SiteLink>
          );
        })}
      </div>
      <p className="flex flex-wrap items-center gap-3 font-ui text-label font-normal text-ink-3">
        <span role="status">
          <span className={cn(names.length === 1 ? null : "hidden sm:inline")}>{choiceStatus(names, idea.crafts.length)}</span>
          {names.length === 1 ? null : <span className="sm:hidden">Showing {onPhone.join(" and ")}</span>}
        </span>
        {chosen.length > 0 ? (
          <SiteLink href={compareHref(idea.slug, [])} onClick={choose([])} className="text-indigo underline underline-offset-[3px] hover:text-indigo-hover">
            Show all crafts
          </SiteLink>
        ) : null}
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
  const drawn = figure !== null && idea.figure !== null;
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
        <div className={cn("grid min-w-0 gap-8", idea.strip ? "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : null)}>
          <IdeaLead idea={idea} figure={figure} />
          {idea.strip ? <IdeaStrip strip={idea.strip} /> : null}
        </div>
        <IdeaCraftPicker idea={idea} chosen={chosen} onChoose={choose} />
        <IdeaTable title={idea.title} crafts={shownCrafts(idea.crafts, chosen)} all={idea.crafts} chosen={chosen} pictured={drawn || !idea.picture.photograph ? null : idea.picture.slug} />
        <ListedSources sources={sources} idPrefix="science-source" />
        <PictureRights crafts={idea.crafts} />
      </CitedReading>
    </div>
  );
}
