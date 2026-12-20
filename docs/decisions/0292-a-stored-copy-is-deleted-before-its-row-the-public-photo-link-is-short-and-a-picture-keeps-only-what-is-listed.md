# 0292. A stored copy is deleted before its row, the public photo link is short, and a picture keeps only what is listed

A withdrawn field photograph's stored copy and a withdrawn review's crop are deleted before their rows are
committed. The public photo route's link and cache are shorter. A given JPEG or WebP keeps only the parts a
list names, where it used to lose only the parts a list named.

Date: 2026-12-19. Status: accepted (the data-integrity and file-safety findings of the privacy audit of 19 December 2026). It amends [decision 0104](0104-image-contributions-intake.md), item 3 (a JPEG and a WebP keep only what a list names), and [decision 0112](0112-reviewed-field-photographs.md), its consequence that the image route answers with a 15-minute link a browser may keep for five minutes (now two minutes and one). The contracts are `docs/contracts/image-contributions.md` (rule 3), `docs/contracts/backend.md` and `docs/contracts/field-voices.md`.

Choices:

1. A withdrawn photograph's stored copy and a withdrawn review's crop are deleted before their rows are
   committed, so a failed delete leaves the row and the next run tries again. With no media bucket, a recording
   delete fails and the request can be repeated, where it used to report success.
2. The public photo route signs for 120 seconds and lets the redirect be cached for 60, down from 900 and 300, so a
   link issued before a HIDE dies within two minutes. The testimony recording route is not part of this choice and
   keeps 900 seconds and a cache of 300.
3. A JPEG keeps its frame, tables, scans, JFIF and Adobe headers and a colour profile (APP2 `ICC_PROFILE`) and
   nothing else: an Exif segment after the first scan is dropped, not rebuilt, and every byte after the end of
   image goes. A WebP keeps only `VP8X`, `VP8 `, `VP8L`, `ALPH`, `ICCP`, `ANIM` and `ANMF` and stops at its RIFF
   size.
4. The widening of the personal-data scrub and of what is withheld, which the audit proposed (dotted, slashed and
   bracketed numbers, masked Aadhaar numbers, more spoken email forms, spaced and fullwidth codes, more never-sent
   key names, scrubbing the permission statement and rights holder, collapsing whitespace before the artisan voice
   scrub), was dropped on the owner's direction of 19 December 2026: everything in the field record, images and
   text, is published with consent, so personal details are no reason to hide, scrub or withhold more. The
   existing scrub and never-sent list are kept as they are.
