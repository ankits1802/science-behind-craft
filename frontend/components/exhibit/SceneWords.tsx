import { Fragment, useLayoutEffect, useRef, type CSSProperties } from "react";

import { MAKING_SCENES } from "@/components/making/scenes";
import { sceneSources, type ExhibitCraft, type ExhibitScene, type Marked } from "@/lib/exhibit";

const SMALLEST_FIT = 0.85;
const FIT_STEP = 0.03;

const overflows = (node: HTMLElement): boolean => node.scrollHeight > node.clientHeight + 1;

function fitted(node: HTMLElement): void {
  let fit = 1;
  node.style.setProperty("--fit", "1");
  while (fit > SMALLEST_FIT && overflows(node)) {
    fit = Math.max(SMALLEST_FIT, fit - FIT_STEP);
    node.style.setProperty("--fit", fit.toFixed(2));
  }
}

function useFitted(tooLong: () => void) {
  const words = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    const node = words.current;
    if (!node) return;
    let live = true;
    let ready = false;
    const fit = () => {
      if (!live) return;
      fitted(node);
      if (ready && overflows(node)) tooLong();
    };
    const resized = new ResizeObserver(fit);
    resized.observe(node);
    fit();
    void document.fonts.ready.then(() => {
      ready = true;
      fit();
    });
    return () => {
      live = false;
      resized.disconnect();
    };
  }, [tooLong]);
  return words;
}

function Said({ entry }: { entry: Marked }) {
  return (
    <>
      {entry.text}
      {entry.mark ? <sup className="kv-exhibit-mark">{entry.mark}</sup> : null}
    </>
  );
}

function Colours({ craft, scene }: { craft: ExhibitCraft; scene: ExhibitScene }) {
  const drawn = MAKING_SCENES[craft.slug];
  if (!drawn || scene.colours.length === 0) return null;
  return (
    <ul className="kv-exhibit-colours">
      {scene.colours.map((colour) => (
        <li key={colour.id}>
          <drawn.Swatch token={colour.token} />
          <span>
            <Said entry={colour} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function SceneWords({ craft, scene, tooLong }: { craft: ExhibitCraft; scene: ExhibitScene; tooLong: () => void }) {
  const words = useFitted(tooLong);
  return (
    <div ref={words} className="kv-exhibit-words" data-testid="exhibit-words">
      <p className="kv-exhibit-craft">{craft.name}</p>
      <h1 className="kv-exhibit-title">{scene.title}</h1>
      {scene.sentences.map((sentence) => (
        <p key={sentence.id} className="kv-exhibit-said" data-testid="exhibit-sentence">
          <Said entry={sentence} />
        </p>
      ))}
      <Colours craft={craft} scene={scene} />
      {scene.differs ? <p className="kv-exhibit-differs">Sources differ about this step. The craft’s page gives both readings.</p> : null}
    </div>
  );
}

export function SceneSources({ craft, scene }: { craft: ExhibitCraft; scene: ExhibitScene }) {
  return (
    <ul className="kv-exhibit-sources" aria-label="Sources of this scene" data-testid="exhibit-sources">
      {sceneSources(craft, scene).map((source) => (
        <li key={source.number}>
          <b>{source.number}</b> {[source.title, source.byline, source.rights].filter(Boolean).join(" · ")}
        </li>
      ))}
    </ul>
  );
}

export function CraftCode({ craft }: { craft: ExhibitCraft }) {
  const { address, path, side } = craft.link;
  return (
    <div className="kv-exhibit-code" data-testid="exhibit-code">
      <svg viewBox={`0 0 ${side} ${side}`} style={{ "--modules": side } as CSSProperties} role="img" aria-label={`QR code of ${address}`} shapeRendering="crispEdges">
        <rect width={side} height={side} />
        <path d={path} />
      </svg>
      <p>
        <span>Scan to read the whole page and every source</span>
        <b>
          {address.split("/").map((part, index) => (
            <Fragment key={`${part}-${index}`}>
              {index > 0 ? "/" : null}
              <wbr />
              {part}
            </Fragment>
          ))}
        </b>
      </p>
    </div>
  );
}
