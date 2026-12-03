# Research lanes: the brief every lane follows

Sanganeri Hand Block Printing (`Sanganeri-Hand-Block-Printing`). The research phase runs as five lanes at once, split by field so no two lanes propose the same facts. Each lane owns the gaps named for it in `research-gaps.md` (beside this file) and the shortlisted sources in that file's section 8 that serve its gaps.

## Method

1. Load the skill `kalavigyan-craft-pages` and read only its research references: sources and licences, quotes and locators, the sixteen fields, and how `propose_facts`, `get_proposal`, `propose_source` and `propose_structure` work. Never use `propose_page`, `edit_draft` or `compose_component`.
2. Read `.claude/craft-memory/ground-rules.md` and `.claude/craft-memory/lessons.md`. Lessons 3 and 4 bind every fact:
   - **File each fact under the field a reader looks in.** Community and livelihood go under SOCIETY, a GI's protection under POLICY, a plant's name and parts under BOTANY, and what the craft takes from or leaves in its land under ECOLOGY.
   - **A fact says nothing beyond its quote.** No added date, cause, number or place. A source about a plant or a mineral that never names Sanganeri printing gives a fact about the plant or the mineral, and the page draws the link only where a craft source states it.
3. For each gap:
   - Search with `search_sources` (and `lookup` for compounds, places and taxa).
   - Read with `read_source`, checking every quote against the text.
   - Propose the facts with `propose_facts` under the craft `Sanganeri-Hand-Block-Printing`, each with its verbatim quote and locator, then poll `get_proposal` until it is DONE.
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
- Log every proposal's idempotency key (`sng-<lane>-NNN`) and id as you send it. A settle pass run by the lead reads every outcome once the queue drains and re-sends the fixable refusals.

## Targets

Depth is the point. The page must beat Blue Pottery of Jaipur, the best page live, which holds 449 cited sentences from 83 sources classed by work (20 A, 46 B, 18 C). Prefer grade A and B works: peer-reviewed articles at their DOI, statutes, government records, museum records, scholarly books. A DOI is graded from its registry record (decision 0265), so cite a paper at `https://doi.org/<doi>` where the site's reader can open it.

| Lane | Gaps in `research-gaps.md` | New accepted facts | New distinct sources |
|---|---|---|---|
| repairs | A1 to A4 | every repair | 4 or more |
| process | PROCESS and PHYSICS, CHEMISTRY, MATERIALS and BOTANY (tapai's mechanism first) | 50 or more | 12 or more |
| place | GEOGRAPHY, GEOLOGY and CLIMATE; ECOLOGY, HEALTH and POLICY; C (datasets) | 35 or more | 10 or more |
| people | OVERVIEW and DESIGN; HISTORY, ECONOMICS and SOCIETY | 35 or more | 10 or more |

Stop at about 150 turns, or earlier when the lane's gaps are exhausted. Write your file as you go.
