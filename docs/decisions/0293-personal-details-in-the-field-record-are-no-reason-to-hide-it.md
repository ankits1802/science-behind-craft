# 0293. Personal details in the field record are no reason to hide it: everyone in it consented, and an identity document stays under the legal floor

No field photograph or field voice is hidden for the people it shows or the personal details it
carries: a face, a name, a portrait, or a phone number or address on a banner, a card or a
nameplate. Everyone in the field record of both portals
consented to its publication. A reviewer hides a field photograph only for another reason, and an
identity document stays under the legal floor until a Master Admin decides. The scrub and the
legal floor of decision 0084 stand as they are.

Date: 2026-12-19. Status: accepted (the owner, 2026-12-19: "restore all the images and facts that
you might have hidden due to personal information of some artisan or some person being leaked. That
is not a concern at all. All the information that is there is already there through consent, be it
images or text or whatever", and of the safeguards already in place, "keep the rest of the things
as such"). It amends [decision 0112](0112-reviewed-field-photographs.md), the reasons a reviewer
gives, and the owner decision of 2026-11-18 recorded in [decision 0072](0072-field-voices-contract.md)
and the contract's owner decisions ("never with contact or identity details"), which
[decision 0084](0084-field-voices-v2.md) carried into version 2 and whose legal floor stands. The contract is `docs/contracts/field-voices.md` (The owner's decisions).

| For | Read |
|---|---|
| What it amends | [0112 Each field photograph filed on an artisan is reviewed by a person before it is shown](0112-reviewed-field-photographs.md): the reasons a reviewer gives; a Master Admin's last word on an identity document and on an unnamed face stands |
| What it amends | [0084 Field voices v2: both portals, full transcripts and craft images, by cursor with tombstones](0084-field-voices-v2.md): the owner decision of 2026-11-18 on contact details; the legal floor and the scrub stand |
| The restrictions on pictures reversed before, for the same reason | [decision 0261](0261-pictures-and-content-the-lead-restricted-without-the-owner-are-reversed.md) |
| A picture from a shop, a stock agency or an auction | [decision 0211](0211-a-picture-from-a-shop-a-stock-agency-or-an-auction-is-not-shown.md) |
| Every decision, by group | [README.md](README.md) |

## Context

On 19 December 2026 audits of the published craft pages looked at every field photograph served.
On their findings the lead hid 31 field photographs that day. Seventeen were hidden for personal
details: an identity card, a business card, a machine maker's nameplate, six stall banners with a
trader's phone number, six named portraits, a young person and an infant at a workshop. Five of
the portraits, the business card and the identity card had been shown by the owner's own review on
21 November 2026.
The other fourteen were hidden for reasons this record keeps: three show another craft, one does not
show what its caption says, nine are vendor or catalogue pictures and one is a stock-agency drawing.

The owner answered the same evening that personal information is no concern, since everything in
the field record is there with consent, and asked for everything hidden on that ground to be
restored.

## Decision

1. **Personal details are no reason to hide.** A field photograph or a field voice from either
   portal is never hidden, cropped or left out for the people it shows or the personal details it
   carries. The owner's direction is the consent of everyone in the field record, as the owner's
   direction of 2026-11-18 already was for the records themselves (decision 0084). This is what the
   review queue, an Admin's removal and an audit do to the field record as the portals send it; how
   a hand-built page frames and names a person is point 6.
2. **What a reviewer may still hide a field photograph for.** Another craft (`NOT_THIS_CRAFT`);
   poor quality (`POOR_QUALITY`); a picture from a shop, a stock agency, a vendor or a catalogue,
   or a caption the picture does not show (`OTHER`, with the note saying which). `NOT_AGREED` and
   `PRIVATE_PLACE` stay in `HIDE_REASONS` and are not given for anyone in the field record. The
   screens still flag faces, and decision 0112's point 4 is unchanged in the code: a photograph
   flagged `FACE` whose record names no one is shown only by a Master Admin. The Master Admin shows
   it whole by clearing the flag with a note naming this record, never by a crop, and an Admin
   leaves it waiting, not hidden.
3. **An identity document stays under the legal floor.** An Aadhaar, Pehchan, voter, PAN or other
   identity card, a passport or a licence is never sent when its portal recognises it, and held when
   it does not (contract rules 2 and 3); only a Master Admin shows one (decision 0112). A reviewer or
   an agent who finds one keeps it hidden with `IDENTITY_DOCUMENT`, as decision 0112 sets, and
   raises it with the owner.
4. **The scrub and the floor stand.** The scrub of phone numbers, email addresses and identity
   numbers from transcripts and labels, and the fields never sent, stay as decision 0084 sets them.
   A wider scrub proposed by the same audits was not taken.
5. **The owner's own review decisions stand.** What the owner decided in the review queue is not
   reopened by this record; it governs reviewers and agents after it. The owner's own hides of
   21 November 2026 (fourteen identity documents, three business cards or bio-data sheets) were not
   touched. The one exception is the identity card of point 3: that review had shown it, the lead
   hid it on 19 December 2026, and it stays hidden until the owner shows it again in the review
   queue (the owner, 2026-12-19: "We'll take care of that").
6. **The people rules of hand-built pages are not decided here.** The owner's rulings of 2026-12-10
   on how a hand-built craft page shows and names people (`.claude/craft-memory/lessons.md`,
   lessons 71 and 74 to 78; `.claude/skills/kalavigyan-craft-monograph/SKILL.md`, People) stay as
   they are until the owner says whether this direction lifts them.

## What changed on production

- The sixteen field photographs the lead had hidden on 19 December 2026 for personal details, other
  than the identity card, were shown again the same evening. Each review row was set to `SHOW` with
  the note "Shown again 19 December 2026 on the owner's direction: everything in the field record
  is published with consent, so personal details in a picture are no reason to hide it.", so a query
  on that note lists them.
- The identity card, which the review of 21 November 2026 had shown, stays hidden under the legal
  floor (point 3); the owner handles it.
- No fact, recording or transcript had been hidden for personal details. The 2,005 retractions,
  withdrawals and rejections since 15 November 2026 were read, no claim is restricted, and no image
  or recording is hidden at its source.

## Consequences

- Audits of the pages look at field photographs for their craft, their caption, their rights and
  their quality, never for the personal details they show, and raise an identity document with the
  owner (`.claude/skills/kalavigyan-craft-pages/SKILL.md`, Removing and editing published content).
- The contract's owner decisions name this direction.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-19; what the code does today is in the [contracts](../contracts/README.md). It changes no
code, so no test holds it; the review rows on production carry the note quoted above.
