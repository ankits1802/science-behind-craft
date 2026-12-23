import type { CSSProperties, ReactNode } from "react";

import { ExplainerSentence } from "@/components/answer/ExplainerSentence";
import { PlatePicture } from "@/components/editorial/Plate";
import { SceneDrawing } from "@/components/science/SceneDrawing";
import { TextLink } from "@/components/ui/TextLink";
import type { ExplainerSentence as Sentence } from "@/lib/explainerBlockBase";
import { pictureSources } from "@/lib/pictureSources";
import type { CraftLineView, DepthView } from "@/lib/scienceDepth";
import { scienceHref } from "@/lib/scienceView";

export const DEPTH_PARTS = {
  happening: "What is happening",
  steps: "Step by step",
  compare: "Side by side",
  controls: "What the maker controls",
  faults: "What goes wrong",
  found: "How it is known",
  differ: "Where sources differ",
  unknown: "Still open",
  related: "Related ideas"
} as const;
export type DepthPart = keyof typeof DEPTH_PARTS;

export function depthParts(depth: DepthView): DepthPart[] {
  const empty: Partial<Record<DepthPart, boolean>> = {
    happening: depth.happening.paragraphs.length === 0,
    steps: depth.steps.crafts.length === 0,
    controls: depth.controls.rows.length === 0,
    faults: depth.faults.rows.length === 0,
    found: depth.found.lines.length === 0,
    differ: depth.differ.questions.length === 0,
    unknown: depth.unknown.lines.length === 0,
    related: depth.related.length === 0
  };
  return (Object.keys(DEPTH_PARTS) as DepthPart[]).filter((part) => !empty[part]);
}

export function DepthContents({ depth }: { depth: DepthView }) {
  return (
    <nav aria-label="On this page" className="flex min-w-0 flex-wrap gap-x-5 gap-y-1 border-y border-rule py-3 font-ui text-ui print:hidden" data-testid="science-contents">
      {depthParts(depth).map((part) => (
        <TextLink key={part} href={`#${part}`} standalone>
          {DEPTH_PARTS[part]}
        </TextLink>
      ))}
    </nav>
  );
}

export function Part({ part, title, children }: { part: DepthPart; title: string; children: ReactNode }) {
  return (
    <section id={part} aria-labelledby={`${part}-h`} className="kv-part" data-testid={`science-part-${part}`}>
      <div className="grid content-start gap-1">
        <p className="kicker">{DEPTH_PARTS[part]}</p>
        <h2 id={`${part}-h`} className="font-reading text-h3 text-ink-1">
          {title}
        </h2>
      </div>
      <div className="grid min-w-0 content-start gap-6">{children}</div>
    </section>
  );
}

function Prose({ paragraphs }: { paragraphs: readonly (readonly Sentence[])[] }) {
  return paragraphs.map((sentences) => (
    <p key={sentences[0].id} className="max-w-measure font-reading text-body text-ink-1">
      {sentences.map((sentence) => (
        <ExplainerSentence key={sentence.id} sentence={sentence} />
      ))}
    </p>
  ));
}

