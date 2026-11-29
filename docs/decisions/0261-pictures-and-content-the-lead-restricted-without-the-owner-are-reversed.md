# 0261. Pictures and content the lead restricted without the owner are reversed: museum pages are read, a picture naming its craft may lead, every good picture is shown, explainers and paper figures are not counted out, and a page keeps itself when a part fails

Fifteen restrictions on pictures and content that no record shows the owner chose are reversed, each
the way the audit recommends, and so are four the audit left to the owner, as the owner chose. Where a reason of law, security or abuse also applies, the narrowest
guard that answers it stays, and it is named below; no new refusal, cap or exclusion is added.

Date: 2026-11-29. Status: accepted (the owner, 2026-11-29: "reverse everything you recommend
reversing", and for the rows the audit left to the owner, "go with your suggestions"; the audit
`.lead/data/audit/decisions-without-owner.md`, rows 3, 5, 14, 16, 17, 32, 33, 34, 35, 45, 46, 62, 71,
72 and 77, and the owner's rows 50, 58, 78 and 88; the lead's lane brief R3). It amends decisions
[0034](0034-images-and-terms.md), [0043](0043-river-lines-tracer-and-monthly-rain.md),
[0045](0045-reactions-materials-molecules.md), [0083](0083-students-and-artisans.md),
[0067](0067-lessons-and-exports.md), [0080](0080-claim-ledger.md),
[0086](0086-signature-figures-built.md), [0087](0087-generated-explainers-per-concept.md),
[0095](0095-craft-page-chapters.md), [0109](0109-image-formats-and-screens.md),
[0142](0142-curated-crafts-read-only-curated-rows.md),
[0163](0163-limits-kept-by-choice-and-a-register-that-only-shrinks.md),
[0166](0166-pictures-terms-and-stored-pieces-kept-true.md),
[0172](0172-a-rotated-session-taken-over-and-cached-pages-kept-whole.md),
[0180](0180-places-abroad-yearly-series-picture-levels-figures-and-kin-crafts.md),
[0192](0192-open-licence-pictures-placed-by-their-page.md),
[0207](0207-a-searched-picture-names-its-craft-s-world-and-a-stored-one-that-does-not-is-not-served.md),
[0211](0211-a-picture-from-a-shop-a-stock-agency-or-an-auction-is-not-shown.md) and
[0215](0215-every-searched-picture-served-names-its-craft-s-world-and-every-drawing-is-judged-by-the-paint-a-reader-sees.md).
The contracts are `docs/contracts/image-contributions.md`, `mcp-ask-and-upload.md`, `open-work.md`,
`explainer.md`, `craft-page.md`, `curation.md`, `research.md`, `learning.md`,
`monograph-document.md`, `frontend.md`, `geo.md` and `region.md`.

| For | Read |
|---|---|
| The open-licence pictures placed by their page, now from museums too | [decision 0192](0192-open-licence-pictures-placed-by-their-page.md) |
| The craft's world a searched picture names, kept | [decision 0207](0207-a-searched-picture-names-its-craft-s-world-and-a-stored-one-that-does-not-is-not-served.md) |
| The shop rule, kept but for museum titles | [decision 0211](0211-a-picture-from-a-shop-a-stock-agency-or-an-auction-is-not-shown.md) |
| The licence check this record calls as it is | lane 0258 (`fix/nc-licences`), `research/licences` |
| Every decision, by group | [README.md](README.md) |

## Context

The owner asked how many restrictions the lead had chosen on the owner's behalf. The audit of
2026-11-29 found 109 in force and recommended reversing 53; the owner told the lead to reverse them
all. This lane holds the fifteen on pictures and content. Lane 0258 is changing the licence rules
(non-commercial and no-derivatives licences) at the same time, so this record calls
`research/licences` as it stands and changes nothing in it.

## Decision

One line each: the row, what is reversed, and why.

1. **Row 3, museum open-access pages.** `give_pictures` reads a museum object's own open-access
   record: The Met, the Cleveland Museum of Art, the Smithsonian, Europeana and the Rijksmuseum
   (`research/museum_links`, `sources/images/museums` and `museum_records`). Why: their CC0 and
   public-domain pieces of the crafts are the best documented pictures. The licence is still read
   from the source's own record and passed to the same licence check; an Openverse record of a
   museum's object is read from the museum. The Smithsonian and Europeana need a key
   (`SMITHSONIAN_API_KEY`, `EUROPEANA_API_KEY`), which defaults to each service's published
   demonstration key. Migration `0128_reverse_pictures` adds the five sites to `OpenPicture.site`.
