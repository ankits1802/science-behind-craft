# Research lanes: the brief every lane follows

Agra Marble Inlay (`Agra-Marble-Inlay`). The research phase runs as four lanes at once, split by field so no two lanes propose the same facts. Each lane owns the gaps named for it in `research-gaps.md` (beside this file) and the shortlisted sources in that file's section 8 that serve its gaps.

## Method

1. Load the skill `kalavigyan-craft-pages` and read only its research references: sources and licences, quotes and locators, the sixteen fields, and how `propose_facts`, `get_proposal`, `propose_source` and `propose_structure` work. Never use `propose_page`, `edit_draft` or `compose_component`.
2. Read `.claude/craft-memory/ground-rules.md` and `.claude/craft-memory/lessons.md`. Lessons 3 and 4 bind every fact:
   - **File each fact under the field a reader looks in.** Community and livelihood go under SOCIETY, a GI's protection under POLICY, a plant's name and parts under BOTANY, and what the craft takes from or leaves in its land under ECOLOGY.
   - **A fact says nothing beyond its quote.** No added date, cause, number or place. A source about a plant or a mineral that never names Sanganeri printing gives a fact about the plant or the mineral, and the page draws the link only where a craft source states it.
3. For each gap:
   - Search with `search_sources` (and `lookup` for compounds, places and taxa).
   - Read with `read_source`, checking every quote against the text.
   - Propose the facts with `propose_facts` under the craft `Agra-Marble-Inlay`, each with its verbatim quote and locator, then poll `get_proposal` until it is DONE.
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
- Log every proposal's idempotency key (`agr-<lane>-NNN`) and id as you send it. A settle pass run by the lead reads every outcome once the queue drains and re-sends the fixable refusals.

## Targets

Depth is the point. The page must beat Sanganeri Hand Block Printing, the best page live: about 650 cited English sentences from 97 sources of its own, classed by work (36 A, 48 B, 13 C). Prefer grade A and B works: peer-reviewed articles, statutes, court judgments and standards; government and survey records (GSI, IBM, CPCB, ASI, the Supreme Court, the GI Registry); museum records; scholarly books. Never cite Wikipedia or another encyclopaedia for a fact a stronger source states.

The storyboard lane sets each research lane's gaps and targets in `research-gaps.md` and writes them here, in a table:

| Lane | Gaps in `research-gaps.md` | New accepted facts | New distinct sources |
|---|---|---|---|
| **science** (hardness, light, abrasives, adhesive, calcite and stone chemistry) | G01 to G11, G13 to G15, G17, G19 to G23, G70 | 145 | 30, of them 20 or more A |
| **place** (Makrana, Agra, climate, air and the courts) | G12, G16, G18, G25, G29, G31 to G40, G43, G57, G62 to G64, G66; datasets D3 and D4 | 140 | 30, of them 12 or more A |
| **people and market** (history, workforce, economics, health, the GI) | G24, G28, G41, G42, G44 to G51, G53 to G56, G58 to G61, G65, G68, G69, G71 | 150 | 35, of them 12 or more A |
| **repairs** (facts held without quotes, misfiled, duplicated or resting on an encyclopaedia or the general web; and the held sources read whole) | R1 to R10, G26, G27, G30, G52, G73 | 105: about 45 re-sourced and about 60 from the held sources read whole (R10). Refilings and retractions are done, not counted | 8 (Koch, the ASI's monument pages, D'source and the strongest replacements) |
| **All** | 73 gaps and 10 repairs | **540**, to about 695 published facts (Sanganeri: 679) | **103**, to 110 or more own works, 45 or more A, at most 10 C (Sanganeri: 97) |

How the lanes stay apart:
- **By gap.** Each gap belongs to one lane. A lane that meets a fact for another lane's gap names it in its notes, by gap number, and does not propose it.
- **By source.** The sources KalaVigyan already holds for this page belong to the repairs lane (R10). The other three lanes propose from new sources only. A source two lanes both need (D'source, Koch, the GI registry) is read by each for its own gaps' facts only.
- **By key.** `agr-science-NNN`, `agr-place-NNN`, `agr-people-NNN`, `agr-repairs-NNN`.

**Two waves are needed.** At 80 proposals per lane, one wave sends at most 320 proposals, about 250 accepted, and leaves the page near 400 facts, short of Sanganeri's 679. The targets assume a second wave of up to 80 per lane after the lead's settle pass, on the gaps the first left. This needs the lead's approval. Within each wave, a lane sends its signature gaps first: science G01 to G04 (Fig. 1's ladder), place G16 and G62 (the air chapter), people and market G59 and G53 (the market and people chapters, weakest today), repairs R4 and R5 (the encyclopaedia and web-only facts).

Stop at about 150 turns, or earlier when the lane's gaps are exhausted. Write your file as you go.
