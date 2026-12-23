import type { CSSProperties } from "react";

import { PlatePicture } from "@/components/editorial/Plate";
import type { Area } from "@/lib/realTypes";
import type { CreditedPicture } from "@/lib/commonsPicture";
import { windowRatio } from "@/lib/realView";

type Props = { picture: CreditedPicture; shown: Area; sizes: string; src?: string; alt?: string; priority?: boolean; className?: string };

export function RealWindow({ picture, shown, sizes, src, alt, priority = false, className }: Props) {
  const [x, y, width] = shown;
  const sources = src ? { src, largest: src } : { src: picture.src, srcSet: picture.srcSet, sizes: picture.srcSet ? sizes : undefined, largest: picture.src };
  const size = picture.width && picture.height ? { width: picture.width, height: picture.height } : undefined;
  const style = { aspectRatio: windowRatio(picture, shown), "--real-wide": `${100 / width}%`, "--real-x": `${-x * 100}%`, "--real-y": `${-y * 100}%` } as CSSProperties;
  return (
    <div className="kv-real-window" dir="ltr" style={style}>
      <PlatePicture alt={alt ?? picture.alt} sources={sources} size={size} priority={priority} className={className} />
    </div>
  );
}

export function RealCredit({ picture }: { picture: CreditedPicture }) {
  if (!picture.creditHref) return <span>{picture.credit}</span>;
  return (
    <a href={picture.creditHref} target="_blank" rel="noopener noreferrer" className="underline-offset-[3px] hover:text-indigo-hover hover:underline">
      {picture.credit}
    </a>
  );
}
