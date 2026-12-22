import { PlatePicture } from "@/components/editorial/Plate";
import { TypographicPlate } from "@/components/editorial/TypographicPlate";
import { pictureSources } from "@/lib/pictureSources";
import type { PictureRole } from "@/lib/commonsPicture";
import type { ScienceCraft } from "@/lib/scienceView";
import { cn } from "@/lib/utils";

export const rightsAnchor = (craft: ScienceCraft) => `picture-rights-${craft.slug}-${craft.photograph?.url.replace(/[^a-z0-9]/gi, "").slice(-16) ?? ""}`;

export function CraftPhoto({ craft, role, className, priority = false }: { craft: ScienceCraft; role: PictureRole; className?: string; priority?: boolean }) {
  return craft.photograph ? (
    <PlatePicture alt={craft.photograph.alt} sources={pictureSources(craft.photograph.url, role, craft.photograph.width ?? undefined)} priority={priority} className={cn("aspect-[4/3]", className)} />
  ) : (
    <TypographicPlate material={craft.material} englishName={craft.name} size="small" decorative className={cn("aspect-[4/3]", className)} />
  );
}

export function CraftCredit({ craft }: { craft: ScienceCraft }) {
  if (!craft.photograph) return null;
  return (
    <>
      {craft.photograph.credit}
      {craft.photograph.rights ? (
        <>
          {" · "}
          <a href={`#${rightsAnchor(craft)}`} className="text-indigo underline underline-offset-[3px] hover:text-indigo-hover">
            Rights
          </a>
        </>
      ) : null}
    </>
  );
}

export function PictureRights({ crafts }: { crafts: readonly ScienceCraft[] }) {
  const held = [...new Map(crafts.filter((craft) => craft.photograph?.rights).map((craft) => [rightsAnchor(craft), craft])).values()];
  if (held.length === 0) return null;
  return (
    <section aria-labelledby="picture-rights" className="grid gap-2 border-t border-rule pt-4" data-testid="picture-rights">
      <h2 id="picture-rights" className="font-ui text-label font-semibold text-ink-2">
        Picture rights
      </h2>
      <ul className="grid gap-2">
        {held.map((craft) => (
          <li key={rightsAnchor(craft)} id={rightsAnchor(craft)} className="max-w-measure font-ui text-caption text-ink-3">
            {craft.name}. {craft.photograph!.rights}
          </li>
        ))}
      </ul>
    </section>
  );
}
