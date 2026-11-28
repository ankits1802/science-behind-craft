# Craft memory

The shared memory of the custom craft-page builds. It lives in the repository so every machine and every contributor's Claude Code reads and writes the same memory. The procedure is the skill `.claude/skills/kalavigyan-craft-monograph/SKILL.md`.

| File | What it holds | Who changes it |
|---|---|---|
| `ground-rules.md` | The owner's rules for every page | The owner, or the lead with the owner's word |
| `lessons.md` | What past runs learned, as rules for the next craft | Any run, through a small pull request to `main` |
| `queue.md` | The order crafts are taken in | The owner or the lead |
| `crafts/<Slug>/state.md` | One craft's phase, progress, blockers and the usage of each run | The machine holding the craft's `craft/<Slug>` branch |
| `crafts/<Slug>/storyboard.md`, `research-gaps.md`, `research.md`, `review.md` | One craft's design, research and review | The same machine |
| `runner/` | The nightly runner script and its setup | The lead |

A craft's files are committed on its own `craft/<Slug>` branch and reach `main` by auto-merge when its own review passes and CI is green. The shared files (`ground-rules.md`, `lessons.md`, `queue.md`) change on `main`.
