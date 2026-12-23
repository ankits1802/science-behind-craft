import { ALLOYS_DEPTH } from "@/lib/scienceDepths/alloys";
import { pictureOf } from "@/lib/scienceDepths/plates";
import type { ScienceIdea } from "@/lib/scienceViewIdeas";

export const ALLOYS: ScienceIdea = {
  slug: "two-metals-make-a-third",
  title: "Two metals make a third",
  question: "What do you get when two metals are melted together?",
  lede: "7bebb2c0-6533-581a-9953-609881b5c934",
  wording: {
    text: "Copper and tin melted together in the right share make a new metal, very hard, silvery and bright. In Aranmula it is polished into a mirror.",
    quoted: [
      { claim: "7bebb2c0-6533-581a-9953-609881b5c934", words: "Delta is a very hard, silvery, bright intermetallic compound" },
      { claim: "22c2b7e6-fd45-52ce-b846-c997770d76c7", words: "metal mirrors, created from an alloy of copper and tin" }
    ]
  },
  changes: [
    {
      title: "Melt them together",
      steps: ["Two metals", "One alloy"],
      lanes: [
        {
          craft: "Bidriware",
          note: "The two metals are a drawing.",
          states: [
            { step: 0, label: "Zinc and a little copper", claim: "ba429e0f-5db6-522b-a10f-48b51bad81dd", words: "16 parts of zinc and one part of copper", drawing: { kind: "scene", scene: "alloy-zinc-and-copper" } },
            { step: 1, label: "The cast alloy, before its bath", claim: "ba429e0f-5db6-522b-a10f-48b51bad81dd", words: "form the base material for all the articles", picture: { ...pictureOf("bidriware", "piece-before-bath-rolla-310", [310, 372], "A hand holding a pale metal piece with a faint flower inlaid, before it is blackened", "Photo: Krishna Priya Rolla and others, CC BY-NC 4.0"), focus: "30% 90%" } }
          ]
        },
        {
          craft: "Aranmula-Kannadi",
          note: "The two metals are a drawing.",
          states: [
            { step: 0, label: "Copper and tin", claim: "22c2b7e6-fd45-52ce-b846-c997770d76c7", words: "an alloy of copper and tin", drawing: { kind: "scene", scene: "alloy-copper-and-tin" } },
            { step: 1, label: "A mirror of metal", claim: "22c2b7e6-fd45-52ce-b846-c997770d76c7", words: "They are metal mirrors", picture: { src: "/science/img/aranmula-mirror-574.jpg", width: 574, height: 460, alt: "An Aranmula kannadi, its metal face polished to a mirror", credit: "Photo: Rajesh Nair, CC BY 2.0, via Wikimedia Commons" } }
          ]
        }
      ]
    }
  ],
  depth: ALLOYS_DEPTH,
  strip: {
    form: "marks",
    title: "What is mixed",
    columns: ["Copper", "Tin", "Zinc", "Brass", "Bronze"],
    lines: [
      { craft: "Aranmula-Kannadi", claim: "22c2b7e6-fd45-52ce-b846-c997770d76c7", quote: "alloy of copper and tin", marks: ["Copper", "Tin"] },
      { craft: "Bidriware", claim: "ba429e0f-5db6-522b-a10f-48b51bad81dd", quote: "16 parts of zinc and one part of copper", marks: ["Copper", "Zinc"] },
      { craft: "Bastar-Dhokra", claim: "3496dd90-ffd0-5e75-8db0-43c635ee5d4e", quote: "a mixture of two alloys, brass and bronze", marks: ["Brass", "Bronze"] }
    ]
  },
  crafts: [
    { slug: "Aranmula-Kannadi", states: "done", cells: { in: ["22c2b7e6-fd45-52ce-b846-c997770d76c7"], done: ["a2050bf9-e608-5606-9a83-25f6efeba7d3"], out: ["7bebb2c0-6533-581a-9953-609881b5c934"], differs: ["f4da6749-3110-56a8-b51a-303eb63c82ad"] } },
    { slug: "Bidriware", states: "done", cells: { in: ["ba429e0f-5db6-522b-a10f-48b51bad81dd"], done: ["db219978-de2c-5bed-944d-9ba73cee5d7a"], out: ["679e34c5-0248-4f49-ae9f-42b223db83c7"], differs: ["50559522-4471-55ff-8a79-0c1a1454f698"] } },
    { slug: "Bastar-Dhokra", states: "done", cells: { in: ["9d8fc3fd-ace6-563e-a17c-f357f3165ef3"], done: ["8d62a631-8933-58d2-85f0-5098a089938e"], out: ["3496dd90-ffd0-5e75-8db0-43c635ee5d4e"], differs: ["1f4dd889-54a5-50d7-8309-8ef530011dbb"] } }
  ]
};
