# 0300. "Is it real?" shows marks a reader can see, and never gives a verdict on a piece or a seller

`/real` helps a buyer look at a piece. It opens with a guide to looking, step by step, and to what to
ask a seller. Each craft's page points at marks on one real photograph and
says, from cited facts, how the making leaves them. It never says that a pictured piece, a seller or a
shop is false.

Date: 2026-12-23. Status: accepted (the lead, under the owner's word of 2026-12-22: "Go with your
recommendations for everything").

| For | Read |
|---|---|
| Each craft's marks and cautions | `frontend/lib/realCrafts/` |
| The guide | `frontend/lib/realGuide.ts` |
| Which crafts have a page | `frontend/lib/real.ts` |
| What makes a page fit to show | `frontend/lib/realView.ts` |
| Every decision, by group | [README.md](README.md) |

## Context

A wrong word here can cost an honest maker a sale. Facts are also withdrawn or changed after a page is
written, and few crafts have both the facts and a photograph sharp enough to show a mark.

## Decision

1. A craft has a page only with a photograph that shows a mark, and at least three published facts
   among its marks, its comparisons with copies, its cited cautions and its shop list. Facts on its
   making, its market or its GI tag do not count. Fifteen have one now.
2. A line that rests on a fact goes when the fact is withdrawn.
3. Next to the marks the page says what they cannot show. Our own cautions are marked as ours and
   carry no figures, and every craft's page has at least one that protects an honest piece.
4. No test that harms a piece is given, no price is named, and a GI registration is not called proof
   of hand work.

## What follows

- A further craft needs a sharper photograph or a missing fact, not a looser rule.
- Marks are placed by hand on one photograph, so a new photograph needs new marks.
