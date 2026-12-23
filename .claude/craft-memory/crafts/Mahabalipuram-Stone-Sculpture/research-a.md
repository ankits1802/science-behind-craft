# Research lane A, the bench: log

Lane A, keys `mss-a-`. Wave 1 sent 22 December 2026, 16:06 to 16:09 UTC. The brief is `research-brief.md`, the gaps `research-gaps.md`.

**State when this was written:** 98 sent, none refused at the door. Five finished outcomes were read, once: **2 published** (002, 017) and **3 waiting for a reviewer** (001, 003, 005). The other 93 are still queued or were not read. The table's last column says which.

**Expect many more to wait. This is the lane's mistake.** The support gate wants the quotes themselves to state the place, the speaker and the occasion. Most of these statements add "At the Centre's field meeting", "Mahabalipuram", "the Art of Making project" or a maker's name that their quotes do not carry. `read_source` with `statement` would have shown it before sending; it was not run until after. The gate is not consistent: 002 and 017 passed with the same opening that held 001, 003 and 005.

**Quotes.** All 150 quotes, as sent, were compared by script with the text `read_source` had returned (folding only quote marks, dashes and spacing), and all were found.

**Check before the wave.** The queue was moving and a proposal-path fact, `ff674b15`, stood on the Agates of Cambay page. No finished outcome had been read. The first one read afterwards (`aoc-b-059`) was waiting for the same reason as ours: its quote did not name Khambhat.

## Repair for the settle pass

Do not re-send while the first copy is queued. For each fact left waiting, narrow the statement, or add a quote that states the missing part. Three repairs were tested with `read_source` and all came back STATED:

| Facts | Change | Tested on |
|---|---|---|
| Centre, dossier | Drop "At the Centre's field meeting"; add line 251, "Tamil Nadu, Mahabalipuram. Mahabalipuram. Is there father and son? Okay. Name Madhiwanan." | 011 |
| Centre, expert session | Drop the same words; add line 1003, "They do sculptures in granite. Very odd stone. Where is it? Granite. Tamil Nadu. Where in Tamil? Mahabalipuram." | 010 |
| Perumal Sthapati, 061 to 071 | Add paragraph 13, "when Hinduism Today interviewed Perumal in his workshop at the Foundation in Mamallapuram" | 067 |

Not yet tested:

- **Neelamegam, 052 to 059:** add a quote from paragraph 1 that names the town.
- **Art of Making, 041 to 050:** as sent, 046 fails on both the town and the project's name. The body of record 1715 never names Mahabalipuram; only its title does. Records 1711, 1720 and 1721 name the town in their text, so add one of those as a second source, and drop the project's name. 051 already names the town.
- **003:** also drop "because granite is very hard"; the quote does not give it as the reason. **005:** add a quote that says chisels, line 1021 or 1023.

Three more say a little more than their quotes: 013 (the quote says "stones", not granite), 024 ("father" and "past days"), 028 (whose students, and "in the family").

**A reviewer can also approve the waiting facts as they stand.** They are in the review queue. This lane did not decide any of its own.

## Sources of this wave

| No. | Title | Address |
|---|---|---|
| S1 | Artisan field meeting dossier, 14–15 November 2026: Sristi and Anusandhan, the 4th toolkit workshop on stone-based crafts (raw transcripts, edited English renderings, findings, reports and minutes) | https://drive.google.com/file/d/12euhkmniXIFb9uSxZDWIK76273RG8xeK/view |
| S2 | 4th Workshop expert–artisan interaction: artisan field dossier (verbatim transcription and English rendering of the 261-minute session) | https://drive.google.com/file/d/1ExbwlH9BnxI636CuoY-zFxL3TacQlvre/view |
| S3 | Source Image: PR944_01_01 of Mahabalipuram workshops, Art of Making in Antiquity | https://aofm-os.kdl.kcl.ac.uk/explore/sources/1711 |
| S4 | Source Image: PR944_01_02 of Mahabalipuram workshops, Art of Making in Antiquity | https://aofm-os.kdl.kcl.ac.uk/explore/sources/1712 |
| S5 | Source Image: PR944_01_03 of Mahabalipuram workshops, Art of Making in Antiquity | https://aofm-os.kdl.kcl.ac.uk/explore/sources/1713 |
| S6 | Source Image: PR944_01_05 of Mahabalipuram workshops, Art of Making in Antiquity | https://aofm-os.kdl.kcl.ac.uk/explore/sources/1714 |
| S7 | Source Image: PR944_01_07 of Mahabalipuram workshops, Art of Making in Antiquity | https://aofm-os.kdl.kcl.ac.uk/explore/sources/1715 |
| S8 | Source Image: PR944_01_09 of Mahabalipuram workshops, Art of Making in Antiquity | https://aofm-os.kdl.kcl.ac.uk/explore/sources/1716 |
| S9 | Source Image: PR944_01_13 of Mahabalipuram workshops, Art of Making in Antiquity | https://aofm-os.kdl.kcl.ac.uk/explore/sources/1717 |
| S10 | Source Image: PR944_01_15 of Mahabalipuram workshops, Art of Making in Antiquity | https://aofm-os.kdl.kcl.ac.uk/explore/sources/1718 |
| S11 | Source Image: PR944_01_20 of Mahabalipuram workshops, Art of Making in Antiquity | https://aofm-os.kdl.kcl.ac.uk/explore/sources/1719 |
| S12 | Source Image: PR944_02_03 of Mahabalipuram workshops, Art of Making in Antiquity | https://aofm-os.kdl.kcl.ac.uk/explore/sources/1720 |
| S13 | Neelamegam (Hinduism Today, October 1989) | https://hinduismtoday.com/magazine/october-1989/1989-10-neelamegam/ |
| S14 | Stone Carving - Mahabalipuram: Introduction | https://www.dsource.in/resource/stone-carving-mahabalipuram/introduction |
| S15 | Sacred Sculpture: Bringing Gods to Earth Through Stone | https://www.hinduismtoday.com/magazine/january-february-march-2015/2015-01-sacred-sculpture-bringing-gods-to-earth-through-stone/ |
| S16 | Bringing Stone to Life | https://www.hinduismtoday.com/magazine/may-june-2000/2000-05-bringing-stone-to-life/ |
| S17 | Capturing Divinity | https://www.hinduismtoday.com/culture-and-society/capturing-divinity/ |
| S18 | Musical Curiosities in the Temples of South India | https://www.sahapedia.org/sites/default/files/2019-03/Musical%20Curiosities%20in%20the%20Temples%20of%20South%20India%20-%20H.%20V.%20Modak.pdf |
| S19 | Devta Murti Prakaran | https://jainqq.org/pagetext/Devta_Murti_Prakaran/002234/34 |
| S20 | Devta Murti Prakaran | https://jainqq.org/pagetext/Devta_Murti_Prakaran/002234/35 |
| S21 | Iconometry of Pallava sculptures | https://web.archive.org/web/20230610153602/https://www.cmi.ac.in/gift/Iconometry/icon_pallava.htm |
| S22 | Temple carvings of Southern India | https://web.archive.org/web/20240817091303/https://www.cmi.ac.in/gift/Iconometry/icon_carvings.htm |
| S23 | Granite Stone Carving of Tamil Nadu | https://globalinch.org/?p=553 |
| S24 | It Takes a Village | https://hinduismtoday.com/magazine/december-1998/1998-12-it-takes-a-village/ |
| S25 | Polishing Granite | https://web.archive.org/web/20211018010501/https://www.himalayanacademy.com/monastery/temples/iraivan/bangalore/polishing |
| S26 | Implementing the Design: Drawing on stones | https://web.archive.org/web/20211018021213/https://www.himalayanacademy.com/monastery/temples/iraivan/bangalore/drawing |

