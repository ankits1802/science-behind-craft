import { CitationChips } from "@/components/answer/CitationContext";
import { RealCredit, RealWindow } from "@/components/real/RealPhoto";
import { RealSection } from "@/components/real/RealSection";
import { SiteLink } from "@/components/ui/SiteLink";
import type { GuideLookView, GuideSaid, RealGuideView } from "@/lib/realGuideView";

function Told({ said }: { said: GuideSaid }) {
  return (
    <div className="grid content-start gap-1">
      <p className="font-ui text-label">
        <SiteLink href={said.href} className="kv-link pointer-coarse:min-h-11">
          {said.name}
        </SiteLink>
      </p>
      <p className="max-w-measure font-reading text-body text-ink-1" data-cite-host="">
        {said.claim.text}
        <CitationChips citations={said.claim.citations} />
      </p>
    </div>
  );
}

const OurCaution = ({ children }: { children: string }) => <p className="max-w-measure font-reading text-body text-ink-1">Our caution: {children}</p>;

const ToldList = ({ said }: { said: readonly GuideSaid[] }) => said.map((one) => <Told key={one.claim.id} said={one} />);

function Look({ look, number }: { look: GuideLookView; number: number }) {
  const { view } = look;
  return (
    <li className="grid min-w-0 gap-4 border-t border-rule pt-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8" data-testid="real-guide-look">
      <div className="grid min-w-0 content-start gap-2">
        {view ? (
          <figure className="m-0 grid gap-2">
            <RealWindow picture={view.of.picture} shown={view.area} src={view.of.detailSrc} alt={`${look.title}: a close view of ${view.of.name}`} sizes="(min-width: 768px) 40vw, 100vw" priority={number === 1} />
            <figcaption className="kv-credit">
              {view.of.name}. <RealCredit picture={view.of.picture} />
            </figcaption>
          </figure>
        ) : null}
      </div>
      <div className="grid min-w-0 content-start gap-3">
        <h3 className="font-headline text-h3 text-ink-1">
          <span className="me-2 font-ui text-ui text-ink-3">{number}</span>
          {look.title}
        </h3>
        <p className="max-w-measure font-reading text-lede text-ink-2">{look.look}</p>
        <ToldList said={look.said} />
      </div>
    </li>
  );
}

export function Looks({ looks }: { looks: readonly GuideLookView[] }) {
  return (
    <section id="guide-look" aria-label="How to look at any piece" className="scroll-mt-6" data-testid="guide-look">
      <ol className="grid min-w-0 gap-8">
        {looks.map((look, index) => (
          <Look key={look.title} look={look} number={index + 1} />
        ))}
      </ol>
    </section>
  );
}

export function HandAndMachine({ guide }: { guide: RealGuideView }) {
  return (
    <RealSection
      id="guide-hand"
      title="What a hand leaves, and what a machine leaves"
      lede="Each pair sets a source on hand work beside a source on another way to the same look. Few of them say what your eye will see, so read them as reasons to ask."
    >
      <div className="grid min-w-0 gap-6">
        {guide.pairs.map((pair) => (
          <div key={pair.title} className="grid min-w-0 gap-3 border-t border-rule pt-3" data-testid="real-guide-pair">
            <h3 className="font-headline text-h3 text-ink-1">{pair.title}</h3>
            <div className="grid min-w-0 gap-4 md:grid-cols-2 md:gap-8">
              <div className="grid content-start gap-1">
                <h4 className="kicker">By hand</h4>
                <Told said={pair.hand} />
              </div>
              <div className="grid content-start gap-1">
                <h4 className="kicker">Another way</h4>
                <Told said={pair.other} />
              </div>
            </div>
            {pair.caution ? <OurCaution>{pair.caution}</OurCaution> : null}
          </div>
        ))}
      </div>
      <h3 className="font-headline text-h3 text-ink-1">Both, in one piece</h3>
      <ToldList said={guide.both} />
      <h3 className="font-headline text-h3 text-ink-1">A flaw proves nothing by itself</h3>
      <OurCaution>A wandering line does not prove a hand, and a clean one does not prove a machine.</OurCaution>
      <ToldList said={guide.flaws} />
    </RealSection>
  );
}

export function GiTag({ guide }: { guide: RealGuideView }) {
  return (
    <RealSection id="guide-tag" title="What a GI tag says, and what it does not" lede="GI is short for geographical indication: a registered name that ties goods to a place.">
      <div className="grid min-w-0 gap-8 md:grid-cols-2">
        <div className="grid content-start gap-4">
          <h3 className="font-headline text-h3 text-ink-1">What it says</h3>
          <ToldList said={guide.tagSays} />
        </div>
        <div className="grid content-start gap-4">
          <h3 className="font-headline text-h3 text-ink-1">What it leaves open</h3>
          <OurCaution>No source on this page says that a tag proves one piece was made by hand. A maker without a tag may be as much a maker. You can ask which authorised user a piece came from.</OurCaution>
          <ToldList said={guide.tagLeaves} />
        </div>
      </div>
    </RealSection>
  );
}

export function GuideAsk({ guide }: { guide: RealGuideView }) {
  return (
    <RealSection id="guide-ask" title="What to ask a seller" lede="The questions are ours. Under each is a source that shows why it is worth asking.">
      <ol className="grid min-w-0 gap-x-10 gap-y-6 md:grid-cols-2">
        {guide.ask.map(({ text, because }) => (
          <li key={text} className="grid content-start gap-2 border-t border-rule pt-3">
            <h3 className="font-headline text-h3 text-ink-1">{text}</h3>
            {because ? <Told said={because} /> : null}
          </li>
        ))}
      </ol>
    </RealSection>
  );
}

export function Blind({ guide }: { guide: RealGuideView }) {
  return (
    <RealSection id="guide-blind" title="What the sources leave to a question">
      <OurCaution>No source read for these pages says an eye can settle these. Ask the seller, or look for a record.</OurCaution>
      <div className="grid min-w-0 gap-x-10 gap-y-6 md:grid-cols-2">
        {guide.blind.map(({ title, said }) => (
          <div key={title} className="grid content-start gap-2 border-t border-rule pt-3">
            <h3 className="font-headline text-h3 text-ink-1">{title}</h3>
            <ToldList said={said} />
          </div>
        ))}
      </div>
      <OurCaution>Do not scratch, burn, wet or drop a piece to test it. You may spoil it and still have no answer.</OurCaution>
    </RealSection>
  );
}
