# Bidriware: research lane A, the laboratory (keys `bdr-a-`)

22 December 2026. Wave 1 sent in five batches: 99 fact proposals, none refused at intake, still in the shared queue when this was written. 18 outcomes seen: 14 published, 2 waiting for a reviewer, 2 refused (table below). The other 81 are unread: check each with `get_proposal`. This account's facts are approved at once when the gates pass, so no second reader has seen the published ones.

| Outcome | Keys (claim ids) |
|---|---|
| Published | `g03-01` (`1c2ec800`), `g08-01` (`a54d3409`), `g08-02` (`67f51d1a`), `g08-03` (`9eaddc25`), `g08-04` (`56fef9d7`), `g08-05` (`9f1f3308`), `g09-01` (`5a28f77b`), `g10-01` (`2e906c8d`), `g10-02` (`b4b2585b`), `g10-03` (`ab94cf52`), `g10-04` (`eb4c1d22`), `g10-08` (`8cc41f0e`), `g19-01` (`09f2cc25`), `g21-01` (`0bfaf08e`) |
| Waiting | `g10-05` (`9bc9dc34`): SUPPORT, the sentence says "no elements" and its quotes hold no plain negation. `g10-07` (`5a403930`): SUPPORT, no quote says the finds were by X-ray fluorescence. Both need a better quote or a narrower sentence |
| Refused | `g08-06`: NOVELTY, too general; drop it. `g10-06` ("still a mystery"): SUPPORT (no quote says box and disc, or that it is a journal paper) and NOVELTY. NOVELTY read the model in `g08-05` as already implying the question is open, so a reworded fact may fail again |

## What the sources say on why bidri is black

No source settles it. Four accounts stand, all to be told as proposals:

| Account | Who | How firmly |
|---|---|---|
| Fine needle-like particles absorb light; no extra component needed | La Niece 2015 | "it is now proposed" |
| A highly dispersed phase like zinc oxide with a broad range of light absorption | Anderle, Paparazzo and others, 1998 abstract | "We propose a model" |
| Copper oxides CuO and Cu2O | Varma's thesis | asserted, but CuO is only rarely found (La Niece) or in traces (Rolla) |
| Unidentified amorphous phases | La Niece and Martin 1987 | suggested, then superseded by La Niece 2015 |

The V&A journal paper (Beardmore, Martin, McPhail, Chater, 2007) ends with "still a mystery", but no published fact carries that yet (`g10-06` was refused). Do not print it until one does.

## Works

New to the page (7): AVS 1998 abstract; V&A Conservation Journal 55 (full text, Wayback 2011 copy, grade B); La Niece 2015 full text; Craddock, Cribb, Gale and Gurjar 2015; Gairola 1956, Ancient India 12 (archive.org text, grade A); Craddock 2015, IJHS 50(1); Care of Museum Objects, Government Museum, Chennai (grade C). La Niece's abstract was already held under another address, so count her as a better copy if strict: then 6. The target was 22.

Already held and quoted again: Varma's thesis, Rolla 2023, RUHS 2024, the 1987 abstract at mci.si.edu.

**Supplied text.** Three sources were given with `supply_source` because the reader cannot read them, though all are open: the AVS abstract (`0caa9dd2`; the reader drops the abstract), La Niece 2015 (`dcac0df6`) and Craddock and others 2015 (`fb579aec`), both in NIAS volume SP7-2015 (its site fails TLS; the Wayback PDF does not parse). Their text is machine-extracted from the PDF; all are graded C. The Craddock chapter is cited at `web/2024/` and La Niece at `web/20241231101445/` because one address holds one supplied text. A spare slot (`e294f9a2`) was opened by mistake and left empty; it expires.

## Wave 1

