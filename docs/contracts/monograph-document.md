# The monograph document

A page in the monograph form is a document: `research/monograph_document.MonographDocument`
(schema 1), which one React renderer draws. The approved Kutch Ajrakh page (decisions 0100 and
0105) is split into a shell, one fragment per component and a page-wide kit, and its static build
reassembles them so the served page stays byte for byte what the owner approved. This contract
holds the document and its route, its versions, the generated document, the page in other
languages, the authored files, the split, the kit and the golden (decision 0106, items 1 and 2);
engineers changing any of them, the renderer or a page's translations read it.

| For | Read |
|---|---|
| Why one document and one renderer draw every page | [decision 0106](../decisions/0106-one-monograph-template-for-every-page.md), items 1 and 2; [0100](../decisions/0100-ajrakh-monograph-served-as-built.md); [0105](../decisions/0105-ajrakh-page-as-structured-content.md) |
| Why articles are written in English, and how a page is translated | [decision 0107](../decisions/0107-craft-articles-in-english-with-room-for-translation.md); [0117](../decisions/0117-pages-in-other-languages.md) |
| How the web draws the document | [monograph-renderer.md](monograph-renderer.md) |
| A page's layout record and its generated document | [page-layout.md](page-layout.md) |
| The field coverage a generated document carries | [coverage.md](coverage.md) |
| A delivered component's spec | [component-specs-general.md](component-specs-general.md) |
| `TRANSLATE` tasks and the bundle's `translation` part | [open-work.md](open-work.md), Pages in other languages |
| Stored documents rebuilt, and pages refreshed, every night | [nightly-upkeep.md](nightly-upkeep.md) |

```mermaid
%%{init: {"theme":"base","fontFamily":"Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif","themeVariables":{"fontSize":"15px","primaryColor":"#F2E9FE","primaryTextColor":"#1E1B2E","primaryBorderColor":"#9148D2","secondaryColor":"#FAEECD","secondaryTextColor":"#1E1B2E","secondaryBorderColor":"#CD9200","tertiaryColor":"#F3F1FA","tertiaryTextColor":"#1E1B2E","tertiaryBorderColor":"#A7A3BC","mainBkg":"#F2E9FE","nodeBorder":"#9148D2","nodeTextColor":"#1E1B2E","lineColor":"#AA69E9","textColor":"#857F9E","edgeLabelBackground":"#F9F5FF","clusterBkg":"#F9F5FF","clusterBorder":"#D6B6FB","titleColor":"#762CB1"}}}%%
flowchart LR
  Q["GET monograph<br/>lang, version, part, tag"] --> E{"English<br/>document"}
  E -->|stored| S["MonographDocument<br/>latest version"]
  E -->|none stored| G["Generated<br/>stored English copy"]
  S --> L{"Passages<br/>translated?"}
  G --> L
  L -->|none| EN["English<br/>Content-Language en"]
  L -->|some| V["Variant<br/>drawn on each read"]
  EN --> P["Parts of 1 MB<br/>under one tag"]
  V --> P
  classDef accent fill:#762CB1,stroke:#5F1C93,color:#FFFFFF
  class E accent
```

## Where the code is

| Part | Code |
|---|---|
| The slots, `render_page`, `render_fragment`, `assemble_template` and the kit file format | `research/monograph_page.py` |
| The document, `spec_file_name`, `fragment_file_name` | `research/monograph_document.py` |
| The authored files, the document builder, storing and reading versions | `services/monograph_document.py` |
| Storing the document when it changed | `services/monograph_load.py` |
| The table | `models/monograph_documents.py` and migration `0041_monograph_documents`; migration `0045_document_language` keys stored documents by language (all rows English) |
| The route | `api/routes/craft_monograph.py`; the family and category routes `api/routes/page_documents.py` |
| The stored English copy of a generated document, its parts and tags | `services/stored_documents.py`, table `StoredDocument` (`models/stored_documents.py`, migration `0058_stored_documents`); `research/document_parts.py` and `api/document_reads.py`. A read claims a rebuild only when the stored stamp differs from the current one (or a claim is ten minutes old), and a rebuild that finds its document changed under the stamp it held reads the stamp again: when the inputs moved while it built, the copy keeps the stamp it started from and the next read builds it again; only a document that changed while its inputs stood still is reported as an input the stamp misses (decision 0190). A rebuild that changes the copy first keeps the version it replaces, its text and hash, in table `StoredDocumentVersion` (`services/stored_document_versions.py`, migration `0117_sanganeri_parity`), so a page drawn at that version still reads its rest and its edition; a page whose sections are withdrawn loses them with its copy (decision 0210), and a page keeps every replaced version in every language until a removal takes it for cause (decision 0259; the cap of 168 of decision 0219 is gone). A change that takes something off a page (an Admin's confirmed removal or edit, a shown fact retracted or rejected, a reading rejected, a contributor's withdrawal, a piece hidden) takes only that item, a component by its label or a fact by its id, out of every copy that draws it, current or kept, in every language (`stored_document_versions.redact_kept_versions`, `research/kept_redaction.py`; decision 0259), so every cited edition stays readable; only an Admin's legal takedown (`takedown` on a staged removal) drops the kept versions in every language, in its own transaction, of each page it changes, and marks that page's copy `removedAt` (migration `0118_removed`); a copy so marked is kept withheld when it is replaced (`StoredDocumentVersion.removedAt`, migration `0120_rest_after_removal`): served only to a read naming its version, never exported, and dropped once the page's refresh after that rebuild succeeds (`rebuild_wanted`, `drop_withheld`) or `REMOVED_GRACE` (20 minutes) after it was replaced (`drop_expired` in every sweep's documents step), and a rebuild that finds the marked copy unchanged clears the mark (decision 0223). The pages it changes are those of the pages it names (its refresh's, or the one page a one-page removal names) with a copy, current or kept, that draws what it removed: a fact by its id, a component by its label (`marks`); a change naming neither drops every page it names (decision 0219). Every rebuild, a first build and that drop take the page's transaction lock (`stored_document_versions.lock_page`) before they read its version, so one rebuild of a page runs at a time, and the drop first takes the removals' lock, so two removals naming the same pages in either order wait in turn (decisions 0213 and 0219) |
| The static page, the served kit and the golden | `scripts/build_monograph.py` |
| The split | `scripts/split_monograph.py` |
| The web shapes | `frontend/lib/monographDocument.ts` and `frontend/lib/componentViewContract.ts` |
| A curated craft's structure | `services/document_components.py` (the structure read from the craft page), `document_learning.py` (decision 0261: the page's quiz from its chapters' sentences in `sources`, the craft's stored expert takes whose facts are all on the page in their field's chapter, and a compare table with its kin crafts in `kin`), `document_components_parts.py` (its records as text units), `document_components_store.py` (the page it reads), `monograph_generated_structure.py` (placing it), `research/component_specs_blocks.py` (the `answer_block` kind) |
| The sections | `services/monograph_generated_sections.py` (the one writer), `services/curation_sections.py` and `scripts/publish_curated_sections.py` |
| Pages in other languages | the code table of that section, below |
| The page as a PDF and a Word document | `api/routes/page_exports.py`, `services/page_export_*.py` (its pictures in `page_export_pictures.py` and `page_export_plates.py`, its fixed words in `page_export_words.py`), `services/docx_writer.py`, the still renderer `services/export_still*.py`; the web's Download in `components/monograph/PageDownload*.tsx` and `lib/pageExport.ts` (Exports, below) |

## GET /api/crafts/{slug}/monograph

Public (`public_reader`, the anonymous read limit). The slug resolves like the craft page's (case,
merges); an unknown craft is 404 with the craft page's detail. Query: `lang` (optional, a language
tag of at most 16 characters) and `version` (optional, from 1).

