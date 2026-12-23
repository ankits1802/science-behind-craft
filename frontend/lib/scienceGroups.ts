export type IdeaGroup = { key: string; title: string; says: string; ideas: readonly string[] };

export const IDEA_GROUPS: readonly IdeaGroup[] = [
  {
    key: "colour",
    title: "Colour on cloth",
    says: "Four ideas from the dye house: how air turns a dye blue, how a metal decides a colour, how iron makes black, and how part of a cloth is kept pale.",
    ideas: ["air-turns-the-dye-blue", "the-mordant-decides-the-colour", "iron-and-tannin-make-black", "keeping-colour-out"]
  },
  {
    key: "fire",
    title: "Fire and metal",
    says: "Five ideas from the kiln, the furnace and the flame: what heat does to a colour, to clay, to glass, lac and bamboo, and to metal.",
    ideas: ["heat-changes-colour", "fire-turns-clay-to-pottery", "heat-softens-for-shaping", "two-metals-make-a-third", "melted-metal-takes-the-mould"]
  },
  {
    key: "surface",
    title: "Stone, wood and surface",
    says: "Three ideas from the bench: which stone cuts which, why wood and bamboo must meet water, and how a surface is made to shine.",
    ideas: ["harder-stone-cuts-softer", "wood-and-bamboo-move-with-water", "rubbing-makes-a-surface-smooth"]
  }
];

export function groupedIdeas<T extends { slug: string }>(cards: readonly T[]): (IdeaGroup & { cards: T[] })[] {
  return IDEA_GROUPS.map((group) => ({ ...group, cards: group.ideas.flatMap((slug) => cards.find((card) => card.slug === slug) ?? []) })).filter((group) => group.cards.length > 0);
}
