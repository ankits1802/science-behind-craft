# Image contributions

Pictures that readers with the right to propose knowledge give to a craft: photographs, drawings
and AI-made illustrations, and open-licence pictures from Wikimedia Commons, Openverse, Flickr or a
museum's open-access collection that a contributor's agent gives by their page (decisions 0192 and 0261). Each is declared or has its licence
read by the server, checked on our side, screened, stored privately, and shared on approval. A Professor's, Admin's or Master Admin's picture is approved at once when the
screen clears it; anyone else's, and every picture the screen flags or could not look at, waits for an Admin.
Engineers, reviewers and a contributor's agent (over MCP) read it before a picture is given or decided.

| For | Read |
|---|---|
| Why pictures are taken this way | [decision 0101](../decisions/0101-knowledge-architecture-for-every-craft.md), items 12 and 17; [0104](../decisions/0104-image-contributions-intake.md); [0109](../decisions/0109-image-formats-and-screens.md); [0192](../decisions/0192-open-licence-pictures-placed-by-their-page.md) for open-licence pictures; [0258](../decisions/0258-kalavigyan-is-non-commercial-so-nc-and-nd-terms-are-shown-on-its-pages-nc-never-leaves-them-and-nd-is-never-cropped.md) for NC and ND ones |
| The declaration's own words | [legal/image-declaration.md](../legal/image-declaration.md) |
| Giving a picture from a chat, and upload links | [mcp-ask-and-upload.md](mcp-ask-and-upload.md) |
| Where an approved picture is placed | [craft-page.md](craft-page.md), Contributed pictures |
| `MISSING_PICTURE` tasks and drafts | [open-work.md](open-work.md) |

```mermaid
%%{init: {"theme":"base","fontFamily":"Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif","themeVariables":{"fontSize":"15px","primaryColor":"#F2E9FE","primaryTextColor":"#1E1B2E","primaryBorderColor":"#9148D2","lineColor":"#AA69E9","textColor":"#857F9E","transitionColor":"#AA69E9","transitionLabelColor":"#857F9E","stateLabelColor":"#1E1B2E","stateBkg":"#F2E9FE","compositeBackground":"#F9F5FF","compositeTitleBackground":"#F2E9FE"}}}%%
stateDiagram-v2
  [*] --> AWAITING_FILE: declared
  AWAITING_FILE --> PENDING: file passes, waits for an Admin
  AWAITING_FILE --> APPROVED: CLEAR, a Professor or above
  PENDING --> APPROVED: an Admin approves
  PENDING --> REJECTED: refused with a note
  AWAITING_FILE --> WITHDRAWN: taken back
  PENDING --> WITHDRAWN: taken back
  APPROVED --> [*]: shared, never revoked
```

## Who may do what

| Action | Capability | Roles |
|---|---|---|
| Declare, upload, list own, withdraw | `PROPOSE_KNOWLEDGE` | every role |
| Review the queue, approve, reject | `REVIEW_CONTRIBUTIONS` | Admin, Master Admin |

A reviewer never decides their own picture, but a Master Admin may decide their own (decision 0259),
and the Review page lists a Master Admin's own waiting pictures for that; a Master Admin may also
stage the decision on their own waiting picture over MCP, and confirms it in one click (decision 0276).

## Routes (`/api/contributions/images`)

| Route | Body | Answer |
|---|---|---|
| `POST ""` | `ImageDeclaration` | 201 `ImageContributionView`, status `AWAITING_FILE` |
| `POST /batch` | `ImageBatch` | 201 `ImageContributionView[]`, each `AWAITING_FILE`, under one `PictureDeclaration` (channel `WEB`) |
| `PUT /{id}/file` | the picture's bytes (any accepted format, at most 50 MB) | `ImageContributionView`, `PENDING` or `APPROVED` |
| `GET /mine` | none | `ImageContributionView[]`, newest first, at most 100 |
| `POST /{id}/withdraw` | none | `ImageContributionView`, `WITHDRAWN`, only while the picture waits for its file or for review; an approved picture stays (409): consent cannot be revoked |
| `GET /review?state=PENDING` | none | `ImageQueue {status, items[]}`, oldest first, at most 100 |