| Key | Field | Source | Home | Statement | Proposal |
|---|---|---|---|---|---|
| g01-01 | PHYSICS | La Niece | #why fig-three-answers | An earlier study suggested that bidri's patina held unidentified amorphous colouring phases, but a later one with a stronger microscope proposed that its particles absorb light, with no additional components needed. | `b69a8e3d-d54f-4907-a97e-0b925b25d550` |
| g01-02 | PHYSICS | La Niece | #why fig-three-answers | The proposal that fine particles make bidri look black is consistent with studies of Japan's shakudo alloy, whose patina looks deep black though it is made of cuprite and fine gold, neither of them black. | `8e83d304-a806-446a-97aa-199be3237a67` |
| g01-03 | PHYSICS | La Niece | #why fig-three-answers | One study of bidri's black patina asks that future research look at the shape of the patina particles and how they contribute to its low reflectivity. | `a7d74fb0-d0b0-4405-a806-1276d50f202a` |
| g02-01 | MATERIALS | La Niece | #alloy fig-ruler, #towns fig-old-baths | Of 27 bidri items from the Victoria and Albert Museum, dating from the 18th to 20th centuries, four contained more than 3% lead, which might come from recycled metal. | `c2a44120-f622-4858-b47c-c7ced94945aa` |
| g02-02 | MATERIALS | Rolla | #alloy fig-ruler, #towns fig-old-baths | The rule that bidri alloy must hold 2 to 10% copper to blacken has been disputed, since the composition reported for Lucknow exceeded 20%. | `8e4a124c-8e31-488d-ab58-196e7029e956` |
| g02-03 | MATERIALS | Rolla | #alloy fig-ruler, #towns fig-old-baths | The alloys reported for bidri's old production sites differ, with 16 parts zinc to 1 of copper at Bidar and 176 to 9 at Purnea. | `103da246-8060-4e25-8f0e-3d0dfc676785` |
| g02-04 | MATERIALS | Rolla | #alloy fig-ruler, #towns fig-old-baths | The alloy reported for Lucknow's bidri was 12 ounces of zinc with 4 ounces of copper and 4 ounces of steel powder. | `477b96a7-8ec0-44f6-a876-2927434d9f23` |
| g02-05 | MATERIALS | Gairola | #alloy fig-ruler, #towns fig-old-baths | A chemist's analysis of an alloy sample sold in Hyderabad as bidri work found lead along with copper and zinc, but no tin or iron. | `3e35fa5a-87dc-4092-a287-df0f04805880` |
| g03-01 | PHYSICS | V&A | #alloy fig-kilo | Weighed in water, a bidri box and a bidri disc had mean densities of 6.98 and 6.77 grams per cubic centimetre, comparable to zinc's 7.14. | `894ff109-f77f-4e22-b48b-7221c5651639` |
| g04-01 | CHEMISTRY | La Niece | #alloy fig-dendrite | One analysis measured 4% copper by weight in unpatinated bidri metal, 5% in the patina between the dendrites and 28% in the patina on a dendrite. | `c1769c5c-6fde-4147-8a25-31c5a3d08cde` |
| g04-02 | MATERIALS | La Niece | #alloy fig-dendrite | Of the small amount of copper in the bidri alloy, a maximum of about 2.7% dissolves in the solid zinc, and the rest forms intermetallic compounds with the zinc. | `917cc30b-edf2-4046-ac17-099b96469279` |
| g04-03 | PHYSICS | La Niece | #alloy fig-dendrite | Bidri's cast metal has a dendritic structure too fine for the naked eye, so to the eye the patina appears completely homogeneous. | `5e69e280-e5a5-47e5-955e-ca6659419ff3` |
| g05-01 | HISTORY | La Niece | #alloy fig-zinc-road | European trading companies imported Chinese zinc into India in considerable quantities from the early 17th century, and this is likely to be the source of the zinc in 17th and 18th century bidri. | `3a1bbcfd-dccc-48cc-a023-07cf06052f13` |
| g05-02 | HISTORY | Craddock+ | #alloy fig-zinc-road | Lead isotopes measured in six old bidri pieces showed that none of their zinc could have come from the mines at Zawar or in the Tons Valley. | `1432769d-d8c3-4504-8508-cfbc1b63114f` |
| g05-03 | HISTORY | Craddock+ | #alloy fig-zinc-road | The lead isotope values of old bidri are dispersed, suggesting that its metal came from a number of sources and raising the possibility that it was imported. | `adf2dd35-ffbc-4f47-b94c-34b3221b9338` |
| g05-04 | HISTORY | Craddock+ | #alloy fig-zinc-road | Portuguese records from the 18th century show Chinese zinc being brought into Goa, the nearest seaport to Bidar, the town where bidri production probably began. | `b7a0825b-b5ac-48da-9eb2-98d0db18d88d` |
| g05-05 | HISTORY | Craddock+ | #alloy fig-zinc-road | Although the old bidri pieces tested did not match Zawar, the researchers think it inherently probable that Indian zinc was used when bidri making began. | `ef6ab6e6-b377-4bb7-b131-351dcc4fe27a` |
| g06-01 | CHEMISTRY | La Niece | #black fig-surface | In a patinated bidri alloy disc the chlorine was concentrated between the dendrites, whereas oxygen was spread relatively evenly across the patinated area. | `044ba926-ed7a-400d-bc45-939da75def53` |
| g06-02 | CHEMISTRY | La Niece | #black fig-surface | Rounded particles of lead chloride were seen in the patina of an experimental piece of bidri alloy. | `23a85a9d-997c-4b49-a661-4d4b797c0e88` |
| g06-03 | PHYSICS | Varma | #black fig-surface | At the start of the bath a bidri alloy's measured potential is close to zinc's, and it moves toward copper's as zinc dissolves and the surface grows richer in copper. | `e1645c1b-d24c-4d28-89f2-edeefb9002d5` |
| g06-04 | PHYSICS | Varma | #black fig-surface | A bidri alloy sample dipped in ammonium chloride and potassium nitrate settled at a constant voltage near -650 to -680 millivolts, where the reaction is stable. | `f4a49355-898b-46ae-9cf9-6071cd692aba` |
| g06-05 | CHEMISTRY | Varma | #black fig-surface | For a laboratory substitute for Bidri sand, the reaction rate came out at about 0.1 amperes per square centimetre by polarisation and 0.27 by weight loss. | `10e5f4a4-79d3-40c5-a596-056d69624fce` |
| g06-06 | CHEMISTRY | Varma | #black fig-surface | When bidri alloy samples were left in a substitute bath at 80 °C for 5, 10, 15 and 20 minutes, the surface turned brown as the time increased. | `be572cd9-5cf8-427d-b4ca-d5e028cf7884` |
| g06-07 | CHEMISTRY | Varma | #black fig-surface | Samples of bidri alloy held in a hot substitute bath for up to 20 minutes lost weight at a rate of 6.7 x 10-4 grams per second. | `61415bfb-e896-4f59-86a0-fc79c9fca41a` |
| g06-08 | CHEMISTRY | Varma | #black fig-surface | Electron micrographs of test samples blackened in a substitute bath showed a loosely packed, needle-like structure close to that observed in Bidri samples. | `f2af4f71-432b-4c72-a5d4-52be7e4cad68` |
| g07-01 | CHEMISTRY | La Niece | #answer fig-bath, #black fig-still-bright | In bidri's black bath the brass inlay stays unaffected like the silver, even though brass is also an alloy of zinc and copper, but with more copper than zinc. | `3bc6bdaa-992f-48f2-910c-38df09f18dac` |
| g08-01 | PHYSICS | AVS | #why fig-three-answers, fig-thin, fig-instruments | A surface study of bidri samples from the British Museum found the patina about 0.5 micrometres thick, containing zinc, copper, oxygen, chlorine and carbon with trace amounts of lead and tin. | `19fa8748-c681-4b4d-8fc5-1bee7262cc47` |
| g08-02 | CHEMISTRY | AVS | #why fig-three-answers, fig-thin, fig-instruments | In bidri samples from the British Museum the ratio of zinc atoms to copper atoms was about 7 in the patina and increased considerably in the alloy. | `111f5452-3feb-4381-9a6e-a4b059205839` |
| g08-03 | CHEMISTRY | AVS | #why fig-three-answers, fig-thin, fig-instruments | In a surface study of bidri samples, the interface between the patina and the alloy was high in chlorine and poor in copper. | `8e7ac51b-24ec-4d00-a7e6-ac1ad52e0246` |
| g08-04 | PHYSICS | AVS | #why fig-three-answers, fig-thin, fig-instruments | In the bidri patina studied, copper and zinc were both entirely oxidised and lay separated from each other sideways to a few microns, while chlorine's sideways segregation was lower than 0.5 microns. | `13c771a8-77a4-44eb-a292-4d07eb6607dc` |
| g08-05 | PHYSICS | AVS | #why fig-three-answers, fig-thin, fig-instruments | One team proposed a model in which the black of the bidri patina originates from a highly dispersed phase like zinc oxide, with a broad range of light absorption coefficients. | `8ab05bc1-b01e-49ad-90ab-534407f3cae2` |
| g08-06 | PHYSICS | AVS | #why fig-three-answers, fig-thin, fig-instruments | The authors of a surface study of bidri called knowing the reason for the patina's black colour an essential prerequisite for devising ways to restore and conserve it. | `e99ab1e8-9a68-4668-99ea-6a5c790ce7e0` |
| g09-01 | PHYSICS | La Niece | #why fig-pale-crystals, fig-instruments | The particles of a bidri patina, seen at 10,000 times magnification, are loosely packed needles about 1 micron long and 0.1 micron thick, with no flat reflective surfaces. | `277c6768-0248-4263-bcc6-84cc00cc4360` |
| g09-02 | CHEMISTRY | La Niece | #why fig-pale-crystals, fig-instruments | The two zinc compounds identified in bidri's patina are white and its cuprite appears reddish, so these results do not directly explain the patina's black colour. | `f84a7a42-17e9-4f44-899f-6c04275afdd6` |
| g09-03 | CHEMISTRY | Rolla | #why fig-pale-crystals, fig-instruments | X-ray diffraction of a bidri surface gave 32 peaks, the four main ones identified as Zn5O12, Cu0.025Zn0.975, Mg(OH)2 and MgO. | `6486f728-8460-4900-9298-86bfc5bfbe7a` |
| g09-04 | CHEMISTRY | Rolla | #why fig-pale-crystals, fig-instruments | One X-ray diffraction study reports zinc oxide and what it calls cuprous oxide as the major deposits on bidri's surface patina. | `5648c46a-217d-45c0-b170-ae9947084eb1` |
| g09-05 | CHEMISTRY | Rolla | #why fig-pale-crystals, fig-instruments | An X-ray diffraction study of bidri found only traces of the copper oxide CuO in the surface, along with traces of calcium and iron. | `3a610715-35b6-475d-b996-56ede72d2e95` |
| g09-06 | CHEMISTRY | Rolla | #why fig-pale-crystals, fig-instruments | X-ray photoelectron spectroscopy confirmed zinc and copper on the surface of a bidri alloy, consistent with electron microscope and X-ray diffraction results. | `984a4965-05fd-4f6a-b793-38df26bab90d` |
| g09-07 | PHYSICS | Rolla | #why fig-pale-crystals, fig-instruments | Under the electron microscope a bidri surface shows a dense growth of dendrites with pits between them, which its examiners call an outcome of surface oxidation. | `9a553a04-e911-4994-995d-55540507e59e` |
| g10-01 | PHYSICS | V&A | #why fig-thin, fig-instruments | A cross-section cut into a bidri box with an ion beam showed the patina as a layer of reasonably uniform thickness, about 3 micrometres, on top of the metal alloy. | `a8744e80-63cb-49c2-8a18-4a0f21aa1313` |
| g10-02 | PHYSICS | V&A | #why fig-thin, fig-instruments | On a bidri box mapped with an optical interferometer, the black patina was somewhat uneven and tended to lie about 2.5 micrometres below the white metal inlay. | `12bbe306-a95a-42a5-afdd-42c3ef3de12e` |
| g10-03 | CHEMISTRY | V&A | #why fig-thin, fig-instruments | Under the electron microscope a bidri box's patina showed linear features about five microns wide and much richer in calcium, suggesting a deposit laid down in polishing or through scratching. | `fdcd71a5-4492-4dd4-8d27-c6078085aabe` |
| g10-04 | CHEMISTRY | V&A | #why fig-thin, fig-instruments | Measured downward through a bidri patina, zinc and copper increased while calcium and sodium decreased, which its examiners read as calcium and sodium being surface contaminants. | `c1e314a1-6fc7-401b-ad02-773193a631c2` |
| g10-05 | MATERIALS | V&A | #why fig-thin, fig-instruments | A depth profile of a bidri box detected no elements until three scans in, suggesting that some type of polish or layer of wax may protect the top of the patina. | `c717dda6-acef-4438-86d9-854ac7f81588` |
| g10-06 | PHYSICS | V&A | #why fig-thin, fig-instruments | After examining a bidri box and disc with several surface techniques, a Victoria and Albert Museum journal paper wrote that the patina's deep black colour and the compound causing it were still a mystery. | `c312f4a5-1b47-42bd-98a8-26e7da150341` |
| g10-07 | MATERIALS | V&A | #why fig-thin, fig-instruments | X-ray fluorescence unexpectedly found nickel in one bidri box and small traces of arsenic on the patina of a bidri disc. | `bea442fa-ba24-47b4-8840-7897fd90da7a` |
| g10-08 | MATERIALS | V&A | #why fig-thin, fig-instruments | X-ray fluorescence put one bidri box at approximately 85% zinc and 4% copper and a bidri disc at about 90% zinc and 3% copper, though the method appeared to underestimate zinc. | `f8115c7f-edf4-4d88-ad9d-c8738bb85317` |
| g11-01 | PROCESS | La Niece | #why fig-instruments | For one study, test discs of about 7% copper and 93% zinc, following traditional bidri recipes, were sand cast, ground and polished to remove the casting skin, and then patinated. | `ac4d444f-df93-4479-b794-69cbebfb801a` |
| g13-01 | GEOLOGY | Varma | #soil fig-where-soil | A thesis on bidri's patina says that artisans do not now have access to the Bidar fort sand, which makes it hard to follow the tradition. | `0ba38c0a-d14f-4388-9efc-6b100696b708` |
| g13-02 | GEOLOGY | Rolla | #soil fig-where-soil | A 2023 paper on bidri found next to no published work on the properties of Bidar fort's soil and called its own analysis of the clay rudimentary. | `93943060-a4da-4ca2-9dcd-e5fd6e239ca4` |
| g14-01 | GEOLOGY | Gairola | #soil fig-clay-inside | An analysis of the earth used at Bidar to blacken bidri found 14% of it soluble in water, with nitrate and chloride present but no sulphate or ammonia. | `f661b044-2e4c-4c32-93cb-4972d242a1b5` |
| g14-02 | CHEMISTRY | Gairola | #soil fig-clay-inside | The chemist T. R. Gairola held that the active agent in Bidar's earth is an alkali nitrate, which blackens the alloy when mixed with excess ammonium chloride and rubbed on with water. | `43cdce05-082d-4135-8d6d-45f1c28d27eb` |
| g15-01 | CHEMISTRY | Rolla | #soil fig-clay-inside | Researchers partly attributed the iron on a bidri surface to the iron vessel it is boiled in, and its calcium and magnesium to the Bidar fort clay. | `6e081371-5cc5-4980-a71d-aef3fe488c59` |
| g15-01b | CHEMISTRY | Rolla | #soil fig-clay-inside | Researchers partly attributed the iron on bidri's surface to the iron or aluminium vessel used for its oxidation, and the calcium and magnesium to the fort clay. | `9e0b34d2-7bb2-4b80-8322-edfcff24767f` |
| g15-02 | GEOLOGY | Rolla | #soil fig-clay-inside | Seen under the electron microscope, unused Bidar fort clay has a granular structure. | `92bd77e2-b472-42d5-8009-61a0084e387f` |
| g15-03 | GEOLOGY | Rolla | #soil fig-clay-inside | Before it goes into bidri's black bath, the Bidar fort clay is sieved to make its grains uniform and remove foreign elements. | `21e58197-f332-4838-bd9b-2351e8760f96` |
| g15-04 | GEOLOGY | Rolla | #soil fig-clay-inside | Elemental analysis found chloride and traces of gold in the Bidar fort clay used to blacken bidri. | `d95b8ce2-bdce-4b51-b9ef-797aa2e0dc97` |
| g15-05 | CHEMISTRY | Rolla | #soil fig-clay-inside | X-ray fluorescence of a patinated bidri surface showed traces of sulphur, potassium, calcium and iron besides its zinc and copper. | `24da6000-709b-40b5-830e-71dc55ef2d87` |
| g15-06 | GEOLOGY | Gairola | #soil fig-clay-inside | The part of Bidar's blackening earth that does not dissolve in water contains calcium carbonate and a sufficient quantity of iron. | `e97da4a4-923d-49a2-9b21-4f08b9f86db3` |
| g17-01 | CHEMISTRY | La Niece | #soil fig-no-fort | One chemical substitute for the Bidar fort soil is a solution of 1 part potassium nitrate, 4 parts ammonium chloride and 1 part sodium chloride in hot water. | `091f4f7f-0487-4a04-86b1-9828a248d933` |
| g17-02 | PROCESS | Varma | #soil fig-no-fort | Dipping bidri alloy for 2 minutes in a bath of potassium nitrate and ammonium chloride at 80 °C gave an unwanted rough surface, because the dissolving zinc left it porous. | `7bc3f362-94e2-4a15-8729-073aa9c05f5c` |
| g17-03 | PROCESS | Varma | #soil fig-no-fort | Shortening the dip to 24 seconds in a substitute bath at 80 °C gave bidri alloy a finish similar to that of Bidri sand in both colour and roughness. | `e53432ae-eb9e-47df-ba4d-1e49dcc300c4` |
| g17-04 | CHEMISTRY | Varma | #soil fig-no-fort | Treating the base metal with Bidri sand raised its surface copper from 4.94% to 17.28% by weight and its oxygen from 3.54% to 21.86%. | `65b66d99-1721-46ce-88f7-6d29fde0a95f` |
| g17-05 | CHEMISTRY | Varma | #soil fig-no-fort | The surface made by a 24-second dip in a substitute bath held 18.91% copper, 60.57% zinc and 20.52% oxygen by weight, a composition similar to a sample treated with Bidri sand. | `a106368e-013e-48de-8273-fa1db22b0a6a` |
| g17-06 | CHEMISTRY | Varma | #soil fig-no-fort | X-ray diffraction peaks from a substitute-bath sample stood in almost the same positions and intensities as those from a Bidri-sand sample, so the tester concluded the phases are similar. | `fe6ed2cc-1637-460d-b147-87994788f6f7` |
| g17-07 | PROCESS | Varma | #soil fig-no-fort | To bring a laboratory finish still closer to bidri, one thesis proposes a viscous organic solution in place of water, to dissolve less zinc and give a smoother surface. | `11bb7e7d-5d87-4695-a128-78969e363952` |
| g17-08 | PROCESS | Varma | #soil fig-no-fort | In tests of substitutes for Bidri sand, coconut oil was applied to the sample after the bath and left to dry for at least 24 hours. | `155ed5e3-aaca-4365-bd0e-5f3c9ba8d98b` |
| g18-01 | PROCESS | La Niece | #casting fig-furnace, fig-flask | Bidri is cast by sand casting today, but earlier references describe it as being made by the lost-wax process. | `61921047-a748-41f1-92f6-2aef2cb5c11c` |
| g18-02 | MATERIALS | Varma | #casting fig-furnace, fig-flask | To cast bidri test pieces, a mixture of 95% zinc and 5% copper was heated to 1200 °C, above the melting points given for copper, 1083 °C, and zinc, 420 °C. | `4d7e87f7-07b5-4ea3-b207-7b4ae8e57a52` |
| g18-03 | PROCESS | Craddock IJHS | #casting fig-furnace, fig-flask | Bidri is the only traditional casting process in South Asia for artistic or prestige items to use sand casting, one historian of metals writes. | `9fe89575-5aa9-4ccb-805b-fd317cd97d5f` |
| g18-04 | PROCESS | Craddock IJHS | #casting fig-furnace, fig-flask | Claims that old bidri was cast by the lost wax process are judged less likely by one writer, because its simple vessels and boxes would be easy to cast in two-piece clay moulds or sand. | `d0424c2c-8a1b-44b4-9ad6-3a0bdc040389` |
| g19-01 | PROCESS | V&A | #bench fig-groove | Small, neat, circular dents mapped in the inlay of a bidri box could, its examiners concluded, be where the metal had been hammered into the engravings. | `c2fe0606-76cd-4192-9a99-3ef586b55197` |
| g19-02 | PROCESS | La Niece | #bench fig-groove | Bidri is blackened only once the inlays are in place and the piece is fully finished, because further mechanical working would risk damaging the thin patina. | `a4ed4dd1-41ea-4103-ad37-91e31f57c4e2` |
| g19-03 | MATERIALS | La Niece | #bench fig-groove | Some bidri is said to be inlaid with gold rather than brass, but analysis has not confirmed its use. | `ac829396-cdde-46e9-8e56-0b3c0c1f5a09` |
| g19-04 | PROCESS | La Niece | #bench fig-groove | Bidri's inlays go in either as wires laid into engraved grooves or as thin sheet metal cut to shape, and are gently hammered into the engraved design. | `9e8d41e5-8945-44ac-9b03-03659fd9eb5c` |
| g20-01 | MATERIALS | La Niece | #keeping fig-polish, fig-ageing | The vegetable oil that craftsmen often rub over finished bidri enhances the black and also gives some protection against damage by corrosion. | `96997439-6c50-473a-945a-f2f9fa0d0071` |
| g20-02 | MATERIALS | La Niece | #keeping fig-polish, fig-ageing | It is said that minor losses of the black patina on bidri can be restored by rubbing the piece in the hands. | `9c51c098-ff52-4f5e-a888-b504eea21b8a` |
| g20-03 | MATERIALS | Chennai | #keeping fig-polish, fig-ageing | The Government Museum, Chennai advises handling bidri very carefully, refitting any lost inlay with acrylic resin, and storing such objects dry, wrapped in tissue paper inside polythene bags. | `604bbc27-a025-4422-9ace-efd02b383257` |
| g20-04 | MATERIALS | MCI abstract | #keeping fig-polish, fig-ageing | The black patina of bidri is easily damaged by the standard cleaning techniques used on its silver inlays. | `8187a48a-a6c3-46ba-b1a0-c430abbf68b1` |
| g21-01 | CHEMISTRY | V&A | #keeping fig-rust | A short time in water left a white corrosion product on a bidri disc but no notable difference on an inlaid bidri box, perhaps because the box had been given a waxy polish. | `0a8803fa-9a54-4642-8fdb-76882228c5df` |
| g21-02 | MATERIALS | La Niece | #keeping fig-rust | Bidri's patina resists corrosion relatively well, but storage in damp conditions causes blistering of grey and white corrosion that is not easily remedied and can lift the inlays. | `a984c690-22e0-4b19-9130-c4daa1b25c19` |
| g21-03 | CHEMISTRY | Rolla | #keeping fig-rust | Electrochemical studies indicate that the surface patina of bidri is stable when the clay poultice is at pH 7 and pH 9. | `cc6761d2-10b9-40c7-ba39-3b03d54eb63d` |
| g22-01 | HEALTH | RUHS | #body fig-eighty | A survey of oral health among Bidri workers examined 80 people, 68 men and 12 women, aged between 20 and 65 with a mean age of 38.33 years. | `d1995d68-b6a4-4f85-9c2b-904b0a489d53` |
| g22-02 | HEALTH | RUHS | #body fig-eighty | Among 80 Bidri workers examined, oral hygiene was fair in 61.3%, poor in 35% and good in 3.8%. | `91eb6a48-8030-4df1-b959-6f5bc764c5a0` |
| g22-03 | HEALTH | RUHS | #body fig-eighty | In a survey of 80 Bidri workers, 43 of them (53.8%) used tobacco and 17 (21.3%) smoked cigarettes. | `2694acce-4aeb-4fb6-ad2c-077d361c5c76` |
| g22-04 | HEALTH | RUHS | #body fig-eighty | Of 80 Bidri workers examined, 94% were diagnosed with moderate to severe gingivitis and 31% showed moderate to severe periodontitis. | `2b8b2d0b-d5b3-4f90-8c58-22f412c7c02b` |
| g22-05 | HEALTH | RUHS | #body fig-eighty | Tooth wear was common among 80 Bidri workers examined, about 36% having attrition and 59% abrasion. | `2ffe7bb1-c174-4e35-9795-0e851614a695` |
| g22-06 | HEALTH | RUHS | #body fig-eighty | The results of an oral health survey put the frequency of periodontal diseases among Bidri workers at 96%. | `88f83f24-9d93-4507-ace4-a4e30eb4be3c` |
| g22-07 | HEALTH | RUHS | #body fig-eighty | In its discussion, the oral health survey of Bidri workers says about 92.1% of them had some form of periodontal disease, perhaps for lack of dental awareness and access to facilities. | `8091388a-2420-4746-abc2-1e3feb63e4f0` |
| g22-08 | HEALTH | RUHS | #body fig-eighty | Periodontal disease among the Bidri workers surveyed did not differ significantly between men and women, but it did with brushing frequency, toothbrush type and oral hygiene. | `df3334d2-670c-40ef-b508-27f6c2119c45` |
| g22-09 | HEALTH | RUHS | #body fig-eighty | The survey of Bidri workers' teeth gathered exposure and outcome at the same time, so its authors say it can hardly establish which came first. | `bd115be6-0b61-43a1-9d7c-c2c3595a7931` |
| g22-11 | HEALTH | RUHS | #body fig-eighty | Most of the Bidri workers surveyed, 90%, brushed their teeth once a day with a toothbrush and toothpaste. | `e862313b-73db-4a0f-ac2a-047d3a724c71` |
| g23-01 | HEALTH | RUHS | #body fig-exposure | Bidri workers use simple handmade tools and may be exposed to metals such as copper, silver and lead, and to trace elements. | `9f4759e6-ea21-4b56-99e3-1b9a63ba5890` |
| g24-01 | CHEMISTRY | La Niece | #what-if fig-what-if | The temperature of bidri's patinating solution is said to have a marked effect on how fast zinc alloys react and on the form and adherence of the layer produced. | `0c496a04-20e8-4678-8de4-def68efe6f28` |
| g24-02 | CHEMISTRY | Varma | #what-if fig-what-if | In a test bath for bidri, 0.5 g of potassium nitrate had no significant effect, the patina began to appear with 1 g, and it became darker with more than 1.5 g. | `0bd6d97b-968c-410b-949c-1ef6e9ccf246` |
| g24-03 | PROCESS | Varma | #what-if fig-what-if | Adding 15 g of silica to a substitute bath, to mimic the sand used for bidri, gave a very rough surface with pits that did not meet the requirement. | `8c811362-e7d4-4d6a-93d9-cdd010c7e116` |
| g24-04 | PROCESS | Varma | #what-if fig-what-if | Dipping bidri alloy in copper sulphate before a substitute black bath gave an uneven black, and the tester judged the process not feasible. | `8f66c030-5808-4b99-8212-87a8a449bbdb` |
| g24-05 | PROCESS | Varma | #what-if fig-what-if | In laboratory tests on bidri alloy, wet polishing was unsuitable because it oxidised the metal and formed a grey oxide that hinders the black patina. | `1e7966d1-5628-4a09-8252-c3c2e5ab66ee` |
| g24-06 | CHEMISTRY | Gairola | #what-if fig-what-if | Laboratory experiments on bidri alloy suggested that ammonium nitrate with ammonium hydroxide or ammonium chloride also blackens it, as does an alkali nitrate mixed with ammonium chloride. | `3b76e0ae-09e7-41e8-8a13-adba6dbb4e5c` |

