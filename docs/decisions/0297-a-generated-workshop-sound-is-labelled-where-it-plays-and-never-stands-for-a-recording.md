# 0297. A generated workshop sound is labelled wherever it appears and never stands for a recording

`/sounds` may play sounds made by a generator where the Centre holds no clean recording. Every one
carries the words "Generated sound, not a recording of this workshop" on its card and in the bar that
plays it. A recording and a generated sound look different: filled and hollow waves, a square and a
dashed pin on the map.

Date: 2026-12-23. Status: accepted (the owner, 2026-12-22: "Use 11 labs in order to generate the
workshop sound recordings").

| For | Read |
|---|---|
| The page and its clips | `frontend/app/(reading)/sounds/`, `frontend/public/sounds/` |
| Makers' voices | [decision 0084](0084-field-voices-v2.md) |
| Every decision, by group | [README.md](README.md) |

## Context

The workshop films carry speech over most of the work. One second of clean sound was found. The
owner asked for the rest to be generated.

## Decision

1. A generated sound is made only for a step and a tool that a cited fact describes, and the card
   shows that fact.
2. The label stays with the sound wherever it is reused: a craft page, the exhibit, a download.
3. A generated sound is no evidence. No fact, answer or figure cites one.
4. At most 30 clips are kept. A real recording of the same step replaces its generated one.
5. Nothing plays until the reader presses it.

## What follows

- A craft page that uses one repeats the label in its caption.
- A maker's voice is never generated.
