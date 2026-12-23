"use client";

import { useMemo } from "react";

import { CitationChips } from "@/components/answer/CitationContext";
import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { MarkedPhoto } from "@/components/real/MarkedPhoto";
import { TextLink } from "@/components/ui/TextLink";
import { SITE_ORIGIN } from "@/lib/kindPreview";
import { REAL_PATH, realHref, realNumbers, type RealClaim, type RealView } from "@/lib/realView";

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
      {view.limits.map((limit) => (
        <p key={limit.text} className="hidden font-ui text-label text-ink-2 print:block">
          {limit.text}
        </p>
      ))}
      <p className="font-ui text-label text-ink-2">A mark shows how something was done. It does not by itself prove who made a piece, or where.</p>
      <p className="hidden font-ui text-caption text-ink-2 print:block">
        KalaVigyan, {new URL(SITE_ORIGIN).host}
        {realHref(view.slug)}
      </p>
    </section>
  );
}

export function RealReading({ view }: { view: RealView }) {
  const numbers = useMemo(() => realNumbers(view), [view]);
  return (
    <div className="kv-real-page">
      <CitedReading sources={view.sources} numbers={numbers}>
        <header className="grid gap-3 pt-6">
          <p className="kicker">Is it real?</p>
          <h1 className="font-headline text-h1 text-ink-1">{view.name}</h1>
          <p className="max-w-[54ch] font-reading text-lede text-ink-2">Where to look, and why. The photograph does not certify the piece in it.</p>
          {view.note ? <p className="max-w-[54ch] font-reading text-body text-ink-1">{view.note}</p> : null}
        </header>
        <MarkedPhoto view={view} />
        {view.limits.length > 0 ? (
          <section aria-labelledby="real-limit" className="grid gap-2 border-s-2 border-ink-1 ps-4" data-testid="real-limit">
            <h2 id="real-limit" className="font-ui text-label font-semibold text-ink-2">
              What this cannot settle
            </h2>
            {view.limits.map((limit) =>
              limit.claim ? (
                <p key={limit.text} className="max-w-measure font-reading text-body text-ink-1" data-cite-host="">
                  {limit.text}
                  <CitationChips citations={limit.claim.citations} />
                </p>
              ) : (
                <p key={limit.text} className="max-w-measure font-ui text-ui text-ink-1" data-testid="real-our-caution">
                  Our caution: {limit.text}
                </p>
              )
            )}
          </section>
        ) : null}
        <Copies view={view} />
        <ShopList view={view} />
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-ui text-ui print:hidden">
          <TextLink href={`/crafts/${view.slug}`} standalone>
            Read how {view.name} is made
          </TextLink>
          <TextLink href={REAL_PATH} standalone>
            Every craft with marks
          </TextLink>
        </div>
        <ListedSources sources={view.sources} idPrefix="real-source" />
      </CitedReading>
    </div>
  );
}
