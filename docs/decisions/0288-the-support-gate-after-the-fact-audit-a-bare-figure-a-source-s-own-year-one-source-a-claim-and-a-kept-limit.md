# 0288. The SUPPORT gate after the fact audit: a bare figure, a source's own year, one source a claim and a kept limit

SUPPORT no longer refuses a changed unit without a judge when a quote holds the figure bare, accepts
a bare figure, such as a year, the judge left out of every claim when a quote holds it, tells the
judge to cite the words of one source and never to join two, numbering each quote's source in its
label, and tells it that a claim dropping or widening a limit its quote sets is not stated. The bulk re-check also judges a fact whose quote has no recorded
check (`NA`), and with `--failed-before` judges again the facts an older rule failed.

Date: 2026-12-19. Status: accepted (the corrections the fact audit of 19 December 2026 called for).
It amends
[decision 0279](0279-the-support-gate-refuses-without-a-judge-only-what-holds-whatever-a-long-quote-says.md),
item 1, and
[decision 0278](0278-a-fact-s-quotes-must-state-what-it-says-checked-by-a-support-gate-held-or-refused-by-origin.md),
its code checks and its bulk re-check. The contract is `docs/contracts/knowledge-writes.md` (The
gates, in order; The bulk SUPPORT re-check).

| For | Read |
|---|---|
| The gate | [decision 0278](0278-a-fact-s-quotes-must-state-what-it-says-checked-by-a-support-gate-held-or-refused-by-origin.md) |
| What it refuses without a judge | [decision 0279](0279-the-support-gate-refuses-without-a-judge-only-what-holds-whatever-a-long-quote-says.md) |
| Every decision, by group | [README.md](README.md) |

## Context

The fact audit of 19 December 2026 set two readers beside the gate on 150 sampled facts, read from
production without writing. Where they disagreed, the stored checks showed five causes.

- **A unit refused in code that had not changed.** Fact A026 gives a row of the Wood Handbook's
  moisture table: "At 32.2 °C (90 °F) ... 12.6 per cent at 70 per cent relative humidity". Its quotes
  are the heading row ("... 85% 90% 95%"), the data row ("32.2 (90) 1.2 2.3 ...") and the table's
  title. The words-first step matched the 90 of "90 °F" to the unrelated "90%" and refused it with
  no judge, though the data row holds the 90 bare.
