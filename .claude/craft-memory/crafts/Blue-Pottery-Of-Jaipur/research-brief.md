# Research lanes: the brief every lane follows

Blue Pottery of Jaipur (`Blue-Pottery-Of-Jaipur`). The research phase runs as five lanes at once, split by field so no two lanes propose the same facts. Each lane owns the gaps named for it in `research-gaps.md` (beside this file) and the shortlisted sources in that file's section 8 that serve its gaps.

## Method

1. Load the skill `kalavigyan-craft-pages` and read only its research references: sources and licences, quotes and locators, the sixteen fields, and how `propose_facts`, `get_proposal`, `propose_source` and `propose_structure` work. Never use `propose_page`, `edit_draft` or `compose_component`.
2. Read `.claude/craft-memory/ground-rules.md` and `.claude/craft-memory/lessons.md`. Lessons 3 and 4 bind every fact:
   - **File each fact under the field a reader looks in.** Community and livelihood go under SOCIETY, a GI's protection under POLICY, a plant's name and parts under BOTANY, and what the craft takes from or leaves in its land under ECOLOGY.
   - **A fact says nothing beyond its quote.** No added date, cause, number or place. A source about a plant or a mineral that never names blue pottery gives a fact about the plant or the mineral, and the page draws the link only where a craft source states it.
3. For each gap:
   - Search with `search_sources` (and `lookup` for compounds, places and taxa).
   - Read with `read_source`, checking every quote against the text.
   - Propose the facts with `propose_facts` under the craft `Blue-Pottery-Of-Jaipur`, each with its verbatim quote and locator, then poll `get_proposal` until it is DONE.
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

## Targets

Depth is the point: Ajrakh holds 68 sources and 348 citations, and this page must beat it. Each lane has its own target below. A lane that falls short says so plainly, with what was tried.

| Lane | Gaps | New accepted facts | New distinct sources |
|---|---|---|---|
| land | G01 to G13 (ECOLOGY and BOTANY) | 40 or more | 12 or more |
| repairs | G14 to G20, and G44 | every repair, plus 20 or more SOCIETY and POLICY facts | 4 or more |
| matter | G21 to G35 and G64 | 45 or more | 12 or more |
| place-history | G08, G36 to G43, G45 to G48 | 35 or more | 10 or more |
| people | G49 to G57 | 30 or more | 8 or more |

Stop at about 150 turns, or earlier when the lane's gaps are exhausted. Write the file as you go, so a cut run keeps what was done.
