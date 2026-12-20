# 0289. The SUPPORT gate's four edges: a loose number word is the judge's, any known unit is a unit, a figure is the same or marked approximate, and a count of a noun is no year

The gate no longer refuses without a judge a statement whose loose number word ("hundreds", "thousands",
"half") a quote states as a figure or in other words; it fails a changed unit whichever unit it is
among every unit it knows, not only the symbol table's; it accepts a figure only when the quote holds
the same figure or the statement marks the figure approximate; and it no longer reads "1500 looms" as the
year 1500.

Date: 2026-12-20. Status: accepted (the four edges the audit of 19 December 2026 left open in decision 0288).
It amends [decision 0288](0288-the-support-gate-after-the-fact-audit-a-bare-figure-a-source-s-own-year-one-source-a-claim-and-a-kept-limit.md),
item 2's last sentence and item 1's units, and builds on
[decision 0279](0279-the-support-gate-refuses-without-a-judge-only-what-holds-whatever-a-long-quote-says.md)
(what is refused without a judge) and
[decision 0146](0146-answers-recorded-and-bounded-on-the-box.md) (converted quantities).
The contract is `docs/contracts/knowledge-writes.md` (The gates, in order).

| For | Read |
|---|---|
| What the gate refuses without a judge | [decision 0279](0279-the-support-gate-refuses-without-a-judge-only-what-holds-whatever-a-long-quote-says.md) |
| The gate after the fact audit | [decision 0288](0288-the-support-gate-after-the-fact-audit-a-bare-figure-a-source-s-own-year-one-source-a-claim-and-a-kept-limit.md) |
| Every decision, by group | [README.md](README.md) |

## Context

The wide audit of 19 December 2026 ran the gate's pure functions on about 45 made-up statement and
quote pairs. Four of its findings were about the gate's code checks, each shown by handing the
functions a statement and quotes, never by the live judge, so how often the judge errs into them is
unmeasured.

- **A supported statement refused with certainty.** `fact_support._certain` held only "one" as unsure.
  "Hundreds of families weave in the town" against "About 300 families weave in the town today", and
  "Half of the weavers are women" against "Women make up 50 % of the weavers", were refused with no
  judge: the check compares the word's nominal value (hundreds is 100, half is 0.5) with the quote's
  figures, and a loose word never equals one.
- **A changed unit passed.** The unit check read only `translation.SYMBOL_UNITS` and `NUMBER_UNITS`
  (`sentence_support.figure_units`). "Soaked for 3 days" against "soaked for 3 hours", "5 kg" against
  "5 grams" and "2 lakh" against "2 thousand" raised no gap, and `stated_figures.quantity_supported`
  accepted any equal number whatever the units beside it.
- **A rounding passed as the same figure.** `quantity_supported` accepted a cited quantity of the same
  dimension that converted to the statement's number after rounding to the statement's decimals: "1 kg"
  by "1.4 kg", "3 hours" by "200 minutes", "800 °C" by "800.4 °C", "1 kg" by "1499 g".
- **A count read as a year.** `figure_measures.stated_years` read any four digits from 1000 to 2100 with
  no unit after them as a year. "The village has 1500 looms" held the year 1500, and a quote's "built in
  1500" excused the figure from every copied word.

## Decision

