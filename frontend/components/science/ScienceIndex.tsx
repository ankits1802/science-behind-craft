import { MaterialList } from "@/components/science/MaterialList";
import { ScienceHeader } from "@/components/science/ScienceHeader";
import { SiteLink } from "@/components/ui/SiteLink";
import { scienceHref, type IdeaView, type SharedMaterial } from "@/lib/scienceView";

function IdeaRow({ idea }: { idea: IdeaView }) {
  return (
    <li className="grid min-w-0 content-start gap-1 border-t border-rule py-4" data-testid="science-idea">
      <SiteLink href={scienceHref(idea.slug)} className="w-fit font-reading text-h3 text-ink-1 hover:text-indigo hover:underline hover:underline-offset-3">
        {idea.title}
      </SiteLink>
      <span className="font-ui text-label font-normal text-ink-3">{idea.crafts.length} crafts</span>
      <span className="font-reading text-body-sm text-ink-2">{idea.crafts.map((craft) => craft.name).join(" · ")}</span>
    </li>
  );
}

export function ScienceIndex({ ideas, materials }: { ideas: readonly IdeaView[]; materials: readonly SharedMaterial[] }) {
  return (
    <div className="grid min-w-0 gap-8 pb-section">
      <ScienceHeader above={<p className="kicker">Across crafts</p>} title="Science across crafts">
        See one scientific idea at work in many crafts, each statement cited to its source.
      </ScienceHeader>
      {ideas.length > 0 ? (
        <section className="grid min-w-0 gap-3" aria-labelledby="science-ideas">
          <h2 id="science-ideas" className="font-headline text-h2 text-ink-1">
            Ideas
          </h2>
          <ul className="grid min-w-0 gap-x-6 md:grid-cols-2">
            {ideas.map((idea) => (
              <IdeaRow key={idea.slug} idea={idea} />
            ))}
          </ul>
        </section>
      ) : null}
      {materials.length > 0 ? <MaterialList materials={materials} /> : null}
    </div>
  );
}
