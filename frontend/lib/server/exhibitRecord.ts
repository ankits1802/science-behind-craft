import { curatedClaimId } from "@/components/landing/curatedClaim";
import { landingContent } from "@/components/landing/landingContent";
import { MOMENTS } from "@/components/landing/moments/momentList";
import { filmMoment } from "@/components/landing/moments/resolveMoment";
import { MAKING_SCENES } from "@/components/making/scenes";
import { MAKING_SCRIPTS, makingScript } from "@/components/making/scripts";
import { EXHIBIT_ALL, EXHIBIT_VERSION, exhibitCraft, type ExhibitCraft, type ExhibitShow } from "@/lib/exhibit";
import { makingView } from "@/lib/making";
import { qrModules, qrPath, qrSide } from "@/lib/qrCode";
import { craftPageWithAfters } from "@/lib/server/madeRead";
import { SITE_ORIGIN } from "@/lib/siteOrigin";

const UNAVAILABLE = "The exhibit's craft record could not be read";

export function exhibitSlugs(asked: string): string[] {
  const held = [...new Set([...MOMENTS.map((moment) => moment.slug), ...Object.keys(MAKING_SCRIPTS)])];
  return asked === EXHIBIT_ALL ? held : held.filter((slug) => slug.toLowerCase() === asked.toLowerCase());
}

function exhibitLink(craftPath: string) {
  const url = `${SITE_ORIGIN}${craftPath}`;
  const modules = qrModules(url);
  return { address: url.replace(/^https:\/\//, ""), path: qrPath(modules), side: qrSide(modules) };
}

async function readCraft(slug: string): Promise<ExhibitCraft | null> {
  const record = await craftPageWithAfters(slug, UNAVAILABLE);
  if (!record) return null;
  const { page, afters } = record;
  const definition = MOMENTS.find((moment) => moment.slug === slug);
  const script = makingScript(slug);
  return exhibitCraft({
    slug,
    name: page.masthead.name,
    link: exhibitLink(page.craft.path),
    vat: definition?.kind === "vat" ? landingContent(page, (key) => curatedClaimId(slug, key)) : null,
    film: definition?.kind === "film" ? filmMoment(page, definition) : null,
    made: script ? makingView(page, script, afters) : null,
    caption: script ? MAKING_SCENES[script.slug].words.caption : ""
  });
}

export async function exhibitShow(asked: string): Promise<ExhibitShow> {
  const crafts = await Promise.all(exhibitSlugs(asked).map(readCraft));
  return { version: EXHIBIT_VERSION, offline: process.env.EXHIBIT_OFFLINE !== "off", crafts: crafts.filter((craft) => craft !== null) };
}