- **200**: the latest stored document of that craft in the served language as JSON
  (`MonographDocument`, by alias, its `language` the row's), or, with nothing stored, the generated
  one from its stored copy (`generated_fallback(session, craft)`, the route's one adapter, which
  calls `services.stored_documents.generated_read(session, kind, slug)`) with the tag of its own
  hash and stored version. With `ETag: "v<version>-<contentHash>"`, `Content-Language`,
  `Cache-Control: public, max-age=300` for a signed-out reader (`private, no-cache` signed in) and
  `Vary: Authorization`, as every public read.
- **A language** (decision 0117): `served_language(lang)` names one of `SERVED_LANGUAGES`, the
  thirteen answer languages, and anything else asks for English. The route always resolves the
  English document first (stored, else generated); for another language it serves that page's
  variant (Pages in other languages, below) with `Content-Language` the language and the tag
  `"v<version>-<hash>-<language>-<16 hex of the served translations' digest>"`, or the English
  document with `Content-Language: en` while no passage of it is translated into that language.
  The family and category routes (`page_documents.py`) take `lang` the same way. Articles are
  written in English (decision 0107); a variant is the same page translated, never another
  article.
- **`version`**: that stored version, or the generated document when its version is that number,
  or a version of the generated document a rebuild replaced (`document_reads.generated_at`, through
  `superseded_fallback`, its adapter to `stored_documents.superseded_copy`), served as it was stored
  in English, or in `lang` drawn from that English by the page's served translations as the
  current copy is (`page_translation_serving.translated_page`, under the tag
  `"v<N>-<hash>-<language>-<16 hex>"`, never writing the page's text index), its parts read the
  same way and a rebuild the read claims still queued; otherwise 404 `This craft's monograph has no
  such version.`. The family and category routes take `version` the same way, 404 `That category's
  monograph has no such version.` (or family's). The web app's `/crafts/<slug>/v<N>` reads it, the
  address Cite this monograph gives, and so does the rest of a page drawn at that version, in its
  language (`/crafts/<slug>/shell/v<N>-<digest>[-<language>]` and
  `/categories/<slug>/shell/v<N>-<digest>[-<language>]`, both through `lib/monographRestRead`),
  which a cache can still hand a reader after the copy moved on (decisions 0210 and 0219). A
  version a removal dropped is 404 like one never kept, at the edition and the exports alike, once
  the page's refresh has expired its document tag (decision 0213), and the version a removal
  reached is never exported. The rest of a page drawn at a version that is gone is the rest of the
  current version when that is later, in the address's language (`addressedDocument`), which the
  page's slot draws as it draws its own (a rest of the page's version or a later one, never an
  earlier one); the web server's read of such a version, below the current one and served no more,
  is answered 404 and asks for the page's refresh, at most once in `REFRESH_RETRY` (10 minutes) a
  page (`document_reads.refresh_drawn`, `stored_documents.claim_refresh`,
  `StoredDocument.refreshAskedAt`; decision 0223).
- **`part`** (0 to 64) and **`tag`**: the served document, English or a variant, cut into parts of
  at most 1 MB (`research.document_parts`): `{schemaVersion 1, version, part, parts, tag, body}`,
  the content in part 0, then the shell, specs and fragments in order, under the tag
  `"<served tag>-p<part>"`. `tag` is the served document's own tag, a variant's when a language is
  served, so every part of one reading carries it. The web reads part 0, then the others with
  `version` and `tag` as part 0 named them and joins only parts of one tag; a `tag` that is no
  longer the served one is 404 `This monograph has changed since its first part was read; read it
  again from part 0.`, so an English part never joins a translated one. A part beyond the last is
  404 `This monograph has no such part.`. The family and category routes take both the same way.
- **Stored, then translated**: a generated document is read
  from its stored English copy (`services.stored_documents`), and a variant is drawn from that copy
  on each read, never stored; only the English row is kept per subject, its version and tag moving
  with the English content alone, and an approved translation moves only the variant's tag.
- **304**: `If-None-Match` names the current tag (with `Content-Language`).
- **404** `This craft's page is not a monograph document yet.`: nothing is stored and nothing is
  generated. A craft needs `CRAFT_SECTIONS_MIN` (3) published sections for a generated document
  (`enough_sections`; a family or category needs one). The web app then draws the craft without a
  monograph.

## Exports (decisions 0206, 0208, 0214)

`GET /api/crafts/{slug}/monograph/{fmt}`, `fmt` `pdf` or `docx`, with `lang` and `version` as
above, and for a family or a category page `GET /api/families/{slug}/monograph/{fmt}` and
`GET /api/categories/{slug}/monograph/{fmt}` with `lang` (decision 0208), each beside the route
that serves that page's document. Public (`public_reader`); the document is the one the page's
route serves (English, or the variant in `lang`), so a translated page exports in its language
with every passage not yet translated in English. The answer is an `ExportLink` (`format` `pdf`
or `docx`, a five-minute signed link, `Cache-Control: private, no-cache`), the file built once
under `exports/00000000-0000-0000-0000-000000000001/<sha256 of the page, the served tag, the
language, the export's edition and the language's reviewed export words>/<stored name>`, the
stored name `KalaVigyan_<Craft-Page|Family-Page|Category-Page>_<page>[_<language>]_Export_v<n>.<fmt>`
with no day, so one file serves every reader on every day (decision 0214); the link's `fileName`
and its `Content-Disposition` carry the day it is downloaded,
`KalaVigyan_<Craft-Page|Family-Page|Category-Page>_<date>_<page>[_<language>]_Export_v<n>.<fmt>`
(`naming.export_file_name`, `made_at=None` for the stored name). A file built while a picture
could not be read is filed under the start of the clock hour it was built in and used again for
that hour (`export_store.UNREAD_REUSED_FOR`); the first build that reads every picture is filed as the
complete file. A page file is built in one of `PAGE_EXPORT_BUILDS_AT_ONCE` (2) slots of its own
per process, apart from the answer and lesson files' two and the shared files' two; a request that
finds no slot free within `export_store.BUILD_WAIT_SECONDS` (5 s) is answered 503 with
`Retry-After: 30` (`BUSY_RETRY_SECONDS`). A request whose file is
not yet filed counts one build against its caller (`core/rate_limit.export_build_attempt`: 10 in 10
minutes per account when signed in, else per address, a shared answer or lesson file counted with
them), and is answered 429 with `Retry-After` over
it; a file already filed is never counted or refused. Every route queues the rebuild its read
claims (`queue_rebuild`), as the page's route does, whatever it answers. 503 `This file can't be
made right now.` when no media bucket is set or the bucket fails, 404 as the page's route, 422 for
another format. All three are built by the same services (`page_export_files.page_export_link`),
so a family or a category page is drawn as a craft page is.

- **Download on the page** (decision 0208): every craft monograph, family page and category page
  offers one Download menu with two items, PDF and Word document (`lib/pageExport.pageDownloads`,
  the path of the page's kind, slug and language), through the shared menu
  (`components/learn/DownloadList`, the list `DownloadMenu` also draws). On a craft page with a cite
  block it sits in the block's row beside Copy citation; on a family or a category page, which have
  none, it is drawn alone in the cite block's place at the page's end (`PageDownloadRow`); on an
  authored page (Kutch Ajrakh), whose cite block lies in its approved fragments, it is drawn after
  the shell's `#kv-main`, before the footer. Only the button ships with the page; the list's code
  loads when it is first pressed (`PageDownload`, a dynamic `import()` the control catches). While
  it loads the button is busy at its own width (Opening, `aria-busy`, a second press ignored) and
  opens the list when it lands; if it does not arrive, the page and the button stay as they were and
  a line beside the button says the list did not load and that pressing Download tries again, which
  loads it afresh (decision 0216).

- **The page as paper** (`page_export_document.page_export`): the title, the page's address, its
  version and its language, the reading note of a variant (`<translated> of <passages> passages read
  in <language>; the others are shown in English.`), then each chapter under its title in layout
  order: every passage unit not placed in a component, with its citation numbers (the page's
  `sources` numbers, `[1, 4]`) after its cited words, sub- and superscripts kept, and every
  component as one figure where the layout places it (a component placed in no chapter is given in
  its own chapter last). The sources end the file, numbered as the page numbers them.
- **A figure** is its kind label, its title (the spec's head title, else the component's title),
  its stills, its lines, what the page does that paper cannot (`PAPER_NOTES`: a player's steps, a
  molecule turned, a map moving through its years, a lab's choices) and its credits. Every unit
  placed in the component, or named by its spec when nothing is placed, is given in its lines; the
  figure number and a stage's ordinal, which the export numbers itself, are the only units left out.
  The builders, by kind:

  | Kind | Its still and lines |
  |---|---|
  | `timeline_map` (declared) | the site's district outlines of its places' states, the home district in terracotta, a numbered pin at each found place and each route drawn: the map at its last year with every place pinned; then each place by number with its dated points and undated facts, each route, the boundary caption, and its datasets as credits |
  | `diagram` (composed) | the panels drawn from the kit's parts, numbered, arrows between in a sequence or a before and after; each panel's label, change, text and the labels of the parts it draws; the note only when a panel moves |
  | `swatch_cards` | each colour's before and after swatches in their depicted-material tokens (a colour no token shows drawn in line work); its name, what gives it, its text and the swatches' captions |
  | `reaction_player` | the scene of the step the page opens on; every step with its species, its equation or why it has none, its conditions and where it happens |
  | `dip_player`, `stage_player` | the scene and a strip of the dips' or stages' colours; every phase or stage in order, a stage's name with its English when it is named in its own language |
  | `molecule_3d` | each model from its conformer turned to its rest (atoms in the kit's atom tokens, bonds in ink), else its 2D drawing; its name, formula and PubChem record, its atoms, note and key |
  | `label_card`, `experiment_lab`, `choice_toggle` | the seal or the stage drawings; the facts, the experiments and the figures that draw them, each choice with its result |
  | `picture_plate`, `specimen_plate` | the picture itself when it was read (Pictures on paper, below); its captions (a specimen's kicker, name and sentence) first and its credit after, as a credit |
  | every other kind | its SVG drawings (at most four), the pictures it names by their alt text, and its units |

  A scene slot that holds a kit scene (`{"parts": [...]}`, the kit-players lane, decision 0200) is
  drawn from its parts; an answer's kit figure (decision 0201) takes `export_pdf_kit.kit_figure_pdf`,
  the same renderer. A spec that does not parse is drawn from its words alone and logged.
- **Pictures on paper** (`page_export_pictures`, decision 0208): each picture a `picture_plate` or
  `specimen_plate` shows is read once, before the file is drawn, when it may be copied
  (`page_export_pictures.copyable`, decision 0258): its credit names an open licence or ND terms
  without NC (`research/licences.copied_whole` on the credit's words: CC0, CC BY, CC BY-SA, CC BY-ND,
  public domain; an ND picture is copied whole, never cropped), or it is a picture given under the
  image declaration (its `src` the contributed address `/api/crafts/contributed/<id>`, its credit
  not a "Photo: " credit, and not a themed drawing, which paper cannot read). NC, all rights
  reserved and any other credit naming no licence are never copied. A Commons
  file is read at the standard Commons width that fits the paper column (178 mm at 150 dpi, 1051
  px, so 1280; never wider than the file, the file itself under 330 px;
  `commons_urls.commons_fitting_width`), a picture the site serves itself (`/monographs/...`) from
  the page's own site; both through `picture_files` with its hosts (Commons, Openverse and the
  site's `PUBLIC_WEB_URL`, `PUBLIC_API_URL` and media bucket hosts, decision 0261, https only), at most four at once (`PICTURE_READS_AT_ONCE`), each
  within 10 s of its own read (`PAGE_PICTURE_SECONDS`, decision 0214), so a slow picture leaves no
  other unread. A picture read is flattened, one at a time, to a JPEG at most 1600 px a side and drawn
  under the figure's title (PDF up to 120 mm high; Word up to 150 by 110 mm as
  `word/media/figure<n>.jpeg`, its alt text as the description). One that was not read, or whose
  licence forbids a copy, is given by `Picture: <alt text>` and its credit, and the figure's note
  says which (`PICTURE_UNREAD`, `PICTURE_CLOSED`); one whose licence forbids a copy is also linked:
  the address its credit links (its page) follows the credit (`PageTexts.link`, decision 0258;
  `PAGE_EXPORT_EDITION` 3, so no file made before is served again).
- **Fixed words** (`page_export_words`, decision 0208): the words the export writes itself (the
  Sources heading, the reading note, the paper notes, the kind labels, the labels Drawn, Given by,
  Swatches, Key and Picture, the phrases of a home place, a resting step, a lab's figure, a swatch's
  change and a route, the picture notes) are interface words of decision 0157 keyed `export.heading`,
  `export.note`, `export.paperNote`, `export.kind`, `export.label`, `export.phrase` and
  `export.pictureNote` with the English the code holds (`EXPORT_WORDS`). A language whose entry is
  reviewed draws its text; every other word is English and, in Word, marked `w:lang="en"`.
- **The still renderer** draws at rest, light theme, from the design tokens: a component's own
  drawing (paths with every command, shapes, text, transforms, gradients by their first stop;
  textures, masks and filters left out), the kit's parts with the web kit's own path data
  (`frontend/components/artkit/parts/`), a conformer, swatches and the district outlines. A PDF
  draws it as vectors (`export_pdf_still.draw_still`); a Word document holds it as a PNG 1000 px
  on its long side (`export_still_png.still_png`) with its lines as text beneath, so a translated
  label is never drawn in a picture.
- **The files**: the PDF through `PdfWriter` (fpdf2, HarfBuzz, the Noto font of the page's script);
  the Word document written as WordprocessingML with the standard library (`docx_writer`):
  `[Content_Types].xml`, `_rels/.rels`, `docProps/core.xml`, `word/styles.xml` (named styles in the
  design's ink and indigo), `word/document.xml` (runs in bold, italic, sub- or superscript, each
  with its passage's `w:lang`, right to left for Urdu) and one `word/media/figure<n>.png` per still
  and `word/media/figure<n>.jpeg` per picture.

## The document

| Field | Holds |
|---|---|
| `schemaVersion` | 1 |
| `subjectKind`, `subjectSlug` | `craft` (or `family`, `category`) and its canonical slug |
| `language` | the document's language, a BCP 47 tag (`LANGUAGE_TAG`), `en` unless written otherwise |
| `title` | the subject's name (`Craft.name`; the master list's name offline) |
| `version` | the stored version, from 1; a document built but not stored is version 1 |
| `content` | the page's `MonographContent` (decision 0105): sources, citations, citation facts, data, text units, components and layout, and on an authored page its chapter names (`chapters`, decision 0164): one `{key, title, rail}` for each chapter of the layout, once and in its order, `title` the name its chapter menu and section give it and `rail` the shorter name its rail gives it; left out when absent, as in a generated document |
| `specs` | for each component whose spec file exists, that spec (a JSON object) |
| `fragments` | for every other component, its markup with its unit and data slots filled |
| `pageUrl` | `<site>/crafts/<slug>`; the site is `PUBLIC_WEB_URL` when stored, `PREVIEW_SITE` offline |
| `coverage` | a generated document's field coverage (`coverage.md`); left out when absent, as in an authored document |

Every component is drawn exactly once, from its spec or its fragment; a spec or fragment for a
component the content lacks is refused (`MonographDocument`'s validator). A fragment's unit slots
hold exactly the markup `render_nodes` writes (sentences, citation buttons, marks), so the
renderer's text units and the fragments agree. A unit's text writes `&`, `<`, `>`, `"` and `'` as
entities (`&#x27;` for the apostrophe), as React's server render writes them and as the approved
page spells them where it was drawn that way (decision 0164).

**Components inside components.** A component whose element lies inside another component's
element stays inside the outer fragment as its own slot, `<kv-slot component="<label>"></kv-slot>`,
and its layout entry's `within` names the outer component (27 on the Ajrakh page). The renderer
draws the inner component (from its spec or fragment) where that slot is, and never at top level.
A fragment holds no other slot.

## Versions

`MonographDocument` (table): `id`, `subjectKind`, `subjectSlug`, `language` (default `en`),
`version` (unique per subject and language, at least 1), `document` (JSONB, the document with its
version and language), `contentHash`, `createdAt`. One row per version of a language; rows are
never changed. Migration `0045_document_language` added `language` (existing rows `en`, also
written into their JSON) and moved the unique key to subject, slug, language and version; its
downgrade keeps only the English rows.

| Function | Does |
|---|---|
| `store_document(session, document)` | the one writer. `contentHash` is the SHA-256 of the document's JSON (by alias, keys sorted, compact) without `version` and `language`, the row's key. When it equals the latest row's of that language, nothing is stored and it returns `None`; otherwise it stores the next version of that language and returns its number |
| `stored_document(session, subject_kind, slug, language="en")` | the latest version as a `MonographDocument`, or `None` |
| `document_row(session, kind, slug, language=, version=)` | the latest row, or that version's (the route serves its JSON without validating it again); `latest_document_row` is the latest |
| `load_monograph` (`python -m app.scripts.load_monograph`, each deploy's `rebuild_stale_pages` before the page snapshots, and the nightly reload) | stores the document of a craft with authored content after its sections and components; its report's `documentVersion` is the version it stored, or `null` when the document was unchanged or the craft has no authored folder. A folder named by another slug than the craft's is refused |

## The generated document

`services/monograph_generated_assembly.assembled_document` builds a page without authored content
from its published sections, registered components, curated pictures and `PageLayout`:

| Chapter | Holds |
|---|---|
| `opening`, first | the masthead picture (the HERO role, its caption and credit units within it), the label units (`masthead-kicker` `p` with the "Monograph" and family spans, `masthead-title` `h1`, then `dt`/`dd` pairs `Place` and `GI`) and the lede: the first three sentences of the OVERVIEW section that the layout does not place elsewhere |
| every other chapter | its title, an `h2` unit `chapter-<key>` (`chapter_title`: "`Why <first state>`" or "Where it is made", "Market and GI" only with a GI), then its pictures, its sections (an `h3` section title unless it repeats the chapter's; a field's section, its fact grid and its components sit in the chapter `coverage_chapters.FIELD_CHAPTERS` names, rule 23 of the page checklist, `coverage.md`) and its components |
| `sources`, closing | its `h2`, under which the renderer lists the sources |

A registered component a contributor delivered (`component-specs-general.md`) is drawn from the
spec it was approved with: its units become the page's units `u5001` and on, held within it and
cited from the facts they rest on, so its numerals are the page's like every sentence's. The
colour key the site draws in `chem` from the page's stage, dye and mordant colours (decision 0197,
`page-layout.md`) holds its units the same way, from `u8901` on.

A picture's spec is the full `PicturePlateSpec` (`checked_spec`, every field written); a picture
whose file is off the picture contract is left out.

Each of its sources carries the stored source's `kind` (`Source.kind`, one of `SOURCE_KINDS`,
written by `monograph_generated_units.stored_source`; decision 0183), the page's own and its kin
crafts' alike, so the renderer draws the sources chapter in the approved page's groups
(`monograph-renderer.md`, Sources). The field is optional and left out when absent: an authored
document's sources carry none, so Kutch Ajrakh's stored document is unchanged, and a generated
document stored before the field carries none until its stored copy is rebuilt, which the page
code's fingerprint in its stamp brings about. The schema version stays 1, as it did when
`chapters` and a unit's `lang` were added: an older reader of the document loses nothing it read.

### Facts no section cites

A field's facts that a reader can see (`retrieval.md`, A fact a reader can see) and that no published
section or curated structure of the page cites are listed in the field's chapter until a
section is written (`services/craft_page_unwritten.py`, decisions 0149 and 0158): after the field's
written sentences and fact grid, or under the field's `h3` title when it has no section, every such
fact (the strongest level first, then by text; decision 0260), each an `li` unit
`fact-<field>-<id>` whose text is the fact's statement, carrying its claim id and cited like every
sentence (a closed page's quote is left out, as everywhere). The chapter is the one the field belongs
to (`coverage_chapters.FIELD_CHAPTERS`, the map coverage and the landing read), whatever concept the
fact is about. The renderer draws consecutive `li` units as one cited list (`CitedList`,
`monograph-renderer.md`), twelve at rest and the rest behind a Show all button with `aria-expanded`. The facts are the subject's own fact-level facts filed under the field
(`open_work_counts.owned_facts`, the facts coverage counts), so a field the coverage counts is never
empty on the page. A field with only listed facts is carried as a section of version 0, so the
document's version still sums its written sections. A fact is not listed while a section's sentence,
a curated text item or a curated figure cites it (`monograph_generated_structure.shown_claim_ids`), so
a fact a figure shows is shown once, and it leaves the list once a section or the curated structure
cites it.

A curated craft lists the same way: a fact its dossier does not hold (a contributor's, or one an
answer wrote back) that no curated sentence and no curated figure cites is listed under its own field,
and is not also written into the prose of the discipline its concept gives
(`with_page_claims(..., listed=...)`, below). The authored Kutch Ajrakh page lists none: its chapters
are written by hand.

### A curated craft's sections

The curation import (`import_dossier`, and `import_category` for a category) publishes one
`ArticleSection` per field its dossier covers, after the claims are written
(`curation_sections.publish_dossier_sections`): the dossier's claims in dossier order, each
sentence the stored claim's text citing that one claim (`claimIds: [curated_id(slug, key)]`), for
every claim that is visible and cited (`knowledge_view.claims_by_id`) and not a hypothesis. The
writer is `monograph_generated_sections.publish_section`, which `load_monograph` shares: an equal
section is left alone, a changed one is `SUPERSEDED` by the next version, and a field the dossier no
longer covers has its section superseded (`retire_sections`). A craft with authored content (Kutch
Ajrakh) is skipped: its monograph writes its sections. The outcome's `changed` counts `sections`
written or retired, so a second import changes nothing. `python -m app.scripts.publish_curated_sections`
(optional `--directory`) publishes them for every dossier file without importing it again (the
backfill of the live database); it prints `{written, unchanged, waiting, refused}` (waiting: a
subject the database does not hold yet) and exits 2 when a file does not parse.

### A curated craft's structure

A curated craft's generated document also carries what its craft page draws from the dossier's
structure (`document_components_store.subject_structure`): the page's stored `OPEN` snapshot when
its stamp is current, else the page built from the stored rows (`craft_page_snapshots.built_page`),
read into a `DocumentStructure` (`document_components.document_structure`). Items an answer or a
contribution brought (`origin`) are left out.

- **Figures**: each block of a kind the web draws (`DRAWN_BLOCK_KINDS`: the process ladder, reaction
  player, region story, climate, seasons, supply map, timeline map, market and GI record, material
  cards, molecules, measures, concept graph, zoom story, the four signature figures and, since
  decision 0261, a quiz, a compare table and an expert take) becomes one
  component of kind `answer_block` (`research/component_specs_blocks.AnswerBlockSpec`): `block`
  (the answer `Block`), `figure` (`{kind FIGURE or TABLE, number, title}` from the chapter item's
  figure head, numbered through the page in layout order, figures and tables apart, or null) and
  `sources` (`[{key, ref}]`: every source any citation inside the block names, as the
  `SourceRef`, and its key in the document's source book, so the block's numerals are the page's).
  Two records of one work (one URL, or one title without a URL) are cited as the first of them, so
  the work is listed once; a block its own rules then refuse is left out (decision 0261).
  A source the page does not list is read from `Source` (never a restricted one); a block citing a
  source that cannot be read is left out. The label is `<slug>/blocks/<block id>`, in the chapter
  the page puts it; `answer_block` is a document kind (`component_kinds.DOCUMENT_KINDS`), never a
  stored piece.
- **Records as text**: key facts (`dt` label, `dd` cited value) lead At a glance; the record
  ("In the record", or "The place and its resources" when its entries name a factor), places,
  communities, where the sources differ and open questions follow their chapter's prose under one
  `h3` each, as `dt`/`dd` runs (a repeated label is written once); each `dd` cites the claims its
  sentence cites. Hypotheses no figure shows close the sources chapter as `li` units under
  "Hypotheses". A run whose claims are not all visible is dropped, with its label and heading.
- **No repetition**: a section sentence whose claims a figure or record already shows is not
  repeated in its field's prose (the lede keeps its three); a picture a figure shows is not placed
  again as a plate, unless it is the masthead photograph.
- **Every claim the page shows**: a cited claim of the page that no section, no structure and no
  field's list (Facts no section cites, above) shows is added to the text of its discipline
  (`with_page_claims`): a claim filed under no field. So the document
  shows every cited claim the tabbed page showed, each once.

## Pages in other languages (decision 0117)

| Part | Code |
|---|---|
| Passages, their hash, their texts | `research/translation_passages.py` |
| A page's passages, its components' labels among them | `research/page_passages.py`, `research/spec_texts.py`, `research/shown_text.py` |
| The gates | `research/page_translation_gates.py` |
| The variant | `research/page_translation_variant.py` |
| The document's `translation` | `research/document_translation.py` |
| The bundle's `translation` part, statuses, `task_problem` | `research/page_translations.py` |
| The site's views | `research/page_translation_views.py` |
| The tables (`PageTranslation`, `PageTextUnit`, `TranslationReader`) | `models/page_translations.py` and migration `0059_page_translations` |
| Proposing, previewing, serving | `services/page_translations.py`, `services/page_translation_preview.py`, `services/page_translation_serving.py` |
| Review | `services/page_translation_review.py` and `services/translation_readers.py` |
| The routes | `api/routes/page_translations.py` |
| The web side | `frontend/lib/documentLanguages.ts`, `lib/translationContract.ts`, `lib/documentVariant.ts` (a draft's variant, for the preview page) and `components/monograph/DocumentLanguages.tsx` |

```mermaid
%%{init: {"theme":"base","fontFamily":"Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif","themeVariables":{"fontSize":"15px","primaryColor":"#F2E9FE","primaryTextColor":"#1E1B2E","primaryBorderColor":"#9148D2","lineColor":"#AA69E9","textColor":"#857F9E","transitionColor":"#AA69E9","transitionLabelColor":"#857F9E","stateLabelColor":"#1E1B2E","stateBkg":"#F2E9FE","compositeBackground":"#F9F5FF","compositeTitleBackground":"#F2E9FE"}}}%%
stateDiagram-v2
  [*] --> REJECTED: a gate refuses
  [*] --> DRAFT: a newcomer, waiting
  [*] --> IN_REVIEW: served, drawn for review
  [*] --> APPROVED: served at once
  DRAFT --> APPROVED: a reader approves
  DRAFT --> REJECTED: rejected with a note
  IN_REVIEW --> APPROVED: a reader approves
  IN_REVIEW --> REJECTED: rejected with a note
  APPROVED --> SUPERSEDED: a later one served
  IN_REVIEW --> SUPERSEDED: a later one served
```

- **A passage** is a text unit with a letter outside a fixed mark (`i`, `sub`, `sup`: names in
  italic, botanical names, verbatim quotes, formula parts), the masthead title aside: a name is
  never translated. A component's reader labels are passages too (decision 0206,
  `research/page_passages.page_passages`): every string of its spec typed `Label` and every
  species name (`ShownRich`), both marked `SHOWN_TEXT` in `component_specs_science_parts`, keyed
  `<component label>#<path>` (`steps.0.name`), with tag `label`, the component's chapter and no
  claims; its `formula`s, keys, ids, colours, numbers and drawings are never passages, nor a
  stage's `name` when the stage is named in its own language (`local`). Its **texts** are its string leaves in document order, `fixed` the indices
  inside a fixed mark, `cited` those inside a `cite` mark. Its **hash** (`unit_hash`) is the
  SHA-256 of `{"claims": sorted claim ids, "nodes": the nodes with each cite mark's g and key
  removed}` (JSON, keys sorted, compact): the words and the claims a sentence rests on, not how
  its sources happen to be numbered.
- **A translation** is one text for each English text, in order, for a passage named by its key and
  the hash of the English it translates. The gates run in order, each stopping the rest when it
  fails:

  | Gate | Passes when |
  |---|---|
  | `CURRENT` | the hash is the current English passage's |
  | `SHAPE` | one text for each, every fixed text exactly as it stands, the cited text not empty |
  | `KEPT` | `research/translation.translation_problems`, the answers' rule: every number, unit, formula and pH kept, none added, the prose written in the language's script |
  | `ADDED` | at most 3 times the English prose plus 40 characters, and no link the English lacks |

  Citations are never translated: the served passage takes every mark, citation and attribute from
  the current English passage and only its texts from the translation, so it keeps that sentence's
  citations whatever the translator sent; quotes stay in the popover in their source's language.
- **Placed by trust tiers** (`trust_tiers.tier_placement` with the review switch of the bundle's
  origin); `APPROVED` and `IN_REVIEW` are served:

  | Who translated | Placed |
  |---|---|
  | a Professor or above who reads the language (`TranslationReader`) | `APPROVED` at once |
  | a proven account | `APPROVED`, or drawn `IN_REVIEW` |
  | a newcomer | `DRAFT` (waiting) |
  | the rest | as the switch says |

  A refused passage is kept `REJECTED` with its checks. A served translation supersedes the earlier
  served one of the same passage and hash (`SUPERSEDED`).
- **Review.** `GET /api/knowledge/translations/review` (Professor and above) lists `DRAFT` and
  `IN_REVIEW` translations in the languages the reviewer reads, oldest first, each with its English,
  its texts, its checks and whether its English is still current; `POST .../{id}/approve` and
  `.../reject` (a note required) decide one and refresh its page. A reviewer never decides their
  own translation (a Master Admin may, decision 0259), nor one in a language they do not read; `GET`/`PUT
  /api/knowledge/translations/languages` read and set the languages a Professor or above reads.
- **The variant** (`variant_content`): each passage whose current hash has a served translation
  is drawn from its texts with `lang` the language; every other passage keeps its English and
  `lang: "en"`, and is counted `held` when its key had a served translation of an earlier English
  passage (the English changed, so the translation is held until the passage is translated again).
  Units that are not passages keep no `lang`. The document's `language` is the language and its
  `translation` is `{sourceLanguage "en", sourceVersion, script, direction, passages, translated,
  held}`, labels counted with units; a spec's labels are drawn from their served translations and
  everything else in it, and the fragments, data and source book, are the English document's. An authored
  page's shell is drawn again from its template with the variant's units (`authored_document`);
  `render_nodes` wraps a unit with a `lang` in `<span lang dir data-script>` (`data-script` `Aran`
  for Urdu, else the language's script) or `<span lang="en" dir="ltr" data-fallback="en">`, and
  the web's `UnitView` sets the same attributes, so a reader and a screen reader always know which
  language a passage is in and the page marks each English passage with the word English.
- **The index** (`PageTextUnit`): every passage of a page's English document, its position, hash,
  chapter, tag and leaves, under the document's tag (`v<version>-<content hash>`), filed with the
  index's edition (`-i2` since a component's labels joined it, decision 0206): an index of an
  earlier edition reads as no index, so every page is indexed again once. The monograph
  routes, the translation view and every translation part write it again when the tag changed, so
  open work counts passages without building documents.
- **Reads.** `GET /api/pages/{kind}/{slug}/languages` (public): each answer language the page is
  offered in or translated into, with its label, autonym, script, direction, passages, translated
  (served) and offered. `GET /api/pages/{kind}/{slug}/translations/{language}` (public; `state`,
  `offset`, `limit` up to 200): the page's passages with their state (`TO_TRANSLATE`, `HELD` with the
  earlier translation, `WAITING`, `TRANSLATED` with its texts) and counts, for the site's form.
- **Proposing** is a page bundle's `translation` part (`page_proposals.PageTranslationPart`:
  `language`, up to 40 `passages` of `{key, source_hash, texts}`, `task_key`, `note`), through
  `preview_page` (drawn in place, authored pages too, each passage `SHOWN` or `REFUSED`, nothing
  stored) and `propose_page` (one report per passage, `ACCEPTED` or `REFUSED`), over MCP and from
  the site (`POST /api/knowledge/pages`, `/preview`).
- **On the web**: `/crafts/<slug>/<language>` and `/categories/<slug>/<language>` draw the page
  in that language (an untranslated language redirects to the English page), every document page
  lists its translated languages as links (`DocumentLanguages`, its note saying how many passages
  read in the language), the page's metadata names them as `hreflang` alternates with `x-default`
  English, and `/contributions/translations` is the site's form and the reviewers' queue.
  `/preview/translation` draws Kutch Bandhani with a Hindi draft of its three lede sentences
  (`lib/translationPreview.ts`), the capture of decision 0117.

## The authored files

```
backend/app/data/monographs/
  kit/monograph.css, kit/monograph.js       the page-wide styles and scripts, in parts
  <Slug>/content.json                       MonographContent
  <Slug>/template.html                      the shell
  <Slug>/fragments/<label>.html             one per component, "/" in the label as "__"
  <Slug>/specs/<label>.json                 a component's spec, when its kind has a view
```

**Slots.** `<kv-slot unit="u0001">`, `<kv-slot data="kv-cites">` (decision 0105),
`<kv-slot component="<label>">` (a component's fragment) and `<kv-slot kit="<file>#<part>">` (a
kit part), each followed by `</kv-slot>`. The shell holds the slots of the top-level components and
of the kit; a fragment holds unit and data slots and the slots of the components inside it, never a
kit slot.

**The kit.** Every `<style>` outside the components (the page styles and `kv-release-fixes`) and
every inline `<script>` of the body without `type` or `src` (the page script and the boxes' boots)
moved into the kit; the head's theme script, which runs before paint, stays in the shell, and the
model explainer's own `<style>` stays in its fragment. A kit file is its parts in order, each a
marker line (`@kv-part <name>;` in CSS, `"kv-part <name>";` in JavaScript), the part's text and a
newline that is not part of it. A part may not hold a marker line.

```mermaid
%%{init: {"theme":"base","fontFamily":"Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif","themeVariables":{"fontSize":"15px","primaryColor":"#F2E9FE","primaryTextColor":"#1E1B2E","primaryBorderColor":"#9148D2","secondaryColor":"#FAEECD","secondaryTextColor":"#1E1B2E","secondaryBorderColor":"#CD9200","tertiaryColor":"#F3F1FA","tertiaryTextColor":"#1E1B2E","tertiaryBorderColor":"#A7A3BC","mainBkg":"#F2E9FE","nodeBorder":"#9148D2","nodeTextColor":"#1E1B2E","lineColor":"#AA69E9","textColor":"#857F9E","edgeLabelBackground":"#F9F5FF","clusterBkg":"#F9F5FF","clusterBorder":"#D6B6FB","titleColor":"#762CB1"}}}%%
flowchart LR
  A["Authored files<br/>shell, fragments, specs"] --> B["build_monograph"]
  K["Kit parts<br/>CSS and JavaScript"] --> B
  C["content.json"] --> B
  B --> P["Static page<br/>kutch-ajrakh/index.html"]
  B --> S["Served kit<br/>monograph.css, monograph.js"]
  B -.->|check| D["Every file that<br/>differs from its build"]
  classDef accent fill:#762CB1,stroke:#5F1C93,color:#FFFFFF
  class B accent
```

**The static page.** `python -m app.scripts.build_monograph` (from `backend`) writes
`frontend/public/monographs/kutch-ajrakh/index.html` from the shell, the fragments, the kit and the
content, and the served kit `frontend/public/monographs/kit/monograph.css` and `monograph.js`:
each the file's parts joined, without markers. The served `monograph.js` opens with one line,
`/* eslint-disable react-hooks/rules-of-hooks -- ... */`, because the web app's lint reads the
kit's plain `useSpeech` function as a React hook. `--check` lists every page or kit file that
differs from its build, and the backend tests fail until they agree. Never edit the served files.

**The split.** `python -m app.scripts.split_monograph Kutch-Ajrakh` ran once to cut the approved
template into the shell, fragments and kit. It reads the template the current files assemble, so it
can be run again and writes the same files. It refuses an anchor that is not `#id` or
`[attribute="value"]` or does not select exactly one element, a layout whose `within` differs from
where the page puts a unit or component, and a page whose page-wide blocks the kit does not name.
For the split two anchors were corrected to select the component's whole element (the GI card,
`[class="label-card gi"]`; how this answer was made, `[class="kv-made-fold"]`) and the nested
components' layout entries got their `within`.

## The golden

`shared/monograph.document.golden.json` is Kutch Ajrakh's document as the builder writes it, with
the preview site:

```
cd backend
python -m app.scripts.build_monograph --document Kutch-Ajrakh --out ../shared/monograph.document.golden.json
```

`tests/research/test_monograph_authored.py` fails until it matches; write it again whenever the
content, a fragment or a spec changes (a kind's spec landing moves that component from `fragments`
to `specs`).

## How this document is kept true

| Claim | Kept true by |
|---|---|
| The answer block spec | `tests/research/test_component_specs_blocks.py` |
| The structure from Kutch Ajrakh's golden craft page, every claim of the page in the document | `tests/layouts/test_document_structure.py` and `tests/layouts/test_generated_structure.py` |
| Sections at import, in order, a supersede, a category, the backfill | `tests/db/test_curated_sections_db.py` |
| Every cited claim and figure of the craft page of Bastar Dhokra, Kutch Bandhani and Bagru in its document | `tests/db/test_curated_documents_db.py` |
| The slots and the kit format | `tests/research/test_monograph_slots.py` |
| The split's rules, its round trip on Ajrakh, one fragment per component that is the element its anchor selects, every slot where the layout puts it, the kit equal in the page and the served files | `tests/research/test_monograph_split.py` |
| The builder, specs over fragments, the hash, the golden | `tests/research/test_monograph_authored.py` |
| The static build byte for byte, a unit's entities, Kutch Ajrakh's chapter names as its rail and menu give them | `tests/research/test_monograph_page.py` |
| The route | `tests/public/test_craft_monograph_route.py` |
| A new version stored, an unchanged one not, each language its own versions, the load | `tests/db/test_monograph_document_db.py` |
| The key | `tests/test_document_language_migration.py` |
| Parts, their budget and their tag | `tests/test_document_parts.py` and `tests/layouts/test_page_document_routes.py` |
| A generated document stored, served and rebuilt, and a variant drawn from its stored English copy | `tests/db/test_stored_documents_db.py` and `tests/db/test_translated_documents_db.py` |
| What a removal, an edit, a retraction or a withdrawal leaves of a page's kept versions, a one-page removal and a reading's review in the stamp, one rebuild of a page at a time | `tests/db/test_removed_versions_db.py`, `tests/db/test_published_process_db.py` and `tests/db/test_stored_documents_db.py` |
| Only the pages whose copies draw what a removal took cleared, two crossing removals waiting in turn, the cap of kept versions per page and language and the revalidate time it is chosen from | `tests/db/test_kept_versions_db.py` and `tests/contracts/test_kept_copies_contract.py` |
| A kept version read in a page's language without writing its index, and by the family and category routes | `tests/db/test_translated_documents_db.py`, `tests/public/test_craft_monograph_versions.py` and `tests/layouts/test_page_document_routes.py` |
| The documents of a craft, a family and a category | `tests/db/test_generated_documents_db.py` |
| A field's facts no section cites, listed in its chapter; on a curated craft one contributed fact per field in that field's chapter, after its curated sentences, a closed source cited unquoted, a fact a figure shows never listed | `tests/db/test_unwritten_facts_db.py`, `tests/db/test_curated_listed_facts_db.py` and `tests/layouts/test_generated_structure.py` |
| The generated layout, chapter titles, the lede, the section minimum, the picture specs | `tests/layouts/test_generated_document.py` and `tests/layouts/test_generated_chapters.py` |
| Texts, fixed and cited, the hash | `tests/research/test_translation_passages.py` |
| Each gate | `tests/research/test_page_translation_gates.py` |
| The fallback, citations from the English, the hold, the marks the renderer writes | `tests/research/test_page_translation_variant.py` |
| Languages, priority, the task key, the part | `tests/research/test_translation_regions.py` |
| The web's codes, scripts and names are the server's | `tests/research/test_document_language_seam.py` |
| The translations' tables | `tests/test_page_translations_migration.py` |
| Placement, the variant, the hold on change, the preview | `tests/db/test_page_translations_db.py` |
| The tasks, a claim completed, review | `tests/db/test_translation_work_db.py` |
| The languages on the web | `frontend/e2e/document-languages-unit.spec.ts` |
| A component's labels offered, a native name and formulas never, a label put back where it was read, the fixture page's offers, a translated unit of each new kind drawn and an untranslated one in English, the served variant's specs | `tests/exports/test_export_languages.py` |
| Each new kind as its figure, every unit of a component in it, Kutch Ajrakh whole | `tests/exports/test_page_export.py` |
| The still renderer: paths, paints, drawings, kit parts, a composed diagram, a kit scene, a molecule, swatches, a map, the PDF and the PNG, an answer's kit figure | `tests/exports/test_export_stills.py` |
| The PDF's text and drawings, the Word document's parts, Kutch Ajrakh's files, the filed link, its stored name and its download name, one file over two days | `tests/exports/test_page_files.py` |
| A picture read at its paper width and embedded, caption first and credit after; one not read, or under a licence that forbids a copy, given by its alt text and credit with a note; Kutch Ajrakh's ten pictures read from its own site; a slow picture left unread and the others read in their own time | `tests/exports/test_page_pictures.py`, `tests/sources/test_commons_urls.py`, `tests/learning/test_export_store.py` |
| A reviewed export word drawn and an unreviewed one English and marked so; the words a file is made from | `tests/exports/test_export_words.py`, `tests/test_interface_words_data.py` |
| A family and a category page exported through their routes with their parts, a craft page's picture read at the paper width, 404 and 422 | `tests/db/test_page_exports_db.py` |
| A stale page's export queues its rebuild and a current one's none; a page export with no free slot answered 503 with a retry while an answer export still runs; a caller over the build allowance answered 429 while a filed file and another caller are served; a file made while a picture was unread used again for its hour; the wait for a slot and the admission | `tests/exports/test_page_export_routes.py`, `tests/learning/test_export_store.py` |
| Download's two items on a craft, a family and a category page, beside Copy citation or alone, and after Kutch Ajrakh's untouched main | `frontend/e2e/page-download-unit.spec.ts` |
| Download busy at its own width while its list loads, a list that does not arrive said in words with the page and the button kept, and the list opened on the next press | `frontend/e2e/page-download-unit.spec.ts`, `frontend/e2e/page-download.smoke.spec.ts` |

Test paths are relative to `backend/`, but the web's, which is relative to the repository. Last
reviewed: 2026-11-20, every path here checked against the code on 2026-11-22, and the exports'
rows on 2026-11-25. Re-read it when a document field, the route's answers, a slot, the
kit format, a translation gate or the golden changes.