## Wave 1: 98 facts

Figure numbers are the storyboard's. A chapter outside lane A's own list is where the fact is best told.

| Key | Proposal id | Field | Chapter, figure | Statement | Source and locator | Outcome |
|---|---|---|---|---|---|---|
| mss-a-001-names | `2a3809a7-2f85-4740-9081-405f1988f968` | SOCIETY | 14, Fig. 51 | At the Centre's field meeting a father and son from Mahabalipuram took part, Madhiwanan and a son who translates into English. | S1, line 251; line 252 | WAITING for a reviewer, b7b08f5d |
| mss-a-002-sketch-paste | `b4925f29-ecef-4506-81ac-f7e42e1f298c` | PROCESS | 8, Fig. 23 | At the Centre's field meeting the Mahabalipuram carvers said they first make a pencil sketch, then measure the granite block and start drawing on it using a paste. | S2, line 1005 | PUBLISHED, 7d73e37a |
| mss-a-003-disc-saw | `fdbb5cd1-e00c-471c-98b6-f0a25d6cb5d4` | PROCESS | 8, Fig. 23 | At the Centre's field meeting the Mahabalipuram carvers said the waste material is cut away by machine, a disc saw set with diamond, because granite is very hard. | S2, line 1011; line 1012; line 1015 | WAITING for a reviewer, 446540df |
| mss-a-004-draw-again | `c1ddbfa1-9b0a-4b52-b0fc-b0305bd2a2cf` | PROCESS | 8, Fig. 24 | At the Centre's field meeting a Mahabalipuram carver said they draw again and chisel again, over and over, and the form comes little by little. | S2, line 1013 | REFUSED: NOVELTY |
| mss-a-005-forge | `fa695f4b-f564-40a3-9dfd-98f0609eb92f` | PROCESS | 9, Fig. 30 | At the Centre's field meeting a Mahabalipuram carver told how chisels were made: a bigger rod was bought and cut into smaller pieces, the metal heated in a furnace, hammered and put in water so that the iron got hard. | S2, line 1017 | WAITING for a reviewer, ea71d009 |
| mss-a-006-hard-iron | `cc6b74e0-c2ae-4f1d-999f-3643b3ca651b` | PHYSICS | 9, Fig. 30 | At the Centre's field meeting a Mahabalipuram carver said that only when the iron of the chisel has been hardened in water can it chip granite. | S2, line 1017 | REFUSED: NOVELTY |
| mss-a-007-buy-chisels | `ab45d266-b92e-4a59-85fd-9ecae52d0968` | PROCESS | 9, Fig. 30 | At the Centre's field meeting a Mahabalipuram carver said chisels are no longer made but bought, with a diamond bit, where in past days the chisel was hammered. | S2, line 1021; line 1023 | REFUSED: NOVELTY |
| mss-a-008-saana-kal | `b754c690-f1e5-4dbd-97d7-095e4942b6bc` | MATERIALS | 9, Fig. 33 | At the Centre's field meeting a Mahabalipuram carver said granite is polished by hand, pouring water, with a stone called saana kal in Tamil that looks like pumice. | S2, line 1026; line 1028 | WAITING for a reviewer, 92681d9d |
| mss-a-009-details-after | `1efc3f8d-f27c-4b95-8774-c210c7a4ad8e` | PROCESS | 8, Fig. 25 | At the Centre's field meeting the Mahabalipuram carvers said the stone is ground with water and a polishing stone, and then the details are made with hammer and chisel. | S2, line 1029; line 1032; line 1033 | PUBLISHED, 0a98e822 |
| mss-a-010-lay-stand | `5f54045d-931c-4794-8252-92670a5e2b33` | PROCESS | 8, Fig. 27 | At the Centre's field meeting a Mahabalipuram carver said a bigger statue is laid down, and for the minor works it is kept standing. | S2, line 1057 | PUBLISHED, d440d706 |
| mss-a-011-tables | `0c673381-0fdc-49fb-837a-e398a090745e` | PROCESS | 8, Fig. 27 | At the Centre's field meeting a Mahabalipuram carver said smaller statues are not worked on the floor but on tables or on a bigger stone. | S1, line 304 | WAITING for a reviewer, ca039246 |
| mss-a-012-one-person | `c25ab1be-5949-4421-8d3a-7df9661464c1` | SOCIETY | 8, Fig. 27 | At the Centre's field meeting a Mahabalipuram carver said a small idol is a single person's work, while a bigger work brings in more artisans. | S2, line 1038 | PUBLISHED, 4336e103 |
| mss-a-013-mountain-hard | `81d6a0f6-12f6-4d05-9e60-04b958d33f29` | MATERIALS | 5, Fig. 14 | At the Centre's field meeting a Mahabalipuram carver said granite found in mountains is very hard, so pillars are made of it. | S1, line 2009 | REFUSED: SUPPORT, NOVELTY |
| mss-a-014-surface-soft | `c7074a26-229a-4075-a871-c3a21b33c9b1` | MATERIALS | 5, Fig. 14 | At the Centre's field meeting a Mahabalipuram carver said the stones found in the surface of the earth are softer, so idols can be made from them more easily. | S1, line 2007 | REFUSED: NOVELTY |
| mss-a-015-sa-re-ga-ma | `f81d0241-5927-479a-b43e-3df70f14aa8f` | PHYSICS | 5, Fig. 13 | At the Centre's field meeting a speaker said of the Mahabalipuram carvers' stone that the entire Sa re ga ma can be heard in female granite. | S1, line 2003 | PUBLISHED, 64ad6c33 |
| mss-a-016-parts-music | `0fa6150f-67fd-4165-b8b7-022d4bc0e708` | PHYSICS | 5, Fig. 13 | At the Centre's field meeting it was said of the granite Mahabalipuram's carvers use that different parts of a stone give different types of music. | S1, line 2004 | REFUSED: SUPPORT, NOVELTY |
| mss-a-017-ears | `9ce42aa6-ffd7-48d1-b724-d58e632bbf6c` | MATERIALS | 5, Fig. 13 | At the Centre's field meeting it was said that Mahabalipuram's carvers also use their ears to understand the stone, since different kinds of stone give different music. | S1, line 2005 | PUBLISHED, 87ce999f |
| mss-a-018-shop-ask | `f983711b-a387-4815-b063-23bf4eea3bef` | ECONOMICS | 5, Fig. 14 | At the Centre's field meeting the Mahabalipuram carvers said a buyer can go to a stone shop and ask for female granite or male granite. | S1, line 1992 | WAITING for a reviewer, a4804337 |
| mss-a-019-mines | `2d2d0196-c320-44ed-9eb2-ffa3b204d489` | GEOGRAPHY | 4, Fig. 39 | At the Centre's field meeting a Mahabalipuram carver named the places in Tamil Nadu whose mines supply their granite: Thiruvannamalai, Thanjavur, Salem, Karur and Coimbatore. | S1, line 2012 | WAITING for a reviewer, c8801cbe |
| mss-a-020-hard-mineral | `02f67251-261d-44ec-841d-bba262768c12` | PHYSICS | 9, Fig. 32 | At the Centre's field meeting a Mahabalipuram carver said granite has different types of minerals inside, and when the blade hits a hard mineral it chips and breaks. | S2, line 1049 | WAITING for a reviewer, 0c419a95 |
| mss-a-021-blade-injury | `2cd50f28-7cd2-46f9-b16f-8ed7ec394e58` | HEALTH | 14, Fig. 52 | At the Centre's field meeting a Mahabalipuram carver told of many injuries all over the body, when a broken blade hits the carver or the machine slips. | S2, line 1049 | WAITING for a reviewer, 2a378a40 |
| mss-a-022-auto-stop | `64df64c9-bce8-4033-a487-28317cacfd0f` | HEALTH | 14, Fig. 52 | At the Centre's field meeting a Mahabalipuram carver worried that the cutting blade is very big and runs very fast, and asked for a machine that stops when it touches a human. | S2, line 1045; line 1048 | PUBLISHED, 7efcbf40 |
| mss-a-023-blade-dust | `3095716d-d507-4a1a-ba7e-ca68783c8aec` | HEALTH | 14, Fig. 52 | At the Centre's field meeting a Mahabalipuram carver said that using a bigger blade gives more dust. | S2, line 1044 | WAITING for a reviewer, bbf0db3a |
| mss-a-024-lung-eye | `cc20a3d3-5cd0-421a-a863-609988f8f3f3` | HEALTH | 14, Fig. 52 | At the Centre's field meeting a carver from Mahabalipuram spoke of a father's lung and eye problems in past days, and of the mask, goggles and cap worn now. | S2, line 1044 | WAITING for a reviewer, ca6405a8 |
| mss-a-025-gloves | `e44b1df1-51d0-4bdd-bbb3-a0ee85aac5fb` | HEALTH | 14, Fig. 52 | At the Centre's field meeting it was said that a Mahabalipuram carver tried gloves, but wearing them the work cannot be made properly because the feel of it is lost. | S1, line 304 | WAITING for a reviewer, 5541b7b3 |
| mss-a-026-cuts-machines | `cb1b04a2-728a-466c-9fa5-9d1fc221be19` | HEALTH | 14, Fig. 52 | At the Centre's field meeting it was said that a Mahabalipuram carver got few cuts when working only with chisel and hammer, but faces many wounds and dust problems with machines. | S1, line 2024 | REFUSED: SUPPORT, NOVELTY |
| mss-a-027-grandfather-tb | `15ab62b8-0fcd-42e4-bb22-26159a8a73bb` | HEALTH | 14, Fig. 51 | At the Centre's field meeting a grandfather in a Mahabalipuram carving family was said to have got TB, not knowing about health issues and wearing no mask or goggles. | S1, line 2021 | PUBLISHED, 3a44caf0 |
| mss-a-028-students-taught | `fb28c767-6e51-4433-bcaf-6d0434e8a784` | SOCIETY | 14, Fig. 51 | At the Centre's field meeting it was said of a Mahabalipuram carver that, with nobody left in the family to teach, the grandfather's students taught the craft. | S1, line 2021 | WAITING for a reviewer, 1756b44d |
| mss-a-029-two-sides | `46e6423c-b79d-4655-bf76-be5921adc79b` | SOCIETY | 14, Fig. 51 | At the Centre's field meeting a Mahabalipuram carver's mother's side was said to be stone workers and the father's side carpenters. | S1, line 2022 | WAITING for a reviewer, f66c857d |
| mss-a-030-still-studying | `647c8937-d51b-4d44-a96a-79b6817483a2` | SOCIETY | 14, Fig. 51 | At the Centre's field meeting a speaker from the Mahabalipuram family said they are an artisan too, still studying but continuing with the work. | S1, line 2016 | WAITING for a reviewer, 13961d2e |
| mss-a-031-price-rise | `ddfb9448-b2e1-4d6e-a253-70c0734993a3` | ECONOMICS | 13, Fig. 48 | At the Centre's field meeting it was said that granite for Mahabalipuram's carvers once cost around Rs. 100 for 1 to 1 feet and now costs around 500. | S1, line 2026 | WAITING for a reviewer, b0c583bd |
| mss-a-032-floors-export | `85080cc9-808e-4e73-92c6-6c384a2d1f53` | ECONOMICS | 13, Fig. 48 | At the Centre's field meeting a rising price of the granite Mahabalipuram's carvers use was put down to granite shops that buy in lots, cut it for floors and in some cases export it. | S1, line 2026 | PUBLISHED, a804b003 |
| mss-a-033-cranes | `b343d7b2-2644-482e-8e07-1979c2a8afd4` | ECONOMICS | 13, Fig. 41 | At the Centre's field meeting a Mahabalipuram carver said buying bigger stones brings extra charges for the vehicle and cranes. | S1, line 2026 | WAITING for a reviewer, 1b46f594 |
| mss-a-034-waste-tiles | `73031e4d-4016-4f24-933b-6ee0dc6d468b` | ECOLOGY | 8, Fig. 42 | At the Centre's field meeting a Mahabalipuram carver said bigger pieces of waste granite are made into tiles and smaller ones go to construction shops. | S1, line 2025 | WAITING for a reviewer, 8b6f93a1 |
| mss-a-035-powder-plants | `5329de6c-0709-4b00-b578-7668162eec33` | ECOLOGY | 8, Fig. 42 | At the Centre's field meeting a Mahabalipuram carver said waste granite powder is given to plants, believing that its different minerals improve their fertility. | S1, line 2025 | WAITING for a reviewer, 628786b2 |
| mss-a-036-chaplin | `c6d2b094-e72f-4b56-bbf2-a2e93e94368f` | ECONOMICS | 13, Fig. 48 | At the Centre's field meeting a Mahabalipuram carver was said to have made a Charlie Chaplin for foreigners who asked for a granite hard to find in India, whose price was around Rs. 60,000. | S1, line 2026 | PUBLISHED, e15bb8fe |
| mss-a-037-malaysia-idols | `fd57b3ba-0138-460e-8dc7-2ef048b182e4` | ECONOMICS | 13, Fig. 49 | At the Centre's field meeting a Mahabalipuram speaker linked good exporting business with Malaysia and idols such as Ganesh and Ayyappan. | S1, line 296 | PUBLISHED, 7a7f238c |
| mss-a-038-courses | `6b339e9e-214a-4438-bf64-0797f7026f84` | SOCIETY | 14, Fig. 46 | At the Centre's field meeting it was said that Tamil Nadu's colleges teach idols to students who have passed the tenth, and temple architecture to those who have passed the 12th. | S1, line 2018 | WAITING for a reviewer, 8904323c |
| mss-a-039-arch-only | `d9132a14-fb70-467f-ad05-cd1fe764e860` | SOCIETY | 14, Fig. 46 | At the Centre's field meeting a speaker said that in the whole of Tamil Nadu architecture is taught only in Mahabalipuram. | S1, line 2020 | PUBLISHED, 432ebf90 |
| mss-a-040-grandpa-teacher | `397281fe-e16b-428d-98ea-f53f963e1912` | SOCIETY | 14, Fig. 51 | At the Centre's field meeting a carving family's grandfather was said to have been a teacher in the Mahabalipuram college. | S1, line 2020 | WAITING for a reviewer, 61b11181 |
| mss-a-041-workshop-front | `adf68d60-c86d-4175-920c-ff28cfc68d63` | PROCESS | 8, Fig. 27 | The Art of Making project describes a small Mahabalipuram workshop with stone stacked outside, where the carver works under the cover at the front. | S3, paragraph 3 | WAITING for a reviewer, 923b1541 |
| mss-a-042-temples-tourists | `ccc9fac3-86d1-4f3e-8edb-3d7b117bad5b` | ECONOMICS | 2, Fig. 2 | The Art of Making project notes that Mahabalipuram workshop carvers it recorded produce primarily statues for temples or for sale to tourists. | S4, paragraph 3 | PUBLISHED, 0c3b9152 |
| mss-a-043-sit-crouch | `90a76ba4-dec0-4485-92c5-645a987cb7f9` | PROCESS | 8, Fig. 27 | Carvers in the Mahabalipuram area of Tamil Nadu typically work sitting down or crouching rather than standing up, the Art of Making project records. | S5, paragraph 3 | PUBLISHED, 1ee6c46e |
| mss-a-044-point-all | `51d01aae-3bca-4d5c-9a8c-f2f14955a1b1` | PROCESS | 9, Fig. 29 | Mahabalipuram carvers recorded by the Art of Making project use the point chisel for almost all stages of work, from roughing-out to finishing. | S6, paragraph 1 | REFUSED: NOVELTY |
| mss-a-045-temple-relief | `60c66542-32ee-4d8f-8df6-455b2bc3e950` | PROCESS | 8, Fig. 24 | Mahabalipuram carvers working on a temple relief had sketched the decoration on the stone and were carving it with a short point chisel and hammers. | S6, paragraph 3 | REFUSED: NOVELTY |
| mss-a-046-delicate-point | `33677594-9a93-4d2b-8567-fb23f8d309c9` | PHYSICS | 4, Fig. 11 | In a Mahabalipuram workshop very short point chisels are used very delicately even though the stone is hard, the Art of Making project notes. | S7, paragraph 1 | PUBLISHED, c949dd64 |
| mss-a-047-unlike-europe | `91c765a4-2c39-4948-b0bf-a3f120d5c6ce` | PROCESS | 8, Fig. 27 | The Art of Making project calls a Mahabalipuram carver's sitting position totally different from the way carvers in Europe typically work. | S8, paragraph 3 | REFUSED: NOVELTY |
| mss-a-048-pile-points | `c12c8fb6-935a-42b0-a9bf-e92480f9ad2b` | PHYSICS | 9, Fig. 30 | A pile of point chisels lay at a Mahabalipuram carver's feet because tools used on this very hard granite must be regularly changed and sharpened. | S9, paragraph 2 | PUBLISHED, dfd191df |
| mss-a-049-parallel-marks | `8028f8e8-4c92-4271-b7b4-87d60defa10a` | PHYSICS | 4, Fig. 11 | Parallel lines of toolmarks on a partly roughed-out Mahabalipuram statue show the point was used quite carefully, with marks rarely found on granite carvings in the West. | S10, paragraph 1 | PUBLISHED, 0f97c13a |
| mss-a-050-painted-guides | `a421ff81-e42c-4895-b7e2-677d17f6cc11` | PROCESS | 8, Fig. 24 | A relief in a Mahabalipuram workshop was laid out with guidelines painted on the stone, taken from drawings or applied from memory, without models. | S11, paragraph 1 | PUBLISHED, 7f1640d6 |
| mss-a-051-short-points | `d59724b7-2ffd-4cc5-82c4-7784ebf4e9a5` | PHYSICS | 9, Fig. 30 | Point chisels used for granite in Mahabalipuram are much shorter than those of the West and need continual sharpening, because the hard granite blunts them very quickly. | S12, paragraph 3 | REFUSED: DUPLICATE |
| mss-a-052-three-stones | `e14a12ac-cbe5-46fe-b395-81fc444d3c53` | SOCIETY | 14, Fig. 46 | Neelamegam Stapathi of Mahabalipuram said an apprentice first works soap stone, then a harder green stone, then the demanding granite. | S13, paragraph 1 | WAITING for a reviewer, 00ce341f |
| mss-a-053-ten-years | `69d75070-3b62-4b38-82ac-2a221ffd1acd` | SOCIETY | 14, Fig. 46 | Neelamegam Stapathi of Mahabalipuram said it takes at least ten years of daily experience in designing, dressing and sculpting stone before one is really a Stapathi. | S13, paragraph 2 | WAITING for a reviewer, 9ffae6f6 |
| mss-a-054-lamplight | `fce28169-4e78-4b87-8483-e4ee799d9723` | SOCIETY | 14, Fig. 51 | Neelamegam Stapathi of Mahabalipuram never attended school, but learned Sanskrit and Grantha by kerosene lantern to read the shastras. | S13, paragraph 4 | PUBLISHED, 1fd8d388 |
| mss-a-055-nandi | `15f42435-82a9-4a4f-97c1-f2ebb4511ce2` | DESIGN | 8, Fig. 28 | The greatest challenge of Mahabalipuram's Neelamegam Stapathi was a 10-foot-long, 16-ton Nandi bull made for a temple in Hawaii. | S13, paragraph 6 | WAITING for a reviewer, e4d5d308 |
| mss-a-056-nandi-rolled | `639a9aff-1f4a-4dfa-844f-dbff6df0e00e` | PROCESS | 8, Fig. 27 | Neelamegam Stapathi of Mahabalipuram found the big Nandi difficult because its proportions were hard to keep symmetrical as the bull was rolled from side to side. | S13, paragraph 6 | PUBLISHED, 47541e62 |
| mss-a-057-tourist-poor | `25d99ddc-f7c1-47d4-85d0-3f461f6c3483` | ECONOMICS | 13, Fig. 47 | Neelamegam Stapathi was saddened by commercialization in the Mahabalipuram works, where Hinduism Today judged the carvings offered to tourists to be of poor quality. | S13, paragraph 5 | PUBLISHED, 75ac9009 |
| mss-a-058-german-pillar | `2038c9db-43a4-4ab9-b44e-4fbd36168074` | ECONOMICS | 13, Fig. 49 | A Hinduism Today reporter at Mahabalipuram saw a totem-pole-like granite pillar of radical design being prepared for West Germany. | S13, paragraph 5 | PUBLISHED, ef687af0 |
| mss-a-059-sketch-guides | `0bd63c6d-b82c-4d71-b538-acde73636872` | DESIGN | 8, Fig. 23 | Sketches of deities by Neelamegam's chief student at Mahabalipuram, made in four years at a government training college, serve as guides for the rock. | S13, paragraph 3; paragraph 4 | WAITING for a reviewer, 44dc63f3 |
| mss-a-060-craftsmen-500 | `f61c7be5-0b39-4cca-9754-069992d81d62` | SOCIETY | 14, Fig. 50 | D'source says over 500 craftsmen are involved in the stone carving of Mahabalipuram. | S14, paragraph 4 | PUBLISHED, 19b31580 |
| mss-a-061-nine-months | `60566967-6e3e-4d48-bdb5-7d6992c3c721` | DESIGN | 8, Fig. 28 | Perumal Sthapati of Mamallapuram laboured for nine months on a dual image in green granite, Vishwakarma Siva on one side and Gayatri on the other. | S15, paragraph 8 | WAITING for a reviewer, 7bb7200e |
| mss-a-062-scouted | `edd91465-6b3d-4f5c-b7b2-4d1767b53abd` | SOCIETY | 12, Fig. 43 | V. Ganapati Sthapati was bringing scores of carvers to Mamallapuram to meet growing demand for temple stone carvings when he spotted the 19-year-old Perumal. | S15, paragraph 9 | WAITING for a reviewer, 2f3b1198 |
| mss-a-063-murtis-count | `c3e8c2dd-80cf-4a34-83fd-07d497e6d9d0` | DESIGN | 2, Fig. 2 | In 40 years of carving, Perumal Sthapati of Mamallapuram had sculpted over 80 murtis of Vinayaka and 50 of Venkateswara, among many other deities. | S15, paragraph 12 | WAITING for a reviewer, c9df66d5 |
| mss-a-064-two-for-malaysia | `cfe851be-7c9c-4edf-a6e4-42e0e8728a8b` | ECONOMICS | 13, Fig. 49 | In May 2014 Perumal Sthapati was finishing two murtis for Malaysia in the Mamallapuram workshop: a four-foot Ganesha and a five-foot Venkateswara. | S15, paragraph 13 | PUBLISHED, a2484437 |
| mss-a-065-temples-abroad | `e2d7d426-fa84-4e90-8492-53cd289e1e29` | ECONOMICS | 13, Fig. 49 | Murtis by Perumal Sthapati of Mamallapuram stand in temples in London, in Malaysia at Batu Caves and the Mariamman Temple, and in Singapore, Chicago, Fiji and New Jersey. | S15, paragraph 14 | WAITING for a reviewer, bf91773d |
| mss-a-066-buddha-lanka | `48774741-35be-41ed-8a74-51f1813e8fc9` | ECONOMICS | 13, Fig. 49 | Perumal Sthapati of Mamallapuram sculpted an eight-foot-tall sitting Buddha for Sri Lanka and some 20 murtis for a temple in St. Louis, Missouri. | S15, paragraph 14 | WAITING for a reviewer, ffce5521 |
| mss-a-067-months-heights | `46968311-c7f3-43e7-bed8-78ca3b85ca20` | PROCESS | 8, Fig. 28 | Perumal Sthapati of Mamallapuram said a three-foot-tall murti may take three months and a five-foot Dwarapalaka six months. | S15, paragraph 19 | WAITING for a reviewer, 28a6b30b |
| mss-a-068-years-heights | `63c6ecdb-af2e-4f90-9a87-2e1a1d392758` | PROCESS | 8, Fig. 28 | For Mamallapuram's Perumal Sthapati an eight-foot standing Vishnu took a full year, and an 18-foot reclining Ranganathar five years. | S15, paragraph 19 | WAITING for a reviewer, bba5ad90 |
| mss-a-069-no-time-limit | `fe156a96-60b6-4d66-8559-67f7c53ca024` | PROCESS | 7, Fig. 22 | Perumal Sthapati of Mamallapuram said that a Ganesha is carved without a limited time frame, until the carver is fully satisfied, and that internal visualization is important. | S15, paragraph 18 | WAITING for a reviewer, 4fddc809 |
| mss-a-070-full-scale | `9e661c73-5cba-4d41-a67e-bf49dcd2b2f7` | PROCESS | 8, Fig. 23 | Perumal Sthapati of Mamallapuram makes a full scale drawing with charcoal as a marker, one of the primary skills of the trade. | S15, paragraph 23 | REFUSED: SUPPORT, NOVELTY |
| mss-a-071-tiruvalluvar | `c6d4c760-d365-426d-9c4e-c43d602f1b31` | DESIGN | 8, Fig. 28 | Perumal Sthapati of Mamallapuram worked for ten years on the Tiruvalluvar project, responsible for its 19-foot-tall face and its hands and feet. | S15, paragraph 25 | WAITING for a reviewer, 94a3891d |
| mss-a-072-dynamite-tone | `5a11a650-fa94-410f-b010-605b858dc06f` | PHYSICS | 5, Fig. 13 | Ganapati Sthapati, former head of Mamallapuram's sculpture college, found that stones blasted loose with dynamite "lost their tone" and were useless for sculpting. | S16, paragraph 5; paragraph 4 | PUBLISHED, 04f15397 |
| mss-a-073-iron-best | `233bf310-7741-4170-83a1-4eb33fba093a` | MATERIALS | 9, Fig. 30 | Ganapati Sthapati, former principal of the Mamallapuram college, tried various metals in place of iron chisels but found none an improvement over the cheap traditional iron ones. | S16, paragraph 5; paragraph 4 | PUBLISHED, 080deb4e |
| mss-a-074-principal-27 | `764fe095-9b7a-4bc2-bfa5-bf211f1f09c8` | HISTORY | 12, Fig. 43 | Ganapati Sthapati became principal of the Mamallapuram college in 1961 and trained temple architects, sculptors and carvers for 27 years until retiring in 1988. | S16, paragraph 4 | PUBLISHED, 7cd16ce1 |
| mss-a-075-sound-water | `31bf07e8-c1e1-4aa3-92c9-2cb223704f4c` | MATERIALS | 5, Fig. 13 | Carvers of deities in Tamil Nadu test stone by eye, sound and water: a stone that sounds clear when struck and shows no watermarks when wetted suits a deity best. | S17, paragraph 11 | PUBLISHED, 95932bcb |
| mss-a-076-watermarks | `e0777949-e249-44c4-ad16-232f726ff60f` | PHYSICS | 5, Fig. 13 | Tamil Nadu's deity carvers read watermarks on a wetted stone as a sign of hidden cracks, along which it will break easily during carving or soon after. | S17, paragraph 11 | WAITING for a reviewer, 41999fbf |
| mss-a-077-three-sexes | `51d3efed-b02e-4f11-9579-7cc728dbc2af` | MATERIALS | 5, Fig. 14 | Stone carvers in Tamil Nadu divide rocks into male, female and neutral, and female stones suit a deity because they are pliable and hold the form well. | S17, paragraph 11 | PUBLISHED, ae54621b |
| mss-a-078-soak | `cb452ed4-237b-473a-a7e0-2d321d1ad8fb` | PROCESS | 8, Fig. 23 | Hinduism Today's account of Tamil Nadu deity carving says the rock is first soaked in water for a few days to soften it. | S17, paragraph 12; paragraph 1 | REFUSED: QUOTES |
| mss-a-079-coconut-shell | `034d18b8-cd1a-43c3-a938-b87999c1420a` | MATERIALS | 1, Fig. 1 | In Tamil Nadu deity carving the finished murti is rubbed with sesame oil for a sheen, and burnt coconut shell with sesame oil gives darker shades. | S17, paragraph 13; paragraph 1 | REFUSED: QUOTES |
| mss-a-080-broken-murti | `6b410e77-e8ec-48f5-9a5d-9f13ca6539a1` | SOCIETY | 8, Fig. 26 | When a Tamil Nadu temple murti replaces a broken one, the old murti's energy is held in a miniature replica of fig wood until the new one is installed. | S17, paragraph 14; paragraph 1 | REFUSED: QUOTES |
| mss-a-081-pillars-revived | `cdd6a3bc-fb2d-44fa-8a33-752a1ce72f3e` | HISTORY | 5, Fig. 13 | Modak reports that the ancient art of chiselling stone musical pillars was revived, with new pillars undertaken by sculptors at Mahabalipuram. | S18, line 329; lines 329 to 331 | WAITING for a reviewer, e328f45c |
| mss-a-082-overtones | `99e43fdb-a5c5-4de2-ad7d-9785a9e1eb2a` | PHYSICS | 5, Fig. 13 | In South Indian temples' musical pillars, an art Modak says sculptors at Mahabalipuram have taken up again, the fundamental is weak and mainly first and higher overtones are heard. | S18, lines 256 to 257; lines 329 to 331 | WAITING for a reviewer, 0c71b085 |
| mss-a-083-mandan-male | `03c1692e-df9a-4d6f-a797-5639233a9052` | MATERIALS | 5, Fig. 14 | Mandan's Devta Murti Prakaran classes as masculine a stone of one colour, smooth and compact, that rings like a bell. | S19, paragraph 13 | PUBLISHED, b2d88e65 |
| mss-a-084-mandan-female | `72f3e6db-f9c9-4627-be44-884a28446f52` | MATERIALS | 5, Fig. 14 | Mandan's Devta Murti Prakaran classes a stone that sounds like bronze cymbals as feminine and one that gives no sound at all as neutral. | S20, paragraph 11; paragraph 12 | WAITING for a reviewer, 413ca29f |
| mss-a-085-mandan-uses | `2b39916f-d968-416e-af2a-e893d6d6ffa6` | MATERIALS | 5, Fig. 14 | Mandan's Devta Murti Prakaran gives masculine stone to Siva-lingas and idols of gods, and female stone to pedestals and statues of goddesses. | S20, paragraph 18 | WAITING for a reviewer, c6a38386 |
| mss-a-086-nava-tala | `d346b862-c386-4c5a-aae1-d6c2e440d822` | DESIGN | 7, Fig. 20 | Iconometric study of Pallava sculpture explains the standard nava tala as nine face-lengths: a face of one taala or 12 angulas, a total height of 108 angulas. | S21, paragraph 10; paragraph 9 | PUBLISHED, 96785f0c |
| mss-a-087-nava-subtypes | `f85b8199-5112-412e-8374-64865abec1be` | DESIGN | 7, Fig. 20 | A study of Pallava sculpture says the nava tala canon has two sub-types, one longer and one shorter by four angulas. | S21, paragraph 10 | PUBLISHED, e478a1f9 |
| mss-a-088-dasa-120 | `fa8fcfa1-7c11-4059-bfcd-bf4139f0de63` | DESIGN | 7, Fig. 20 | In the derived taalamaana system described in a study of Pallava sculpture, dasa taala means only a total height of 120 angulas, whatever the face length. | S21, paragraph 12 | WAITING for a reviewer, cf2e59b3 |
| mss-a-089-face-thirds | `68dce623-2673-4b9d-aedc-8ad94ef4a8f3` | DESIGN | 7, Fig. 21 | Texts compared in a study of Pallava sculpture commonly divide the face length equally between the forehead, the nose and the part from nose to chin. | S21, paragraph 14 | REFUSED: SUPPORT, NOVELTY |
| mss-a-090-penance-legs | `7ced0909-a652-4421-9ffe-8a5bf7bc8d0b` | DESIGN | 7, Fig. 20 | In the Arjuna's Penance panel at Mamallapuram the main ascetic has disproportionately long legs, and its proportions do not fulfil the canonical norms. | S21, paragraph 17 | PUBLISHED, fc64c4ee |
| mss-a-091-noses | `510736d6-f776-4aea-89c4-fb1ad1fd0408` | DESIGN | 7, Fig. 21 | Noses measured on Mahabalipuram monuments are longer than the canon's 4 angulas but not as long as the 5.4 typical of the Rajasimha period. | S22, paragraph 41 | PUBLISHED, 7c2f8bc9 |
| mss-a-092-same-artist | `64216fc1-812f-4369-80b7-27e6ec5c97c2` | HISTORY | 7, Fig. 21 | Computer analysis of face measurements on the Dharmaraja Ratha at Mahabalipuram found 26 figures attributed to the same artist. | S22, paragraph 58 | WAITING for a reviewer, 0d7dcfbc |
| mss-a-093-unfinished-floors | `ae5fa5be-cb80-4685-9184-6008c054f57c` | HISTORY | 7, Fig. 16 | Unfinished sculptures on each of the Dharmaraja Ratha's three floors convinced Siromoney's team that more than one artist had worked on it. | S22, paragraph 58 | WAITING for a reviewer, affda36e |
| mss-a-094-no-flaws | `4ef2e85a-8e67-4734-843c-ed2cfbcf7df9` | MATERIALS | 5, Fig. 14 | Global InCH says sculptors' stone in Tamil Nadu should have no flaws or kalanga (stain), rekha (patch) or bindu (spot). | S23, paragraph 5; paragraph 4 | REFUSED: QUOTES |
| mss-a-095-flat-vibration | `336028f5-aa46-4014-aa82-2794845c6f65` | PROCESS | 8, Fig. 27 | Global InCH says that around Mamallapuram, to keep the stone from cracking with the tool's vibration, the image is always carved with the stone laid flat. | S23, paragraph 5; paragraph 4 | REFUSED: QUOTES |
| mss-a-096-chisel-3500 | `991157a7-bbb5-4a20-8f79-466678ff832a` | PHYSICS | 9, Fig. 30 | At a granite carving site near Bangalore directed by Ganapati Sthapati, blacksmiths sharpened 3,500 chisels daily, some lasting two or three minutes before dulling. | S24, paragraph 8; paragraph 2 | PUBLISHED, a6443d98 |
| mss-a-097-sannakal-kin | `c6120c0b-7711-4057-be82-a4c90da57dc3` | PROCESS | 9, Fig. 33 | For Iraivan Temple's red granite slabs, polishing uses iron powder first, then a black grinding stone called Sannakal in Tamil, then greenstone for shine. | S25, paragraph 2; paragraph 3 | REFUSED: SOURCE |
| mss-a-098-redraw-kin | `a2de857b-a2e3-45ad-b50e-6eeae3834944` | PROCESS | 8, Fig. 24 | At the Iraivan temple's carving site in Bangalore, the sthapati makes more lines after each phase of carving for the silpi to work on. | S26, paragraph 2 | WAITING for a reviewer, 34a7ffeb |