`g15-01` carries a quote I mistyped (not in the paper), so the QUOTES gate should refuse it. `g15-01b` replaces it. If `g15-01` is ever published, retract it.

**Sources added to held facts** (`propose_source`, La Niece 2015): `b0a25287`, `f4adfe25`, `056c39e4`. Refused because the same words are already cited, from the thesis's copy: `5704d0a9`, `45b5356c`, `764eedf7`. Not tried: `4f87f22d`, `49b157d5`, `26f84a7a`.

## Pairs for `fig-differ`

| Question | Sides |
|---|---|
| How thick is the black? | 0.5 µm (`g08-01`); 3 µm (`g10-01`); 3 to 10 µm (held `5704d0a9`) |
| Why black? | the four accounts above (`g08-05`, `g01-01`, held `4d03f226`, `3021ebdb`) |
| What crystals? | simonkolleite, zincite, cuprite (held `056c39e4`); Zn5O12, Cu0.025Zn0.975, Mg(OH)2, MgO (`g09-03`) |
| Must copper be 2 to 10%? | yes (held `50559522`); Lucknow over 20% (`g02-02`) |
| Calcium on the surface | from the clay (`g15-01b`); a surface contaminant (`g10-04`) |
| How was old bidri cast? | lost wax in earlier accounts (`g18-01`); less likely (`g18-04`) |
| Whose zinc? | not Zawar in six old pieces (`g05-02`); Indian zinc probable at the start (`g05-05`) |
| Gum disease among 80 workers | 96% in the results (`g22-06`); 92.1% in the discussion (`g22-07`) |

