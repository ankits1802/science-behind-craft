# 0287. Tests and CI cut to what catches a bug: each rule held once, and the pipeline runs a tree once

The test suites and the pipeline had grown by accretion: one rule checked at unit level, again on
Postgres and again in a browser; parametrizations far wider than their rule; tests of constants, of
the test's own fakes and of code no screen used; a migration check re-reading every migration once per
table; every curation test importing all 41 dossiers; and a pipeline that ran the same tree on the pull
request and again on `main`. Each rule now has one keeper, chosen where the rule lives (Postgres for
what only SQL shows, the unit suite for pure logic, the browser only for what needs a browser), the
setup each test pays for is the setup its rule needs, and a tree that passed on its pull request is
not run again on `main`.

Date: 2026-12-13. Status: accepted (the owner, 2026-12-13: "check for test cases and CI pipeline where
it can be trimmed without reducing the quality of work … be absolutely brutal, shake everything down,
only the absolute necessity must remain"). It amends
[decision 0029](0029-e2e-production-run.md) and [decision 0076](0076-release-gate-that-sees.md)
(the E2E production run is retired),
[decision 0151](0151-a-release-the-live-side-can-read.md) and
[decision 0164](0164-every-cited-sentence-a-unit-and-chapter-names-in-the-content.md) (what parity and
the monograph smoke compare where),
[decision 0186](0186-pages-rebuilt-by-the-release-that-serves-and-a-deploy-that-never-goes-back.md)
(what Backend checks runs on `main` before a deploy), and
[decision 0205](0205-a-page-measured-on-a-slowed-phone-held-to-its-budget-and-heavy-kinds-loaded-near.md)
and [decision 0262](0262-the-mcp-design-gates-set-without-the-owner-are-reversed.md) (the phone budget
runs by hand). Decision records that name a test file this removes are left as written; this record
names where each rule went.

| For | Read |
|---|---|
| The pipeline as it runs | [ARCHITECTURE.md](../ARCHITECTURE.md) (Checks) and [RUNBOOK.md](../RUNBOOK.md) |
| The rules a test is held to | `.claude/skills/engineering-practices/SKILL.md` (Tests) |
| Every decision, by group | [README.md](README.md) |

## Context

Measured on GitHub over 5 to 13 December 2026 (997 runs): about 8,900 runner-minutes; a backend
release took about 60 minutes from merge to a verified production; the DB-free suite took about 11
minutes and the three Postgres shards 12 to 14 minutes each; Frontend checks about 23 runner-minutes
a run. Five read-only audits (the pipeline, the DB-free suite in two halves, the Postgres suite, the
frontend and tooling specs) named every test whose rule another test already held, with that keeper.

- Two tests took about 336 of the DB-free suite's 678 seconds: each of their 334 cases re-read all
  109 migrations. A comment check ran once per Python file (3,211 cases) beside the hygiene check
  that already enforces it.
- About 72 Postgres tests each imported all 41 dossiers (6.9 MB) to read one or two crafts: about 29
  of the suite's 35 CPU-minutes.
- The root conftest skipped DB tests in the unit job by the keyword `db`, which also matches the package
  `tests/db`, while the DB job selects by marker: a test under `tests/db` without the marker ran in
  neither job. The settled-spend test the answer-eval contract names had not run since 23 November.
- Craft data ran twice on every pull-request push and again on merge; README check rendered about 620
  Markdown files through GitHub's API on every docs change; the phone budget only warns (decision 0262)
  yet cost 6 minutes of every Frontend run; Monograph parity was started twice per release, one run
  always skipping.

## Decision

1. **One keeper per rule.** A test goes when another test holds the same rule; each cut names its
   keeper in the change that makes it. Where a unit test and a Postgres test held one rule, the
   Postgres test stays for what only SQL shows (writes, constraints, transactions, the queries'
   scope) and the unit test for pure logic. Tests of constants, of the test's own fakes, of
   tautologies and of code nothing calls go, with that code.
2. **Setup sized to the rule.** Migration checks read the migrations once and report every mismatch
   in one assert; the per-migration files become one table in `backend/tests/test_migration_ids.py`.
   A Postgres test imports only the dossiers it reads (`tests/db/shared_works.imported_only`); one
   test imports every dossier, exports them and imports them again with nothing changed, and with the
   deploy-style import step it is what proves no dossier is refused. Rate limits and byte caps are
   tested with the counter filled or the limit lowered, not by thousands of calls; apps are built
   once per module where no test changes them.
3. **Every DB test runs.** The unit job skips a test by its `db` marker, and collection fails on a test
   under `tests/db` without it. One rolled-back `session` fixture serves `tests/db`.
4. **A tree runs once.** On a push to `main`, Backend checks' `tested` job finds the merged pull
   request's passing run; when that run recorded the same hash of the files its path filter covers
   (`.github/scripts/checked_tree.sh`), the lint, unit and database jobs are skipped and the run still
   succeeds, so `Deploy backend` follows as before. Any doubt runs the whole suite. Frontend checks and
   README check no longer run on `main`; Craft data and Design guard run on pull requests and dispatch
   only; README check renders the changed files on a pull request and every file weekly.
5. **Browser runs where only a browser shows the rule.** The Kutch Ajrakh smoke runs at 360 light and
   1440 dark; parity compares chapters in all six projects, the text in light only and the first
   citation and figure at 360 and 1440 light, and is started by the post-deploy check once production
   serves the release. The phone budget runs when Frontend checks is dispatched with `phone_budget`.
   The craft review runner's specs run from `craft-page.yml`, which fires on the runner's changes.
6. **Retired:** the E2E production run (`e2e-production.yml`, its specs and the harness only they
   used; the post-deploy key pages and controls, Monograph parity and the MCP client hold its rules
   after every deploy), `embed-knowledge.yml` (never run; Coverage enrichment re-embeds nightly) and
   the partners-logo minifier. Kept on purpose: axe, the capture tools, the voice-call specs while the
   owner decides the call's future, and every seam test between the API's goldens and the client's
   parsers.

## Consequences

- Test counts, about: the DB-free suite from 14,735 collected tests to about 10,000; the Postgres
  suite from 1,352 to about 1,200, and from about 35 CPU-minutes to about 10; Kutch Ajrakh's frontend
  unit specs from 2,153 instances to about 1,820; tooling tests from 311 to 296; workflows from 33 to
  31. The first green runs print `--durations=25` (unit) and `--durations=20` (DB) to confirm or
  correct the estimates.
- A backend release whose pull request passed goes from merge to deploy without running the suite
  again; a push straight to `main`, or one whose files differ from the pull request's, runs it whole.
- Tests that never ran under the old skip now run; a failure among them is a real fault found.
- A new test states the rule it holds and is cut when another test already holds it; this applies the
  existing Tests section of the engineering-practices skill rather than a new rule.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-13; what runs today is in [ARCHITECTURE.md](../ARCHITECTURE.md) (Checks) and the workflows.
