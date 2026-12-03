# 0257. A craft's built page serves itself at its address, reviews itself against Kutch Ajrakh and merges itself

A craft page built by hand into `frontend/public/monographs/<slug-lowercase>/index.html` is served
at `/crafts/<Slug>` with no list to edit; `.claude/craft-memory/runner/review.mjs` renders it beside
Kutch Ajrakh and the best custom page live so far and writes its hard gates; and a `craft/<Slug>`
pull request that touches only its two folders, is green and whose `review.md` says PASS for exactly
the page it carries is merged by a workflow, which then builds the site. Nobody reviews or switches a
page live; anything else a craft branch touches never merges by itself.

Date: 2026-11-28. Status: accepted (the owner, 2026-11-28: "I want the AI itself to be able to review
it and get it to the level. I do not wish to become bottleneck."; the lead's lane brief
`craft-autopublish`). It amends [decision 0100](0100-ajrakh-monograph-served-as-built.md) (a built
page served as built, now for any craft by its folder rather than by a `CRAFT_MONOGRAPHS` entry) and
[decision 0106](0106-one-monograph-template-for-every-page.md) (one template for every page: a craft
with a built page is not drawn by it at its address). The procedure that builds the pages is the
`kalavigyan-craft-monograph` skill and `.claude/craft-memory/` (pull request #255). The contract is
`docs/contracts/monograph-renderer.md` (Addresses).

| For | Read |
|---|---|
| The approved Ajrakh page served as built, and how that ended | [decision 0100](0100-ajrakh-monograph-served-as-built.md) |
| The one React template every other page keeps | [decision 0106](0106-one-monograph-template-for-every-page.md) |
| Ajrakh as structured content, the page the template draws | [decision 0105](0105-ajrakh-page-as-structured-content.md) |
| What amended it | [decision 0270](0270-a-link-to-a-craft-s-built-page-loads-it-as-a-document-and-the-release-check-reads-it-as-built.md): a link in the app to a built page is a plain anchor, a document navigation, since the client router's fetch of the address answers 404 (item 3 and the second consequence) |
| Every decision, by group | [README.md](README.md) |

## Context

- **How a craft page was served.** `/crafts/<slug>` draws the craft's stored document with the
  React template (decision 0106), or the craft list's record without one. Kutch Ajrakh is drawn that
  way since its parity proof (2026-11-20); its approved file stays at
  `/monographs/kutch-ajrakh/index.html` as the parity reference, `noindex`, and no rewrite exists.
- **What changed.** The owner rejected the generated page (Sanganeri, 2026-11-28). Pages are now
  built by hand to the Ajrakh bar, one craft a night and by contributors in parallel, each in its
  own folder on its own `craft/<Slug>` branch. A shared list of served pages would be the one file
  every craft edits.
- **Next's rewrites and case.** Next matches a rewrite without regard to case under `next start`,
  but writes the rewrite's regex into the routes manifest without its case flag
  (`next/dist/lib/build-custom-route.js` keeps `compiled.source`), so a router that reads the
  manifest matches it case-sensitively. A folder is named in lower case; the craft's slug is not.
- **The repository, read with `gh api` on 2026-11-28.** `allow_auto_merge` is false. `main` has no
  branch protection (`branches/main`: `protected: false`, no required checks) and no rulesets
  (`rulesets` and `rules/branches/main` are empty). The lane's account has push, not admin. No
  commit statuses are posted on pull request commits. A web release is `Deploy web app` on a push to
  `main`, which calls the Vercel deploy hook. GitHub's own auto-merge therefore cannot be turned on
  without the owner's account, and on an unprotected `main` it would merge at once, before any check
  finishes.

## Decision

1. **Serving by convention.** `next.config.ts` lists `frontend/public/monographs/` when it loads
   (`builtMonographs`): every folder named like a lower-case slug that holds `index.html`, except
   `kit` and `kutch-ajrakh` (`NOT_BUILT_PAGES`). Each gets a `beforeFiles` rewrite from
   `/crafts/:slug(<the folder, every letter as [xX]>)` to `/monographs/<folder>/index.html`, so the
   craft's address in any case reaches it under either kind of router, and nothing else does: not
   another craft, not `/crafts/<Slug>/v<N>`, a language, `/monographs` or a category. The page's own
   files keep their absolute paths under `/monographs/<folder>/`.
2. **Kutch Ajrakh is unchanged.** Its folder is the parity reference, so it gets no rewrite and its
   address keeps drawing its stored document. Every craft without a built page keeps its document or
   its record. Editions and languages stay the stored document's versions and translations.
3. **Who else knows.** The folder list reaches the client as `NEXT_PUBLIC_BUILT_MONOGRAPHS`, and
   `isMonograph` (`lib/atlasCollection.ts`) is true for a craft with curated coverage or a built
   page, so the atlas's Monograph badge, its shelves, the hub's count, the map's marks and the
   landing's documents count it. The landing's field counts read only crafts with curated coverage
   (`hasCuratedCoverage`), since `/crafts/coverage` holds no other. `/monographs/:path*` stays
   `noindex`; the craft's address is indexed. The site has no sitemap.
4. **The self-review.** `node .claude/craft-memory/runner/review.mjs <Slug>` serves
   `frontend/public` itself (gzip, `/api/` read from the site) and renders the craft's built page,
   Kutch Ajrakh's built page and the page `queue.md` names as the best custom page live so far
   (each from its built file, or from production with `--from production` or when not built here),
   in Chromium through the frontend's Playwright, at 360 and 1440 px, light and dark, reduced motion
   on and off. It scrolls each render through, then writes each chapter of the rail
   (`nav.kv-rail`), in 6,000 px slices, to `.claude/craft-memory/crafts/<Slug>/review/<page|ajrakh|best>/<width>-<scheme>-<reduced|moving>/`
   (gitignored), and `gates.json` beside them. The hard gates, on the craft's page:
   - **figures**: its top-level `figure` elements at 1440 light, at least Ajrakh's and more than none;
   - **citations**: some sentence is cited, every `span.s` carries a `button.kcite`, and every
     citation's `data-c` has its quote in `#kv-cites` and every source it names (`data-g` and the
     quote's own) is one of the page's sources;
   - **console**: no console error, uncaught error, failed request (an aborted media read aside) or
     answer of 400 or more, in any of the eight renders; as in the production checks
     (`e2e/production/pageConsole.ts`), Chromium's "Unrecognized Content-Security-Policy directive
     'webrtc'." from an `about:srcdoc` frame is the sandbox's own hardening and does not count;
   - **overflow**: no sideways scroll at either width, naming the elements that reach past the edge;
   - **accessibility**: no serious or critical axe violation (the site's tags, WCAG 2.2 AA) in the
     four reduced-motion renders, the others listed;
   - **weight**: the first load at 360 px, before scrolling, within 3,000,000 bytes (the site's
     Lighthouse byte budget), with the full weight and Ajrakh's beside it.

   `gates.json` also holds the page's digest (`Page`: the folder's files, line endings as committed).
   `--gates-only` renders Ajrakh once and takes no screenshots; `--verdict` also requires
   `review.md` to hold the lines `Verdict: PASS` and `Page: <digest>` of this very page, and no
   `Verdict: FAIL`. It exits 0 when everything passes, 1 when a gate or the verdict fails, 2 when it
   cannot run. Options `--best`, `--root`, `--out`, `--site` and `--review` exist for other pages
   and for its tests.
5. **The merge path.** Two workflows, because GitHub's auto-merge is off and would not wait:
   - `Craft page` (`craft-page.yml`, on a pull request touching `frontend/public/monographs/**` or
     `.claude/craft-memory/**`, read-only token): job `Craft page gates` runs on a `craft/` branch
     that is not a draft (`review.mjs <Slug> --gates-only --verdict`), so CI renders the page itself
     rather than trusting the builder's `gates.json`; job `Kutch Ajrakh against the gates` runs on
     every other branch, renders the approved file through the same review, fails if the review
     cannot run or the file misses its own figure and citation floor, and names in a notice every
     other gate it fails. The approved file is a build (decision 0105), so it is measured, not
     edited here. Its first measure (run 46174210180): 56 figures, 432 citations over 69 sources
     all resolved, no overflow, and no console error but the sandbox's webrtc warning (since
     excused, as above); it fails accessibility (`aria-allowed-attr`, critical, on the
     `.rsgeo` map; `label-content-name-mismatch`, serious, 19 nodes from `.kv-brand`), which the
     React page it became does not (the release audit records none), and weight (4,661,014 bytes
     at first load at 360 px, its eleven photographs loaded at once). A page built from its shell
     must fix both in its own copy.
   - `Craft merge` (`craft-merge.yml`, after `Craft page`, `Frontend checks` or `Hygiene` completes on
     a `craft/` branch, hourly and by hand) checks out `main` only and reads the API only
     (`.github/scripts/craft_merge.mjs`). For each open pull request into `main` from a
     `craft/<Slug>` branch of this repository it merges (a merge commit, pinned to the head it
     checked) when it is not a draft; every changed file, and every renamed file's old path, lies in
     `frontend/public/monographs/<slug-lowercase>/` or `.claude/craft-memory/crafts/<Slug>/` and all
     were listed; `review.md` at the head says `Verdict: PASS` and not FAIL; `Craft page gates`,
     `Hygiene check`, `Typecheck, lint and unit specs`, `Production build` and `Smoke in a browser`
     succeeded; every other check ended success, skipped or neutral; and every commit status is
     success. Then it dispatches `Deploy web app` on `main`, since a merge made with the workflow's
     token starts no push workflow. Anything else waits, with its reasons in the run's summary.
   - Its token asks `contents`, `pull-requests` and `actions: write`. No repository setting was
     changed, and none is needed. The `craft/<Slug>` branch is kept after the merge: it is the
     craft's claim.

