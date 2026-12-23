import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { Blind, GiTag, GuideAsk, HandAndMachine, Looks } from "@/components/real/RealGuideChapters";
import { RealCredit, RealWindow } from "@/components/real/RealPhoto";
import { Contents, RealSection } from "@/components/real/RealSection";
import { SiteLink } from "@/components/ui/SiteLink";
import { guideNumbers, type RealGuideView } from "@/lib/realGuideView";
import { realHref, type RealView } from "@/lib/realView";

function RealCard({ view }: { view: RealView }) {
  return (
    <li className="grid min-w-0 content-start gap-3 border-t border-ink-1 pt-4" data-testid="real-card">
      <div className="relative grid min-w-0 gap-3">
        <RealWindow picture={view.picture} shown={view.cover} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="border border-rule" />
        <h3 className="font-headline text-h3">
          <SiteLink href={realHref(view.slug)} className="text-indigo underline underline-offset-4 after:absolute after:inset-0 hover:text-indigo-hover">
            {view.name}
          </SiteLink>
        </h3>
      </div>
      <p className="font-ui text-caption text-ink-3">
        <RealCredit picture={view.picture} />
      </p>
      <ul className="grid gap-1 font-ui text-ui text-ink-2">
        {view.marks.map((mark) => (
          <li key={mark.title}>{mark.title}</li>
        ))}
      </ul>
    </li>
  );
}

const CONTENTS = [
  { id: "guide-look", label: "How to look" },
  { id: "guide-hand", label: "Hand and machine" },
  { id: "guide-tag", label: "The GI tag" },
  { id: "guide-ask", label: "What to ask" },
  { id: "guide-blind", label: "What no eye can settle" },
  { id: "guide-crafts", label: "Craft by craft" }
];

export function RealIndex({ crafts, guide }: { crafts: readonly RealView[]; guide: RealGuideView }) {
  return (
    <div className="grid min-w-0 gap-10 pb-section">
      <CitedReading sources={guide.sources} numbers={guideNumbers(guide)}>
        <header className="grid gap-3 pt-6">
          <h1 className="font-headline text-h1 text-ink-1">Is it real?</h1>
          <p className="max-w-[54ch] font-reading text-lede text-ink-2">How to look at a handmade piece, in eight steps. No step gives a verdict. Each gives you something to see and something to ask.</p>
          <Contents entries={CONTENTS} />
        </header>
        <Looks looks={guide.looks} />
        <HandAndMachine guide={guide} />
        <GiTag guide={guide} />
        <GuideAsk guide={guide} />
        <Blind guide={guide} />
        <RealSection id="guide-crafts" title="Craft by craft" lede="Each craft has its own marks, shown on a photograph, and a short list to take to the shop.">
          <ul className="grid min-w-0 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {crafts.map((view) => (
              <RealCard key={view.slug} view={view} />
            ))}
          </ul>
        </RealSection>
        <ListedSources sources={guide.sources} idPrefix="real-guide-source" />
      </CitedReading>
    </div>
  );
}
