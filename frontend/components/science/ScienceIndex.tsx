"use client";

import { useMemo } from "react";

import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { CitationChips } from "@/components/answer/CitationContext";
import { ExplainerSentence } from "@/components/answer/ExplainerSentence";
import { ChangeCover } from "@/components/science/ChangeCover";
import { SiteLink } from "@/components/ui/SiteLink";
import { listedSourceNumbers } from "@/lib/citations";
import { coverCitations, coverSummary, laneCaption } from "@/lib/scienceChange";
import { citedSourceIdsOf, joinedSources, scienceHref, type IdeaView } from "@/lib/scienceView";

function IdeaCard({ idea, priority }: { idea: IdeaView; priority: boolean }) {
  const lane = idea.changes[0].lanes[0];
  return (
    <li className="grid min-w-0 content-start gap-2" data-testid="science-idea">
      <SiteLink href={scienceHref(idea.slug)} tabIndex={-1} aria-hidden className="block min-w-0">
        <ChangeCover lane={lane} priority={priority} />
      </SiteLink>
      <p className="font-ui text-caption text-ink-3">
        {coverSummary(lane)}
        <CitationChips citations={coverCitations(lane)} /> {laneCaption(lane)}
      </p>
      <h2 className="font-headline text-h2 text-ink-1">
        <SiteLink href={scienceHref(idea.slug)} className="hover:text-indigo hover:underline hover:underline-offset-3">
          {idea.title}
        </SiteLink>
      </h2>
      <p className="font-reading text-body text-ink-1">
        <ExplainerSentence sentence={idea.lede} />
      </p>
      <p className="font-ui text-label font-normal text-ink-3">{idea.crafts.length} crafts: {idea.crafts.map((craft) => craft.name).join(" · ")}</p>
    </li>
  );
}

export function ScienceIndex({ ideas }: { ideas: readonly IdeaView[] }) {
  const sources = useMemo(() => {
    const cited = citedSourceIdsOf(ideas.map((idea) => idea.lede));
    for (const idea of ideas) for (const { sourceId } of coverCitations(idea.changes[0].lanes[0])) cited.add(sourceId);
    return joinedSources(...ideas.map((idea) => idea.sources)).filter((source) => cited.has(source.id));
  }, [ideas]);
  const numbers = useMemo(() => listedSourceNumbers(sources), [sources]);
  return (
    <div className="grid min-w-0 gap-8 pb-section">
      <header className="grid gap-3 pt-6">
        <p className="kicker">Across crafts</p>
        <h1 className="font-headline text-h1 text-ink-1">Science across crafts</h1>
        <p className="max-w-[52ch] font-reading text-lede text-ink-2">Pick an idea and see it at work in several crafts, each statement cited to its source.</p>
      </header>
      <CitedReading sources={sources} numbers={numbers}>
        <ul className="grid min-w-0 gap-x-6 gap-y-10 md:grid-cols-3">
          {ideas.map((idea, index) => (
            <IdeaCard key={idea.slug} idea={idea} priority={index === 0} />
          ))}
        </ul>
        <ListedSources sources={sources} idPrefix="science-source" />
      </CitedReading>
    </div>
  );
}