A picture is approved or rejected on the review queue, `POST /api/review-queue/IMAGES/{id}/approve`
(`{note?}`) and `.../reject` (`{reason}`, 3 to 500 characters, kept as the note to the
contributor), which share it on its craft or keep it private (`review-queue.md`, Decisions); the
routes under `/review/{id}/` retired with decision 0145.

Refusals: 404 for a contribution that is not the caller's (or does not exist), 409 for a state
that does not allow the step (a second file, a decided picture, a repeat of a picture KalaVigyan
holds, one's own picture), 413 over 50 MB, 422 for a declaration or file that fails its checks,
503 when the media bucket is not configured.

## `ImageDeclaration`

| Field | Rule |
|---|---|
| `craftSlug`; `claimIds` | at most 20 fact ids, each a fact a signed-out reader is shown |
| One target, at most | `stageId` (one of the craft's stages), `materialId` (one of the materials its stages use) or `slot` (`MASTHEAD`, the page's first picture; `RECORD`, the GI record's picture) |
| `taskKey` | optional, a `MISSING_PICTURE` task of this craft (`open-work.md`), whose target is used when none is given and must match one that is |
| `origin` | `PHOTOGRAPH`, `DRAWING` or `AI_GENERATED`; a person never declares `OPEN_LICENCE`, which only the server sets on a picture it read by its page (below) |
| `generator`, `prompt` | an AI-made picture names its `generator` (tool and model, 2 to 120 characters), its `prompt` (up to 4,000 characters) and at least one fact it shows. Other origins carry neither |
| `caption`, `altText` | 3 to 300 characters each |
| `rightsConfirmed: true`, `termsVersion: "2026-11-19"` | the declaration's version (its text: `docs/legal/image-declaration.md`): the uploader holds the rights to give the picture under the contribution terms |

`ImageBatch` is one declaration for one to ten pictures of one craft: `craftSlug`, `origin`,
`generator` (AI only), `rightsConfirmed`, `termsVersion`, and `pictures[]`, each with its own
`claimIds`, `prompt` (AI only), `caption`, `altText` and target. Each picture is screened and
reviewed on its own.

## What the file goes through (`research/image_intake*.py`, `services/image_screens.py`)

Cheap first; the vision call is the last step and runs only for a picture that passed the rest.

1. **Type from the bytes** (`image_intake_types.py`): PNG, JPEG, WebP and AVIF are kept as they
   are; a GIF keeps its first frame as a PNG; HEIC, HEIF, TIFF and BMP are turned upright and made
   WebP (quality 90, colour profile kept); an SVG is cleaned (`image_intake_svg.py`). Anything else
   is refused.
2. **Size**: at most 50 MB received and stored (10 MB before decision 0261; the web's own forms still
   offer 10 MB, the upload slot, a link and an MCP file 50 MB); 320 to 8,192 pixels a side; at most 40 million
   pixels and 128 MB decoded, refused from the header before decoding (`image_intake_pixels.py`,
   Pillow with pillow-heif, decoded in a worker thread, two at a time). An SVG is at most 2 MB and
   its size comes from its `viewBox` or its width and height.
3. **Metadata removed**: PNG text, EXIF and time chunks; a JPEG keeps only its frame, tables, scans,
   restart interval and line count, its JFIF (APP0) and Adobe (APP14) headers and a colour profile
   (APP2 `ICC_PROFILE`), so EXIF (except an orientation rebuilt from an EXIF segment before the
   first scan), XMP, IPTC, comments, Content Credentials (APP11), a multi-picture index or any other
   APP2, every such segment between scans and everything after the end of image (a gain map, a depth
   map or a motion-photo clip) are removed; a WebP keeps only its `VP8X`, `VP8 `, `VP8L`, `ALPH`,
   `ICCP`, `ANIM` and `ANMF` chunks, with the extended header's EXIF and XMP flags cleared, and
   nothing past its RIFF size; AVIF Exif, XMP and URI items emptied in place and `uuid` boxes
   made `free` (`image_intake_avif.py`); converted files carry nothing but their colour profile; an
   SVG loses scripts, event handlers, foreign objects, embedded and linked pictures, links outside
   the drawing, `@import` and outside `url()`, `<metadata>` and editor attributes, and a document
   type or entity is refused.
4. **AI mark:** a file whose own metadata carries the IPTC digital source type
   `trainedAlgorithmicMedia` is marked `aiMarked`; a picture declared a photograph or drawing that
   carries it is refused.
5. **Repeats:** a picture whose cleaned bytes match a live contribution's (SHA-256) is refused;
   then its 64-bit perceptual fingerprint (a DCT hash of the upright picture) is compared in SQL
   with every stored picture's (`ImageFingerprint`). Within 6 bits of a live contribution or another
   stored picture it is refused ("contributed already" or "already holds"); within 12 bits it is
   flagged `NEAR_DUPLICATE`.
6. **The vision screen:** one call to the cheapest enabled route of the CAPTION task
   (`providers/picture_vision.py`), with a JPEG preview of at most 768 pixels a side, asking in a JSON
   schema whether the picture shows an identity document or a card with a face and a number
   (`ID_DOCUMENT`), a human face when it is AI-made (`FACE_IN_AI_IMAGE`), or unsafe content
   (`UNSAFE`). The call is reserved and settled in the usage ledger like every model call. No
   route, a spent budget, a failed call or an answer off the schema, and every SVG, give
   `NOT_SCREENED`.

The verdict is `CLEAR` (no flag), `FLAGGED` or `UNSCREENED` (`NOT_SCREENED` among the flags). Only
a `CLEAR` picture of a Professor or above is approved at once.

## Open-licence pictures (decision 0192)

`give_pictures` takes a picture by its page (`page_url`): a Wikimedia Commons file page
(`commons.wikimedia.org/wiki/File:...`, the mobile host, `w/index.php?title=File:...` or the upload
address), an Openverse image (`openverse.org/image/<id>`, with or without a language, or its API
record), a Flickr photo (`flickr.com/photos/<owner>/<id>` or `flic.kr/p/<code>`) or a museum object's
open-access page (decision 0261, `research/museum_links.py`: The Met `metmuseum.org/art/collection/search/<id>`,
the Cleveland Museum of Art `clevelandart.org/art/<accession>`, the Smithsonian `si.edu/object/<id>` or
`collections.si.edu/search/detail/edanmdm:<id>`, Europeana `europeana.eu/item/<dataset>/<id>`, the
Rijksmuseum `rijksmuseum.nl/en/collection/<object number>` or `id.rijksmuseum.nl/<id>`), with its facts
(`claim_ids`, at least one), its caption written from them, its alt text and its place: `slot`
`MASTHEAD` or `RECORD`, a `stage_id`, a `material_id`, a `task_key`, or none, when its facts' field
picks its chapter (`research/open_pictures.py`, `services/open_pictures.py`). It needs no
declaration: the server, never the agent, decides the licence and the credit.

1. **The source's own record.** Commons: `imageinfo` with `extmetadata` (`Artist`,
   `LicenseShortName`, `LicenseUrl`, `ObjectName`), the original file and its size, and the
   1920 px rendering (`iiurlwidth`), which is what is fetched and screened (an SVG or TIFF comes as
   its PNG or JPEG rendering). Openverse: the image's record (`creator`, `license`,
   `license_version`, `license_url`, `foreign_landing_url`, `url`, `source`); a record of a Commons
   or Flickr picture is read from that site instead. Flickr: the keyless oEmbed
   (`www.flickr.com/services/oembed/`: `author_name`, `license`, `license_url`, `web_page`, `url`).
   A museum: its own open-access record (`sources/images/museums.py`, `museum_records.py`): The Met's
   object (`isPublicDomain`, read as CC0, `primaryImage`, `primaryImageSmall` fetched), Cleveland's
   artwork (`share_license_status`, the print image), the Smithsonian's content record (the first
   image's `usage.access`, `record_link`, its key `SMITHSONIAN_API_KEY`), Europeana's record (the
   aggregation's `edmRights`, `edmIsShownBy`, the data provider's name, its key `EUROPEANA_API_KEY`;
   both keys default to the services' public demonstration keys) and the Rijksmuseum's Linked Art
   object (found by its object number, the rights its picture's digital object states, the IIIF image
   fetched 2,000 px wide). An Openverse record of a museum's object is read from the museum. The
   licence is the one the museum's record states, passed to the same licence check.
   A source that cannot be read is a refusal saying so; nothing is filed.
2. **The licence** (decision 0258). Public domain (and the public domain mark and PDDL), CC0, and
   CC BY of any version and port with or without SA, NC or ND terms, GODL-India and the UK OGL are
   taken, by name or by licence address (`research/licences.shown_licence`; KalaVigyan is
   non-commercial), and so is a museum's open-access statement or its own non-commercial terms on
   the source's own record (Flickr Commons' "No known copyright restrictions", a rightsstatements.org
   No Copyright statement, the V&A's "free for non-commercial use"), shown but never handed on. A name
   or address naming all rights reserved is refused saying so (`licence_restrictions`), and anything
   else (GFDL, "free for personal use", none stated) is refused naming the licence. The credit names the licence as the source states it, or by its
   Creative Commons address when the stated name is not one or omits a restriction the address
   carries ("Attribution-ShareAlike License" with `.../by-sa/2.0/` is CC BY-SA 2.0; "CC BY 2.0"
   with `.../by-nd/2.0/` is CC BY-ND 2.0). An NC picture is shown and never handed on
   (`OpenSource.handed_on`, `licences.copied_whole`); an ND one is handed on only whole and never
   cropped (`OpenSource.whole`): its plate takes no focal box and no layout crop and is marked `whole`.
3. **The author.** A picture whose author is missing, empty once hidden direction and control marks
   are removed, or a placeholder (unknown, anonymous, not provided) is credited "Author unknown"
   under the public domain, the public domain mark, PDDL or CC0, and refused under any licence that
   asks for attribution (decision 0261, `open_pictures.needs_attribution`).
4. **Not on the page twice.** A picture whose page or file is already one of the craft's curated
   pictures or a live open-licence picture of the craft is refused before its file is read.
5. **The same screen.** The file is fetched through the picture fetcher (`/fetch-picture`) and goes
   through every step above: type, size and sides, metadata removed, a file whose own metadata says
   an AI made it refused, repeats and near-identical pictures refused, near ones flagged, the vision
   screen. The same picture twice in one call is refused.
6. **Filed for review by trust tier.** An accepted picture is an `ImageContribution` with origin
   `OPEN_LICENCE`, `termsVersion` `open-licence-2026-11-24`, `rightsConfirmedAt` the moment its
   licence was read and no `PictureDeclaration`, its file stored and screened as above, and an
   `OpenPicture` row with the licence evidence: the site, the page, the original file, the record
   read (`recordUrl`), the title, the author, the licence and its address, the credit, the
   original's size and when it was read. It waits for an Admin or, from a Professor or above with a
   `CLEAR` screen, is approved at once.
7. **The answer.** Each picture is answered on its own, accepted with its `openSource` and its
   plate's label (`plate`, `<craft>/pictures/contributed-<12 hex>`, for a draft's layout) or refused
   and why; each accepted raster that is not NC also comes back as image content in the tool
   result, a JPEG of at most 320 px a side after a text line "Picture <n>: <credit>", so the agent
   sees what it placed. An NC picture comes back named by its `openSource`, with no image.


