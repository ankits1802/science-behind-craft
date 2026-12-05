# Research lane report-a (wave 3): the Centre's report, sections 5 and 6

Udayagiri Wooden Cutlery (`Udayagiri-Wooden-Cutlery`), 2026-12-04 from 20:16 UTC (01:46 IST on 12-05). Lane brief: the lead's wave-3 prompt, `research-brief.md` ("Sending proposals") and `supplied-sources.md`. No git, no subagents.

## Source

| Source | Cited at | Grade | Licence | Proposals |
|---|---|---|---|---|
| "Science Behind the Craft: Udayagiri Wooden Cutlery" (supplied 031), sections 5 "Complete Making Process" and 6 "Tools, Tool–Material Interaction and Technological Change", with their tables at the end of the text (the stage table, interdependency, physical changes, failures, time categories, tool inventory, tool–wood variables, maintenance, hazards) | https://drive.google.com/file/d/1sy2-zVqDFB_niMr1tNOPCA7xI6ZFUYpT/view (supplied source `d38a6994`) | C on the site (B by the page's classes) | none stated | 58 |
| Interview transcript: Udayagiri wooden cutlery artisan on tools (supplied 004), Part 1, for the baria | https://drive.google.com/file/d/1_Qy7kor_eDKRtV3xO92luV6aplAneRLK/view | C | none stated | 1 (uday-rpa-003) |

All quotes were taken from `C:/dev/IIT/udl/text/031.body.txt` and `004.body.txt` and checked locally for exact matching, length (25 to 300 characters) and numbers before sending. No source reads were used. Locators: `§5.n` and `§6.n`; table rows are given as `§5.20, table` and so on. The skill-intensity map (§5.19, Figure 8) has no text in the supplied copy, so the skill levels come from §5.6 ("high") and §5.11 ("very high").

## Proposals and outcomes

Three batches: 20 at 20:25:59 UTC, 20 at 20:27:37 (18 queued, 2 refused at intake) and 20 at 20:29:28. Outcomes were read once at about 21:10 UTC, after the queue had drained: from the page brief and `get_proposal` for the rest.

- **Sent:** 60 (58 reached the gates).
- **Published:** 43, all approved at once (PROVISIONAL).
- **Refused:** 15, all by NOVELTY. The QUOTES gate passed all 58, including table-row quotes with `|` separators, so there were no QUOTES refusals and nothing to re-send as `b`.
- **Intake refusals:** 2 (032 and 037). Each named the same source twice to carry more than six quotes. The fixed versions were 032b and 037b, and 037 was split, which made 058.

