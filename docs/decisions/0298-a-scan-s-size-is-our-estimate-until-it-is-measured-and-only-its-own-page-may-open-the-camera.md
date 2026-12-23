# 0298. A scan's size is our estimate until it is measured, and only its own page may open the camera view

`/scans` shows the workshop's 3D scans side by side to one scale, and `/scans/<piece>` lets a phone set
the piece down in the visitor's room. The scans carry no measured size, so each size is estimated from
listed comparables and is called an estimate wherever it is shown.

Date: 2026-12-23. Status: accepted (the owner, 2026-12-22: "Implement all of 8 of these", and the sizes
left to us).

| For | Read |
|---|---|
| Sizes, ranges and comparables | `frontend/lib/scansSizes.ts`, `frontend/lib/scansComparables.ts` |
| The pages | `frontend/app/(reading)/scans/` |
| The page policy it narrows | [decision 0291](0291-the-mcp-and-judge-prompts-carry-their-own-guards-and-the-page-policy-limits-scripts-and-objects.md) |
| Every decision, by group | [README.md](README.md) |

## Context

A phone needs a real size to set a piece on a table. Nobody measured the pieces when they were scanned.

## Decision

1. A size comes from named comparables we opened and read. Its range stands beside it on the page. A
   piece with no fitting comparable has no size and no camera button.
2. A comparable is for size only. Where the workshop has not named a piece's craft, the page says so.
3. A piece lies, stands or hangs as it was made, in the line-up, in the viewer and on the table.
4. A scan that keeps only the shape says that its colour is not the piece's.
5. `/scans/<piece>` alone grants `xr-spatial-tracking`. `camera` stays refused everywhere: the page never
   receives camera pictures.
6. The iPhone files are written ahead of time by the Scan posters workflow and checked against the
   recorded sizes.
7. "Put it on your table" is a primary button on a reading route, because it is the page's one action.

## What follows

- A measured size replaces its estimate in one file, and the iPhone file is written again.
- Links into and out of a scan's page load a new document, since the permission belongs to the document.