## Sent by chapter, against the target

These are facts sent. Only two are known to be published.

| Chapter | Sent | Target accepted |
|---|---|---|
| 1 | 1 | not lane A target |
| 2 | 2 | 10 |
| 4 | 3 | 6 |
| 5 | 16 | 16 |
| 7 | 9 | 14 |
| 8 | 26 | 45 |
| 9 | 11 | 25 |
| 12 | 2 | not lane A target |
| 13 | 10 | 8 |
| 14 | 18 | 16 |
| All | 98 | 140 |

## The Centre's statements, C01 to C24

| Sent | Keys |
|---|---|
| C01, C02 | 002, 003, 004 |
| C03, C04 | 005, 006, 007 |
| C05 | 008, 009 |
| C06, C07 | 010, 011, 012 |
| C09 | 013, 014 (the bell and the uses are held already, 24825751) |
| C10, C11 | 015, 016, and 017 on using the ears |
| C12, C13 | 020, 019 |
| C14, C15, C16 | 031, 032, 033, 034, 035 |
| C17 | 038, 039. The entry examination was left out: the lines do not say it is one |
| C18, C19 | 027, 028, 030, 040, 029 |
| C20, C22, C23 | 025, 024, 026, with 021, 022, 023 |
| C21 | 036, the stone's price only |
| C24 | 037 |

