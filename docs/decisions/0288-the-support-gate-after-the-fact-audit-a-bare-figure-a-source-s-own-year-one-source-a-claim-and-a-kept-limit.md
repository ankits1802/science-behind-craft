# 0288. The SUPPORT gate after the fact audit: a bare figure, a source's own year, one source a claim and a kept limit

SUPPORT no longer refuses a changed unit without a judge when a quote holds the figure bare, accepts
a year the judge left out of every claim when a quote holds it, tells the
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
| What amended part of it | [decision 0289](0289-the-support-gate-s-four-edges-a-loose-number-word-is-the-judge-s-any-known-unit-is-a-unit-a-figure-is-the-same-or-marked-approximate-and-a-count-is-no-year.md) |
| What amended part of it | [decision 0291](0291-the-mcp-and-judge-prompts-carry-their-own-guards-and-the-page-policy-limits-scripts-and-objects.md) |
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
   no unit beside it or with the same unit in another spelling (`figure_measures.figure_measures`,
   `canonical_unit`). Units are compared in one canonical form, so min, minute and minutes, h, hr
   and hours, s, sec and seconds, %, per cent and percent, °C and degrees Celsius, L, litre and
   liter, and inch and inches, ft, foot and feet, yd and yard are each one unit: "held for 60 min" against "60 °C for 60 minutes" goes to the judge,
   while "60 °F" against "held at 60 °C for 60 minutes" is still refused. Otherwise the judge
   decides. No conversion is tried: the gap is the same number under another
   unit, which no conversion makes equal.
2. **A year left out of every claim passes when a quote holds it as a year.** A figure of the
   statement that no stated claim's copied words hold is accepted only when it is a year by its
   shape (`figure_measures.stated_years`) and one of the fact's quotes, which QUOTES tied to the
   source, holds it as a year too. A year is four digits from `YEAR_MIN` 1000 to `YEAR_MAX` 2100,
   a whole number, not the lower end of a range, with no unit symbol or word after it in any case
   ("1500 KG", "1990 Degrees", "1990 ºC"), no single-letter unit symbol after it even as an
   initial ("2019 K. Sharma" fails; "2019 R. Sharma" is a year), and no currency mark before it
   (Rs, ₹, $, INR). "1990s" is a decade, never seconds, and a decade and its first year do not
   stand for each other. A quote's "1990 kg of wood" or "1,990 of them" licenses no "In 1990".
   Every other such figure fails as before ("About 500 families", "12 villages", "10 metres",
   "3-4 hours", "Rs 500", "pH 9"), and where the shape is in doubt the figure fails. A count of
   four digits in that range with no unit after it ("1500 families") reads as a year when a quote
   holds it the same way; the rule is by shape.
3. **One source states a claim, by the judge's rule.** The prompt asks for the words of one source
   that states the claim whole, one of them when several sources state it, and never words joined
   from two sources. Code does not enforce it: two sources that each state a claim are
   corroboration, and code cannot tell that from a join. So that the judge can follow the rule,
   each quote's label numbers its source ("quote 2 of <fact>, source 1: <title>, by <authors>"),
   from `SupportQuote.source`, the source's identity and never its title: the stored source's id in
   the bulk re-check, the lower-cased DOI or else the canonical address (`evidence.source_key`) for a proposal, a
   write-back and `read_source`'s test, and the case's title in the nightly suite. Words from several quotes of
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

- **The judge ladder.** It stays as it is: Haiku first, Opus only on a Haiku fail. Whether Opus
  should confirm Haiku's passes was measured on 19 December. The 150 facts of the 10 December
  audit sample were judged again under the revised SUPPORT prompt, without the subject block or
  the code checks, by claude-haiku-5-5 and by claude-opus-5-5. On the 145 facts the gate had
  judged, Cohen's kappa against the person's labels (97 facts) was 0.28 for the gate as it ran on
  12 December, 0.38 for Haiku under the revised prompt, 0.37 for Opus, and 0.35 for Haiku with
  Opus confirming its passes. Against a model's first-pass labels (145 facts) it was 0.25, 0.31,
  0.36 and 0.32, and on the 85 facts where the two readers agree 0.28, 0.38, 0.39 and 0.34. The
  revised prompt accounts for the gain; Opus confirming Haiku's passes adds none. The data and
  the script are kept with the preprint's review records, not in this repository.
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
