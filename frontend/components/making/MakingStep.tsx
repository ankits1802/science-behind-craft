import { SourcesDifferNote } from "@/components/editorial/EvidenceMark";
import { SaidSentence } from "@/components/making/MakingReading";
import type { MakingScene } from "@/components/making/sceneContract";
import type { BeatView, DifferNote, SaidFact } from "@/lib/making";

function Sentences({ facts }: { facts: readonly SaidFact[] }) {
  return facts.map((fact) => (
    <p key={fact.id}>
      <SaidSentence fact={fact} />
    </p>
  ));
}

export function DifferNotes({ notes }: { notes: readonly DifferNote[] }) {
  return notes.map((note) => (
    <SourcesDifferNote key={note.key} summary={note.about}>
      <Sentences facts={note.readings} />
    </SourcesDifferNote>
  ));
}

function ColourKey({ beat, scene }: { beat: BeatView; scene: MakingScene }) {
  return (
    <div className="kv-making-colours" data-testid="making-colours">
      <h3 className="kicker">{scene.words.colours}</h3>
      {beat.after ? (
        <p>
          <SaidSentence fact={beat.after} />
        </p>
      ) : null}
      {beat.colours.length > 0 ? (
        <ul className="kv-making-key">
          {beat.colours.map((colour) => (
            <li key={colour.name}>
              <scene.Swatch token={colour.token} />
              <SaidSentence fact={{ text: colour.name, citations: colour.citations }} />
            </li>
          ))}
        </ul>
      ) : null}
      {beat.colourSaid.map((words) => (
        <p key={words.id} className="kv-making-note">
          <SaidSentence fact={words} />
        </p>
      ))}
      {beat.colourNote ? <p className="kv-making-note">{beat.colourNote}</p> : null}
    </div>
  );
}

function InsideThread({ beat, scene }: { beat: BeatView; scene: MakingScene }) {
  if (beat.inside.length === 0 && !beat.inner) return null;
  return (
    <div className="kv-making-inside" data-testid="making-inside">
      <h3 className="kicker">{beat.inner ? `${scene.words.inside}: ${beat.inner.place}` : scene.words.inside}</h3>
      <Sentences facts={beat.inside} />
      {beat.inner ? <scene.InnerKey inner={beat.inner} /> : null}
    </div>
  );
}

function StepStill({ beat, scene }: { beat: BeatView; scene: MakingScene }) {
  return (
    <div className="kv-making-still" aria-hidden data-testid="making-still">
      <scene.Still state={beat.state} />
      {beat.inner ? <scene.Inner inner={beat.inner} surface={beat.state.surface} /> : null}
    </div>
  );
}

export function MakingStep({ beat, scene }: { beat: BeatView; scene: MakingScene }) {
  const headingId = `${beat.id}-h`;
  return (
    <section className="kv-making-step" aria-labelledby={headingId} data-testid="making-step" data-step={beat.id}>
      <span id={beat.id} className="kv-making-anchor" />
      {beat.kicker ? <p className="kicker">{beat.kicker}</p> : null}
      <h2 id={headingId} className="font-headline text-h2 text-ink-1">
        {beat.heading}
      </h2>
      {beat.localName ? <p className="kv-making-local">{beat.localName}</p> : null}
      <StepStill beat={beat} scene={scene} />
      <div className="kv-making-said">
        <Sentences facts={beat.said} />
        {beat.timing.map((timing) => (
          <p key={timing.id} className="kv-making-time">
            Time: <SaidSentence fact={timing} />
          </p>
        ))}
      </div>
      <InsideThread beat={beat} scene={scene} />
      <ColourKey beat={beat} scene={scene} />
      <DifferNotes notes={beat.differs} />
    </section>
  );
}