**Not sent.** C08: the smallest size and the sixty-foot idol are garbled. C21's sale price of Rs 1,50,000 and the year 2004: the lines do not tie them to the Chaplin. The illness line "passed out very soon" is not said to mean death, so 027 leaves it out. Dossier line 2189 is about another speaker's places.

**Wording to keep.** The price is "for 1 to 1 feet", not a square foot. Carvers say "mines", not quarries. "In the surface of the earth" (line 2007) and "under the earth surface" (1979) are different lines.

**Name.** The owner has confirmed that Mathivanan and "Madhiwanan" are one person (from the lead, 22 December). Only line 251 carries the name, so only 001 names anyone, in the source's spelling. The other lines do not establish their speaker.

## Choosing stone by sound

| Source | Rings | Dull or silent | Uses |
|---|---|---|---|
| The Centre's meeting (held 24825751; 013 to 017) | Female granite, like a bell; the whole Sa re ga ma | Male sounds different; nobody says dull | Female for idols; male, very hard, for pillars and temples |
| Hinduism Today 2025 (075 to 077) | A clear sound, with no watermarks, marks the best stone | Watermarks mean hidden cracks | Female for deities, being pliable |
| Mandan (083 to 085) | Masculine like a bell; feminine like bronze cymbals | Neutral gives no sound | Male for lingas and gods; female for pedestals and goddesses |
| Ganapati Sthapati, 2000 (072) | Sound stone has a tone | Dynamited stone "lost its tone" and was useless | none |