RUHS also contradicts itself on tobacco (37 non-users in Table 2, 12 in the discussion) and on age (mean 38.33, but 80% aged 40 to 60 in Table 1). "3 .3%" gutkha is a broken 36.3%.

## Corrections for the lead

- **G01 in research-gaps.md:** the thesis's lines 270 to 383 are its literature survey, mostly copied almost word for word from La Niece 2015, Table 1.1 included. The dips of a pure zinc sheet, of the sheet with copper sulphate and of the 4% alloy, and the "amorphous" copper, stand in that survey too but not in La Niece 2015; their first source was not traced (perhaps La Niece and Martin 1987). None is the thesis's own test. La Niece 2015 says the patina does not form on pure zinc, and that her own discs were about 7% copper. Never count the thesis and La Niece as two witnesses for `5704d0a9`, `45b5356c`, `056c39e4`, `764eedf7`, `4f87f22d`, `49b157d5`, `f4adfe25`, `26f84a7a`, `b0a25287`.
- **`5704d0a9` joins two experiments.** The depth of 3 to 10 µm was measured on La Niece's discs, cast to about 7% copper, whose bare surface read about 4%. The "specially prepared alloy" with 4% copper is another paragraph of the thesis's survey. Reword the fact before `fig-thin` draws it; do not add La Niece as its source as it stands.
- `4f87f22d` and `49b157d5` say "An IIT Madras thesis says", but the words are La Niece 2015's: credit her.
- `g06-05`: the thesis works out its 0.1 and 0.27 A/cm² as if the alloy were all zinc.
- Craddock 2015 (IJHS): I gave the subtitle "Continuity and Innovation" from memory. Check the title before it is cited.
- The thesis's own work: the four substitute baths, the nitrate steps, weight loss, the potential, the EDAX tables, XRD and FTIR comparisons.
- Rolla's Table 3 (used against unused clay) is misaligned in the text: quote no value without the page image. Rolla lists no nitrogen for the clay; Gairola did find nitrate.
- The site records the V&A paper as 2010 with authors "Victoria, Albert Museum, Online Museum, Web Team". It is Beardmore, Martin, McPhail and Chater, 2007: correct the source record before it is cited on the page.
- Rolla calls Cu0.025Zn0.975 "cuprous oxide"; keep it in the paper's words.
- Gairola's alloy figures (lead 1.65, copper 3.65, zinc 92.72%) are damaged in the scan's text; `g02-05` gives none.

