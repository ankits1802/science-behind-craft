import { HARDNESS_DEPTH } from "@/lib/scienceDepths/hardness";
import { FIELD_CREDIT, FILM_CREDIT, pictureOf } from "@/lib/scienceDepths/plates";
import type { ScienceIdea } from "@/lib/scienceViewIdeas";

export const HARDNESS: ScienceIdea = {
  slug: "harder-stone-cuts-softer",
  title: "A harder stone cuts a softer one",
  question: "How do you carve something as hard as stone?",
  lede: "f2b5ac95-cdb7-5c93-ad86-18a99dc5cb84",
  wording: {
    text: "In Agra marble is chiselled with a diamond-tipped chisel, and the tiny stones set into it are shaped on a wheel of emery.",
    quoted: [
      { claim: "f2b5ac95-cdb7-5c93-ad86-18a99dc5cb84", words: "the marble is chiselled with a diamond-tipped chisel" },
      { claim: "99637fdd-5546-55b0-9886-aa37620631be", words: "tiny pieces of gemstones are held in the fingertips and touched with emery wheel" }
    ]
  },
  changes: [
    {
      title: "Cut it with something harder",
      steps: ["Before", "Cut"],
      lanes: [
        {
          craft: "Agra-Marble-Inlay",
          note: "Two photographs: blocks on a lorry in Rajasthan, and an inlayer in Agra.",
          states: [
            { step: 0, label: "Marble: mostly calcite", claim: "9b89970f-4b8a-4482-beef-a2f835f1e9ec", words: "the primary mineral in both marble and limestone", picture: pictureOf("agra-marble-inlay", "makrana-marble-block-on-lorry-960", [960, 720], "Rough blocks of white marble on the back of a lorry", "Photo: chericbaker, CC BY-NC-SA 2.0, via Flickr") },
            { step: 1, label: "Grooves cut for the stones", claim: "e948191f-4b41-58e4-a9e0-6389f9f322df", words: "carve intricate grooves into marble", picture: pictureOf("agra-marble-inlay", "agra-artisan-inlaying-border-960", [960, 640], "A hand working a fine tool on the flower border of a marble top", "Photo: David Castor (dcastor), Public domain, via Wikimedia Commons") }
          ]
        },
        {
          craft: "Konark-Stone-Carving",
          note: "Two stills of one film; the pink stone is a soft one.",
          states: [
            { step: 0, label: "A rough block", claim: "1d5f8637-9eae-42a5-bec0-52fa968640e9", words: "we call this rough block a khutto", picture: pictureOf("konark-stone-carving", "workshop-film-pink-block-roughing-out-960", [960, 740], "A pink stone block among chips and dust, a chisel at its face", `${FILM_CREDIT}; filmed by Epictetus Photography`) },
            { step: 1, label: "Fine work in soft stone", claim: "9ab4ff99-d395-4062-8895-fc10e3bc71ea", words: "soft stone is well-suited for intricate and fine artwork", picture: pictureOf("konark-stone-carving", "workshop-film-pink-relief-near-finished-960", [960, 421], "A pink stone panel with standing figures carved in relief", `${FILM_CREDIT}; filmed by Epictetus Photography`) }
          ]
        },
        {
          craft: "Mahabalipuram-Stone-Sculpture",
          note: "The tools of one carver, and a god shown in the town. The two are not from one workshop.",
          states: [
            { step: 0, label: "A chisel for hard stone", claim: "7bf24ce6-4b71-50c5-82c2-b896fa3bbb5c", words: "hammer and chisel technique", picture: pictureOf("mahabalipuram-stone-sculpture", "chisel-tip-close-660", [660, 440], "One pointed steel chisel, close", `Photo: Mathivanan, ${FIELD_CREDIT}`) },
            { step: 1, label: "The delicate features it brings out", claim: "7bf24ce6-4b71-50c5-82c2-b896fa3bbb5c", words: "delicate features of the idol", picture: pictureOf("mahabalipuram-stone-sculpture", "god-head-and-crown-900", [900, 1080], "The head and tall crown of a dark stone god", "Photo: Vinayaraj, CC BY-SA 4.0, via Wikimedia Commons") }
          ]
        }
      ]
    }
  ],
  depth: HARDNESS_DEPTH,
  strip: {
    form: "range",
    title: "How hard, on Mohs' scale",
    unit: "Mohs",
    max: 10,
    lines: [
      { craft: "Agra-Marble-Inlay", claim: "9b89970f-4b8a-4482-beef-a2f835f1e9ec", quote: "3 on cleavage", label: "3, calcite, the main mineral of marble", low: 3, high: 3 },
      { craft: "Agates-Of-Cambay", claim: "9ad91338-b9d4-5361-bd94-4cab799edfd8", quote: "Hardness: 6.5 to 7", label: "6.5 to 7, agate", low: 6.5, high: 7 }
    ]
  },
  crafts: [
    { slug: "Agra-Marble-Inlay", states: "done", cells: { in: ["9b89970f-4b8a-4482-beef-a2f835f1e9ec", "10c151df-9227-42dc-a654-7e50a7408ff4"], done: ["f2b5ac95-cdb7-5c93-ad86-18a99dc5cb84", "99637fdd-5546-55b0-9886-aa37620631be"], out: ["e948191f-4b41-58e4-a9e0-6389f9f322df"], differs: ["0275c9d0-27e7-5076-aa86-c1e3cfe393db"] } },
    { slug: "Agates-Of-Cambay", states: "done", cells: { in: ["9ad91338-b9d4-5361-bd94-4cab799edfd8"], done: ["c230c437-78ff-5c0c-aa5a-d853272ccacd"], out: ["87b5fa0a-625c-56ce-917a-232b2f26d605"], differs: ["7c0c839d-9f4a-5fbe-bbf9-da3dc59fbc8a"] } },
    { slug: "Konark-Stone-Carving", states: "done", cells: { in: ["9ab4ff99-d395-4062-8895-fc10e3bc71ea"], done: ["17301c64-4d68-557f-b5a8-3d82cbcf4f02"], differs: ["6de2355b-fd4d-41fe-83f0-729986076ce5"] } },
    { slug: "Mahabalipuram-Stone-Sculpture", states: "done", cells: { in: ["7ceec269-69bc-45c0-b93c-a52912a25072"], done: ["7bf24ce6-4b71-50c5-82c2-b896fa3bbb5c"], differs: ["6b305304-97d9-5e65-9d53-41e05c88eaae"] } },
    { slug: "Varanasi-Soft-Stone-Jali-Work", states: "done", cells: { in: ["c4f58d60-b52f-5da4-974e-e5c9cccf97d5"], done: ["e9c10898-e1ad-5dfb-a5e2-d712da21a0e4"], out: ["0e25b427-068f-5d1f-ac9b-0e15c560b336"] } }
  ]
};