- **A source's own year failed as a loose figure.** Facts A044 ("A 2024 NIFT documentation says
  ...") and A055 ("The Gazetteer of the Nellore District, brought up to 1938, says ...") carry the
  year in a quote ("Printed in India First Printing, 2024"; "GAZETTEER OF THE NELLORE DISTRICT
  BROUGHT UP TO 1938"). The judge, told that naming the source is no claim, stated every claim and
  copied no words with the year, so code failed both.
- **Joined quotes were judged both ways.** The prompt called a claim made by joining words from
  different quotes not stated. The next judge failed fact A014 for it, the cheap judge passed fact
  A033 on one claim with words from two quotes, and code checked neither. A quote is at most 300
  characters, so one source's sentence or table is often split across quotes, and both readers
  accepted such joins (A014, A026). The joining to guard against is across sources.
- **A dropped limit passed.** Fact A022 says terracottas from Chandraketugarh are the most numerous
  and varied "from any single region"; its quote ends "in the Indian subcontinent". The cheap judge
  passed it.
- **Facts with no verdict.** Facts A073, A090 and A107 have a quote whose `quoteCheck` is `NA`, and
  the re-check took only `PASS` quotes. `NA` is the column's default and means no check is recorded
  for the quote: the seed import writes it for a quote its upstream did not check, and a write-back
  writes it only for a citation with no quote. The nightly upkeep writes `PASS` or `FAIL`, never
  `NA`. Readers already see such a quote as the fact's evidence, since the hold and the citation
  views leave out only `FAIL`.

## Decision

1. **A changed unit is certain only when no quote holds the figure bare.**
   `fact_support.certain_gaps` keeps a `UNIT_CHANGED` gap only when no quote holds that figure with
   no unit beside it (`sentence_support.bare_figures`); the same unit in a quote was never a gap.
   A figure is bare when no unit symbol, unit word or count word follows it (the symbol and number
   units, the unit words of `stated_figures` and `stated_quantities`, and "per cent", "times",
   "fold" and "seconds"), so "60 minutes" in a quote does not excuse "60 °F" against "60 °C".
   Otherwise the judge decides. No conversion is tried: the gap is the same number under another
   unit, which no conversion makes equal.
2. **A bare figure left out of every claim passes when a quote holds it.** A figure of the
   statement that no stated claim's copied words hold is accepted only when it is bare in the
   statement, as a year is ("A 2024 documentation", "brought up to 1938"), and stands in one of the
   fact's quotes, which QUOTES tied to the source. A figure with a unit or count word ("3 hours")
   must be in the words copied for a claim, since a quote's "3" may count something else, and a
   figure in no quote still fails. The check on each claim (`MISSING_FIGURE`: a figure of the claim
   is in the words copied for it) is unchanged.
3. **One source states a claim, by the judge's rule.** The prompt asks for the words of one source
   that states the claim whole, one of them when several sources state it, and never words joined
   from two sources. Code does not enforce it: two sources that each state a claim are
   corroboration, and code cannot tell that from a join. So that the judge can follow the rule,
   each quote's label numbers its source ("quote 2 of <fact>, source 1: <title>, by <authors>"),
   from `SupportQuote.source`, the source's identity and never its title: the stored source's id in
   the bulk re-check, the DOI or else the address for a proposal and a write-back and for
   `read_source`'s test, and the case's title in the nightly suite. Words from several quotes of
   one source stand.
4. **A dropped or widened limit is not stated.** The prompt says so in one rule: a place, a period,
   a group, a share such as "some" or "most".
5. **The re-check judges a quote with no recorded check.** `support_recheck.facts_to_check` takes
   every quote that has not failed (`PASS` or `NA`), the filter the hold uses. A `FAIL` quote is
   never given to the judge. The live paths need no change: a proposal's quotes are those QUOTES just
   verified, and a write-back cannot carry a quote with `NA`.
6. **`--failed-before` judges old failures again.** `recheck_support --failed-before <ISO time>`
   (`RecheckRun.failed_before`) also takes a fact whose SUPPORT row failed and was checked before
   that time. A fact that passed stays skipped, and a written run moves the row's time forward, so a
   second run skips it. A time without its offset, or one still to come, is refused.

## Not changed

- **The judge ladder.** The next judge is asked only when the cheap judge fails a fact. Asking it to
  confirm every pass would multiply the cost of each check and needs measuring first.
- **A name from the source's title.** A statement naming its quote's own source as its sayer still
  makes no claim (decision 0279, item 3), the rule the audit proposed for names.
- **A fact whose every quote failed.** It gets no SUPPORT verdict. It is held from readers when read
  (`retrieval/citation_access.held_claim`) and stands in the review queue; its status is not changed.
  Facts A087 and A124 are held this way.

## Consequences

- Fact A026 now reaches the judge, and a cell read from its heading row and its data row, two
  quotes of one source, can be stated. The nightly case `wood-moisture-table-bare-figure` holds its
  three quotes as stored.
- Fact A033's two quotes come from one source, so its join stands. The nightly case
  `syahi-harda-two-quotes-joined` gives the two quotes under two sources; only the judge refuses a
  join across sources, and that case measures it.
- The about 1,970 not-stated rows of 12 December can be judged again by one run with
  `--failed-before` set to this release's time, under its spend cap.
- Seed facts whose quotes were never checked (`NA`) are now in the re-check's list, so a full run
  judges more facts than before.
- The nightly judge suite holds 21 SUPPORT cases, four from the audit
  (`wood-moisture-table-bare-figure`, `nift-year-from-the-imprint`, `syahi-harda-two-quotes-joined`,
  `chandraketugarh-limit-dropped`).
- How the three write-backs came to hold a quote with `NA` is not explained by today's code and was
  not traced in production.