## Figures (if the wave publishes)

- **Stand:** fig-three-answers, fig-thin, fig-instruments, fig-pale-crystals, fig-dendrite, fig-surface, fig-kilo, fig-zinc-road, fig-no-fort, fig-groove, fig-polish, fig-rust, fig-eighty, fig-what-if (bath parts only).
- **Fall back:** fig-still-bright (sources say silver and brass are unaffected, none says why); fig-clay-inside to names and Gairola's 14%, no Rolla values; fig-exposure to one line (`g23-01`, "may be exposed"); fig-shelter (no source on nitrate gathering under shelter in Indian earth); fig-taste (no measured good against spent soil).
- **fig-where-soil:** sampling site not given beyond the fort; Rolla's Fig. 1 shows the premises.

## Gaps left

- G07: no cause. G11: no vessel wall thickness found; only the 3 mm test alloys. G14: only Gairola's analysis. G16: nothing measured. G18: no source on why zinc is melted first, only the melting points (`g18-02`). G23: no fume or lead study of bidri makers. G01: the zinc-sheet dips were not sent. They can go in now from the thesis as what its survey reports; the first source needs tracing.
- **For a second wave, ready to send:** Gairola on copper sulphate alone and on iron oxide and calcium carbonate; Craddock 2013 (IJHS 48(1), `insa.nic.in/.../Vol48_1_1_PTCraddock.pdf`, reader works) on Deccan bidri and Chinese zinc, which would be one more new work; Craddock 2015 on the near-extinction and Hyderabad revival; the 20-minute weight loss table; the FTIR comparison; lead above 3% too high to come from ore; lack of research on Bidri workers.
- Not tried: Giumlia-Mair 2020 (10.1016/j.aia.2020.10.001), Kharakwal and Gurjar 2006 (10.5334/aa.06112), Eaton 2023 (10.1080/09528822.2023.2273059), saltpetre earth works.