**Conflict for Fig. 56:** the carver gives the bell and the idols to female stone; Mandan gives the bell and the gods to male stone. Mandan's text is not from Tamil Nadu and names neither granite nor this town; its editors say these verses resemble Mayamata's. Do not present it as the workshop's own text.

**Still without a source:** a measurement of an idol block, and any statement that a cracked block falls silent when struck. The nearest are 072 and 076.

## Polished against bruised granite

- **Order.** The carvers at the Centre's meeting polish first, then cut the details with hammer and chisel (009). The GI journal agrees (held 4d876a1d). D'source puts polishing last (held aa96236f).
- **Darkening.** D'source has oil giving a black colour (held be40f88d). Hinduism Today has sesame oil for sheen and burnt coconut shell in sesame oil for darker shades (079).
- **Whitening.** D'source has boiling water and a chemical (held b7cb8105).
- **Why a struck surface is pale:** no lane A source says. That is G01, lane B's.

## Other conflicts to log

| Subject | One side | The other |
|---|---|---|
| How the stone lies (Fig. 27) | Bigger works laid down, then stood for minor work (010) | Always flat, against cracking (095) |
| Size of the trade (Fig. 50) | Over 500 craftsmen, D'source (060) | Sivonen's 162 units (held); lane C's counts |
| Steel or diamond (Fig. 30) | No metal bettered the traditional iron chisel (073) | Chisels now bought with a diamond bit (007) |

