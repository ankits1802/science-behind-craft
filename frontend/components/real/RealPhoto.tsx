import { PlatePicture } from "@/components/editorial/Plate";
import type { CreditedPicture } from "@/lib/commonsPicture";

export function RealImage({ picture, sizes, priority = false, className }: { picture: CreditedPicture; sizes: string; priority?: boolean; className?: string }) {
  const sources = { src: picture.src, srcSet: picture.srcSet, sizes: picture.srcSet ? sizes : undefined, largest: picture.src };
  const size = picture.width && picture.height ? { width: picture.width, height: picture.height } : undefined;
  return <PlatePicture alt={picture.alt} sources={sources} size={size} priority={priority} className={className} />;
}

export function RealCredit({ picture }: { picture: CreditedPicture }) {
  if (!picture.creditHref) return <span>{picture.credit}</span>;
  return (
    <a href={picture.creditHref} target="_blank" rel="noopener noreferrer" className="underline-offset-[3px] hover:text-indigo-hover hover:underline">
      {picture.credit}
    </a>
  );
}