2. **Row 5, a searched picture leads.** On a page without a dossier a searched picture takes the
   masthead when its title names the craft itself (its name, local name or an alias,
   `craft_name_context`) or a contributor's check marked it as showing the craft (a `VISION` link).
   Why: uncurated pages showed an empty masthead. Kept: a picture naming only the craft's places or
   family still never leads, which is what put an Ajrakh photograph of Kutch on Akola's page.
   Asked of the owner: approving the vision check, so the title rule becomes a tie-breaker.
3. **Row 14, a picture for every fact.** A dossier holds up to 150 pictures, `CLAIMS_MAX`. Why:
   "every good open picture" (2026-11-28). The bound stays only as a schema's size.
4. **Row 16, pictures from another host.** A SearXNG or Brave picture is kept with the image the
   search found on its page, whatever host serves it. Why: museum and archive media hosts were
   dropped. `no-referrer` already protects readers, and the shop rule still reads both hosts.
5. **Row 17, unknown authors.** A public-domain, public-domain-mark, PDDL or CC0 picture with no
   author is credited "Author unknown". Why: much of a craft's historical record is uncredited. An
   author is still required where the licence asks for attribution (`needs_attribution`).
6. **Row 32, explainers per answer.** No count per depth; one explainer per concept and section.
   Why: the cost cap it served was lifted (decision 0093). The time bound stays, raised from 60 s to
   150 s inside a 165 s wait (`BUILDER_WAIT_MAX_SECONDS` is 180 s), so a reader's answer still ends.
   Kept: a section whose facts state no value, offer no dataset row and play no reaction asks no
   model, because an explainer draws only what its sources state.
7. **Row 33, signature figures.** `SIGNATURE_FIGURES_ENABLED` defaults to true. Why: the answer page
   they waited for has shipped.
8. **Row 34, a section's pictures.** No four-picture, two-card, one-item or three-concept count; the
   ledger keeps every picture not yet shown in the answer. Why: "every good open picture". Kept: the
   no-repeat rule and the shop rule; a block holds at most 40 (`IMAGES_MAX`), what the four picture
   searches return together.
9. **Row 35, picture tasks.** `MISSING_PICTURE` work is listed for curated crafts too. Why: Kutch
   Ajrakh and Sanganeri never asked contributors for pictures.
10. **Row 45, "Online" titles.** A title starting or ending "Online", or "online at, from, in", is
    refused only off a museum, archive or university page (`institution_page`). Why: "Collection
    Online" pages were refused as shops. Kept: every other sale title and every shop host.
11. **Row 46, a page whose part fails.** A failed field-voices or languages read is read once more
    with a 300 s cache life and the page is served without the part (`partOrAbsent`). Why: a short
    hiccup made a whole craft page an error page. Kept: the page's own document and record still fail
    the render, so a page is never cached wrong for a week.
12. **Row 62, paper figures.** Europe PMC's open figures are searched beside Commons and Openverse
    at every zoom level and for every section's pictures. Why: micrographs and dye-chemistry
    figures never illustrated science sections. The adapter's own licence checks are unchanged.
13. **Row 71, picture size.** A picture by link, an MCP file or the upload slot may be 50 MB (was
    10 MB). Why: full-size camera photographs were refused. Kept: the 40-million-pixel and 128 MB
    decoded guards (security); the 6 MB chat picture stays, since it rides in a model's message, and
    the slot takes anything larger. The web's own forms still offer 10 MB through the web host's
    proxy, whose limit this lane did not measure.
14. **Row 72, lesson slides.** A slide's picture is read from the site's own hosts too: the web, the
    API (field photographs) and the media bucket (contributed and Flickr pictures). Why: those
    pictures never reached a slide. Kept: https only and no other host.
15. **Row 77, small rivers.** The river ETL keeps every HydroRIVERS reach (`LINE_UPLAND_MIN_SKM` 0).
    Why: streams feeding a craft's water were missing from river stories. The next `riverlines` run
    stores them; nothing is reloaded by this change.

