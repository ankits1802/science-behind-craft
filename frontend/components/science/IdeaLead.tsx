import { ReactionPlayer } from "@/components/answer/matter/ReactionPlayer";
import { VatFigure } from "@/components/answer/VatFigure";
import { CraftCredit, CraftPhoto } from "@/components/science/CraftPhoto";
import { TextLink } from "@/components/ui/TextLink";
import { craftHref } from "@/lib/atlasCollection";
import type { IdeaView } from "@/lib/scienceView";
import type { ScienceFigure } from "@/lib/scienceViewFigure";

export function IdeaLead({ idea, figure }: { idea: IdeaView; figure: ScienceFigure | null }) {
  const drawn = figure ? idea.crafts.find((craft) => craft.slug === idea.figure?.craft) : undefined;
  if (figure && drawn) {
    return (
      <div className="grid min-w-0 content-start gap-2 print:[&_[data-testid$=play]]:hidden" data-testid="science-figure">
        {figure.block.kind === "reaction_player" ? <ReactionPlayer block={figure.block} /> : <VatFigure block={figure.block} number={1} />}
        <p className="font-ui text-caption text-ink-3">
          Drawn for <TextLink href={craftHref(drawn)}>{drawn.name}</TextLink>
        </p>
      </div>
    );
  }
  return (
    <figure className="grid max-w-3xl min-w-0 content-start gap-2" data-testid="science-photograph">
      <CraftPhoto craft={idea.picture} role="masthead" priority className="aspect-[16/9]" />
      <figcaption className="font-ui text-caption text-ink-3">
        {idea.picture.photograph ? `${idea.picture.photograph.alt.replace(/\.$/, "")}. ` : null}
        {idea.picture.name}. <CraftCredit craft={idea.picture} />
      </figcaption>
    </figure>
  );
}
