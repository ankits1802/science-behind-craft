# 0299. Explore has a door only to what exists, and built craft pages get their links as they are served

`/explore` is the way into the features that cross crafts. A door is one entry in one list and is drawn
only when its route is in the build. A craft's page links the features that serve it; for a page built
by hand, the site adds those links when it builds, and the built file is never edited.

Date: 2026-12-23. Status: accepted (the lead, under the owner's word of 2026-12-22: "Go with your
recommendations for everything").

| For | Read |
|---|---|
| The doors | `frontend/app/(reading)/explore/` |
| A craft's links | `frontend/lib/craftWays.ts` |
| How a built page is served | [decision 0257](0257-a-craft-s-built-page-serves-itself-reviews-itself-and-merges-itself.md) |
| Every decision, by group | [README.md](README.md) |

## Context

The built craft pages are static files behind a rewrite, so nothing the app draws reaches them. Their
only shared script is also inlined in the approved Ajrakh page.

## Decision

1. One door leads each day, chosen on the server by the date in India.
2. The built pages are prerendered at build time from their own files, with "More ways into this craft"
   added before the footer. A craft that no feature serves is served byte for byte as built.
3. The generated page and the built page draw the links from one list.
4. Kutch Ajrakh's approved file is not touched.

## What follows

- A new craft page needs no work to get its links. A page without the kit's footer fails the build.
- A review's page digest is still taken from the built file, not from what is served.