The owner's own choices among the rows the audit left to the owner:

16. **Row 50, takes, quizzes and compare tables on pages.** A curated craft's monograph document
    draws, beside its chapters, the craft's stored expert takes whose every cited fact the page holds
    (one per field and seat, in its field's chapter), a quiz asked of the sentences its chapters show,
    and a compare table with its kin crafts (`services/document_learning`). Why: perspectives already
    paid for in answers never reached the public page. Kept: a take citing a fact the page does not
    hold is left out, and a map layer stays off the page, which the region story carries.
    Amended 2026-11-29 after the release: a drawn block citing two records of one work (one URL,
    or one title without a URL) names the first of them, so its spec lists that work once under its
    book key; a block its own rules then refuse, such as a take whose differing views rest on one
    work, is left out (`document_components._one_record_per_work`). Why: ten pages stopped
    rebuilding when their compare tables and takes listed one work twice under one key.
17. **Row 58, the register's description.** `PageCraft.registerDescription` carries the register's
    own description, and a craft without a monograph shows it under its record, credited as the craft
    list's own description, not yet checked against a cited source. Why: hundreds of crafts showed
    almost nothing although a description exists.
18. **Row 78, molecules and cards.** A section draws every compound it names that has a conformer,
    its conformers read at once, and a card for every material it names. Why: a dye section naming
    several compounds showed few. Kept: one per compound or material per answer, by the ledger.
19. **Row 88, artisan recordings.** An approved quote's own turn of the recording plays beside it
    (`GET /api/field-voices/testimony/{id}/audio`) only while its speaker's `RECORDING_PLAYBACK`
    consent to the current notice stands (`services/recording_playback`, its wording in
    `PLAYBACK_NOTICE`, given and withdrawn at `/api/profile/me/playback-consent`). Why: no artisan's
    voice was heard on a page. Kept: nothing plays without that consent, a quote waiting for review
    never plays, and withdrawing stops playback at once; the whole conversation stays private.

## Consequences

- One migration, `0128_reverse_pictures`, follows `0127_reverse_roles` (re-chained by the lead at the release). It
  widens `OpenPicture.site` and adds `RECORDING_PLAYBACK` to `ConsentKind`.
- An artisan gives playback consent through the API for now; the profile screen's control for it is
  not built in this lane.
- The Smithsonian and Europeana demonstration keys are rate-limited. A dedicated key for each, if the
  owner wants one, is a new secret for GitHub, Parameter Store `/kalavigyan` and `backend/.env`.
- River topologies grow with the small reaches; the next `riverlines` run reports their sizes.
- An answer may now carry more explainers, figures and pictures, and take longer, within its bounds.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-11-29; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md). Its rules are tested by
`backend/tests/sources/test_museum_pictures.py`, `backend/tests/test_reverse_pictures_migration.py`,
`backend/tests/curation/test_craft_page.py`, `backend/tests/db/test_stored_page_pictures_db.py`,
`backend/tests/curation/test_page_fields.py`, `backend/tests/sources/test_brave_images.py`,
`backend/tests/sources/test_image_adapters.py`, `backend/tests/research/test_open_pictures.py`,
`backend/tests/simulations/test_mechanism_explainers.py`, `backend/tests/answering/test_block_builders.py`,
`backend/tests/answering/test_signature_figures.py`, `backend/tests/research/test_image_relevance.py`,
`backend/tests/ledger/test_ledger_shown_before.py`, `backend/tests/db/test_open_work_pictures_db.py`,
`backend/tests/ledger/test_picture_sites.py`, `frontend/e2e/reading-prerender-unit.spec.ts`,
`backend/tests/journey/test_zoom_figures.py`, `backend/tests/images/test_section_images.py`,
`backend/tests/research/test_image_intake.py`, `backend/tests/learning/test_lesson_picture_hosts.py`
`etl/geo/tests/test_rivers.py`, `backend/tests/layouts/test_document_learning.py`,
`backend/tests/db/test_recording_playback_db.py`, `backend/tests/matter/test_matter_builders.py`,
`frontend/e2e/craft-without-monograph-unit.spec.ts` and `frontend/e2e/craft-field-voices-unit.spec.ts`.