## Storage

The cleaned file goes to the media bucket at `media/<contributor id>/<token>/<name>`, named
`KalaVigyan_Contribution_<date>_<time>_<craft>_<caption>_<Photo|Drawing|Illustration>.<ext>`
(`png`, `jpg`, `webp`, `avif` or `svg`).

| Row | What it holds |
|---|---|
| `MediaAsset` | the file: mime, size, width, height, the caption as label, the generator as model, the alt text; `PRIVATE` until approved, `CRAFT_SHARED` after, with `approvedById` |
| `ImageContribution` | the declaration (with `stageId`, `materialId`, `slot`, `taskKey`, at most one target), the status, the asset, the SHA-256, the AI mark, the review (`reviewedById`, `reviewedAt`, `reviewNote`) and `declarationId` |
| `ImageScreen` | one per contribution: the received MIME type and size, the fingerprint, the nearest stored picture and its distance, the verdict, flags and reasons, and the screen's provider, model, usage event, tokens and `costUsd` |
| `ImageFingerprint` | one per stored picture, keyed by its `MediaAsset`: the signed 64-bit fingerprint. `python -m app.scripts.fingerprint_pictures` fills it for pictures stored before |
| `PictureDeclaration` | one declaration for one or more pictures, with its channel (`WEB`, `LINK`, `SLOT`, `MCP`), origin, generator, terms version, when the rights were confirmed and, from MCP, the person's words of confirmation, under the contributor |
| `OpenPicture` | one per open-licence contribution, keyed by it: `site` (`COMMONS`, `OPENVERSE`, `FLICKR`, and since migration 0127 `MET`, `CLEVELAND`, `SMITHSONIAN`, `EUROPEANA`, `RIJKSMUSEUM`), `pageUrl`, `fileUrl`, `recordUrl`, `title`, `author`, `licence`, `licenceUrl`, `credit`, `width` and `height` of the original, `readAt` |

