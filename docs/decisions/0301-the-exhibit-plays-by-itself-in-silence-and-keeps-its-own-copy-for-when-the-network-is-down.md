# 0301. The exhibit plays by itself in silence, and keeps its own copy for when the network is down

`/exhibit` turns KalaVigyan into a screen for a museum, a school or a workshop hall. It plays the
site's own scenes in a round, each statement cited, with a code that opens the craft's page.

Date: 2026-12-23. Status: accepted (the lead, under the owner's word of 2026-12-22: "Go with your
recommendations for everything").

| For | Read |
|---|---|
| The scenes and their order | `frontend/lib/exhibit.ts` |
| The offline copy | `frontend/public/exhibit-sw.js` |
| Its films | `frontend/public/exhibit/film/` |
| Every decision, by group | [README.md](README.md) |

## Context

A public screen runs for days with nobody beside it, often on a poor network. A browser's error page
or a dimmed screen ends the show. The home page's films carry that page's own text panel.

## Decision

1. The player has no site navigation and no sound, and is kept out of search.
2. A service worker keeps what the screen has shown. It serves only the player pages,
   `/exhibit/<slug>` (scope `/exhibit/`), asks the network first, and retires itself when
   `EXHIBIT_OFFLINE` is `off` at a deploy.
3. The exhibit has its own cuts of the films, landscape and portrait, 30 MB in all at most.
4. Words are never cut off or shrunk below the size that reads at two metres.

## What follows

- A craft whose film joins the home page needs its exhibit cuts in the same change; a unit spec holds
  that.
- A screen needs one full round online before it can play without the network.
- A worker outside `/exhibit/` would be a new decision.
