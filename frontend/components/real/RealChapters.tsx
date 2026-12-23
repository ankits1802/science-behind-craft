import { CitationChips } from "@/components/answer/CitationContext";
import { RealCredit, RealWindow } from "@/components/real/RealPhoto";
import { RealSection, Said, SaidList } from "@/components/real/RealSection";
import type { RealGroupView, RealSceneView, RealView } from "@/lib/realView";

export function InHand({ view }: { view: RealView }) {
  if (view.inHand.length === 0) return null;
  return (
    <RealSection id="real-in-hand" title="What the photograph cannot show" lede="Each of these needs the piece in front of you.">
      <div className="grid min-w-0 gap-x-10 gap-y-6 md:grid-cols-2">
        {view.inHand.map((note) => (
          <div key={note.title} className="grid content-start gap-2 border-t border-rule pt-3">
            <h3 className="font-headline text-h3 text-ink-1">{note.title}</h3>
            <p className="max-w-measure font-reading text-body text-ink-2">{note.look}</p>
            <SaidList claims={note.claims} />
          </div>
        ))}
      </div>
    </RealSection>
  );
}

function Scene({ scene }: { scene: RealSceneView }) {
  return (
    <figure className="m-0 grid content-start gap-2" data-testid="real-scene">
      <RealWindow picture={scene.picture} shown={scene.window} sizes="(min-width: 1024px) 40vw, 100vw" />
      <figcaption>
        <p className="kv-caption">{scene.picture.caption}</p>
        <p className="kv-credit">
          <RealCredit picture={scene.picture} />
        </p>
      </figcaption>
    </figure>
  );
}

export function Making({ view }: { view: RealView }) {
  if (view.making.length === 0) return null;
  return (
    <RealSection id="real-making" title="How it is made, step by step" lede={view.makingLede}>
      <div className={view.scene ? "grid min-w-0 gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : "grid min-w-0"}>
        <ol className="grid min-w-0 content-start gap-5">
          {view.making.map((step, index) => (
            <li key={step.title} className="grid gap-2 border-t border-rule pt-3">
              <h3 className="font-headline text-h3 text-ink-1">
                <span className="me-2 font-ui text-ui text-ink-3">{index + 1}</span>
                {step.title}
              </h3>
              <SaidList claims={step.claims} />
              {step.mark ? (
                <p className="font-ui text-ui text-ink-2">
                  Behind mark {step.mark.number}: {step.mark.title}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
        {view.scene ? <Scene scene={view.scene} /> : null}
      </div>
    </RealSection>
  );
}

export function Copies({ view }: { view: RealView }) {
  if (view.copies.length === 0) return null;
  return (
    <RealSection id="real-copies" title="Hand work and copies, as sources describe them">
      {view.copies.map((pair) => (
        <div key={`${pair.hand.id}-${pair.copy.id}`} className="grid min-w-0 gap-4 border-t border-rule pt-3 md:grid-cols-2 md:gap-8">
          <div className="grid content-start gap-1">
            <h3 className="kicker">By hand</h3>
            <Said claim={pair.hand} />
          </div>
          <div className="grid content-start gap-1">
            <h3 className="kicker">{pair.other}</h3>
            <Said claim={pair.copy} />
          </div>
        </div>
      ))}
    </RealSection>
  );
}

export function Market({ view }: { view: RealView }) {
  if (view.market.length === 0) return null;
  return (
    <RealSection id="real-market" title="What is made and sold today, and before">
      <SaidList claims={view.market} />
    </RealSection>
  );
}

export function Tag({ view }: { view: RealView }) {
  if (view.tag.length === 0) return null;
  return (
    <RealSection
      id="real-tag"
      title="What the GI papers say"
      lede="GI is short for geographical indication. A tag speaks of a name and a place. It does not judge the piece in your hand."
    >
      <SaidList claims={view.tag} />
    </RealSection>
  );
}

export function Care({ care }: { care: RealGroupView | null }) {
  if (!care) return null;
  return (
    <RealSection id="real-care" title={care.title}>
      <SaidList claims={care.claims} />
    </RealSection>
  );
}

export function Differ({ view }: { view: RealView }) {
  if (view.differ.length === 0) return null;
  return (
    <RealSection id="real-differ" title="Where the sources differ">
      {view.differ.map((group) => (
        <div key={group.title} className="grid gap-2 border-s-2 border-madder ps-4">
          <h3 className="font-headline text-h3 text-ink-1">{group.title}</h3>
          <SaidList claims={group.claims} />
        </div>
      ))}
    </RealSection>
  );
}

export function Limits({ view }: { view: RealView }) {
  if (view.limits.length + view.unknown.length === 0) return null;
  return (
    <RealSection id="real-limit" title="What this cannot settle">
      {view.limits.map((limit) =>
        limit.claim ? (
          <p key={limit.text} className="max-w-measure font-reading text-body text-ink-1" data-cite-host="">
            {limit.text}
            <CitationChips citations={limit.claim.citations} />
          </p>
        ) : (
          <p key={limit.text} className="max-w-measure font-reading text-body text-ink-1" data-testid="real-our-caution">
            Our caution: {limit.text}
          </p>
        )
      )}
      {view.unknown.map((said) => (
        <p key={said} className="max-w-measure font-reading text-body text-ink-2" data-testid="real-unknown">
          {said}
        </p>
      ))}
    </RealSection>
  );
}

export function Ask({ view }: { view: RealView }) {
  if (view.ask.length === 0) return null;
  return (
    <RealSection id="real-ask" title="What to ask the seller" lede="These questions are ours. A good answer names a person, a place or a material.">
      <ul className="grid min-w-0 gap-x-10 gap-y-3 md:grid-cols-2">
        {view.ask.map((question) => (
          <li key={question} className="border-t border-rule pt-3 font-reading text-lede text-ink-1">
            {question}
          </li>
        ))}
      </ul>
    </RealSection>
  );
}
