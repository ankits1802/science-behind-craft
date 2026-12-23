"use client";

import { useId, useState, type CSSProperties } from "react";

import { CitationChips } from "@/components/answer/CitationContext";
import { ChangePanel } from "@/components/science/ChangePanel";
import { SegmentedChoice } from "@/components/ui/SegmentedChoice";
import { changeStatus, laneCredits, restingStep, shownState, type ChangeLaneView, type IdeaChangeView } from "@/lib/scienceChange";

function ChangeLane({ lane, step, priority }: { lane: ChangeLaneView; step: number; priority: boolean }) {
  const shown = shownState(lane.states, step);
  const credits = laneCredits(lane);
  return (
    <figure className="kv-change-lane" data-testid="science-lane">
      <p className="font-reading text-body text-ink-1">{lane.name}</p>
      <div className="kv-change-panels" data-section={lane.states.some((state) => state.drawing && state.drawing.kind.endsWith("mould")) || undefined}>
        {lane.states.map((state, at) => (
          <div key={state.label} className="kv-change-panel" data-shown={at === shown}>
            <ChangePanel state={state} priority={priority} />
            <p className="kv-change-label font-ui text-label font-semibold text-ink-1">
              {state.label}
              <CitationChips citations={state.citations} />
            </p>
          </div>
        ))}
      </div>
      <figcaption className="font-ui text-caption text-ink-3">{[...(lane.note ? [lane.note] : []), ...credits.map((credit) => `${credit}.`)].join(" ")}</figcaption>
    </figure>
  );
}

function Change({ change, priority }: { change: IdeaChangeView; priority: boolean }) {
  const heading = useId();
  const [step, setStep] = useState(restingStep(change));
  const [moved, setMoved] = useState(false);
  return (
    <section aria-labelledby={heading} className="kv-change" style={{ "--lanes": change.lanes.length } as CSSProperties} data-testid="science-change">
      <div className="kv-change-head">
        <h2 id={heading} className="font-reading text-h3 text-ink-1">
          {change.title}
        </h2>
        <div className="kv-change-choice">
          <SegmentedChoice
            label={change.title}
            value={String(step)}
            options={change.steps.map((label, at) => ({ value: String(at), label }))}
            onChange={(value) => {
              setStep(Number(value));
              setMoved(true);
            }}
          />
        </div>
      </div>
      <div className="kv-change-lanes">
        {change.lanes.map((lane) => (
          <ChangeLane key={lane.slug} lane={lane} step={step} priority={priority} />
        ))}
      </div>
      <p role="status" className="sr-only">
        {moved ? changeStatus(change, step) : null}
      </p>
    </section>
  );
}

export function ChangeOpening({ changes }: { changes: readonly IdeaChangeView[] }) {
  return (
    <div className="kv-changes" data-testid="science-opening">
      {changes.map((change, at) => (
        <Change key={change.title} change={change} priority={at === 0} />
      ))}
    </div>
  );
}
