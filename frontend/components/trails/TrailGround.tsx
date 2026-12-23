import { useId } from "react";

import { STRONG_SHADE } from "@/components/map/physical/ReliefLayer";
import { indiaOutlinePath } from "@/components/map/projection";
import { groundBox, type GroundPicture } from "@/lib/trailsGround";

export function TrailGround({ picture }: { picture: GroundPicture }) {
  const id = `kv-trail-ground-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const box = groundBox(picture);
  return (
    <g className="pointer-events-none" data-testid="trail-ground">
      <defs>
        <clipPath id={`${id}-land`}>
          <path d={indiaOutlinePath()} clipRule="evenodd" />
        </clipPath>
        <mask id={`${id}-tint`} maskUnits="userSpaceOnUse" {...box}>
          <image href={picture.tint} {...box} preserveAspectRatio="none" />
        </mask>
        {picture.water ? (
          <mask id={`${id}-water`} maskUnits="userSpaceOnUse" {...box}>
            <image href={picture.water} {...box} preserveAspectRatio="none" />
          </mask>
        ) : null}
        <mask id={`${id}-shade`} maskUnits="userSpaceOnUse" {...box}>
          <image href={picture.shade} {...box} preserveAspectRatio="none" />
        </mask>
      </defs>
      <g clipPath={picture.water ? undefined : `url(#${id}-land)`}>
        <rect {...box} fill="var(--elevation-1)" />
        <rect {...box} fill="var(--elevation-5)" mask={`url(#${id}-tint)`} />
        <rect {...box} fill="var(--map-relief-shade)" mask={`url(#${id}-shade)`} style={{ opacity: STRONG_SHADE }} />
        {picture.water ? <rect {...box} fill="var(--map-water)" mask={`url(#${id}-water)`} data-testid="trail-sea" /> : null}
      </g>
    </g>
  );
}
