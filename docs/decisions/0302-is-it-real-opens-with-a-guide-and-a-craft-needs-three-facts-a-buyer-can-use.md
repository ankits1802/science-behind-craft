# 0302. "Is it real?" opens with a guide to looking, and a craft needs three facts a buyer can use

`/real` begins with how to look at any handmade piece and what to ask a seller. A craft joins it when
three published facts help a buyer look, and every craft's page protects the honest piece that lacks
a mark.

Date: 2026-12-23. Status: accepted (the lead, under the owner's word of 2026-12-23: "I would expect
you to give in more content onto all of those pages as well"). It amends
[decision 0300](0300-is-it-real-shows-marks-a-reader-can-see-and-never-gives-a-verdict-on-a-piece-or-a-seller.md)
(rule 1, and what rule 3 asks of our own cautions); the rest of 0300 stands.

| For | Read |
|---|---|
| Each craft's marks and cautions | `frontend/lib/realCrafts/` |
| The guide | `frontend/lib/realGuide.ts` |
| Which crafts have a page, and what counts | `frontend/lib/real.ts`, `frontend/lib/realView.ts` |
| Every decision, by group | [README.md](README.md) |

## Context

Four crafts and a short index told a buyer little. Few sources say how a copy looks beside the real
piece, but many say how the work leaves a mark. The reviews also found signs that a fair maker's
piece would fail, such as pale wood under the colour of a toy that may be made of rosewood.

## Decision

1. A craft has a page with a photograph that shows a mark, and at least three published facts among
   its marks, its comparisons with copies, its cited cautions and its shop list. Facts on its making,
   its market or its GI tag do not count.
2. Every craft's page carries at least one caution of ours that protects an honest piece. A sign that
   another published fact of the same craft contradicts is shown with that fact, or not at all.
3. The guide draws its facts from the crafts and names the craft of each.
4. A craft's own page links to its page here.

## What follows

- Fifteen crafts have a page. A further one needs a sharper photograph or a missing fact.
- When withdrawn facts leave a craft with fewer than three, its page is gone and the link on the
  craft's own page leads nowhere. Facts are withdrawn in the database, with no change to the code and
  no warning, so whoever withdraws one looks at the craft's page here and takes the craft out of
  `lib/real.ts` if it is gone.