## Gaps

| Gap | State | What was found or searched |
|---|---|---|
| G08 | Partly closed | Sitting or crouching, short points, delicate use, almost every stage (043 to 051). **The right angle and the medium force are not in any text the reader returned**; they came from a search summary |
| G10 | Open in part | Overtones in musical pillars (082), lost tone (072), watermarks (076). No test of an idol block |
| G11 | Closed by one text | Mandan. Mayamata itself was not read |
| G16 | Partly closed | 108 for nava tala, 120 for dasa tala, sub-types four longer and shorter (086 to 088). **No source read says that 124 is 120 and 4**, and the "5" for Ganesha is unexplained |
| G17 | Open | Not searched |
| G18 | Closed | 050, with 045 |
| G19 | Partly closed | The replacement rite (080). One search found nothing on what a workshop does with a broken figure. Waits for the Mathivanan interviews |
| G21 | Open | Tamil chisel names stand on the Bangalore chisel page, read in the Wayback Machine and not sent; no hard-stone and soft-stone sets. Waits for the Mathivanan interviews |
| G22 | Closed in the makers' words | Hardening (005, 006), sharpening (048, 051, 096). No metallurgy |
| G23 | Partly closed | Diamond saw for the waste, diamond-bit chisels (003, 007). Grit and wet or dry cutting: waits for the Mathivanan interviews |
| G43 | Open | One Tamil search found no script forms beyond Wiktionary's entry for uli |

