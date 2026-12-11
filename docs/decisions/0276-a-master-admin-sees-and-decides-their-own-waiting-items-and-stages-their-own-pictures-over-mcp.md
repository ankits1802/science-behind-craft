# 0276. A Master Admin sees and decides their own waiting items, and stages the decision on their own pictures over MCP

A Master Admin's Review page lists their own waiting facts, pictures, components, layouts,
structure, readings, layers and sections, and approving their own picture no longer fails. Over
MCP, a Master Admin stages `approve` or `reject` on a waiting picture they gave themselves; they
still confirm the batch in one click. Anyone else's waiting picture stays on the site.

Date: 2026-12-11. Status: accepted (the owner, 2026-12-11: "add it"). It amends
[decision 0170](0170-review-over-mcp-staged-and-pages-refreshed-now.md), item 6 (contributed
pictures stay on the site), and carries out
[decision 0259](0259-the-restrictions-the-lead-chose-on-roles-gates-and-allowances-reversed.md),
item 5 (a Master Admin decides their own), for the queue and for pictures. The contracts are
`docs/contracts/review-queue.md` (the opening; Staged over MCP) and
`docs/contracts/image-contributions.md` (Who may do what). No migration.

| For | Read |
|---|---|
| Review over MCP, staged and confirmed by a person, which this amends | [decision 0170](0170-review-over-mcp-staged-and-pages-refreshed-now.md) |
| A Master Admin decides their own, which this carries out | [decision 0259](0259-the-restrictions-the-lead-chose-on-roles-gates-and-allowances-reversed.md) |
| The queue and staging | [review-queue.md](../contracts/review-queue.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **Five pictures no one could approve.** On 2026-12-11 the owner's AI gave five workshop
  photographs of Ajrakh through `give_pictures`, under the owner's own Master Admin account. No
  vision route is set up in production, so the screen did not look at them (`UNSCREENED`), and an
  unscreened picture waits for a person. Sixteen open-licence pictures given on 2026-11-27 waited
  the same way.
- **Three locks.** The queue left out everything the viewer proposed, even for a Master Admin
  (`review_queue_select`). `image_contributions._reviewable` refused a reviewer's own picture with
  no Master Admin exception, though the review decision itself allowed one. And `stage_reviews`
  took no waiting picture at all (decision 0170, item 6). So decision 0259's "a Master Admin
  decides their own picture" held nowhere a person could act.
- **Why pictures stayed on the site.** Decision 0170 kept contributed pictures off MCP because a
  contributor's consent covers KalaVigyan's reviewers and not a third party's model. A picture the
  Master Admin gave themselves holds no one else's consent.

## Decision

1. **The queue.** `QueueScope.sees_own` is `decides_own(viewer)`. For a Master Admin, every kind
   they may decide lists and counts their own waiting items too: facts, pictures, components,
   layouts, structure, readings, layers and sections. Testimony is not among them:
   `testimony_store.refuse_own` keeps a reviewer from deciding their own, Master Admin included.
   Every other reviewer still never sees their own.
2. **Picture decisions.** `image_contributions._reviewable` refuses a reviewer's own picture unless
   the reviewer decides their own, as `review_queue_decisions._refuse_own_picture` already did.
3. **Staged over MCP.** `IMAGES` takes `approve` and `reject` (`OWN_WAITING_ACTIONS`) beside its
   published `remove` and `edit`. `staged_reviews._others_picture` refuses a waiting picture unless
   the staging account gave it and is a Master Admin (`OTHERS_PICTURE`), so anyone else's waiting
   picture is still reviewed on the site. A staged picture is labelled with its craft and caption,
   and confirming applies it through `review_queue_decisions.approve_item` or `reject_item`, with
   the same checks and audit as the Review page's buttons.
4. **Still a person's click.** Nothing changes until the Master Admin, or any Admin, confirms the
   batch on the Review page or in a client that asks; the server never applies what an app
   proposes (decision 0170).

## Consequences

- The five Ajrakh photographs and the sixteen Sanganeri pictures appear on the owner's Review
  page, and can be staged from the owner's AI client.
- A Master Admin's own picture that the screen could not check is still decided by a person: the
  Master Admin, in one click.
- No vision route is set up in production, so every picture given still waits for a person. Setting
  one up is the owner's choice and is not part of this decision.

## Tests

`backend/tests/db/test_review_queue_db.py` (a Master Admin sees their own waiting fact and picture,
an Admin never does), `backend/tests/db/test_staged_reviews_db.py` (a Master Admin stages and
confirms their own picture, and is refused anyone else's), `backend/tests/mcp/test_staged_contract.py`
(a waiting picture takes `approve` and `reject`, never `raise` or a filing) and
`frontend/e2e/staged-reviews-unit.spec.ts` (each kind's staged actions).
