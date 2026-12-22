import { SourcesDifferNote } from "@/components/editorial/EvidenceMark";
import { SaidSentence } from "@/components/making/MakingReading";
import type { MakingScene } from "@/components/making/sceneContract";
import type { BeatView, SaidFact } from "@/lib/making";

function Sentences({ facts }: { facts: readonly SaidFact[] }) {
  return facts.map((fact) => (
    <p key={fact.id}>
      <SaidSentence fact={fact} />
    </p>
  ));
}

function ColourKey({ beat }: { beat: BeatView }) {
  return (
    <div className="kv-making-colours" data-testid="making-colours">
      <h3 className="kicker">On the cloth</h3>
      {beat.after ? (
        <p>
          <SaidSentence fact={beat.after} />
        </p>
      ) : null}
      {beat.colours.length > 0 ? (
        <ul className="kv-making-key">
          {beat.colours.map((colour) => (
            <li key={colour.name}>
              <svg viewBox="0 0 24 24" className="kv-making-swatch" aria-hidden focusable="false">
                <rect width="24" height="24" fill={`var(--${colour.token})`} />
                <path d="M0 6H24M0 12H24M0 18H24M6 0V24M12 0V24M18 0V24" stroke="var(--ink-1)" strokeOpacity="0.16" />
              </svg>
              <SaidSentence fact={{ text: colour.name, citations: colour.citations }} />
            </li>
          ))}
        </ul>
      ) : null}
      {beat.colourNote ? <p className="kv-making-note">{beat.colourNote}</p> : null}
    </div>
  );
}

function InsideThread({ beat, scene }: { beat: BeatView; scene: MakingScene }) {
  if (beat.inside.length === 0 && !beat.inner) return null;
  return (
    <div className="kv-making-inside" data-testid="making-inside">
      <h3 className="kicker">{beat.inner ? `Inside ${beat.inner.place}` : "Inside the cloth"}</h3>
      <Sentences facts={beat.inside} />
      {beat.inner ? <scene.InnerKey inner={beat.inner} /> : null}
    </div>
  );
}

function StepStill({ beat, scene }: { beat: BeatView; scene: MakingScene }) {
  return (
    <div className="kv-making-still" aria-hidden data-testid="making-still">
      <scene.Still surface={beat.surface} />
      {beat.inner ? <scene.Inner inner={beat.inner} /> : null}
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
      <ColourKey beat={beat} />
      {beat.differs.map((note) => (
        <SourcesDifferNote key={note.key} summary={note.about}>
          <Sentences facts={note.readings} />
        </SourcesDifferNote>
      ))}
    </section>
  );
}