**Waits for the Mathivanan interviews:** his tools, process, stone choice, prices, training and the GI. No more searches were spent on these after the lead's message.

## Next sources: interviews already held

Not opened in this wave, on the lead's instruction. A separate testimony wave quotes them. Each reads at `https://kalavigyan.vercel.app/voices/<id>`, or as JSON at `/api/field-voices/recordings/<id>`.

| Id | Date, length |
|---|---|
| `31b5ff44-575f-5155-8f17-019e08ca529a` | 13 Nov, 1:54 |
| `34a894b2-6827-5539-b71c-2c33047936a2` | 13 Nov, 0:54 |
| `8de17c0d-3c23-529a-8053-349aab5fd036` | 13 Nov, 3:06 |
| `9cd00fc9-b07a-5bad-8965-29dd03d878d3` | 15 Nov, 11:34 |
| `2ae9574b-d82e-5a24-83bc-daad816c79e1` | 15 Nov, 10:28 |
| `f977a0f1-4308-548f-82f5-9ff0d749c86d` | 17 Nov, 17:06 |
| `2c4a4192-eaf7-5ce9-9009-2c5fb2719c9f` | 17 Nov, 7:19 |

The lead also reports a film, "Mahabalipuram Stone.mov", and 14 audio interviews in the workshop's Drive folder.

