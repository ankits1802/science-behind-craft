"use client";

import { useState } from "react";

import { ActionGroup } from "@/components/ui/ActionGroup";
import { CopyCode } from "@/components/connect/CopyCode";
import { buttonLook } from "@/components/ui/button";
import { SiteLink } from "@/components/ui/SiteLink";
import { SITE_ORIGIN } from "@/lib/siteOrigin";

export type ExhibitChoice = { slug: string; name: string; minutes: number; plays: { name: string; titles: string[] }[] };

function fillScreen(): void {
  if (document.fullscreenEnabled) document.documentElement.requestFullscreen().catch(() => undefined);
}

function Plays({ choice }: { choice: ExhibitChoice }) {
  return (
    <section aria-labelledby="exhibit-plays" data-testid="exhibit-plays">
      <h2 id="exhibit-plays" className="font-headline text-h2 text-ink-1">
        What will play
      </h2>
      <p className="font-ui text-label text-ink-3">{`About ${choice.minutes} ${choice.minutes === 1 ? "minute" : "minutes"}, then round again.`}</p>
      {choice.plays.map((craft) => (
        <div key={craft.name} className="border-t border-rule py-4">
          <h3 className="font-reading text-h3 text-ink-1">{craft.name}</h3>
          <ol className="list-decimal ps-6 font-reading text-body-sm text-ink-2">
            {craft.titles.map((title) => (
              <li key={title}>{title}</li>
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
}

export function ExhibitSetup({ intro, choices, offline }: { intro: string; choices: readonly ExhibitChoice[]; offline: boolean }) {
  const [chosen, setChosen] = useState(choices[0]?.slug ?? null);
  const choice = choices.find((entry) => entry.slug === chosen) ?? null;
  return (
    <article className="kv-exhibit-setup mx-auto grid max-w-measure gap-6 px-4 py-8">
      <header className="grid gap-3">
        <h1 className="font-headline text-h1 text-ink-1">Exhibition mode</h1>
        <p className="font-reading text-lede text-ink-2">{intro}</p>
        <p className="font-reading text-body-sm text-ink-2">It plays by itself and in silence. A touch or a key gives a visitor next, back, pause and start again. After a minute untouched it starts over. Each scene carries a code to the craft’s page.</p>
      </header>
      {choice ? (
        <>
          <fieldset className="grid gap-2">
            <legend className="font-ui text-label text-ink-2">What to show</legend>
            {choices.map((entry) => (
              <label key={entry.slug} className="flex min-h-target items-center gap-3 font-ui text-ui-lg text-ink-1">
                <input type="radio" name="exhibit" className="accent-indigo" checked={entry.slug === chosen} onChange={() => setChosen(entry.slug)} />
                {entry.name}
              </label>
            ))}
          </fieldset>
          <ActionGroup align="start">
            <SiteLink href={`/exhibit/${choice.slug}`} onClick={fillScreen} {...buttonLook({ variant: "primary" })}>
              Open full screen
            </SiteLink>
          </ActionGroup>
          {offline ? (
            <div className="grid gap-2">
              <p className="font-reading text-body-sm text-ink-2">For a screen that must keep playing without a network, open the show’s own address on it once, then reload it.</p>
              <CopyCode code={`${SITE_ORIGIN}/exhibit/${choice.slug}`} kind="address" />
            </div>
          ) : null}
          <Plays choice={choice} />
        </>
      ) : (
        <p className="font-reading text-body text-ink-1">
          An exhibition is made from a craft’s cited pictures and making. <SiteLink href="/crafts" className="kv-link">Choose a craft to read</SiteLink>.
        </p>
      )}
    </article>
  );
}
