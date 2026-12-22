import { heroCredit } from "@/components/crafts/PhotoCard";
import { PlatePicture } from "@/components/editorial/Plate";
import { TypographicPlate } from "@/components/editorial/TypographicPlate";
import { pictureSources } from "@/lib/pictureSources";
import type { PictureRole } from "@/lib/commonsPicture";
import type { ScienceCraft } from "@/lib/scienceView";
import { cn } from "@/lib/utils";

export function CraftPhoto({ craft, role, className, priority = false }: { craft: ScienceCraft; role: PictureRole; className?: string; priority?: boolean }) {
  return craft.hero ? (
    <PlatePicture alt={craft.hero.alt} sources={pictureSources(craft.hero.url, role, craft.hero.width ?? undefined)} priority={priority} className={cn("aspect-[4/3]", className)} />
  ) : (
    <TypographicPlate material={craft.material} englishName={craft.name} size="small" decorative className={cn("aspect-[4/3]", className)} />
  );
}

export function photoLine(craft: ScienceCraft): string {
  return craft.hero ? heroCredit(craft.hero) : "No credited photograph yet";
}
