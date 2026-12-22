import { SourcesList } from "@/components/answer/SourcesList";
import { ChapterRail } from "@/components/editorial/ChapterRail";
import { Plate } from "@/components/editorial/Plate";
import { MakingObject } from "@/components/making/MakingObject";
import { MakingReading, SaidSentence } from "@/components/making/MakingReading";
import { DifferNotes, MakingStep } from "@/components/making/MakingStep";
import { MAKING_SCENES } from "@/components/making/scenes";
import { TextLink } from "@/components/ui/TextLink";
import { photoCredit } from "@/lib/editorialText";
import type { AsideStage, MakingView } from "@/lib/making";

function FinishedPhotograph({ view }: { view: MakingView }) {
  if (!view.picture) return null;
  const { media, caption } = view.picture;
  const credit = media.author && media.licence ? photoCredit(media.author, media.licence) : media.credit;
  return <Plate src={media.imageUrl} alt={media.alt} caption={caption} credit={credit} originalWidth={media.width ?? undefined} className="kv-making-photo" />;
}

function AlsoRecorded({ stages, kicker }: { stages: readonly AsideStage[]; kicker: string }) {
  return stages.map((stage) => (
    <section key={stage.id} className="kv-making-aside" aria-labelledby={`aside-${stage.id}`} data-testid="making-aside">
      <p className="kicker">{kicker}</p>
      <h2 id={`aside-${stage.id}`} className="font-headline text-h2 text-ink-1">
        {stage.name}
      </h2>
      {stage.said.map((fact) => (
        <p key={fact.id}>
          <SaidSentence fact={fact} />
        </p>
      ))}
    </section>
  ));
}

function MakingHead({ view }: { view: MakingView }) {
  return (
    <header className="kv-making-head">
      <p className="kicker">
        <TextLink href={view.craftPath}>{view.craftName}</TextLink>
      </p>
      <h1 className="font-headline text-h1 text-ink-1">{view.title}</h1>
      <p className="max-w-measure font-reading text-lede text-ink-2">{view.intro}</p>
      <div className="max-w-measure">
        <DifferNotes notes={view.differs} />
      </div>
    </header>
  );
}

export function MakingPage({ view }: { view: MakingView }) {
  const scene = MAKING_SCENES[view.slug];
  const beats = view.beats.map(({ id, label, state, move, inner }) => ({ id, label, state, move, inner }));
  const sources = view.sources.map((source, index) => ({ number: index + 1, id: source.id, source }));
  return (
    <MakingReading numbers={view.numbers} sources={view.sources}>
      <article className="kv-making" lang="en" data-testid="making-page">
        <scene.Symbols />
        <ChapterRail chapters={beats.map(({ id, label }) => ({ id, label }))} label="Stages" />
        <div className="kv-making-body">
          <MakingObject slug={view.slug} beats={beats} />
          <div className="kv-making-steps">
            <MakingHead view={view} />
            {view.beats.map((beat) => (
              <MakingStep key={beat.id} beat={beat} scene={scene} />
            ))}
          </div>
        </div>
        <footer className="kv-making-foot">
          <FinishedPhotograph view={view} />
          <AlsoRecorded stages={view.aside} kicker={scene.words.aside} />
          <p className="kv-making-note">{scene.words.note}</p>
          <SourcesList entries={sources} idPrefix="making-source" />
          <p>
            <TextLink href={view.craftPath}>Read the whole page on {view.craftName}</TextLink>
          </p>
        </footer>
      </article>
    </MakingReading>
  );
}