## Consequences

- A craft goes live when its folder reaches `main`, with no file shared between crafts. Removing the
  folder returns the craft to its document.
- A page served at `/crafts/<Slug>` is outside the app's layout and metadata; its own head is its
  metadata, and links in the app to it open it as a new page.
- Built pages are rendered by the review without the app's Content-Security-Policy; production
  applies it. A page that reads a third origin passes the review and is refused live.
- `Craft merge` only runs from `main`, so it acts from the first run after this change merges. The
  merge decision is covered by unit specs; the first real merge is its first end-to-end run.
- The skill (pull request #255) still says `gh pr merge --auto --merge`, which this repository
  refuses; a craft run marks its pull request ready instead, and `review.md` must carry the
  `Verdict:` and `Page:` lines. `runner/SETUP.md` should add `npm ci` in `frontend` before installing
  Chromium there. Neither was edited here.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-11-28; what the code does today is in the contract named above. Its rules are tested by
`frontend/e2e/built-monographs-unit.spec.ts` (the folders listed, the address in any case, the
addresses kept, the live configuration, search, the badge), `frontend/e2e/craft-monograph-unit.spec.ts`
(Kutch Ajrakh unchanged), `frontend/e2e/craft-review-unit.spec.ts` (the review passing a page and
failing a console error, an overflow, too few figures, a stray citation and a stale verdict) and
`frontend/e2e/craft-merge-unit.spec.ts` (what merges and what never does).
