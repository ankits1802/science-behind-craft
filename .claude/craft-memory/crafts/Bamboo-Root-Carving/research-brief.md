# Research lanes: the brief every lane follows

Bamboo Root Carving of Tripura (`Bamboo-Root-Carving`). The research phase runs as four lanes at once, split by field so no two lanes propose the same facts. Each lane owns the gaps named for it in `research-gaps.md` (beside this file) and the shortlisted sources in that file's section 8 that serve its gaps.

## Method

1. Load the skill `kalavigyan-craft-pages` and read only its research references: sources and licences, quotes and locators, the sixteen fields, and how `propose_facts`, `get_proposal`, `propose_source` and `propose_structure` work. Never use `propose_page`, `edit_draft` or `compose_component`.
2. Read `.claude/craft-memory/ground-rules.md` and `.claude/craft-memory/lessons.md`. Lessons 3 and 4 bind every fact:
   - **File each fact under the field a reader looks in.** Community and livelihood go under SOCIETY, a GI's protection under POLICY, a plant's name and parts under BOTANY, and what the craft takes from or leaves in its land under ECOLOGY.
   - **A fact says nothing beyond its quote.** No added date, cause, number or place. A source about a plant or a mineral that never names this craft gives a fact about the plant or the mineral, and the page draws the link only where a craft source states it.
3. For each gap:
   - Search with `search_sources` (and `lookup` for compounds, places and taxa).
   - Read with `read_source`, checking every quote against the text.
   - Propose the facts with `propose_facts` under the craft `Bamboo-Root-Carving`, each with its verbatim quote and locator, then poll `get_proposal` until it is DONE.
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

- Send proposals in batches of at most 20. After a batch, carry on reading; check its outcomes once, later, with `get_proposal` on a few keys (`my_work` lists only the latest 20). Never poll `get_proposal` in a loop and never wait on the queue: the gates check about four a minute for every lane together.
- At most 80 proposals per lane in all. Depth comes from good facts, not many.
- Log every proposal's idempotency key (`brc-<lane>-NNN`) and id as you send it. A settle pass run by the lead reads every outcome once the queue drains and re-sends the fixable refusals.

## The Centre's own documents come first

`supplied-sources.md`, beside this file, lists the Centre's seven supplied documents: six artisan interviews from its 2026 workshop, and its toolkit documentation. Their texts are on this machine in `C:/dev/IIT/tdl/text/NNN.body.txt`. Read them there: that costs no source reads. Quote verbatim from them. They are the craft's own voice, and the gate holds facts from them as about this craft by construction (lesson 46).

## What the gate holds (lessons 41 and 46)

- **About this craft.** The gate refuses general science, a general formula or a general law as "too general to teach a reader anything about this craft". Aim at sources that name the craft, its bamboos (barak, *Bambusa balcooa*, and any other the artisans name), Tripura, or Agartala.
- **A plant's science is the craft's when it is the craft's plant.** A paper on *Bambusa balcooa*'s rhizome anatomy, density, starch or borers names the craft's own material.
- **Before telling anyone a fact is not held,** search `citations.json` and `get_page`'s brief.

## Targets

The bar is Udayagiri Wooden Cutlery, the best page live: 656 cited sentences, 120 sources (101 of its own), 83 figures, live 2026-12-05. This page starts from no facts at all, as Udayagiri's did.
- **Research:** about 600 facts in waves, and 100 or more sources of its own, a third of them grade A.
- **Batches and caps:** each lane sends at most 100 proposals a wave, in batches of 20.
- **The account reads at most 480 sources an hour,** shared between all lanes (lesson 35).
