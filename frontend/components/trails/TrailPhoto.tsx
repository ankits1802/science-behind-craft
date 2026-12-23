import { PlatePicture } from "@/components/editorial/Plate";
import type { TrailPicture } from "@/lib/trailsView";

export const rightsAnchor = (key: string) => `rights-${key}`;

export function TrailImage({ picture, sizes, priority = false, className }: { picture: TrailPicture; sizes: string; priority?: boolean; className?: string }) {
  const sources = { src: picture.src, srcSet: picture.srcSet, sizes: picture.srcSet ? sizes : undefined, largest: picture.src };
  const size = picture.width && picture.height ? { width: picture.width, height: picture.height } : undefined;
  return <PlatePicture alt={picture.alt} sources={sources} size={size} focal={picture.focal} priority={priority} className={className} />;
}

export function PictureCredit({ picture, anchor }: { picture: TrailPicture; anchor: string }) {
  const href = picture.creditHref ?? `#${rightsAnchor(anchor)}`;
  return (
    <a href={href} className="underline-offset-[3px] hover:text-indigo-hover hover:underline" {...(picture.creditHref ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {picture.credit}
    </a>
  );
}
