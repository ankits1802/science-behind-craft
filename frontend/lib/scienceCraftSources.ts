import type { ExplainerSentence } from "@/lib/explainerBlockBase";
import { stateClaims } from "@/lib/scienceChange";
import { craftLines } from "@/lib/scienceDepth";
import { ROWS } from "@/lib/scienceView";
import type { ScienceIdea } from "@/lib/scienceViewIdeas";

type CraftSource = { names: RegExp; works?: readonly string[] };

const GI = "Geographical Indications Journal No.";
const MUD_ABSTRACTS = "Book of Abstracts, National Workshop and Seminar on Vegetable dye";

export const CRAFT_SOURCES: Readonly<Record<string, CraftSource>> = {
  "Agates-Of-Cambay": { names: /khambh?at|cambay/i },
  "Agra-Marble-Inlay": { names: /\bagra\b|parchin|pacchikari|taj mahal/i },
  "Aranmula-Kannadi": {
    names: /aranmula/i,
    works: ["The Ultimate Souvenir", "Majestic mirrors", "Thermographical Analysis of Continuing Tradition of Mirror Casting", "Wrought and quenched, and cast high-tin bronzes in Kerala State"]
  },
  "Bagh-Prints-Of-Madhya-Pradesh": { names: /\bbagh\b/i },
  "Bagru-Hand-Block-Print": { names: /bagru/i, works: [MUD_ABSTRACTS] },
  "Bamboo-Root-Carving": { names: /bamboo root|\broots?\b/i },
  "Bareilly-Cane-Bamboo-Craft": { names: /bareilly/i },
  "Bastar-Dhokra": { names: /dhokra|bastar|kondagaon/i, works: [`${GI} 24`] },
  Bidriware: { names: /bidri|bidar|biddery|beder/i },
  "Block-Printing-Of-Akola": { names: /akola/i },
  "Blue-Pottery-Of-Jaipur": { names: /jaipur/i, works: ["Environment, Occupational Health &"] },
  "Cane-Bamboo-Craft": { names: /tripura/i, works: ["Cane Furniture of West Bengal"] },
  "Channapatna-Toys-Dolls": { names: /channapatna/i, works: ["Women's Role in Dynamic Forest-Based Small Scale Enterprises"] },
  "Dabu-Hand-Block-Printing": { names: /dh?abu/i, works: [MUD_ABSTRACTS, `${GI} 37`, "Location Scout Part II: Resist block printing"] },
  "Firozabad-Glass": { names: /firozabad/i },
  "Khurja-Pottery": { names: /khurja/i },
  "Konark-Stone-Carving": { names: /konark|odisha|orissa|\bpuri\b/i },
  "Krishnanagar-Terracotta": { names: /krishnanagar|ghurni/i, works: ["Clay Doll: Play With Clay"] },
  "Kutch-Ajrakh": { names: /ajrakh|ajarkh/i },
  "Kutch-Bandhani": { names: /bandhani|bandhej/i },
  "Machilipatnam-Kalamkari": { names: /machilipatnam|masulipatn?am|kalamkari|coromandel/i },
  "Mahabalipuram-Stone-Sculpture": { names: /mahabalipuram|mamallapuram/i },
  "Nizamabad-Black-Pottery": { names: /niza?mabad|nizambad/i, works: ["Black Pottery written process", "Insights on Black Pottery", "Traditional Pottery of India"] },
  "Sanganeri-Hand-Block-Printing": { names: /sanganer/i },
  "Udayagiri-Wooden-Cutlery": { names: /udayagiri/i },
  "Uttarakhand-Ringal-Craft": { names: /ringal/i },
  "Varanasi-Soft-Stone-Jali-Work": { names: /varanasi|\bjali\b/i }
};

export type CraftClaim = { craft: string; claim: string };
export type HeldFacts = { facts: Readonly<Record<string, ExplainerSentence>>; titles: ReadonlyMap<string, string>; heldBy: Readonly<Record<string, readonly string[]>> };

export function craftClaims({ changes, crafts, strip, depth }: ScienceIdea): CraftClaim[] {
  const stated = changes.flatMap(({ lanes }) => lanes.flatMap(({ craft, states }) => states.flatMap(stateClaims).map((claim) => ({ craft, claim }))));
  const cells = crafts.flatMap(({ slug, cells: rows }) => ROWS.flatMap((row) => (rows[row] ?? []).map((claim) => ({ craft: slug, claim }))));
  const measured = (strip?.lines ?? []).flatMap((line) => ("craft" in line ? [{ craft: line.craft, claim: line.claim }] : []));
  const explained = depth ? craftLines(depth).flatMap(({ craft, claims }) => claims.map((claim) => ({ craft, claim }))) : [];
  return [...stated, ...cells, ...measured, ...explained];
}

function isAbout(craft: string, sentence: ExplainerSentence, titles: ReadonlyMap<string, string>): boolean {
  const source = CRAFT_SOURCES[craft];
  if (!source) return false;
  const cited = sentence.citations.map(({ sourceId }) => titles.get(sourceId) ?? "");
  const named = [sentence.text, ...cited, ...sentence.citations.map(({ quote }) => quote ?? "")].some((text) => source.names.test(text));
  return named || (source.works ?? []).some((work) => cited.some((title) => title.startsWith(work)));
}

export function strayCraftClaims(idea: ScienceIdea, { facts, titles, heldBy }: HeldFacts): CraftClaim[] {
  return craftClaims(idea).filter(({ craft, claim }) => !facts[claim] || !(heldBy[claim] ?? []).includes(craft) || !isAbout(craft, facts[claim], titles));
}
