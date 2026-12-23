"use client";

import { useMemo } from "react";

import { CitationChips } from "@/components/answer/CitationContext";
import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { MarkedPhoto } from "@/components/real/MarkedPhoto";
import { Ask, Care, Copies, Differ, InHand, Limits, Making, Market, Tag } from "@/components/real/RealChapters";
import { Contents } from "@/components/real/RealSection";
import { TextLink } from "@/components/ui/TextLink";
import { SITE_ORIGIN } from "@/lib/kindPreview";
import { REAL_PATH, realHref, realNumbers, type RealView } from "@/lib/realView";

function ShopList({ view }: { view: RealView }) {
  if (view.shop.length === 0) return null;
  return (
    <section id="real-shop" aria-labelledby="real-shop-h" className="kv-real-shop scroll-mt-6" data-testid="real-shop">
      <h2 id="real-shop-h" className="font-headline text-h2 text-ink-1">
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
          {limit.claim ? limit.text : `Our caution: ${limit.text}`}
        </p>
      ))}
      <p className="font-reading text-body text-ink-2 print:text-label">A mark shows how something was done. It does not by itself prove who made a piece, or where.</p>
      <p className="hidden font-ui text-caption text-ink-2 print:block">
        KalaVigyan, {new URL(SITE_ORIGIN).host}
        {realHref(view.slug)}
      </p>
    </section>
  );
}

const contentsOf = (view: RealView) =>
  [
    { id: "real-in-hand", label: "In your hand", shown: view.inHand.length },
    { id: "real-making", label: "The making", shown: view.making.length },
    { id: "real-copies", label: "Copies", shown: view.copies.length },
    { id: "real-market", label: "Made and sold today", shown: view.market.length },
    { id: "real-tag", label: "The GI tag", shown: view.tag.length },
    { id: "real-care", label: view.care?.title ?? "", shown: view.care?.claims.length ?? 0 },
    { id: "real-differ", label: "Where sources differ", shown: view.differ.length },
    { id: "real-limit", label: "What this cannot settle", shown: view.limits.length + view.unknown.length },
    { id: "real-ask", label: "What to ask", shown: view.ask.length },
    { id: "real-shop", label: "The shop list", shown: view.shop.length }
  ].filter((entry) => entry.shown > 0);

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
        <Contents entries={contentsOf(view)} />
        <InHand view={view} />
        <Making view={view} />
        <Copies view={view} />
        <Market view={view} />
        <Tag view={view} />
        <Care care={view.care} />
        <Differ view={view} />
        <Limits view={view} />
        <Ask view={view} />
        <ShopList view={view} />
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-ui text-ui print:hidden">
          <TextLink href={`/crafts/${view.slug}`} standalone>
            Read how {view.name} is made
          </TextLink>
          <TextLink href={REAL_PATH} standalone>
            How to look at any piece
          </TextLink>
          {view.kin.map(({ slug, name }) => (
            <TextLink key={slug} href={realHref(slug)} standalone>
              Is it real? {name}
            </TextLink>
          ))}
        </div>
        <ListedSources sources={view.sources} idPrefix="real-source" />
      </CitedReading>
    </div>
  );
}