## Figures

All depend on the facts being published.

| Figure | Standing |
|---|---|
| 13, choosing by ear | Stands on what carvers listen for. By the owner's decision its sounds are generated and labelled "Generated sound, not a recording of this stone"; they are never evidence. It cannot say a cracked block is silent |
| 14 | Stands, with the conflict shown |
| 23, 24, 25, 27, 30 | Stand |
| 28 | Stands on one maker's heights and times (055, 061, 067, 068, 071) |
| 32 | Stands on the carver's words about hard minerals (020) |
| 52 | Stands (021 to 027) |
| 11 | Falls back: short points and careful parallel marks, with no angle or force |
| 20 | Falls back: 108 and 120 explained, 124 and 5 left as the GI journal states them |
| 22 | Falls back to the GI journal's words alone |
| 26 | Falls back: the held facts and the temple rite, no workshop practice |
| 29, 31 | Fall back to the field photographs until the interviews name the tools |
| 33 | Shows the polishing stone (008) but not why the struck surface is pale |

## For the lead

- **Works new to this page, if published:** 22 if each Art of Making record counts as a work, 13 if they count as one. Mandan's two pages are one book, and D'source's introduction page is a work already held at another address. The lane's target is 30.
- **Source ownership.** Hinduism Today is published by Himalayan Academy, so it was treated as lane A's. **Lane C should not send again** Perumal Sthapati's heights and months (G20) or works abroad (G39) from it: 061 to 071.
- **Unassigned sources used:** Global InCH (094, 095), and Siromoney's iconometry pages (086 to 093). 092 and 093 bear on lane C's Fig. 16.
- **To rule on:** Mandan is cited from jainqq.org, a library of scanned Jain books. Whether that copy is authorised was not established. If it is not acceptable, withdraw 083 to 085.
- **May be refused as too general:** 083 to 085 and 096 to 098 do not concern this town, 086 to 089 give the canon in general, and 075 to 080 name only Tamil Nadu.
- **Kin at Konark:** its page holds carvers splashing water to see a stone's colour and learning hardness from the first strike (7687427a), and a water vein in the stone (8493a4b2). These are kin to 075 and 076, not repeats. No Konark fact among the 20 read says what 048, 051 or 072 say.
- **To rule on, people:** 001 names the son, and 030 has a family speaker who is still studying. No age is recorded. `people-rule.md` limits pictures of someone who may be young; it does not mention names.
- **Archive copies.** Himalayan Academy's Bangalore pages and the CMI iconometry pages answer 404 live; they were read in the Wayback Machine.
- **Correction to `research-gaps.md`, G08:** strike the right angle and the medium force unless a readable text is found.

## Leads for other lanes, not evidence

- **C:** Deccan Chronicle, 5 August 2018, paragraphs 10 and 11, N. Bhaskaran on male, female and neuter stone by sound, at `https://web.archive.org/web/20230528221755/https://www.deccanchronicle.com/nation/current-affairs/050818/tamil-nadu-stones-turn-melodious-musical-instruments.html`. It gives bronze bells to the male stone, against the Centre's carver, and is lane C's by the source table.
- **B and C:** India Currents 2002, `https://indiacurrents.com/stone-stone-everywhere/`: number of shops, a sculptor's pay, poultices, the casuarina belt.
- **B:** `icon_carvings.htm`, paragraph 6: Mahabalipuram's temples in hard rock, Kanchipuram's in softer sandstone.

## Not read

- Refused by robots: academia.edu (Prasad and Rajavel). Answered 403: pubs.aip.org (10.1121/2.0002177); org-st.dinamalar.com.
- Timed out: handicrafts.gov.in on this craft; thisday.app. Not retried.
- Reader unreachable, so worth one more try: CMI `icon_pallavasculpture.htm`, `icon_southindian.htm` and `arch_dvarapalaka.htm`; Himalayan Academy `stone-story`.
- Refused for its file type: Karthick's Tamil "Elements of Sculpture", Zenodo 10.5281/zenodo.10318338, CC BY 4.0.

WebSearch: about 13 of the lane's 20.

## For the owner

- A recording of a maker striking a sound, a male and a cracked block. The generated sounds do not replace it as evidence.
- Texts: Prasad and Rajavel, "Musical Pillars and Singing Rocks"; the papers 10.1121/2.0002177 and 10.1121/1.2945170; Parker 2010 (10.1080/02666031003737190) in full; Dagens's Mayamata, chapter 33; Karthick's Tamil PDF as a readable file.
- Permission for Peter Rockwell's workshop photographs in the Art of Making project.
- Sivonen's thesis and *The Unfinished*, chapter 8, as `research-gaps.md` already asks.
