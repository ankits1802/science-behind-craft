export type IdeaRow = "in" | "done" | "out" | "differs";
export type IdeaCells = Partial<Record<IdeaRow, readonly string[]>>;
export type IdeaCraft = { slug: string; states: IdeaRow; cells: IdeaCells };
export type IdeaFigure = { craft: string; kind: "indigo_vat" | "reaction_player"; steps?: string };
export type StripLine = { craft: string; claim: string; quote: string };
export type SpanLine = StripLine & { label: string; low: number; high: number };
export type MarkLine = StripLine & { marks: readonly string[]; note?: string };
export type IdeaStripData =
  | { form: "range"; title: string; unit: string; max: number; lines: readonly SpanLine[] }
  | { form: "marks"; title: string; columns: readonly string[]; lines: readonly MarkLine[] };
export type ScienceIdea = { slug: string; title: string; lede: string; picture: string; figure?: IdeaFigure; strip?: IdeaStripData; photographs?: Readonly<Record<string, string>>; crafts: readonly IdeaCraft[] };

export const SCIENCE_IDEAS: readonly ScienceIdea[] = [
  {
    slug: "heat-changes-colour",
    title: "Heat changes a colour",
    lede: "06917dd6-df48-59f2-9fe3-d1d9fd121cc1",
    picture: "Blue-Pottery-Of-Jaipur",
    strip: {
      form: "range",
      title: "How hot",
      unit: "°C",
      max: 1000,
      lines: [
        { craft: "Agates-Of-Cambay", claim: "06917dd6-df48-59f2-9fe3-d1d9fd121cc1", quote: "in between 300 degree centigrade to 400 degree centigrade", label: "300 to 400 °C", low: 300, high: 400 },
        { craft: "Blue-Pottery-Of-Jaipur", claim: "58c49cfa-ce54-5ba3-8331-b618ac7e586b", quote: "800-850° C", label: "800 to 850 °C", low: 800, high: 850 }
      ]
    },
    photographs: { "Agates-Of-Cambay": "8abd370b-b427-5eda-baae-da1ad4e17d91" },
    crafts: [
      { slug: "Agates-Of-Cambay", states: "done", cells: { in: ["ba422cd7-4b8e-5dc1-91c2-8e62fa643bc8"], done: ["06917dd6-df48-59f2-9fe3-d1d9fd121cc1", "a22b71fe-f819-5b86-b288-9b56a9d588f9"], out: ["5cb3ac8b-fdc6-5e8a-b39b-6de68dc20713"], differs: ["3f62ff44-f8f0-59c7-841d-b79d7fa1eb1e"] } },
      { slug: "Blue-Pottery-Of-Jaipur", states: "out", cells: { in: ["37b8d58a-7a2d-5c8e-975c-8bc250a8bb04"], done: ["58c49cfa-ce54-5ba3-8331-b618ac7e586b"], out: ["ab3382a7-8c28-5bfc-b1fa-75d6f812cb18"], differs: ["a7d96aab-858b-5074-b0ab-2e5f334a7f04"] } },
      { slug: "Nizamabad-Black-Pottery", states: "done", cells: { done: ["366c1697-ea97-5158-a028-46711b74a7c5"], out: ["f12eb825-405d-5cde-a584-dea34bc5ca3c"], differs: ["3d543291-c049-5af3-828a-5e79362c2728", "db3b6553-83cc-5097-976e-b39d86e7146d"] } }
    ]
  },
  {
    slug: "air-turns-the-dye-blue",
    title: "Air turns the dye blue",
    lede: "8b628467-f530-5780-a7f3-c1661ca25abc",
    picture: "Dabu-Hand-Block-Printing",
    figure: { craft: "Dabu-Hand-Block-Printing", kind: "indigo_vat" },
    photographs: { "Kutch-Ajrakh": "fd16ac24-a80e-57dc-8651-0a693d781ce8" },
    crafts: [
      { slug: "Kutch-Ajrakh", states: "out", cells: { out: ["8b628467-f530-5780-a7f3-c1661ca25abc"], differs: ["1a394c87-e900-5dd9-bef6-f6eac89dddc8"] } },
      { slug: "Bagru-Hand-Block-Print", states: "done", cells: { done: ["03e5459b-9432-59b3-88c1-e581710c7900"], out: ["07d5f632-a10c-5b24-9104-be86f63d0b98"] } },
      { slug: "Dabu-Hand-Block-Printing", states: "done", cells: { done: ["789c7a7a-f670-5a69-9739-c25d4711784a"], differs: ["8718b8f3-d1d3-5a12-adbb-11b82931ab90"] } },
      { slug: "Sanganeri-Hand-Block-Printing", states: "done", cells: { done: ["7d40a328-3302-5222-9efd-7f4c8f9b8f4d"], out: ["11b0e788-dd1f-5e48-8d15-dab89883092b"] } },
      { slug: "Block-Printing-Of-Akola", states: "done", cells: { done: ["00cde00d-2520-55d8-8c7c-6c903e73a428"] } }
    ]
  },
  {
    slug: "the-mordant-decides-the-colour",
    title: "The mordant decides the colour",
    lede: "2e2b3372-3842-56da-b4eb-378e2f0ef6bd",
    picture: "Bagh-Prints-Of-Madhya-Pradesh",
    figure: { craft: "Bagru-Hand-Block-Print", kind: "reaction_player", steps: "alizarin \\+ (alum|ferrous)" },
    photographs: { "Sanganeri-Hand-Block-Printing": "FIELD_REPOSITORY:cmqlwol7s0065ejb8gppy1gz4" },
    crafts: [
      { slug: "Bagru-Hand-Block-Print", states: "done", cells: { in: ["a8df033b-2141-5320-9f74-bde6c83c680d"], done: ["eccaa4c2-afd6-5b72-a70f-5f86ae230f81"] } },
      { slug: "Sanganeri-Hand-Block-Printing", states: "done", cells: { in: ["aec30ec0-95ca-597b-8d8e-63cc2584a861"], done: ["0b36a8d4-5545-537c-9ca1-dd48cd01266e"] } },
      { slug: "Bagh-Prints-Of-Madhya-Pradesh", states: "done", cells: { in: ["91fe9607-261d-5f70-8e5e-40a68b4b3bcd"], done: ["2e2b3372-3842-56da-b4eb-378e2f0ef6bd", "6b0e39c7-3a1e-5bff-9966-c11826f26c3b"], differs: ["c2ccf809-b5be-5450-84e4-f1bb1e63206f"] } },
      { slug: "Machilipatnam-Kalamkari", states: "done", cells: { done: ["278fbf07-3721-50c9-95e1-8eae1778e016"] } }
    ]
  },
  {
    slug: "iron-and-tannin-make-black",
    title: "Iron and tannin make black",
    lede: "5ea651be-c85b-5599-9538-6fd3d5846cba",
    picture: "Bagru-Hand-Block-Print",
    figure: { craft: "Sanganeri-Hand-Block-Printing", kind: "reaction_player", steps: "tann" },
    photographs: { "Kutch-Ajrakh": "fd16ac24-a80e-57dc-8651-0a693d781ce8", "Sanganeri-Hand-Block-Printing": "FIELD_REPOSITORY:cmqlwlu0g005aejb864klch0b" },
    crafts: [
      { slug: "Kutch-Ajrakh", states: "done", cells: { in: ["c8153b0c-45e7-57ce-b149-0990640dacaf"], done: ["76c28e36-98a9-52a3-b09f-80250bab237c"], differs: ["f6c7ddb3-483f-5014-bf9f-46c0ccf456d1"] } },
      { slug: "Bagru-Hand-Block-Print", states: "out", cells: { in: ["a2e81cf7-d679-5c4a-ac29-e1b4858e1d15"], done: ["b135b1a6-fa18-5f34-b5ab-1863721c079b"], out: ["5ea651be-c85b-5599-9538-6fd3d5846cba"] } },
      { slug: "Sanganeri-Hand-Block-Printing", states: "out", cells: { in: ["37a66d9a-afa2-5d43-b0ff-13ddce4b7195"], out: ["7f178718-25ec-5c64-a54c-caa0a3ab9973"] } },
      { slug: "Machilipatnam-Kalamkari", states: "done", cells: { in: ["e4413868-86a8-52e3-890f-9cf385188518"], done: ["5562efad-db82-5737-ab60-f91f14490f96"] } }
    ]
  },
  {
    slug: "keeping-colour-out",
    title: "Keeping colour out of the cloth",
    lede: "552a8945-3901-5532-90a3-2575ccb06547",
    picture: "Kutch-Bandhani",
    strip: {
      form: "marks",
      title: "What holds the dye back",
      columns: ["Lime", "Gum", "Clay", "Thread"],
      lines: [
        { craft: "Kutch-Ajrakh", claim: "efaa0585-7a92-59fe-b6fa-fc7f8969d520", quote: "resist paste containing lime and tree gum", marks: ["Lime", "Gum"] },
        { craft: "Kutch-Bandhani", claim: "b5e6be42-a346-5957-8baa-282d6321a173", quote: "tiny knots with thread", marks: ["Thread"] },
        { craft: "Dabu-Hand-Block-Printing", claim: "6a0c8dd8-193c-5d06-bda4-558df593a75d", quote: "combining clay, beden, lime and natural gum", marks: ["Lime", "Gum", "Clay"] }
      ]
    },
    photographs: { "Kutch-Ajrakh": "fd16ac24-a80e-57dc-8651-0a693d781ce8", "Kutch-Bandhani": "3c1ab0e3-eeb3-5593-92a5-e35b5957c5dd" },
    crafts: [
      { slug: "Kutch-Ajrakh", states: "done", cells: { done: ["efaa0585-7a92-59fe-b6fa-fc7f8969d520"], differs: ["a240ab02-a997-5cbf-af61-e6d70e5cfb18"] } },
      { slug: "Kutch-Bandhani", states: "out", cells: { in: ["9ae59d6e-a60f-5a12-9e95-f4a5977d6731"], done: ["b5e6be42-a346-5957-8baa-282d6321a173"], out: ["552a8945-3901-5532-90a3-2575ccb06547"] } },
      { slug: "Dabu-Hand-Block-Printing", states: "in", cells: { in: ["6a0c8dd8-193c-5d06-bda4-558df593a75d"], done: ["0fb1a461-5563-5e0c-b9fd-0229ec8ea3b7"], differs: ["0013afaa-c9e1-58c2-8380-5547f1c323e2", "d562e521-2a07-5e9c-b760-e430c2a00b5e"] } }
    ]
  },
  {
    slug: "ferment-before-use",
    title: "Ferment before use",
    lede: "e4413868-86a8-52e3-890f-9cf385188518",
    picture: "Machilipatnam-Kalamkari",
    strip: {
      form: "range",
      title: "How long it ferments",
      unit: "days",
      max: 28,
      lines: [
        { craft: "Kutch-Ajrakh", claim: "294632cc-4f46-543a-8397-442645bc92c1", quote: "ten to fifteen days", label: "10 to 15 days", low: 10, high: 15 },
        { craft: "Sanganeri-Hand-Block-Printing", claim: "37a66d9a-afa2-5d43-b0ff-13ddce4b7195", quote: "for a fortnight", label: "a fortnight", low: 14, high: 14 },
        { craft: "Machilipatnam-Kalamkari", claim: "e4413868-86a8-52e3-890f-9cf385188518", quote: "left for three weeks", label: "three weeks", low: 21, high: 21 }
      ]
    },
    photographs: { "Kutch-Ajrakh": "892f4273-0d5c-5219-ade6-ed9128835fe3", "Sanganeri-Hand-Block-Printing": "FIELD_REPOSITORY:cmqlwlu0g005aejb864klch0b" },
    crafts: [
      { slug: "Kutch-Ajrakh", states: "done", cells: { in: ["294632cc-4f46-543a-8397-442645bc92c1"], done: ["38564577-3b35-5c78-82ee-6a37666bea8d"] } },
      { slug: "Sanganeri-Hand-Block-Printing", states: "done", cells: { done: ["37a66d9a-afa2-5d43-b0ff-13ddce4b7195"] } },
      { slug: "Machilipatnam-Kalamkari", states: "done", cells: { done: ["e4413868-86a8-52e3-890f-9cf385188518"], differs: ["0282e6a9-6fd8-571b-9f0a-455209fbdc29"] } },
      { slug: "Dabu-Hand-Block-Printing", states: "done", cells: { done: ["6a0c8dd8-193c-5d06-bda4-558df593a75d"] } }
    ]
  },
  {
    slug: "rubbing-makes-a-surface-smooth",
    title: "Rubbing makes a surface smooth and bright",
    lede: "a7fab460-f316-56d3-a1fc-7ed211f90c39",
    picture: "Nizamabad-Black-Pottery",
    strip: {
      form: "marks",
      title: "What does the rubbing",
      columns: ["Stone", "Cloth", "Sand\u00adpaper", "Powder or slurry"],
      lines: [
        { craft: "Aranmula-Kannadi", claim: "bf282a2a-0a5c-558b-9bbb-81833d7aec76", quote: "hessian and velvet cloth", marks: ["Cloth"] },
        { craft: "Agates-Of-Cambay", claim: "d96ebc44-9fde-5c4d-b50a-bc42ff999f51", quote: "abrasive slurry", marks: ["Powder or slurry"] },
        { craft: "Nizamabad-Black-Pottery", claim: "a7fab460-f316-56d3-a1fc-7ed211f90c39", quote: "burnished stone", marks: ["Stone"] },
        { craft: "Nizamabad-Black-Pottery", claim: "a7fab460-f316-56d3-a1fc-7ed211f90c39", quote: "pure cotton cloth", marks: ["Cloth"] },
        { craft: "Bidriware", claim: "fa19c799-08ac-5b9e-9b72-dfe0a8b6e202", quote: "fine charcoal powder", marks: ["Powder or slurry"] },
        { craft: "Mahabalipuram-Stone-Sculpture", claim: "aa96236f-2937-510e-8107-16a0f5331e75", quote: "rubbing it with sandpaper", marks: ["Sand\u00adpaper"] },
        { craft: "Mahabalipuram-Stone-Sculpture", claim: "d82e7789-2634-50b6-83c8-00b1f5f24b65", quote: "Sand stone is rubbed", marks: ["Stone"] },
        { craft: "Konark-Stone-Carving", claim: "d5c239f7-7549-4436-aa57-bfd3a4d74488", quote: "earthen slate", marks: ["Stone"] },
        { craft: "Konark-Stone-Carving", claim: "440342ef-f34f-4a7f-b250-80941a8d277a", quote: "sandy stone", marks: ["Stone"] },
        { craft: "Konark-Stone-Carving", claim: "5dc81a87-4f31-4ba5-aca0-1f0ccd4011dd", quote: "sandpaper", marks: ["Sand\u00adpaper"] }
      ]
    },
    photographs: { "Bidriware": "cf9210d7-f290-5a0f-904a-c67b2f7102a6", "Agates-Of-Cambay": "8abd370b-b427-5eda-baae-da1ad4e17d91" },
    crafts: [
      { slug: "Aranmula-Kannadi", states: "done", cells: { in: ["9798302d-ce52-5a70-b7d0-62bc5a1ad4af"], done: ["bf282a2a-0a5c-558b-9bbb-81833d7aec76"], out: ["d9966817-0189-5b10-ad26-37abe48c9c9e"], differs: ["f4da6749-3110-56a8-b51a-303eb63c82ad"] } },
      { slug: "Agates-Of-Cambay", states: "done", cells: { done: ["d96ebc44-9fde-5c4d-b50a-bc42ff999f51"] } },
      { slug: "Nizamabad-Black-Pottery", states: "done", cells: { done: ["a7fab460-f316-56d3-a1fc-7ed211f90c39"], out: ["d4266f7a-d32c-5820-9f4c-d94e6b353779"], differs: ["33ca3bf8-8ab3-5488-a5b7-dc08e3f99652"] } },
      { slug: "Bidriware", states: "done", cells: { done: ["fa19c799-08ac-5b9e-9b72-dfe0a8b6e202"], out: ["c96ffd62-cf88-505f-8056-e4620dd021a0"], differs: ["5daf44e5-6e5a-55b3-8a04-2547d73ac5c5"] } },
      { slug: "Mahabalipuram-Stone-Sculpture", states: "done", cells: { in: ["36cf169e-9714-5c0a-9519-e6b8c2f0bfb3"], done: ["aa96236f-2937-510e-8107-16a0f5331e75", "d82e7789-2634-50b6-83c8-00b1f5f24b65"] } },
      { slug: "Konark-Stone-Carving", states: "done", cells: { done: ["d5c239f7-7549-4436-aa57-bfd3a4d74488", "440342ef-f34f-4a7f-b250-80941a8d277a"], differs: ["5dc81a87-4f31-4ba5-aca0-1f0ccd4011dd"] } }
    ]
  },
  {
    slug: "melted-metal-takes-the-mould",
    title: "Melted metal is cast in a mould",
    lede: "ce27e50f-2373-58f5-9667-fa0ce474ef29",
    picture: "Bastar-Dhokra",
    strip: {
      form: "marks",
      title: "Which metal is melted",
      columns: ["Brass", "Copper", "Tin", "Zinc"],
      lines: [
        { craft: "Bastar-Dhokra", claim: "9d8fc3fd-ace6-563e-a17c-f357f3165ef3", quote: "primary raw material is brass", marks: ["Brass"] },
        { craft: "Aranmula-Kannadi", claim: "22c2b7e6-fd45-52ce-b846-c997770d76c7", quote: "alloy of copper and tin", marks: ["Copper", "Tin"] },
        { craft: "Bidriware", claim: "db219978-de2c-5bed-944d-9ba73cee5d7a", quote: "First the zinc is well melted in the crucible and then the copper", marks: ["Copper", "Zinc"] }
      ]
    },
    photographs: { "Bidriware": "cf9210d7-f290-5a0f-904a-c67b2f7102a6" },
    crafts: [
      { slug: "Bastar-Dhokra", states: "done", cells: { in: ["9d8fc3fd-ace6-563e-a17c-f357f3165ef3"], done: ["ce27e50f-2373-58f5-9667-fa0ce474ef29"], out: ["cdcfbd45-cc3d-54c2-9c66-8f1a21a05655"] } },
      { slug: "Aranmula-Kannadi", states: "done", cells: { in: ["22c2b7e6-fd45-52ce-b846-c997770d76c7", "8d54edd7-8170-5e19-aa33-b3941d030c54"], done: ["870094da-5060-52b2-abeb-d58bd313a9b2"], out: ["9fca79cb-8843-5945-be07-5da9920667d5"], differs: ["bb96a385-a46a-5ecb-a08e-fd7df719fb0b"] } },
      { slug: "Bidriware", states: "done", cells: { in: ["db219978-de2c-5bed-944d-9ba73cee5d7a"], done: ["69981fc3-19d2-568d-8a93-791efd7c30b8", "f5e0939c-6231-59ea-8dd0-1271837f58dd"], out: ["f4adfe25-bd58-5ab7-af74-65667ef7235e"] } }
    ]
  },
  {
    slug: "dung-and-sun-bleach-cloth",
    title: "Dung and sun bleach the cloth",
    lede: "3e760c08-9613-53b7-93ba-d39354fe5fc3",
    picture: "Kutch-Ajrakh",
    figure: { craft: "Sanganeri-Hand-Block-Printing", kind: "reaction_player", steps: "alkali" },
    strip: {
      form: "marks",
      title: "Whose dung",
      columns: ["Camel", "Cow", "Buffalo", "Goat"],
      lines: [
        { craft: "Kutch-Ajrakh", claim: "983f9623-a226-5562-8ca4-c7e6dc6ad738", quote: "camel dung", marks: ["Camel"], note: "at least three days" },
        { craft: "Sanganeri-Hand-Block-Printing", claim: "3e760c08-9613-53b7-93ba-d39354fe5fc3", quote: "cow dung", marks: ["Cow"] },
        { craft: "Machilipatnam-Kalamkari", claim: "f06149e5-b456-53a4-9b73-45def13cc4d8", quote: "goat or buffalo dung", marks: ["Buffalo", "Goat"], note: "four or five days" }
      ]
    },
    photographs: { "Kutch-Ajrakh": "fd16ac24-a80e-57dc-8651-0a693d781ce8" },
    crafts: [
      { slug: "Sanganeri-Hand-Block-Printing", states: "done", cells: { in: ["997943d7-eea6-5612-996d-d2d9b16f0f6b"], done: ["3e760c08-9613-53b7-93ba-d39354fe5fc3"], out: ["11e5687f-49ac-513d-be1d-7233d71b3396"], differs: ["dfb1a1a4-f807-59b6-937c-a3d97e39ca67"] } },
      { slug: "Kutch-Ajrakh", states: "done", cells: { done: ["983f9623-a226-5562-8ca4-c7e6dc6ad738"] } },
      { slug: "Machilipatnam-Kalamkari", states: "done", cells: { done: ["f06149e5-b456-53a4-9b73-45def13cc4d8"], differs: ["4a87a8a4-cb99-5ef0-841b-845563f6e3da"] } }
    ]
  }
];
