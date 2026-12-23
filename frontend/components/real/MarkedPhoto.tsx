import { CitationChips } from "@/components/answer/CitationContext";
import { RealCredit, RealImage } from "@/components/real/RealPhoto";
import type { RealView } from "@/lib/realView";

const percent = (share: number) => `${share * 100}%`;

const markId = (number: number) => `real-mark-${number}`;

export function MarkedPhoto({ view }: { view: RealView }) {
  const { picture, marks } = view;
  const ratio = (picture.width ?? 1) / (picture.height ?? 1);
  return (
    <div className="kv-real-marked">
      <figure className="kv-real-figure">
        <div className="kv-real-stage" style={{ maxWidth: `calc(85vh * ${ratio})` }} data-testid="real-stage">
          <RealImage picture={picture} sizes="(min-width: 1024px) 60vw, 100vw" priority className="kv-real-photo" />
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
      <fieldset className="kv-real-list">
        <legend className="font-headline text-h2 text-ink-1">What to look for</legend>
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
            {mark.claims.map((claim) => (
              <p key={claim.id} className="font-reading text-body text-ink-1" data-cite-host="">
                {claim.text}
                <CitationChips citations={claim.citations} />
              </p>
            ))}
          </div>
        ))}
      </fieldset>
    </div>
  );
}