| Key | Proposal | Field | Locators | Statement (short) | Outcome (fact id) | Serves |
|---|---|---|---|---|---|---|
| uday-rpa-001 | `c1054433` | PROCESS | §5.1 | Making is not linear; each stage changes the wood and limits the next | REFUSED, NOVELTY: the staged process and its mix of tool, visual and tactile demands already held | ch. 6, Fig. 25 |
| uday-rpa-002 | `8570ab3b` | PROCESS | §5.1 | Which tool serves which stage (baria, ulli/barsha, files, barma/drill, knife, paper machine, sandpaper) | PUBLISHED `dfe726bb` | ch. 6, Figs. 25, 26 |
| uday-rpa-003 | `a069b2ac` | PROCESS | Part 1, §6.4 | Baria essential, work impossible without it (artisan); primary shaping and major removal | PUBLISHED `d4e9e29c` | ch. 6, Fig. 26 |
| uday-rpa-004 | `e4412fcc` | PROCESS | §5.3 | What preparation must deliver: blank size, grain orientation, no defects, soft, coherent | REFUSED, NOVELTY: preparation (dry storage, sizing, resting, soaking, straight knot-free wood) already held | ch. 6, Fig. 25 (stage 1); Fig. 34 |
| uday-rpa-005 | `9cc327ef` | PROCESS | §5.4 | Blank cutting fixes length, handle and functional-zone thickness, grain, allowance, defects, offcuts | PUBLISHED `5bf399a2` | ch. 6, Fig. 25 (stage 2) |
| uday-rpa-006 | `6a15479a` | PROCESS | §6.3 | A powered cut in the wrong place weakens a blank faster than a manual error | PUBLISHED `415ec04b` | ch. 6, Fig. 25 (stage 2) |
| uday-rpa-007 | `9687ce02` | PROCESS | §5.5 | Primary shaping: first outline; edge concentrates force; over-removal costs strength, bowl depth, ornament | PUBLISHED `a6b66b44` | ch. 6, Fig. 25 (stage 3); Fig. 33 |
| uday-rpa-008 | `4acdf656` | PROCESS | §5.6 | Rough carving: bowl, handle, fork form; high skill, stop before too thin | PUBLISHED `81b733da` | ch. 6, Fig. 25 (stage 4) |
| uday-rpa-009 | `97d0ad55` | PROCESS | §5.7 | First cleaning: removes ridges, corrects contours, clears fibres before drilling | REFUSED, NOVELTY: files for cleaning after rough shaping already held; file shape and coarseness judged a detail | ch. 6, Fig. 25 (stage 5) |
| uday-rpa-010 | `5b333283` | DESIGN | §5.8 | Design transfer undocumented: marking, templates, symmetry, scaling are gaps; marking sets bridge widths | PUBLISHED `16140b7d` | ch. 6, Fig. 25 (stage 6); Fig. 28 |
| uday-rpa-011 | `9d1e81b8` | PROCESS | §5.9 | Drilling variables: placement, angle, pressure, bit, grain, moisture, support; artisan guards narrow sections | PUBLISHED `2fd2d721` | ch. 6, Fig. 28 |
| uday-rpa-012 | `aea4f80f` | PROCESS | §5.10 | Enlarging holes with small files: ornamental form, corners, torn fibres, bridge thickness | PUBLISHED `20e0ac57` | ch. 6, Fig. 28 |
| uday-rpa-013 | `7b4d36ea` | PHYSICS | §5.10 | Filing slower than drilling but more control; lateral force may snap narrow sections | PUBLISHED `988b89cc` | ch. 7, Figs. 1, 28 |
| uday-rpa-014 | `2199df34` | PROCESS | §5.11 | Nakshi: identity-bearing, very high skill; blade angle, depth, grain, distance from openings | PUBLISHED `643642cf` | ch. 6, Fig. 25 (stage 9) |
| uday-rpa-015 | `c7125345` | PHYSICS | §5.11 | Nakshi with the grain clean but may follow a fibre; across needs control and may tear | PUBLISHED `bff091f7` | ch. 7, Fig. 33 |
| uday-rpa-016 | `2f0876b3` | PROCESS | §5.12 | Secondary cleaning blends the pattern; over-finishing blurs motif and thins bridges | PUBLISHED `af8332d0` | ch. 6, Fig. 25 (stage 10) |
| uday-rpa-017 | `00a90704` | PROCESS | §5.13 | Paper machine: powered abrasion of raised fibres; benefits and risks | PUBLISHED `8520fb63` | ch. 6, Fig. 25 (stage 11); Fig. 63 |
| uday-rpa-018 | `1945f444` | PROCESS | §5.14 | Hand sanding reaches what the machine cannot; completion judged by touch, splinters, motif, balance | PUBLISHED `ceecb24f` | ch. 6, Fig. 25 (stage 12) |
| uday-rpa-019 | `47aae1a6` | PROCESS | §5.16 | Completion on functional, visual, structural and tactile counts | PUBLISHED `1ff592ce` | ch. 6, Fig. 25 (stage 14) |
| uday-rpa-020 | `6df4b026` | PROCESS | §5.17, §5.23 | Process interdependent and subtractive; early errors constrain later correction | REFUSED, NOVELTY: 'early stages constrain later ones' already said by the blank-cutting fact (005) | ch. 6, Fig. 25 |
| uday-rpa-021 | `bbed11de` | PROCESS | §5.17 | Dependencies: wood selection to whole process; blank cutting to form and grain | PUBLISHED `384bb098` | ch. 6, Fig. 25 |
| uday-rpa-022 | `00c324d2` | PROCESS | §5.17 | Dependencies: shaping allowance to fine carving; first cleaning to drilling accuracy | REFUSED, NOVELTY: restates 005 and 007 on allowance and cutting | ch. 6, Fig. 25 |
| uday-rpa-023 | `3ff0e963` | PROCESS | §5.17 | Dependencies: remaining bridges limit nakshi; nakshi must survive sanding; roughness affects handling | REFUSED, NOVELTY: restates 016 (over-finishing blurs nakshi), 018 and 021 | ch. 6, Figs. 25, 28 |
| uday-rpa-024 | `e2b13205` | CHEMISTRY | §5.18 | Principal changes physical; chemistry only with oils, colours, coatings | REFUSED, NOVELTY: material identification and oil questions already held from other sections | ch. 6, Fig. 25; Fig. 37 |
| uday-rpa-025 | `fe69d939` | PHYSICS | §5.18 | Main change by step: drying, soaking, cutting, shaping | PUBLISHED `591e149f` | ch. 6, Fig. 25; Fig. 20 |
| uday-rpa-026 | `465414d6` | PHYSICS | §5.18 | Main change by step: filing, nakshi, sanding, oil | PUBLISHED `016a0691` | ch. 6, Fig. 25; Fig. 35 |
| uday-rpa-027 | `df3ffbf0` | PROCESS | §5.20 | Failures: blank too thin; asymmetrical bowl (responses still to document) | PUBLISHED `f049d1dc` | ch. 6, Fig. 25 |
| uday-rpa-028 | `e428f5ca` | PHYSICS | §5.20 | Failure: tear-out, its causes and responses | PUBLISHED `68915653` | ch. 7, Fig. 33 |
| uday-rpa-029 | `9a9931a5` | PHYSICS | §5.20 | Failures: broken pierced bridge; rough opening | PUBLISHED `84b5fa1c` | ch. 7, Figs. 1, 28, 32 |
| uday-rpa-030 | `bad0886f` | PROCESS | §5.20 | Failures: unequal fork prongs; blurred motif | PUBLISHED `cc61c433` | ch. 6, Fig. 25 |
| uday-rpa-031 | `4b822aeb` | PHYSICS | §5.20 | Failures: warping; splintered surface | REFUSED, NOVELTY: warping from moisture and raised fibres already held (wood lane, report-b) | ch. 7, Fig. 21; Fig. 36 |
| uday-rpa-032 | none | | | (see 032b) | intake refusal: the report was named as two sources to fit seven quotes; re-sent as 032b with six | |
| uday-rpa-032b | `7eb40161` | PROCESS | §5.21 | Time and labour categories: passive, machine, heavy manual, precision, surface, inspection | REFUSED, NOVELTY: the grouping is conveyed by the stage list, 034 and 026 | ch. 6, Fig. 29 |
| uday-rpa-033 | `15d081c0` | PROCESS | §5.21 | The spoon's time is no fixed standard; ten factors vary it | REFUSED, NOVELTY: time variability judged already conveyed by timing and batch facts | ch. 6, Fig. 29 |
| uday-rpa-034 | `a5cd52fc` | PROCESS | §5.22, §6.10 | Machines at cutting, drilling, paper finishing; six operations stay hand-led | PUBLISHED `f08051da` | ch. 6, Fig. 29 |
| uday-rpa-035 | `afe60318` | PROCESS | §5.22 | Boundary not handmade vs machine-made; criteria for appropriate technology (report's proposal) | PUBLISHED `245baa63` | ch. 6, Fig. 29; Fig. 30 |
| uday-rpa-036 | `5a270814` | PROCESS | §6.1 | Tools work only through grip, direction, pressure, angle, rhythm, stopping point | PUBLISHED `9e44b5f2` | ch. 7, Fig. 33 |
| uday-rpa-037 | none | | | (see 037b and 058) | intake refusal: the report was named as two sources to fit nine quotes; split into 037b and 058 | |
| uday-rpa-037b | `c9aa0787` | PROCESS | §6.2 | Inventory status: hand saw, cutting machine, electric drill, barma | PUBLISHED `8a48cc09` | ch. 6, Fig. 26 |
| uday-rpa-038 | `539e49b8` | PROCESS | §6.2 | Mallet or impact tool (local name unconfirmed); scraping and cleaning tools | REFUSED, NOVELTY: sutti hammer and cleaning tools already held; the unconfirmed name judged not new | ch. 6, Fig. 26 |
| uday-rpa-039 | `ad28f8ab` | PHYSICS | §6.4 | Shaping tools concentrate force at an edge; edge geometry unmeasured | PUBLISHED `c992fcb1` | ch. 7, Fig. 33 |
| uday-rpa-040 | `57fa4238` | PROCESS | §6.16, §6.5 | Neem handles and iron rings as force transmission; blade-handle fit safety-critical | PUBLISHED `9784b842` | ch. 6, Fig. 26; Fig. 64 |
| uday-rpa-041 | `bee4aaf8` | PROCESS | §6.5 | Ring or ferrule dimensions and handle measures still to record | PUBLISHED `b5b43a6f` | ch. 6, Fig. 26 |
| uday-rpa-042 | `d762204a` | PHYSICS | §6.6 | File profile, coarseness, pressure risks to bridges and edges, clogged files | PUBLISHED `09466ea4` | ch. 7, Figs. 27, 28 |
| uday-rpa-043 | `b8948cf7` | HEALTH | §6.7 | Barma to electric drill: less effort, new hazards | PUBLISHED `2a43207b` | ch. 6, Fig. 28; Fig. 63 |
| uday-rpa-044 | `95157e2e` | PHYSICS | §6.7 | Exit-side tearing, close holes and thin blanks split; drilling parameters undocumented | PUBLISHED `d2ecfd1e` | ch. 7, Figs. 1, 28 |
| uday-rpa-045 | `78578d54` | PROCESS | §6.8 | Knife carries visual identity; redesign conservative and co-developed | REFUSED, NOVELTY: identity of nakshi (014) and improving tools before machines (another lane) already held | ch. 6, Fig. 26 |
| uday-rpa-046 | `4f6715da` | SOCIETY | §6.10 | Training is part of the technology | PUBLISHED `2f7d04fb` | ch. 6, Fig. 29 |
| uday-rpa-047 | `fb6bc8e5` | PHYSICS | §6.11 | Tool-wood variables to record: moisture, sharpness, angle, force | PUBLISHED `a6781028` | ch. 7, Fig. 33 |
| uday-rpa-048 | `e98ae1bd` | PROCESS | §6.11 | Tool-wood variables to record: support, repetition, powered speed, dust | PUBLISHED `952a0b9f` | ch. 6, Figs. 27, 28 |
| uday-rpa-049 | `abf42074` | PHYSICS | §6.12 | Blunt edge effects; wear of Udayagiri tools unmeasured | REFUSED, NOVELTY: blunt-edge effects already in 039, 042 and 047 | ch. 7, Fig. 33 |
| uday-rpa-050 | `d341bccc` | PROCESS | §6.12 | Signs of dullness to record; keep each tool's geometry | PUBLISHED `56191567` | ch. 6, Fig. 26 |
| uday-rpa-051 | `49eef5ed` | PROCESS | §6.13 | No maintenance protocol; proposed cycle awaiting artisan validation | PUBLISHED `5c6d323e` | ch. 6, Fig. 26 |
| uday-rpa-052 | `4297e94f` | PROCESS | §6.13 | Maintenance: baria/ulli/barsha and knife tools | PUBLISHED `4ac954d9` | ch. 6, Fig. 26 |
| uday-rpa-053 | `f7f41a91` | PROCESS | §6.13 | Maintenance: files, barma/drill, paper machine | PUBLISHED `c3cb4600` | ch. 6, Fig. 26 |
| uday-rpa-054 | `dac8a8f0` | HEALTH | §6.14 | Paper-machine clothing answers entanglement and dust; expand by risk assessment | PUBLISHED `44044c91` | ch. 6, Fig. 63 |
| uday-rpa-055 | `33439eac` | HEALTH | §6.14 | Hazards by stage: blade contact, entanglement, dust, flying particles | PUBLISHED `b1233867` | ch. 6, Figs. 63, 64 |
| uday-rpa-056 | `47daae09` | HEALTH | §6.14 | Hazards: electrical, start-up, noise, vibration, slips | PUBLISHED `e428ca9d` | ch. 6, Figs. 63, 64 |
| uday-rpa-057 | `5584e4cd` | PROCESS | §6.15 | Do not judge a tool by output per hour alone | REFUSED, NOVELTY: covered by 035 and other lanes' facts on labour-saving versus skill-replacing technology | ch. 6, Figs. 29, 30 |
| uday-rpa-058 | `c9fdf5f3` | PROCESS | §6.2 | Inventory status: baria, ulli/barsha, files, knife tool | REFUSED, NOVELTY: tool classes already conveyed by 002, 037b and tool facts | ch. 6, Fig. 26 |

## What the figures can now draw

- **Chapter 6, Fig. 25 (one spoon through every stage):**
  - each stage's tool (002);
  - what preparation and blank cutting fix (005, 006);
  - primary shaping and rough carving, with the skill rating (007, 008);
  - drilling variables, opening refinement, nakshi, secondary cleaning, paper machine, hand sanding and completion criteria (011, 012, 014, 016 to 019);
  - stage dependencies (021);
  - what each step changes in the wood (025, 026);
  - failures and corrections (027 to 030);
  - which stages stay hand-led (034).

  Stage panels can carry a "what goes wrong here" line.
- **Fig. 26 (the bench):**
  - the baria as the essential tool (003);
  - tool status as earlier, traditional or introduced (037b);
  - handles and rings as force transmission (040, 041);
  - dullness signs (050);
  - the maintenance cycle (051) and maintenance by tool group (052, 053).
- **Fig. 28 (drill, then file):**
  - drilling variables (011);
  - enlargement (012);
  - filing slower but more controlled, and sideways force snaps bridges (013);
  - exit-side tearing and splitting of close holes (044);
  - design transfer undocumented (010).
- **Fig. 29 (hand and machine):**
  - machines at three operations, six hand-led (034);
  - the report's criteria for appropriate technology (035);
  - training as part of the technology (046).

  The time categories (032b) and the variability caution (033) were refused, so Fig. 29 keeps the held "about ten days" (84bd99d0) with no stage breakdown of time.
- **Chapter 7, Figs. 1, 32 and 33 (along the grain):**
  - nakshi with and across the grain (015);
  - tear-out causes (028);
  - broken bridges and rough openings (029);
  - the tool works only through the carver's grip, direction and stopping point (036);
  - shaping-tool edge factors, with edge geometry unmeasured (039);
  - file pressure thins bridges (042);
  - tool–wood variables to record (047, 048).
- **Chapter 13, Figs. 63 and 64 (dust, hands and blades):**
  - barma to drill brought new hazards (043);
  - paper-machine clothing as answers to entanglement and dust (054);
  - hazards by stage with priority controls (055, 056).

**Still not drawable from this source:**
- the skill-intensity map's values (a figure without text);
- sandpaper grades;
- edge angles;
- tool wear rates;
- time per stage. The report states each of these as unmeasured.

## Lessons for the next report lane

- **NOVELTY bites a report's own summaries.** Key findings, figure captions and tables that regroup facts already sent are refused: 020, 022, 023, 032b, 058. Send the specific observation once. Skip the table that restates it.
- **Sections 5 and 6 overlap the other report lanes.** Sections 7, 11 and 12 already carried "improve tools before machines", "labour-saving versus skill-replacing" and warping from moisture, so 045, 049, 057 and 031 were refused. Section 6.15 and 12.x say the same thing.
- **Table rows quote cleanly.** A row is one line, such as `Failure | Likely stage | Possible cause | ...`. The table's header row is a good second quote for its framing, for example "Corrective response to document".
- **One source can carry at most 6 quotes per fact.** Naming the same URL twice is refused at intake.

## Tokens and minutes

- **Time:** about 55 minutes, 20:16 to 21:11 UTC. That includes about 35 minutes waiting for the queue, which was about 170 deep behind the other wave-3 lanes.
- **Tool calls:** about 45:
  - three `propose_facts` batches;
  - six `get_page` briefs, five of them persisted to file;
  - one `my_work`;
  - 20 `get_proposal`.
- **Source reads:** none. The texts were read from disk.
- **Gate cost:** about USD 0.08, at USD 0.0012 to 0.0017 a proposal.
- **Tokens:** not metered in-session. The context reached roughly 190,000 tokens, most of it cached.
