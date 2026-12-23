"use client";

import { useMemo } from "react";

import { CitationChips } from "@/components/answer/CitationContext";
import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { MarkedPhoto } from "@/components/real/MarkedPhoto";
import { TextLink } from "@/components/ui/TextLink";
import { REAL_PATH, realNumbers, type RealClaim, type RealView } from "@/lib/realView";

function Said({ claim }: { claim: RealClaim }) {
  return (
    <p className="font-reading text-body text-ink-1" data-cite-host="">
      {claim.text}
      <CitationChips citations={claim.citations} />
    </p>
  );
}

function Copies({ view }: { view: RealView }) {
  if (view.copies.length === 0) return null;
  return (
    <section aria-labelledby="real-copies" className="grid min-w-0 gap-4" data-testid="real-copies">
      <h2 id="real-copies" className="font-headline text-h2 text-ink-1">
        Hand work and copies, as sources describe them
      </h2>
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
    </section>
  );
}

function ShopList({ view }: { view: RealView }) {
  if (view.shop.length === 0) return null;
  return (
    <section aria-labelledby="real-shop" className="kv-real-shop" data-testid="real-shop">
      <h2 id="real-shop" className="font-headline text-h2 text-ink-1">
        Take this to the shop<span className="hidden print:inline">: {view.name}</span>
      </h2>
      <ul className="grid gap-3">
        {view.shop.map((check) => (
          <li key={check.text} className="kv-real-check">
            <p className="font-reading text-body text-ink-1" data-cite-host="">
              {check.text}
              <CitationChips citations={check.claim.citations} />
            </p>
            <p className="hidden font-ui text-caption text-ink-2 print:block">{check.sources.join("; ")}</p>
          </li>
        ))}
      </ul>
      {view.limit ? <p className="hidden font-ui text-label text-ink-2 print:block">{view.limit.text}</p> : null}
      <p className="font-ui text-label text-ink-2">A mark shows how something was done. It does not by itself prove who made a piece, or where.</p>
    </section>
  );
}

export function RealReading({ view }: { view: RealView }) {
  const numbers = useMemo(() => realNumbers(view), [view]);
  return (
    <div className="kv-real-page">
      <CitedReading sources={view.sources} numbers={numbers}>
        <header className="grid gap-3 pt-6">
          <div className="justify-self-start print:hidden">
            <TextLink href={REAL_PATH} standalone>
              Every craft with marks
            </TextLink>
          </div>
          <p className="kicker">Is it real?</p>
          <h1 className="font-headline text-h1 text-ink-1">{view.name}</h1>
          <p className="max-w-[54ch] font-reading text-lede text-ink-2">
            What to look at, and how the making leaves it. A photograph here shows where to look; it does not certify the piece in it.
          </p>
        </header>
        <MarkedPhoto view={view} />
        {view.limit ? (
          <section aria-labelledby="real-limit" className="grid gap-2 border-s-2 border-ink-1 ps-4" data-testid="real-limit">
            <h2 id="real-limit" className="font-ui text-label font-semibold text-ink-2">
              What this cannot settle
            </h2>
            <p className="max-w-measure font-reading text-body text-ink-1" data-cite-host="">
              {view.limit.text}
              <CitationChips citations={view.limit.claim.citations} />
            </p>
          </section>
        ) : null}
        <Copies view={view} />
        <ShopList view={view} />
        <p className="font-ui text-ui print:hidden">
          <TextLink href={`/crafts/${view.slug}`} standalone>
            Read how {view.name} is made
          </TextLink>
        </p>
        <ListedSources sources={view.sources} idPrefix="real-source" />
      </CitedReading>
    </div>
  );
}
