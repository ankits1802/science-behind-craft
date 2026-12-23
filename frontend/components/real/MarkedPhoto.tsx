import type { CSSProperties } from "react";

import { RealCredit, RealWindow } from "@/components/real/RealPhoto";
import { SaidList } from "@/components/real/RealSection";
import { windowRatio, type RealView } from "@/lib/realView";

const percent = (share: number) => `${share * 100}%`;

const markId = (number: number) => `real-mark-${number}`;

export function MarkedPhoto({ view }: { view: RealView }) {
  const { picture, marks } = view;
  const ratio = windowRatio(picture, view.window);
  return (
    <div className="kv-real-marked">
      <figure className="kv-real-figure" data-testid="real-figure">
        <div className="kv-real-stage" dir="ltr" style={{ "--real-ratio": ratio, "--real-above": view.note ? "24rem" : "21rem" } as CSSProperties} data-testid="real-stage">
          <RealWindow picture={picture} shown={view.window} sizes="(min-width: 1024px) 60vw, 100vw" priority />
          <svg className="kv-real-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {marks.map((mark, index) => {
              const [x, y, width, height] = mark.area.map((share) => share * 100);
              return (
                <g key={mark.title} data-mark={index + 1}>
                  <rect className="kv-real-halo" x={x} y={y} width={width} height={height} />
                  <line className="kv-real-halo" x1={mark.pin[0] * 100} y1={mark.pin[1] * 100} x2={mark.end[0] * 100} y2={mark.end[1] * 100} />
                  <rect className="kv-real-stroke" x={x} y={y} width={width} height={height} />
                  <line className="kv-real-stroke" x1={mark.pin[0] * 100} y1={mark.pin[1] * 100} x2={mark.end[0] * 100} y2={mark.end[1] * 100} />
                </g>
              );
            })}
          </svg>
          {marks.map((mark, index) => (
            <span key={mark.title} data-mark={index + 1} aria-hidden="true">
              <label
                htmlFor={markId(index + 1)}
                className="kv-real-area"
                style={{ insetInlineStart: percent(mark.area[0]), top: percent(mark.area[1]), width: percent(mark.area[2]), height: percent(mark.area[3]) }}
              />
              <label htmlFor={markId(index + 1)} className="kv-real-pin" style={{ insetInlineStart: percent(mark.pin[0]), top: percent(mark.pin[1]) }}>
                {index + 1}
              </label>
            </span>
          ))}
        </div>
        <figcaption className="mt-3">
          <p className="kv-caption">{picture.caption}</p>
          <p className="kv-credit">
            <RealCredit picture={picture} />
          </p>
        </figcaption>
      </figure>
      <div className="kv-real-look">
        <h2 id="real-look" className="font-headline text-h2 text-ink-1">
          What to look for
        </h2>
        <fieldset className="kv-real-list" aria-labelledby="real-look">
          <label className="kv-real-choice print:hidden">
            <input type="radio" name="real-mark" id={markId(0)} defaultChecked />
            <span>Show every mark</span>
          </label>
          {marks.map((mark, index) => (
            <div key={mark.title} className="kv-real-mark" data-entry={index + 1} data-testid="real-mark">
              <label className="kv-real-choice">
                <input type="radio" name="real-mark" id={markId(index + 1)} />
                <span className="kv-real-number" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="font-headline text-h3">{mark.title}</span>
              </label>
              <div className="kv-real-detail" data-testid="real-detail">
                <RealWindow picture={picture} shown={mark.detail} src={view.detailSrc} alt={`Close view: ${mark.title}`} sizes="(min-width: 1024px) 40vw, 100vw" />
              </div>
              <p className="font-reading text-body text-ink-2">{mark.look}</p>
              <SaidList claims={mark.claims} />
              {mark.how.length > 0 ? (
                <>
                  <h3 className="kicker">How the work leaves it</h3>
                  <SaidList claims={mark.how} />
                </>
              ) : null}
            </div>
          ))}
        </fieldset>
      </div>
    </div>
  );
}
