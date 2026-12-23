# Mahabalipuram Stone Sculpture (Tamil Nadu): the storyboard brief

You design this page. You do not build it. Work in `C:/dev/IIT/kv-mss` on branch `craft/Mahabalipuram-Stone-Sculpture`, and write only in `.claude/craft-memory/crafts/Mahabalipuram-Stone-Sculpture/`. Work alone: no subagents and no forks.

## Read first

1. `.claude/skills/kalavigyan-craft-monograph/SKILL.md`, `.claude/craft-memory/ground-rules.md`, `.claude/craft-memory/lessons.md`, and `people-rule.md` beside this file, which overrides them on people.
2. The storyboards of Agra Marble Inlay and Bamboo Root Carving, for their depth and form, and Konark's `research-gaps.md`, `research-brief.md` and `pictures` handling for how lanes were split. Take the thinking, never the design.
3. The chapter counts: `node .claude/craft-memory/tools/chapter-counts.mjs Agra-Marble-Inlay`, and the same for Bamboo-Root-Carving.
4. What is held: `get_page` for `Mahabalipuram-Stone-Sculpture` with parts ["brief"], following its cursor to the end, then `get_facts` for the central facts, and `list_field_photos`.

## The starting angle

Konark Stone Carving is already live and explains soft stone, dust and pointing. This page must tell what only granite and this town can tell, and link Konark for the rest; it must not read as a second Konark.

## Write

- **`storyboard.md`**: everything the skill's Storyboard step lists: the story; the chapters paired with Ajrakh's, Agra's and Bamboo's; every figure with its one fact, fact ids or gap, form, what the reader does, its layout at 360, at 1440 and on paper, and its fallback if research fails; the homes; the targets by chapter; the labelled photographs; the fixed figure ids; and the ideas no earlier page had. Few, strong, bespoke figures beat many ordinary ones. Label real photographs, never traced objects.
- **`research-gaps.md`**: every gap with its chapter, home figure, field, lane and likely sources, split into three research lanes that share no source and no fact, each with its proposal key prefix (`mss-a-`, `mss-b-`, `mss-c-`) and its target of facts and works.
- **`research-brief.md`**: the rules those lanes follow, adapted from Konark's to this craft.
- **`pictures.md`**: the picture slots, each with real candidates: page address, author, licence, pixel size and what it shows. Open each candidate's own page to confirm its licence and that it shows this craft. Download nothing yet.

## Limits

- Propose no facts in this phase; the research lanes do that. A fact id you cite must be one you read. Mark any claim you know but have not sourced as a gap, never as a fact.
- WebSearch: at most 30 calls, since 200 are shared by the whole session. KalaVigyan source reads: at most 40; 480 an hour are shared.
- No local tests, builds, dev servers or browsers.
- Commit as you finish each file, with a plain message and no trailers of any kind, and push with `bash C:/dev/IIT/science-behind-craft/.lead/tools/push.sh deploy craft/Mahabalipuram-Stone-Sculpture`. Open no pull request.
- Finish by adding your row to the Runs table in `state.md` and setting the phase to `RESEARCH`.

Return at most 300 words: the story in three sentences, the chapter and figure counts, the signature figure, the three strongest new ideas, the biggest research risks, and anything only the owner can supply.

Kin flags for the later stitch: `--with Konark-Stone-Carving --with Agra-Marble-Inlay`.
