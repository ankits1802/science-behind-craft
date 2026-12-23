import { named, ofCraft, panel, said, type IdeaDepth } from "@/lib/scienceDepth";

const DHOKRA = "Bastar-Dhokra";
const MIRROR = "Aranmula-Kannadi";
const BIDRI = "Bidriware";

export const CASTING_DEPTH: IdeaDepth = {
  happening: {
    title: "Metal runs where the wax has been",
    figure: {
      title: "One mould, cut through, at three moments",
      note: "Drawn by us as a guide, not to scale. The mould is shown the right way up; in Dhokra it is held upside down for the pouring.",
      keys: [
        { swatch: "var(--dye-kesari)", label: "Wax" },
        { swatch: "var(--dye-mud)", label: "Clay mould" },
        { swatch: "var(--dye-orpiment)", label: "Molten metal" }
      ],
      panels: [
        panel("cast-wax", "Wax in clay", "Wax is soft enough to be drawn into wires and shaped in any way, so it can carry fine detail.", "3a43a845-139b-5160-96b6-1d0eaf869ba4"),
        panel("cast-empty", "Heat takes the wax", "In the fire the wax melts out and burns, and it leaves room for the metal.", "0cfafb3b-fb93-5882-9718-0fe669f5f545"),
        panel("cast-metal", "Metal follows", "Bronze is heavy and flows easily, so it helps the melt run through narrow channels.", "4dc046eb-3fa2-5ebc-8584-b3194827909c")
      ]
    },
    paragraphs: [
      [
        said("Clay alone would crack in the fire. Rice husk mixed into it holds it together and leaves it porous.", "363142f6-a0b1-54ad-8273-ecff710ff523"),
        said("Cow dung in the river soil stops the wax from sticking as it melts out.", "37003fa1-b65b-5ca7-9b8e-ba23211ba973")
      ],
      [
        said("In a closed mould the wax does not come back. It turns to vapour and burns, or it soaks into the clay.", "03e7bd26-45bd-54ef-a3fa-aea9560ce658"),
        said("Metals do not all run alike. Brass by itself is thick and does not flow easily into a mould, the Dhokra registration says.", "4dc046eb-3fa2-5ebc-8584-b3194827909c")
      ],
      [
        said("Cooling writes its own record. Under a microscope an Aranmula mirror shows branching crystals, called dendrites, which tell that it was cast and never heated again.", "6653b56b-11f2-529c-aeec-3d3890b20960")
      ]
    ]
  },
  steps: {
    title: "From a clay core, a clay cup and a box of earth",
    crafts: [
      {
        craft: DHOKRA,
        steps: [
          named("Shape a core", "Black field soil and rice husk are kneaded, modelled and dried in the sun.", "719ce082-e2c6-554c-bcd2-2069430b0518"),
          named("Draw wax threads", "Wax softened in the sun is pushed through a press with a metal sieve and comes out as string.", "269b3bcd-28e8-51ba-8641-e3d50baa1dee"),
          named("Coat it finely, then leave a way in", "The first coat is 85 to 90% sieved soil and 10 to 15% powdered charcoal. A pin of wax marks the channel for the metal.", "2a380cea-ecf1-5bd2-b591-5f114a11a674", "d22cb755-2059-5839-b597-f70f60cd5040"),
          named("Fire and fill", "Blowing through a pipe keeps the fire at 1000 to 1200 °C, hot enough to melt the metal.", "0a31b75b-2546-5e26-9dfe-68e39cd13a3d"),
          named("Cool", "The cast waits 1 to 6 hours, as its size demands.", "28c1ea0f-4f42-5eaf-b177-683590ecc598")
        ]
      },
      {
        craft: MIRROR,
        steps: [
          named("Make two smooth discs", "Fine liquid clay covers the inner faces, so the metal sets against a flat surface with few flaws.", "f308309c-9e72-51ba-86b9-414a76b8817d"),
          named("Keep a channel with wax", "A plug of wax holds open the way from a cup in the neck to the gap between the discs.", "e8c3e74b-4f27-5409-9dae-235bb4ec560d"),
          named("Wrap in rough clay", "Coarse river clay with coir and buffalo dung goes round the discs, bound with iron wire.", "5b664d34-4ff1-5cd1-9bbc-96f4844ed720"),
          named("Cool for a day", "The broken mould gives up a piece 3 mm thick that looks like dull slate.", "310a83bd-11af-53d4-858f-3c94058be56f")
        ]
      },
      {
        craft: BIDRI,
        steps: [
          named("Bind the earth", "Ordinary soil is made pliable with castor oil and resin.", "2931b0bd-c347-419e-9fb6-61d69c37af2d"),
          named("Dust the pattern", "White stone powder keeps the clay from sticking to the pattern and to the mould.", "9ce01059-f866-51a2-bbc5-a19a19f5813e"),
          named("Tilt and pour", "The frame leans at an angle, so that gas can leave as the zinc alloy goes in.", "94506dd5-4088-4ec1-9707-4235633ac458"),
          named("Smooth it", "The casting is shaped on a lathe and with files, or with buffing machines.", "1ea648de-7924-5e34-a773-1c5d18aaecf3")
        ]
      }
    ]
  },
  controls: {
    title: "Mixture, heat, flow and the way out for gas",
    rows: [
      ofCraft(DHOKRA, "Reading the heat", "Green-blue flames from the liquid metal say that it is ready to pour.", "78da2450-ff2b-5b62-b693-d50a121325e1"),
      ofCraft(MIRROR, "Reading the flow", "No one uses an instrument. The maker pours a little on a brick and watches how it spreads.", "05d70c11-8639-5012-9010-c193bc361a40"),
      ofCraft(MIRROR, "Hot cup, cooler gap", "The cup where the metal melts is at least 300 °C hotter than the part that forms the mirror.", "a694b33b-26ee-5f98-a875-97b2a949e38a"),
      ofCraft(DHOKRA, "The kind of wax", "Candle wax can stand in for beeswax. It breaks easily, so damar and incense powder are mixed in.", "ee168c3c-a3cc-5f4d-891a-6b7fe72790ef"),
      ofCraft(DHOKRA, "Solid or hollow", "A solid piece has no clay core. The whole figure is made in wax.", "d960aad9-f56d-58e2-9fa8-5e5956b608a0"),
      ofCraft(BIDRI, "One piece or two", "Vases and other hollow things can be cast in two parts and soldered.", "5554d73a-422e-5de2-8c92-3a526d119ac1"),
      ofCraft(BIDRI, "Weight on the box", "The worker stands on the mould box while pouring, because it takes a strong press to hold what is inside in place.", "82abaa98-bc8d-471c-819c-8be7ad6c2ad3"),
      ofCraft(BIDRI, "How thick the wall is", "Captain Newbold saw a mould coated with wax and rosin, half and half, with a little oil. The coat was as thick as the vessel was to be.", "2126b94c-a52b-464b-a1a6-3fd7205b6ade"),
      ofCraft(BIDRI, "Nothing thrown away", "Alloy lost in smoothing and engraving goes back into the crucible for the next cast.", "8b8519b4-767b-414b-9616-e77464e9a8bb")
    ]
  },
  faults: {
    title: "Broken moulds, bubbles and cracks",
    rows: [
      ofCraft(DHOKRA, "The mould breaks", "The wrong soil may break apart in the heat, so it is picked with care.", "bab6ef1a-ea2b-51e4-b44a-305392e10b62"),
      ofCraft(MIRROR, "Pores in the face", "Trapped gas leaves holes and an uneven face. The fine clay layer can take up some of that gas.", "2fe764d4-fe57-5987-a8ae-9b1027f1e7e0"),
      ofCraft(MIRROR, "The mirror snaps", "The metal is as easy to break as glass.", "c955a8ea-b430-5593-8764-c9193ba7e169"),
      ofCraft(BIDRI, "Cracks in plain clay", "Dry clay alone may crack. Resin and castor oil in fine clay prevent it.", "fc51a842-7f08-56d8-a283-3f544d189f09"),
      ofCraft(BIDRI, "A mould that does not hold", "Mohammed Abdul Bari of Bidar calls the mould the hardest stage. Soil, oil and resin must bind perfectly, or they cannot hold the molten metal.", "020f892c-a74e-44f6-a2d4-7b70e878ea91"),
      ofCraft(DHOKRA, "Harm to the maker", "One study of small workshops in Kondagaon lists hazardous materials and missing safety measures as a weakness.", "509aac6f-87f4-47b0-9f35-627239499849")
    ]
  },
  found: {
    title: "Heat cameras and cut samples",
    lines: [
      said("Researchers pointed a heat-sensing camera at the Aranmula mould and saw how much cooler the mirror end stayed than the cup.", "a694b33b-26ee-5f98-a875-97b2a949e38a"),
      said("Grey patches on the fired clay slip told them that the inside had been short of oxygen.", "2ea05b01-c3de-51c3-a9da-83c92e4be964"),
      said("A mirror, a blank and a broken fragment were all tested and came out nearly the same: around 32 to 34% tin.", "0bbba9ba-1ed2-54ea-99ea-2074e1b8eb3f"),
      said("Much older notes survive for bidri. An account of 1813 describes iron pins driven through the mould to hold its inner part in place.", "4c0d3597-9aca-4d3e-91bc-028201752308")
    ]
  },
  differ: {
    title: "How old bidri was cast, and where Bastar melts its metal",
    questions: [
      {
        question: "Was bidri once cast from wax?",
        readings: [
          said("Early references describe lost wax, one paper notes, while today it is cast in sand.", "5f50cc57-d7f2-42ae-995c-1fd8f7415eaa"),
          said("Another writer thinks lost wax less likely. Simple boxes and vessels are easy to cast in two-part clay moulds.", "4161fdc7-19fb-4248-a5ee-963fb0021f49")
        ]
      },
      {
        question: "Does the metal cup join the mould?",
        readings: [
          said("In the older Bastar way a cup of brass scrap is fixed to the mould with clay, and in the interior many still do this.", "88a51fd6-1712-58c1-9445-92d6d51a3f22"),
          said("In the other way a separate crucible is lifted with tongs and poured into a funnel.", "ce27e50f-2373-58f5-9667-fa0ce474ef29")
        ]
      }
    ]
  },
  unknown: {
    title: "What the makers do not say",
    lines: [
      said("A newspaper reports that metals which Aranmula's families do not name go into the mirror along with copper and tin.", "0696fe89-cafe-5936-8d84-8277bc33bdfc")
    ]
  },
  related: [
    { slug: "two-metals-make-a-third", why: "why the metal in the crucible is a mixture." },
    { slug: "rubbing-makes-a-surface-smooth", why: "what happens to the rough casting next." },
    { slug: "fire-turns-clay-to-pottery", why: "what the same fire does to the clay mould." }
  ]
};
