# 0270. A link to a craft's built page loads it as a document, and the release check reads it as built

Every in-app link is a `SiteLink` (`frontend/components/ui/SiteLink.tsx`), the only file that imports
`next/link`. When `opensAsDocument` (`frontend/lib/builtMonographs.ts`) names the address, the link
to a craft with a built page is a plain anchor: a document navigation, with no client-router fetch
and no prefetch. Every other link stays the client router's. The post-deploy check reads such a page
with its own `built` marker, and the generated documents keep theirs.

Date: 2026-12-03. Status: accepted (the lead's lane brief `fix/built-monograph-links`, 2026-12-03, on
the post-deploy check of run 47071342656). It amends
[decision 0257](0257-a-craft-s-built-page-serves-itself-reviews-itself-and-merges-itself.md) (item 3,
who else knows, and its consequence that links in the app open the page as a new page, which was
not true). The contract is `docs/contracts/monograph-renderer.md` (Addresses; A craft with a built
page).

| For | Read |
|---|---|
| How a built page is served at its craft's address | [decision 0257](0257-a-craft-s-built-page-serves-itself-reviews-itself-and-merges-itself.md), item 1 |
| The generated document every other craft keeps | [decision 0106](0106-one-monograph-template-for-every-page.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **What production answered (2026-12-03).** A plain `GET /crafts/Blue-Pottery-Of-Jaipur` answers
  200 with the built page. The same request with `RSC: 1`, which Next's client router sends when it
  follows or prefetches a `next/link`, answers 404: the `beforeFiles` rewrite to a static file does
  not serve the client router's request.
- **What broke.** Every link in the app to Blue Pottery went through `next/link`: the landing's
  monographs, the atlas and its names, the family and category hubs, search, the map, compare,
  answers and kin links. Each prefetched or fetched the RSC payload and got 404. The release check
  `controls.spec.ts` flagged it as "Landing monographs expander: GET /crafts/Blue-Pottery-Of-Jaipur
  answered 404". `post-deploy.spec.ts` still expected Blue Pottery to be a generated document
  (`.kv-monograph`) and reported "the page draws no monograph". Both checks passed before 08:57 UTC
  only because a cached generated page was still served at the address.
- **The choices.** (a) Make the rewrite answer the RSC request too. It would have to serve the
  static HTML as a flight payload, which the client router cannot read. (b) Fix each link on its own
  page. The next new link would bring the bug back. (c) Send every in-app link through one component
  that decides, and make lint refuse `next/link` anywhere else. This record takes (c).

## Decision

1. **One link.** `SiteLink` takes `href` and an anchor's attributes. It draws `<a>` when
   `opensAsDocument(href)` is true, and `next/link`'s `Link` otherwise. `TextLink` and every linked
   plate, card, row, chip and nav entry in `app/` and `components/` use it: 46 files changed from
   `next/link` to `SiteLink`, with their attributes unchanged.
2. **Which addresses.** `opensAsDocument` is true for a same-site address (a single leading `/`)
   whose path is `/crafts/<slug>` or `/crafts/<slug>/`, with any query or hash, when
   `hasBuiltMonograph(slug)` holds over `NEXT_PUBLIC_BUILT_MONOGRAPHS`. These are the addresses the
   rewrite serves, in any case. Editions, languages, `/monograph`, other crafts, categories and other
   sites keep the client router, or the browser's own navigation for another site.
3. **Kept by lint.** `eslint.config.mjs` refuses `next/link` in `app/`, `components/` and `lib/`,
   except in `components/ui/SiteLink.tsx`, with a message that names this record.
4. **The release check knows a built page.** `e2e/release/keyPages.ts` adds the marker kind `built`.
   `e2e/production/pageShapes.builtShape` (with `BUILT_READ`) reads it under `main`: the `h1`, the
   `section` elements and the `.s[data-src]` sentences. It reads nothing when a `.kv-monograph` is
   drawn, so the app's generated document in the built page's place fails the check, as it should
   have failed this morning. The page passes when it answers 200, its heading matches, and it draws
   at least one section and one cited sentence. Blue Pottery of Jaipur's key page uses it. Kutch
   Ajrakh, Bastar Dhokra, Machilipatnam Kalamkari and the Cane and Bamboo family stay `document`
   pages, so the generated path stays checked.

## Consequences

- When a new craft's folder reaches `main` (Sanganeri next), every in-app link to it loads it as a
  document. No link has to change.
- A craft's key page has to use the marker that matches how its address is served:
  `release-pages-unit.spec.ts` compares each craft key page's marker with `opensAsDocument` over
  `builtMonographs()`. Sanganeri's key page, when it is added, has to be `built`.
- A built page is left with a full page load, as an anchor always was. Returning to the app
  reloads it. There is no flight payload to keep.
- An absolute address on the site's own origin passed to `SiteLink` would still go to the client
  router. No in-app link builds one today.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-03; what the code does today is in the contract named above. Its rules are tested by
`frontend/e2e/built-monographs-unit.spec.ts` (a built craft's link is an anchor, and a generated
craft's link, an edition, a language, a category and another site's are not), by
`frontend/e2e/release/release-pages-unit.spec.ts` (the `built` marker passing and failing on each
check, and each craft key page's marker matching how its address is served), by
`frontend/e2e/production-pages-unit.spec.ts` (`builtShape` read from a built page, and nothing read
from a generated document), and by lint (`no-restricted-imports` on `next/link`).