Migrations `0050_image_screens` and `0102_open_pictures` (the `OPEN_LICENCE` origin and
`OpenPicture`; its downgrade removes the open-licence contributions). Row level security is on and
the public roles have no grants.

## `ImageContributionView`

`{id, craftSlug, craftName, stageId, materialId, slot, taskKey, claimIds, origin, label, generator,
prompt, caption, altText, status, aiMarked, mime, width, height, fileUrl, screen, createdAt,
reviewedAt, reviewNote, openSource}`. `label` is how a page names the picture: "Photograph",
"Drawing", "Illustration, made with <generator>" or "Open-licence picture". `fileUrl` is a
ten-minute presigned link to view the stored file. `screen` is `{verdict, flags, reasons}` or null
for a picture without its file. `openSource` is the licence evidence of an open-licence picture,
`{site, pageUrl, fileUrl, recordUrl, title, author, licence, licenceUrl, credit, width, height,
readAt}`, and null for any other; the web accepts it as optional (`lib/imageContributionContract.ts`).

## Screens

- `/contributions/pictures` (every signed-in role): the declaration and the upload in one form (craft, what it is, the AI tool and prompt, the craft's facts to choose from, caption, description, the picture with a preview of it as it will be shown, caption first and credit after, the declaration; or up to ten pictures of one craft under one declaration through `POST /batch`, each with its own caption, description and prompt, sent one by one), and the contributor's own pictures with the screen's reasons while one is held, and Take it back while one still waits.
- `/admin/pictures` (Admin and Master Admin): the queue by status, each picture with its label, caption, description, prompt, facts, AI mark and the screen's reasons, an open-licence picture's evidence (its credit linked to its page, its licence linked to its deed, its title, and the source's record it was read from with the day), Approve, and Refuse with a note. The contributor's own list shows an open-licence picture's credit linked to its page.

## On craft pages

An approved picture is shown on its craft's page, placed in a chapter (`docs/contracts/craft-page.md`,
Contributed pictures): a stage's picture beside its stage, a picture for facts in the chapter of
their field, any other at a glance; an AI image only when every fact it was made from is on the
page. Each plate shows the caption first and the credit after, with the alt text on the picture.
The credit never names the contributor: "Contributed to KalaVigyan" for a photograph or drawing,
"Illustration, made with <generator>" for an AI image, which is never shown as a photograph, and
for an open-licence picture its own credit, "Photo: <author>, <licence>, via Wikimedia Commons"
("via Flickr", "via The Metropolitan Museum of Art" and the other museums' names, or "via Openverse
from <site>"), linked to its page (`ContributedPlate.sourceUrl`).

In a generated document (round 7, `services/monograph_generated_pictures.py`), an approved picture
is a `picture_plate` labelled `<craft>/pictures/contributed-<first 12 hex of its id>`, after the
curated pictures: `MASTHEAD` as the hero when the page has none (else leading At a glance),
`RECORD` in Market and GI, a stage's in How it is made, a material's in its field's chapter, one for
facts in the chapter most of them belong to, any other At a glance. Caption first, the credit after
(the same two lines), the alt text on the picture, and its own focal box when it has one
(`ImageContribution.focal`, a layout entry's crop taking its place); an AI image only when every fact
it was made from is shown. An open-licence picture's credit unit is "Photo: " then a link to its page holding the
rest of its credit, as every curated picture's is; a Commons one is drawn from its Commons original
(`src` the upload address, `width` and `height` the original's), so the web serves it at the
standard widths through `commonsThumb`, and any other from its stored copy at its own size. A draft
places it in a chapter or beside a sentence by its label, as any picture. A page bundle's picture may name a picture this account already gave
(`contributionId`, waiting or approved): `preview_page` draws it in place from
`GET /api/knowledge/pages/pictures/{id}`, which serves its bytes to its own contributor only
(`private, no-store`, `nosniff`, the SVG policy), and `propose_page` accepts it as given, starting no
second upload. The spec's `src` pattern admits both addresses (`component_specs_plates_parts.py`,
`lib/componentSpecsPlates.ts`).

The picture is served by `GET /api/crafts/contributed/{id}` (public asset): the stored bytes with
their MIME type, `private, max-age=300`, an `ETag` of the SHA-256, `nosniff` and
`Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; sandbox`, so an SVG opened
on its own runs nothing; 404 for a contribution that is not approved and shared. Approving a
picture moves the page stamp (its count and latest change, and its file's), so the page is rebuilt
on its next read. A picture placed by its `slot`, material or task on the page is the craft page's
work (`craft-page.md`).

**Removed or edited by an Admin** (decision 0194). An Admin's AI may stage the removal of an
approved picture, or an edit of its caption and alt text (3 to 300 characters), its focal box
(`{x, y, width, height}` inside the picture, or none) or its place (a stage or material of its craft,
a slot, or loose), and a person confirms it on the Review page (`review-queue.md`, Staged over MCP).
A removal makes its file `PRIVATE`, so it leaves its pages and is no longer served, and keeps its
record, credit and file (audit `picture.removed`); an edit is audited `picture.edited` with the values
it replaced. Neither deletes a kept version of the picture's pages; only a legal takedown drops them
all (decision 0259, amending 0213). The contributor still cannot take back an approved picture.

## From MCP

`give_pictures` takes a picture from the chat itself, an open-licence picture by its page
(`page_url`, above), or with `upload: true` hands back the upload page's link and a presigned slot
(`docs/contracts/mcp-ask-and-upload.md`). A page draft (decision
0110, `open-work.md`, Drafts) holds pictures as a bundle does: `{contribution_id}` for a picture the
account gave, drawn in its place by `preview_page`, or a new picture's facts and declaration, whose
upload starts when the draft is proposed with `propose_page`. The draft's report counts the page's
pictures by licence from each plate's credit: `CONTRIBUTED` ("Contributed to KalaVigyan"),
`AI_ILLUSTRATION` ("Illustration, made with ..."), the licence a Commons credit names (CC BY-SA 4.0,
CC0, Public domain), or `NAMED_IN_CREDIT`.

## How this document is kept true

| Claim | Kept true by |
|---|---|
| Types, sizes, metadata removal and the AI mark | `backend/tests/research/test_image_intake.py` and `test_image_intake_formats.py` |
| Repeats, the fingerprint and the vision screen's verdicts | `backend/tests/research/test_image_screens.py`, `backend/tests/images/test_picture_vision.py` and `backend/tests/db/test_image_screens_db.py` |
| Routes, states, storage and review | `backend/tests/db/test_image_contributions_db.py` |
| Placement in generated documents and the public picture route | `backend/tests/db/test_contributed_pictures_db.py` and `backend/tests/public/test_contributed_picture_route.py` |
| `MISSING_PICTURE` tasks | `backend/tests/db/test_open_work_pictures_db.py` |
| Pictures from MCP | `backend/tests/mcp/test_give_pictures.py` and `backend/tests/db/test_given_pictures_db.py` |
| Open-licence pictures: pages, licences, authors, credits, the source records, the screen, the tier, the thumbnail and the plates | `backend/tests/research/test_open_pictures.py`, `backend/tests/sources/test_open_picture_pages.py`, `backend/tests/mcp/test_give_open_pictures.py`, `backend/tests/db/test_open_pictures_db.py`, `backend/tests/curation/test_contributed_plates.py` and `backend/tests/test_migration_ids.py` |
| The screens and the plates' credit | `frontend/e2e/image-contributions-unit.spec.ts` and `backend/tests/curation/test_contributed_plates.py` |
| The copy a contributor's agent reads | `backend/tests/mcp/test_skill_references.py` holds `backend/app/data/contributor/contracts/image-contributions.md` byte for byte equal to this file |

Re-read it when a format, a screen, a size limit or the declaration's version changes; copy it to
`backend/app/data/contributor/contracts/` in the same change.