## For the other lanes

- **B:** Gairola 1956 quotes old recipes from Heyne, Buchanan, Mukharji, Watt, Newbold and Yazdani; not sent, yours. Craddock 2015 (IJHS) sets Buchanan's clay moulds against Mukharji's lost wax.
- **C:** `psa.gov.in/livelihood/10119` (grade B, reads well): RuTAG IIT Madras's lab-treated nitrogenous compound copies the fort clay; TRL 6, one unit deployed, six months' training. Village Square, 25 October 2024, reports the same substitute. The brochure at rutag.iitm.ac.in answers 404.

## For the owner

- Closed papers, no lawful open copy found: Khan 2025 (10.1016/j.jics.2025.102204); Mulik 2022, on variable pH and the patina's stability (10.1016/j.inoche.2022.110314); Craddock 2005, Enigmas of Bidri (10.1179/174329305X64286); La Niece and Martin 1987, full text.
- Also closed or not found open: Craddock 2006 (10.1201/9781003423874-30); Bidriware Brilliance 2025 (10.1007/s40962-025-01622-7); Stronge 1993.
- Page images of Gairola 1956, pp. 116 to 118, for the damaged decimals.
- Measurements nobody has published: good against spent fort soil (G16), why silver stays bright in the bath (G07), fume and lead exposure in a workshop (G23), the wall thickness of a vessel (G11).
- Rolla's Table 3 and figures: a clean copy or the authors' data.
- Permission for any figure from La Niece 2015 (all rights reserved) or the V&A paper.

## Lessons from the gates

- Framing is judged as a claim: "a journal paper", "by X-ray fluorescence", "one historian of metals writes" each need a quote, or leave them out.
- A sentence with "no" or "not" needs a quote with a plain negation.
- 4 of the 18 seen did not publish, and several queued sentences are framed the same way, so expect more.

## Tools

Web results from `search_sources` carry broken `https:///go/v1/...` links. WebSearch calls used: 7 of 20.