function MechanismFigure({ figure }: { figure: DepthView["happening"]["figure"] }) {
  return (
    <figure className="m-0 grid min-w-0 gap-4" data-testid="science-mechanism">
      <p className="font-ui text-h4 text-ink-1">{figure.title}</p>
      <ol className="kv-scenes" style={{ "--scenes": figure.panels.length } as CSSProperties}>
        {figure.panels.map(({ scene, name, sentence }) => (
          <li key={scene} className="kv-scene-panel">
            <SceneDrawing scene={scene} />
            <div className="grid content-start gap-1">
              <p className="font-ui text-label font-semibold text-ink-1">{name}</p>
              <p className="font-reading text-body-sm text-ink-1">
                <ExplainerSentence sentence={sentence} />
              </p>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="grid gap-2 font-ui text-caption text-ink-3">
        <span className="flex flex-wrap gap-x-4 gap-y-1">
          {figure.keys.map((one) => (
            <span key={one.label} className="inline-flex items-center gap-1.5">
              <span className="size-3 shrink-0 rounded-full border border-ink-2" style={{ background: one.swatch, forcedColorAdjust: "none", printColorAdjust: "exact" }} aria-hidden />
              {one.label}
            </span>
          ))}
        </span>
        <span>{figure.note}</span>
      </figcaption>
    </figure>
  );
}

function Steps({ steps }: { steps: DepthView["steps"] }) {
  return (
    <>
      <div className="kv-step-crafts" style={{ "--crafts": Math.min(steps.crafts.length, 3) } as CSSProperties}>
        {steps.crafts.map((craft) => (
          <div key={craft.slug} className="grid min-w-0 content-start gap-3 border-t border-ink-1 pt-3">
            <h3 className="font-reading text-h3 text-ink-1">{craft.name}</h3>
            <ol className="m-0 grid list-none gap-3 p-0">
              {craft.steps.map(({ name, sentence }, at) => (
                <li key={sentence.id} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-2">
                  <span className="font-ui text-label font-semibold text-ink-3 tabular-nums lining-nums" aria-hidden>
                    {at + 1}
                  </span>
                  <div className="font-reading text-body-sm text-ink-1">
                    <span className="block font-ui text-label font-semibold">{name}</span>
                    <ExplainerSentence sentence={sentence} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      {steps.plates.length > 0 ? (
        <div className="kv-step-crafts" style={{ "--crafts": Math.max(2, Math.min(steps.plates.length, 3)) } as CSSProperties}>
          {steps.plates.map(({ picture, sentence }) => (
            <figure key={picture.src} className="m-0 min-w-0" data-testid="science-plate">
              <PlatePicture alt={picture.alt} sources={pictureSources(picture.src, "plate", picture.width)} size={{ width: picture.width, height: picture.height }} ratio="3 / 2" />
              <figcaption className="mt-2 grid gap-1">
                <span className="font-reading text-body-sm text-ink-1">
                  <ExplainerSentence sentence={sentence} />
                </span>
                <span className="font-ui text-caption text-ink-3">{picture.credit}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : null}
    </>
  );
}

function Rows({ rows }: { rows: readonly CraftLineView[] }) {
  return (
    <dl className="m-0 grid min-w-0">
      {rows.map(({ name, craftName, sentence }) => (
        <div key={sentence.id} className="kv-part-row">
          <dt className="grid content-start gap-0.5">
            <span className="font-reading text-body text-ink-1">{name}</span>
            <span className="font-ui text-label font-normal text-ink-3">{craftName}</span>
          </dt>
          <dd className="m-0 max-w-measure font-reading text-body-sm text-ink-1">
            <ExplainerSentence sentence={sentence} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function DepthStart({ depth }: { depth: DepthView }) {
  const parts = new Set(depthParts(depth));
  return (
    <>
      <DepthContents depth={depth} />
      {parts.has("happening") ? (
        <Part part="happening" title={depth.happening.title}>
          <MechanismFigure figure={depth.happening.figure} />
          <Prose paragraphs={depth.happening.paragraphs} />
        </Part>
      ) : null}
      {parts.has("steps") ? (
        <Part part="steps" title={depth.steps.title}>
          <Steps steps={depth.steps} />
        </Part>
      ) : null}
    </>
  );
}

function Differ({ differ }: { differ: DepthView["differ"] }) {
  return differ.questions.map(({ question, readings }) => (
    <div key={question} className="grid gap-3">
      <h3 className="font-reading text-body font-semibold text-ink-1">{question}</h3>
      <ul className="m-0 grid list-none gap-x-6 gap-y-3 p-0 md:grid-cols-2">
        {readings.map((sentence) => (
          <li key={sentence.id} className="border-s-2 border-madder ps-3 font-reading text-body-sm text-ink-1">
            <ExplainerSentence sentence={sentence} />
          </li>
        ))}
      </ul>
    </div>
  ));
}

export function DepthRest({ depth }: { depth: DepthView }) {
  const parts = new Set(depthParts(depth));
  const { controls, faults, found, differ, unknown, related } = depth;
  return (
    <>
      {parts.has("controls") ? <Part part="controls" title={controls.title}><Rows rows={controls.rows} /></Part> : null}
      {parts.has("faults") ? <Part part="faults" title={faults.title}><Rows rows={faults.rows} /></Part> : null}
      {parts.has("found") ? <Part part="found" title={found.title}><Prose paragraphs={found.lines.map((line) => [line])} /></Part> : null}
      {parts.has("differ") ? <Part part="differ" title={differ.title}><Differ differ={differ} /></Part> : null}
      {parts.has("unknown") ? <Part part="unknown" title={unknown.title}><Prose paragraphs={unknown.lines.map((line) => [line])} /></Part> : null}
      {parts.has("related") ? (
        <Part part="related" title="Go on to">
          <ul className="m-0 grid list-none gap-3 p-0">
            {related.map(({ slug, title, why }) => (
              <li key={slug} className="font-reading text-body text-ink-1">
                <TextLink href={scienceHref(slug)}>{title}</TextLink>: {why}
              </li>
            ))}
          </ul>
        </Part>
      ) : null}
    </>
  );
}
