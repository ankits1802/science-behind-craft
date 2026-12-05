# Research lanes: the brief every lane follows

Udayagiri Wooden Cutlery (`Udayagiri-Wooden-Cutlery`). The research phase runs as four lanes at once, split by field so no two lanes propose the same facts. Each lane owns the gaps named for it in `research-gaps.md` (beside this file) and the shortlisted sources in that file's section 8 that serve its gaps.

## Method

1. Load the skill `kalavigyan-craft-pages` and read only its research references: sources and licences, quotes and locators, the sixteen fields, and how `propose_facts`, `get_proposal`, `propose_source` and `propose_structure` work. Never use `propose_page`, `edit_draft` or `compose_component`.
2. Read `.claude/craft-memory/ground-rules.md` and `.claude/craft-memory/lessons.md`. Lessons 3 and 4 bind every fact:
   - **File each fact under the field a reader looks in.** Community and livelihood go under SOCIETY, a GI's protection under POLICY, a plant's name and parts under BOTANY, and what the craft takes from or leaves in its land under ECOLOGY.
   - **A fact says nothing beyond its quote.** No added date, cause, number or place. A source about a plant or a mineral that never names Sanganeri printing gives a fact about the plant or the mineral, and the page draws the link only where a craft source states it.
3. For each gap:
   - Search with `search_sources` (and `lookup` for compounds, places and taxa).
   - Read with `read_source`, checking every quote against the text.
   - Propose the facts with `propose_facts` under the craft `Udayagiri-Wooden-Cutlery`, each with its verbatim quote and locator, then poll `get_proposal` until it is DONE.
   - Record what was accepted, refused and why. Re-propose a refused fact once, fixed, if the refusal shows how; otherwise log it.
   - Search before proposing: a fact the page already holds is refused as a duplicate.
4. A source only reachable on the open web goes in through `propose_source` or the source's URL in `propose_facts`, as the skill says. Never type a quote you have not read in the source's text.
5. If facts are held for a person's review, record their ids and carry on. Never press a confirm link.

## Output

Write one file, `research-<lane>.md`, beside this brief. Do not run git; the lead commits. It holds:
- every source used (its KalaVigyan source id, title, year, grade and licence);
- every fact proposed (its id, field, one line, and accepted, held or refused with the reason), grouped by gap;
- for each figure the lane's gaps serve (the storyboard's figure numbers): what the figure can now draw, and what it still cannot, plainly;
- gaps not filled, with what was searched;
- the tokens and minutes used.

## Sending proposals (lesson 10)

- Send proposals in batches of at most 20. After a batch, carry on reading; check its outcomes once, later, with a single `my_work` call, which lists the latest outcomes. Never poll `get_proposal` in a loop and never wait on the queue: the gates check about four a minute for every lane together.
- At most 80 proposals per lane in all. Depth comes from good facts, not many.
- Log every proposal's idempotency key (`uday-<lane>-NNN`) and id as you send it. A settle pass run by the lead reads every outcome once the queue drains and re-sends the fixable refusals.

## Targets

Depth is the point. The page must beat Agra Marble Inlay, the best page live: about 640 cited English sentences from 98 sources of its own, classed by work (34 A, 43 B, 21 C), and Sanganeri's 97 (36 A, 48 B, 13 C). This craft starts from nothing: no published fact and no field photograph. Prefer grade A and B works: peer-reviewed articles (wood science, ethnobotany, craft studies), statutes and the GI record, government and survey records (the GI Registry, DC Handicrafts, the Census, the Forest Survey of India, state forest departments, the Andhra Pradesh government), museum records, scholarly books and theses. Never cite Wikipedia or another encyclopaedia for a fact a stronger source states.

The storyboard lane sets each research lane's gaps and targets in `research-gaps.md` and writes them here, in a table:

| Lane | Gaps in `research-gaps.md` | New accepted facts | New distinct sources |
|---|---|---|---|
| **wood science** (the trees' identities, density, anatomy, hardness, water, shrinkage, equilibrium moisture, anisotropy, splitting, surfaces, finishes, food safety) | G01 to G04, G09 to G31, G33, G35, G35b, G36 to G38 | 200 | 38, of them 25 or more A |
| **place and forest** (the district and its 2022 boundary, the rock, climate facts and humidity, the Velikonda hills and the sanctuary, forest types and cover, the wood bank, timber law, the fort and its gazetteers) | G39 to G54; datasets D1 to D6 | 140 | 26, of them 10 or more A |
| **people, market and the GI** (the inscriptions and the dargah, the lineage, authorised users, the GI file and its examination, museum spoons, channels, exports and earnings, the producers list, wood dust and hands, dating the craft, kin woods, ODOP, APHDC, the cluster, the plastic ban, SHGs, the census) | G55 to G61, G65 to G79 | 170 | 28, of them 8 or more A |
| **making and design** (the GI journal's own text first, about 45 facts; blocks and prices; press facts re-sourced; the NIFT study; how a blank is laid in the grain; drill and file marks; the patterns and their meanings; sizes and prices of the pieces; design-school documentation; words and scripts; the GI plates' licences; the field kit and picture licences) | G05 to G08, G32, G34, G62 to G64, G80 to G88; repairs R1 to R3 | 130 | 18 |
| **All** | 88 gaps and 3 repairs; no gap is in two lanes | **640**, to about 700 with the storyboard lane's 60 proposals (Agra: about 690 facts, 640 English sentences) | **110**, to about 123 own works, 40 or more A, at most 15 C (Agra: 98 to 101, 34 A) |

**These targets need more than one wave.** The cap above is 80 proposals per lane. At the acceptance Agra's lanes saw, one wave of four lanes gives about 270 accepted facts and two waves about 540, short of 640. The targets assume two waves per lane plus a third for the wood-science and people lanes, or a cap raised to 100 per wave: **the lead's approval is needed**, as it was for Agra. Without it the page cannot beat Agra on research. The account's source budget (lesson 35: 480 reads an hour) also binds four lanes at once: about 120 reads a lane an hour.

**Where each lane starts.**
- Wood science: G01 to G04 with a readable copy of Gamble (S4), then G10, G20, G21, G30 and G31, which Fig. 1 and chapter 5 wait on.
- Place and forest: G49, the district's 2022 boundary. The rename to Sri Potti Sriramulu Nellore was on 4 June 2008, by the district's own site (proposal `uday-sb-047`), not in 2022. Then G45 to G47.
- People, market and the GI: G60, G61 and G67 from the registry's documents (`research-gaps.md` section 2 gives the download form), then G57 and G75.
- Making and design: G05, the GI journal's own text (S1), with repair R2 for sentences that restate a proposed fact.

Stop at about 150 turns, or earlier when the lane's gaps are exhausted. Write your file as you go.

## Staging (retired 2026-12-04, about 17:10 UTC)

The site's embedding service is restored and facts publish again. Propose facts with `propose_facts` as the method says. Any `staged-*.jsonl` file still holding lines is sent by its lane or by the lead.
