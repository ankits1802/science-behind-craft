import { FIRING_DEPTH } from "@/lib/scienceDepths/firing";
import { FIELD_CREDIT, FILM_CREDIT, pictureOf } from "@/lib/scienceDepths/plates";
import type { ScienceIdea } from "@/lib/scienceViewIdeas";

export const FIRING: ScienceIdea = {
  slug: "fire-turns-clay-to-pottery",
  title: "Fire turns clay into pottery",
  question: "Why does a baked pot not turn back into mud?",
  lede: "d7e5806b-cf4d-5d54-8910-17b7df387427",
  wording: {
    text: "Unfired clay is called kachcha, uncooked. Once the fire has baked it, it is pakka, cooked.",
    quoted: [{ claim: "d7e5806b-cf4d-5d54-8910-17b7df387427", words: "clay in its unfired state is considered kachcha: uncooked; once fired it becomes pakka: cooked" }]
  },
  changes: [
    {
      title: "Bake it",
      steps: ["Dry clay", "Baked"],
      lanes: [
        {
          craft: "Nizamabad-Black-Pottery",
          note: "Stills of one workshop. The pots are not the same ones.",
          states: [
            { step: 0, label: "Kachcha: uncooked", claim: "d7e5806b-cf4d-5d54-8910-17b7df387427", words: "clay in its unfired state is considered kachcha: uncooked", picture: pictureOf("nizamabad-black-pottery", "workshop-film-turned-pots-close-500", [500, 500], "Small turned pots, dull grey-brown, not yet fired", FILM_CREDIT) },
            { step: 1, label: "Pakka: cooked", claim: "d7e5806b-cf4d-5d54-8910-17b7df387427", words: "once fired it becomes pakka: cooked", picture: pictureOf("nizamabad-black-pottery", "workshop-film-electric-fired-pots-on-floor-960", [860, 1320], "Black fired pots standing on a floor, one being lifted", FILM_CREDIT) }
          ]
        },
        {
          craft: "Blue-Pottery-Of-Jaipur",
          note: "Two different pieces. This ware is made of quartz, not of clay.",
          states: [
            { step: 0, label: "Glazed, then dried in the sun", claim: "60036253-ab41-5260-84d6-6ebbe2e34e11", words: "set in the sun to dry", picture: pictureOf("blue-pottery-of-jaipur", "painted-piece-before-firing-960", [960, 1280], "A painted pot, its colours dull, before it goes into the furnace", "Photo: Neek-Theri, CC BY-SA 4.0, via Wikimedia Commons") },
            { step: 1, label: "Baked at 750 to 850 °C", claim: "f4cf5943-a414-51c7-98b4-63fc337c52c4", words: "baked at 750 to 850 degrees Celsius", picture: pictureOf("blue-pottery-of-jaipur", "field-wall-plate-8d0b957011e0-960", [960, 723], "A shining white plate painted with lotus flowers", `Photo: Nandkishor Kumawat, ${FIELD_CREDIT}`) }
          ]
        }
      ]
    }
  ],
  depth: FIRING_DEPTH,
  strip: {
    form: "range",
    title: "How hot",
    unit: "°C",
    max: 1000,
    lines: [
      { craft: "Krishnanagar-Terracotta", claim: "62b493ca-ea10-5e64-9870-9803a606e92e", quote: "500 degrees centigrade", label: "500 °C", low: 500, high: 500 },
      { craft: "Nizamabad-Black-Pottery", claim: "5db31663-3de0-4967-8b5f-7d9cdffd1a67", quote: "700-800 degrees Celsius", label: "700 to 800 °C", low: 700, high: 800 },
      { craft: "Blue-Pottery-Of-Jaipur", claim: "f4cf5943-a414-51c7-98b4-63fc337c52c4", quote: "750 to 850 degrees Celsius", label: "750 to 850 °C", low: 750, high: 850 }
    ]
  },
  crafts: [
    { slug: "Nizamabad-Black-Pottery", states: "done", cells: { in: ["70d48acb-89d5-5aa7-a662-53fd55f5cc74"], done: ["882b97a4-e44c-526c-9ca8-d14e7a9b905a"], out: ["d7e5806b-cf4d-5d54-8910-17b7df387427"], differs: ["b9a38981-da65-4ac7-bab3-95c80970e371"] } },
    { slug: "Blue-Pottery-Of-Jaipur", states: "done", cells: { in: ["2f9e8ac5-2013-5662-ae28-b695bd7c0546"], done: ["f4cf5943-a414-51c7-98b4-63fc337c52c4"], out: ["4268df7c-78cd-457f-86a6-78526d58efbf"], differs: ["a7d96aab-858b-5074-b0ab-2e5f334a7f04"] } },
    { slug: "Krishnanagar-Terracotta", states: "done", cells: { in: ["13c628ba-bb63-5d1a-a205-43232e1cb7ec"], done: ["62b493ca-ea10-5e64-9870-9803a606e92e"], out: ["93f86c77-1d2b-5100-82b6-3ac9cf4b6611"] } },
    { slug: "Khurja-Pottery", states: "done", cells: { done: ["4c0c158e-29ae-5ac1-bb41-8d3412424877"], differs: ["89d02b10-0e2b-51a0-99c6-d41d4e421be9"] } }
  ]
};
