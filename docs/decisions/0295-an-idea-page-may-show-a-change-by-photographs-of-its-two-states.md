# 0295. A page about one idea across crafts may show the change with photographs of its two states, and says when they are not one object

On `/science/[idea]` the opening shows a change as pictures the reader moves between. A state is a
photograph where one shows it, and a drawing from the cited facts where none does. Craft figures
keep the older rule: in a player or a stepper a photograph is a plate beside the figure, never a state.

Date: 2026-12-23. Status: accepted (the lead, on the owner's go-ahead of 2026-12-23: "Go with your
recommendations for everything"). It narrows the line on photographs in the skill
`kalavigyan-interactives`.

| For | Read |
|---|---|
| The rule it narrows | the skill `kalavigyan-interactives`, Drawing |
| The pages | `frontend/app/(reading)/science/`, `frontend/lib/science.ts` |
| Every decision, by group | [README.md](README.md) |

## Context

The first build of the pages opened on chips and tables, and a reader was told that a colour
changes without seeing it. Drawings of cloth and pots were weaker than the field photographs of the
same steps. The older rule guards against a real fault: two photographs of different things, placed
as before and after, claim something nobody recorded.

## Decision

1. A state on an idea page may be a photograph with its credit.
2. Where the two photographs show different objects, the caption says so in plain words ("Two
   different stones"). Where the record does not say whether they are one object, the caption makes
   no claim that they are.
3. A colour laid over a photograph is named in the caption, and only where a cited fact states it.
4. Nothing is drawn between two stated states: the reader moves from one to the other.

## What follows

- A new idea needs a cited fact for each state it shows, whatever pictures exist.
- An idea with neither photographs nor a mechanism worth drawing stays off the index.