1. **A loose number word goes to the judge.** `fact_support.UNSURE_NUMBER_WORDS` holds "one", "single",
   "double", "triple", "twice", "thrice", "pair", "half", "dozens", "hundreds", "thousands" and
   "millions". A statement whose only gap is one of them is no longer refused without a judge. The
   exact cardinals (two to ninety, "hundred", "dozen", "thousand", "million") stay certain: "A hundred
   families" against "About 300 families" is still refused. The audit proposed this set; the words
   other than the indefinite plurals ("single", "double", "twice", "half", "pair") are a choice, taken
   because each names a quantity a quote states in other words ("a solid block", "a second time", "both
   the warp and the weft"), which code cannot read. `NUMBER_WORD_VALUES`, the composer's table, is not
   changed.
2. **Every unit the gate knows is a unit, and an unknown one is never the same.** The unit gap
   (`sentence_support.changed_units`, public since this decision) reads figures with
   `figure_measures.figure_spellings`, so hours, days, weeks, months, years, spelled-out units
   (grams, kilograms, metres), the local units and the multipliers lakh, crore, thousand, million and
   billion are units beside a figure, each in one canonical form (`canonical_unit`; lakhs is lakh,
   crores is crore), and so are years in the spellings yr and yrs, decades, centuries, pounds, ounces,
   quintals, kilos, acres, gallons and square and cubic metres (m2, m3) or kilometres (km2); "times" and
   "fold" are one count word. A statement's figure with a unit is a gap when a quote holds the same number with
   units and none of them is the same unit; a bare degree is the same unit as degrees Celsius and
   Fahrenheit (`figure_measures.units_alike`), and a unit with no canonical form equals only itself. A figure that a quote holds by an exact
   conversion is no gap, whatever else stands beside the same digits there: "2 days" by "48 hours with 2 kg
   of alum", "60 °C" by "140 °F for 60 minutes", "2 kg" by "2000 g and 2 litres". The units are compared in
   their canonical form, so any spelling of a unit that `research/stated_figures` converts counts ("2 kilograms"
   by "2000 g and 2 litres", "2 Days" by "48 hours", "60 degrees Celsius" by "140 °F", "2 metres" by "200 cm
   and 2 mm"), and a figure the statement marks approximate relents when a quote's other figure rounds to it
   ("about 1 kg" by "1.4 kg and holds 1 litre", "about 2 kilograms" by "1.6 kg and holds 2 litres"; the marker
   is read before the same match that gives the unit's spelling, so it relents in every spelling); an unmarked "1 kg" by the same quote is still a gap
   (`sentence_support.changed_units` asks `quantity_supported` about the quotes' other figures). Quintal,
   decade, century, pound, ounce, acre and gallon are compared but not converted (the registry holds no
   quintal and its gallon is the US one), so "1 decade" by "10 years with 1 kg" is still a gap. "3 days" by "3 hours, then
   72 minutes" is still a gap. It runs in the two places the gate had it: `fact_support.certain_gaps` before any judge, where it is
   certain only when no quote holds the figure bare or with the same unit (decision 0288, item 1,
   unchanged), and on a claim the judge stated, against the words it copied (reason: "5 kilograms in
   the claim has another unit in the words copied from its quote"). In `quotes.unsupported_figures` the
   same number is supported only when its unit is the same or either side has none, by the units
   `research/stated_figures` reads. A word outside every vocabulary stays a bare word and a count noun
   ("12 villages") is no unit; it is the judge's reading that decides it. The local units of
   `stated_quantities.UNIT_WORDS` (seer, maund, bigha, feet, inches, yards, miles and the rest) are units, and a
   change among them or to a metric unit is a gap. Units still read as bare words are those no table holds
   (stone, cubic centimetres spelled out and the like). Three shapes are not converted in code and fail the
   figure check after the judge, as before this decision ("2 in the claim is not in the words copied from
   its quote"): a spelled-out unit against its conversion with no other figure beside it ("2 kilograms" by
   "2000 grams"), a digit against a number word ("2 days" by "two days") and "lakh" against digits
   ("2 lakh" by "200,000"); the last two are refused before any judge when the same digits also stand
   beside another unit in the quotes. "Per litre" after grams or milligrams is the rate g/L or mg/L ("5 grams
   per litre", "5 g per litre" and "5 g/L" are one unit, in `figure_measures` and in `stated_figures`), and
   a rate beside its numerator unit in a quote ("50 g/L" by "50 grams of alum to 1 litre of water") is left to
   the figure check and the judge (`sentence_support.changed_units`), while "5 g" by "5 g/L", "5 mg per
   litre" by "5 g/L" and "5 kJ/mol" by "5 kJ" are still gaps. A gram or milligram figure that stands by one
   litre in its own clause (a "per", "a", "each", "every", "one" or "1" litre after it, or one litre before
   it, with no other figure or full stop between) is read as the mass and as the rate, in the figure check
   (`stated_figures.by_one_litre`, `unit_readings`) and in the unit check (`figure_measures.litre_spellings`),
   both after formulas that hold digits are dropped (`quotes.without_digit_formulas`), so the 4 of FeSO4 is
   no figure between; "50 g per litre of alum" and "50 g of alum to 1 litre of water" are one figure, and
   so are "5 g of alum per litre of water" and "5 g per litre of alum"; half a litre, 2 litres and 1.5 litres
   are not one litre, and neither is a half, quarter or third of one litre ("a quarter of one litre", "half of 1 litre",
   `stated_figures.LITRE_PARTS`), a
   litre after "than" ("less than a litre", "more than one litre"), or "a", "one" or "1" litre followed by
   the whole words "and a half", "and a quarter", "and a third", "or more", "or so", "or less" or "or two"
   (`stated_figures.NOT_A_PART`, `NO_MORE`); a litre after "per" or a slash is the rate whatever follows
   it ("5 g of alum per litre or more", "per litre or soda ash").
3. **A figure is accepted only as the same figure or a marked rounding.** `stated_figures.quantity_supported`
   accepts a cited quantity that holds the same number in the same unit (1.0 kg and 1 kg are the same
   figure, and so are 05 and 5), or that converts to the statement's number exactly (60 °C by 140 °F, 2 days by 48 hours,
   1 kg by 1000 g; compared within a relative 1e-9 for float noise), or that rounds to it at the
   statement's decimals when the figure stands directly after "about", "approximately", "roughly",
   "nearly", "around", "almost", "some", "approx.", "circa", "ca.", "c." or "~"
   (`stated_figures.APPROXIMATE_WORDS` holds the first seven, the words `stated_quantities` already read,
   now defined once there).
   The marker belongs to the figure it stands before, never to the statement: in "The pot weighs 1 kg
   and the lid weighs about 2 kg" only the lid's figure may round. Rounding is half up (2.5 is 3), where
   the old check used Python's `round`, which takes 2.5 to 2.
   Which was accepted is said twice. This record says it, and a passing verdict's reasons carry one
   line, "a rounding the claim marks as approximate: 1 kg rounds 1.4 kg", placed second, after the summary
   and before the line per claim, so the cap on reasons never drops it (`quotes.rounded_figures`,
   `stated_figures.rounded_from`), so a reviewer sees that a marked rounding, not the same figure,
   carried the fact. An exact figure or conversion adds no line. A figure written twice with the same unit
   is approximate only when both are marked: in "The pot weighs 2 kg and the lid about 2 kg" neither is, so
   the unmarked one is not relented by its marked twin (`figure_measures.approximate_spellings`).
4. **A count of a noun is no year.** `figure_measures.stated_years` no longer reads four digits as a
   year when the next word is a count noun of a closed list (families, households, artisans, weavers,
   looms, villages, workers, people, rupees and the like), whatever stands before the number. "The
   village has 1500 looms", "About 1500 families", "Woven by 1500 families", "From 1500 looms",
   "Circa 1500 families", "In 1500 villages were founded" and "He paid 1500 rupees" state no year;
   "In 1850 the weavers moved", "Since 1947 the families left", "The 1947 riots" and "A 2024
   documentation" do. The list is closed because "any noun after the number" would turn "A 2024
   documentation says" and "A 2019 R. Sharma paper" into counts, the years decision 0288, item 2
   accepts. The two errors are not equal: a count read as a year publishes a figure no copied word
   holds, a year read as a count only asks that the year stand in the copied words, which a dated
   claim's evidence holds, so the count wins and no year lead is read. This replaces item 2's last
   sentence of decision 0288 ("a count of four digits with no unit after it reads as a year when a quote
   holds it the same way"): such a count is a year only when no listed noun follows it. A quote's own
   "1500 looms" is no year either, so it licenses no "In 1500".

## Not changed

- **Everything else decision 0288 decided:** a bare figure a quote holds passes a changed unit to the
  judge, a year a quote holds as a year passes among the loose figures, a year is no figure with a
  unit, a unit letter or a price, one source states a claim, a dropped limit is not stated, the
  re-check judges `NA` quotes and `--failed-before` judges old failures, and the judge ladder.
- **What the audit's finding 3 also raised, left for a later record:** a price with the currency after
  the number ("1500 Rs", "USD 1500"), "page 1500", and a year that a quote of another source holds.
- **A count the list does not reach.** A noun outside the closed list, or an adjective between the
  number and the noun ("1500 Khatri families", "1500 handloom weavers", "2000 registered artisans",
  "1200 craftspersons", "2000 spindles"), keeps the four digits a year. Widening the list or reading past
  an adjective is for a later record.
- **Units compared but not converted, and shapes the figure check still fails.** Quintal, decade, century,
  pound, ounce, acre and gallon are compared but not converted, so "1 decade" by "10 years with 1 kg" is still
  refused. A digit against a number word ("2 hours" by "two hours with 2 kg") is still refused, as its figure
  check fails at decision 0288 without the stray digit. "2 kg" by "2000 grams and holds 2 L" reaches the judge
  and then fails the figure check, where decision 0288 refused it before the judge. "about 1 kg" by "1.4 kg and
  holds 1 litre" passes with no rounding line, because `stated_figures` reads "1 litre" as a bare 1.
- **Rates the units do not reach.** "5 g/L" by the quote's "5 g" is no longer a unit gap: it reaches the judge
  and then fails the figure check ("5 in the claim is not in the words copied from its quote"), and the
  composer still refuses it as an unsupported figure. kJ/mol, mol/L and g/cm3 have no spelled form. The litre
  is read only in the figure's own clause: "Per litre of water, 20 g of alum is added" is not read by the
  litre (a "per" before the figure; reading it would also mark the 3 g in "5 g per litre and soda at 3 g"). A
  litre in another sentence, or beyond another figure, is not read: in "5 g of alum and 20 g of soda per
  litre" only the 20 g is by the litre. Copied words that leave the litre out fail the figure check. "5 g/L"
  by "Add 5 g of alum per kg of cloth, in a litre of water." is read by the litre and left to the judge. The
  same figure and unit twice in one text, once by the litre and once not, is read as not by the litre. New
  passes beyond main by the same equivalence: "5 g/L" or "5 mg/L" against the same mass by one litre,
  either way; "5 g of alum per litre" by "5000 mg/L"; "5 g per Litre" by "5 g/L". An approximate or
  unrelated litre is read as one litre and left to the judge ("nearly one litre", "about a litre of water",
  "A litre of water weighs more than 5 g of alum"). The guards are closed lists. Read as one litre and left to the judge, as main left them for a statement written "g per litre": another part ("a fifth of one litre", "a tenth of 1 litre"), a bound without "than" ("under a litre", "over one litre", "up to one litre", "at least a litre", "a litre at most") and more than one litre in other words ("a litre and three quarters", "a litre-and-a-half", "1 litre and 200 ml", "a litre or three"); for "5 g/L" these are new passes beyond main. After "a", "one" or "1" litre, "and a half", "and a quarter" or "and a third" is never one litre even when the words begin another amount, so "5 g per litre" by "Dissolve 5 g of alum in 1 litre and a half teaspoon of soda." fails the figure check where main passed it. The litre is read only as litre, liter or L: "5 g L-1",
  "5 g·L-1", "1 l", "ltr" and "1000 ml" are not read, and a full stop after the unit ("5 g. of alum per
  litre") ends the clause, so "5 g per litre" by any of them fails the figure check where main passed it,
  and "5 gm of alum per ltr" by "5 g per litre" is refused before any judge; spelling the unit out ("5
  grams per litre") passes. Reading "g L-1" as a unit was tried with four rows in `UNIT_WORDS` and is not
  prescribed: it leaves "g·L-1" and "g.L-1" unread.

## Consequences

- **The judge's load.** Item 1 sends statements to the cheap judge that code refused before: each is one
  more claim in a request, and a pass stands (`services/support_gate._judged`). Items 2, 3 and 4 add
  checks after a judge's pass. A verdict that passes the judge and fails a code check is a failing
  verdict, and `_judged` asks the next model of the ladder once about every failing fact
  (`rejudged`), so each such fact costs one call of the dearer model that it did not cost before. A
  changed unit found in `certain_gaps` costs none: it is refused before any call. The two directions
  are not measured; the count of facts each rule moves is read from the next run of
  `recheck_support --failed-before` and its `notStated` total.
- **Other callers.** `quotes.unsupported_figures` and `sentence_support.stance_gaps` have callers beyond
  the SUPPORT gate (the composer's sentence checks, write-backs, page checks, published edits and
  blocks). They now refuse a statement that states a figure with another known unit than its quote's,
  and a figure that only rounds without being marked approximate. This is the same rule everywhere on
  purpose: two readings of one figure is the outcome 0288 set out to end.
- The nightly judge suite is unchanged; the new rules are pure code and have unit tests
  (`backend/tests/knowledge_writes/test_support_edges.py`,
  `backend/tests/knowledge_writes/test_support_litres.py`, `backend/tests/research/test_stated_figures.py`,
  `backend/tests/research/test_figure_measures.py`), with expected values written by hand.
