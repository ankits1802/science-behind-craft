import type { RealCraft } from "@/lib/realTypes";

export const ARANMULA_KANNADI: RealCraft = {
  slug: "Aranmula-Kannadi",
  name: "Aranmula Kannadi",
  photo: {
    id: "2aa64dbb-dc33-5f23-b2c3-8b9a71f76e03",
    width: 1024,
    height: 768,
    detail: 960,
    window: [0.2, 0.04, 0.7, 0.86],
    cover: [0.33, 0.2, 0.45, 0.45],
    caption: "An Aranmula kannadi in a brass frame, laid on cloth."
  },
  scene: {
    id: "0dc653a2-7c95-5db6-b03e-b9ea82f93599",
    width: 4752,
    height: 3162,
    window: [0.2, 0.22, 0.56, 0.7],
    caption: "A cast mirror on its block, before its last polish."
  },
  marks: [
    {
      title: "A face of polished metal",
      look: "Look straight into the face. The reflection comes from the metal itself.",
      facts: ["d9966817-0189-5b10-ad26-37abe48c9c9e"],
      how: ["62649d6d-e53d-5c4e-be8b-aa505c69e36e"],
      area: [0.52, 0.31, 0.16, 0.21],
      pin: [0.82, 0.5]
    },
    {
      title: "A brass frame with a handle",
      look: "Turn it and look at how the frame holds the disc.",
      facts: ["d10bb4bc-15a0-5972-aa05-6392f5a55ec8"],
      how: ["bda2b1c8-3d38-557a-8d59-9c884047a9c8"],
      area: [0.37, 0.4, 0.11, 0.15],
      pin: [0.27, 0.5]
    },
    {
      title: "Ornament on the frame",
      look: "Look at the rim, and compare one small motif with the next.",
      facts: ["aadcc94c-c135-5842-be5a-24334a357b6c"],
      how: [],
      area: [0.55, 0.225, 0.12, 0.055],
      pin: [0.45, 0.12]
    }
  ],
  inHand: [
    {
      title: "The gap at your fingertip",
      look: "Ask first. Then hold a fingertip close to the face and look at its reflection from the side.",
      facts: ["078e02ce-8da7-5c31-8775-3a67caa9ca3d"]
    },
    {
      title: "The size of your face",
      look: "Compare what you see with a glass mirror.",
      facts: ["fc0a61f7-8213-542c-9e2c-cd99e9f6b1af", "a8a4bcc8-6efb-5cfe-8aad-5c79ade5c69e"]
    },
    {
      title: "Its shape",
      look: "See whether it is oval, or takes another shape.",
      facts: ["68ba4220-0a0e-550f-8f22-753403c6ad8f", "0308bd03-8f4b-5a57-bf6f-1d084291fdbe"]
    },
    {
      title: "The metal itself",
      look: "Ask what two metals went into it.",
      facts: ["1b31609a-2762-57f5-a508-34ca9b3bc3e7"]
    },
    {
      title: "What it is given for",
      look: "Ask why people buy one.",
      facts: ["89284bfb-8436-5e69-acdb-845f98a4b2a5"]
    },
    {
      title: "How big the disc is",
      look: "Measure it by eye against your palm.",
      facts: ["4b768ba8-c4cb-533f-8b6d-9d14a9c69e54"]
    }
  ],
  making: [
    {
      title: "Weigh out a guarded recipe",
      facts: ["51c53354-c11d-5eea-886d-c3cc79f8caf8"]
    },
    {
      title: "Make a mould with a narrow gap",
      facts: ["36e5758f-34bd-50c0-bfa1-02187329d550", "f308309c-9e72-51ba-86b9-414a76b8817d"]
    },
    {
      title: "Cast a thin disc",
      facts: ["c4360c64-32c9-5315-893b-8f5399c4d729", "9798302d-ce52-5a70-b7d0-62bc5a1ad4af"]
    },
    {
      title: "Fix it to a block of wood",
      facts: ["90ce88d1-c79d-5a77-b284-c06ce50c7139"]
    },
    {
      title: "Polish it for days",
      facts: ["bf282a2a-0a5c-558b-9bbb-81833d7aec76", "74d90022-77fe-5fab-b92f-1b2c2d10b8fc", "8254c53f-e882-5578-992f-be2b24955541"],
      mark: "A face of polished metal"
    },
    {
      title: "Set it in its frame",
      facts: ["f3cc2705-0272-50d4-94f7-0fae59f5d72b"],
      mark: "A brass frame with a handle"
    }
  ],
  copies: [
    {
      hand: "22c2b7e6-fd45-52ce-b846-c997770d76c7",
      copy: "1312b8a6-ba0e-5c40-ad5c-7342928660fc",
      other: "Tin sheet"
    }
  ],
  market: ["d8bbc8ca-09be-5477-ba81-d70ba2708f1c", "f2bacedf-db70-5876-90bb-93af4f319900"],
  tag: ["6cd58c20-e1ac-5bcc-822f-021cc8a2c97f", "a83ae5e7-6c25-5aed-91b6-a41e6c6adbaf"],
  care: { title: "How to look after it", facts: ["69d2f6c4-e1e8-51cf-b700-e854414ba27d", "2215d779-7eac-5898-b608-55224bc5aa42"] },
  differ: [
    {
      title: "Whether it breaks when it falls",
      facts: ["c955a8ea-b430-5593-8764-c9193ba7e169", "23a55189-a4e9-5d86-a337-6b5ba3f0bdae"]
    },
    {
      title: "Whether it tarnishes",
      facts: ["ff0d7756-4e6d-5f68-9b00-a68741a252a6", "ab87ee30-1cd2-571e-bb8e-8ab015b75db8"]
    },
    {
      title: "Brass frame, or bronze",
      facts: ["32c5159e-b1cf-5b5b-95a3-74ad74872095", "1237d2a0-1a29-56a9-8a84-80f8752238bc"]
    }
  ],
  limits: [
    {
      text: "One report says buyers find the cheap tin mirrors hard to tell from the metal ones. Looking may not be enough."
    },
    {
      text: "Do not drop, bend or scratch a mirror to test it."
    },
    {
      text: "A mirror of another shape, or one without a handle, is not by that sign a copy."
    }
  ],
  unknown: [
    "No source read for this page says how the tin mirrors behave at the fingertip test.",
    "The picture shows a face and a frame. It cannot show the fingertip test, which needs your own hand."
  ],
  ask: [
    "Is the face cast metal, or a sheet laid on something else?",
    "Who cast it, and who polished it?",
    "How do I clean it, and how often?",
    "May I hold my finger to it?"
  ],
  shop: [
    {
      text: "Ask first, then hold a finger to the face: on the metal mirror there is no gap between it and its reflection.",
      fact: "078e02ce-8da7-5c31-8775-3a67caa9ca3d"
    },
    {
      text: "See how the disc is held: these days it is mounted in a brass handle.",
      fact: "d10bb4bc-15a0-5972-aa05-6392f5a55ec8"
    },
    {
      text: "Ask how to clean it: it is said to tarnish and to need polishing.",
      fact: "ff0d7756-4e6d-5f68-9b00-a68741a252a6"
    }
  ],
  kin: ["Bastar-Dhokra", "Bidriware"]
};
