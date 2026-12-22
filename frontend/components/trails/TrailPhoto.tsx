import type { TrailPicture } from "@/lib/trailsView";
import { cn } from "@/lib/utils";

export const rightsAnchor = (key: string) => `rights-${key}`;

export function TrailImage({ picture, sizes, priority = false, className }: { picture: TrailPicture; sizes: string; priority?: boolean; className?: string }) {
  return <img src={picture.src} srcSet={picture.srcSet} sizes={picture.srcSet ? sizes : undefined} alt={picture.alt} width={picture.width ?? undefined} height={picture.height ?? undefined} loading={priority ? "eager" : "lazy"} decoding="async" referrerPolicy="no-referrer" className={cn("block h-full w-full object-cover", className)} />;
}

export function PictureCredit({ picture, anchor }: { picture: TrailPicture; anchor: string }) {
  const href = picture.creditHref ?? `#${rightsAnchor(anchor)}`;
  return (
    <a href={href} className="underline-offset-[3px] hover:text-indigo-hover hover:underline" {...(picture.creditHref ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {picture.credit}
    </a>
  );
}
