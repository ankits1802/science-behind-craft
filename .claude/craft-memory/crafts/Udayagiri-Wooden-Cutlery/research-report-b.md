# Research lane report-b (wave 3): the Centre's report, sections 7 to 9

Udayagiri Wooden Cutlery (`Udayagiri-Wooden-Cutlery`). One source: the Centre's own report, "Science Behind the Craft: Udayagiri Wooden Cutlery" (031), supplied source `d38a6994` (site source `696ac8b1`), cited at https://drive.google.com/file/d/1sy2-zVqDFB_niMr1tNOPCA7xI6ZFUYpT/view. Site grade C; the page's class B (institution). Quotes copied from `C:/dev/IIT/udl/text/031.body.txt` and checked locally against it (verbatim after the gate's folding, 25 to 300 characters, every number in a quote); three were also passed by `read_source`'s quote check (a table row, a curly apostrophe, a paragraph) before sending.

## Method

- Sections read whole from disk: 7 (Human Body, Ergonomics and Safety), 8 (Artisan Judgement and Tacit Knowledge), 9 (Failure, Repair and Quality Control). Their tables (body regions, dust controls, hazards, PPE, fatigue indicators, priorities; feedback cues; quality dimensions, raw-material and drying failures, cutting, piercing and surface defects, grading, repair principles, inspection sequence, low-cost tools) sit in the text's illustrated-draft part (lines about 1172 to 1345); quoted row by row, as the quotes reference allows.
- Before each batch: the page's brief (479 facts) and `get_facts` (HEALTH; then quality, defect, repair) read for what is held. Not sent because held: the workshop images of close handwork (`d3f6d5cb`, s. 7.3), neem handles and iron rings (`ca64155b`), readiness by experience (`uday-make-045`/`uday-wood-061`), grain orientation undocumented (`91eb6efc`), handles stronger along the grain (`05ca44c5`), sandpaper grade and sequence unrecorded (`0cc1b2e6`), masks, caps, kurtas and the paper-machine dust (`b2996eb6`, `33fd7509`, `146983d1`), the Nellore test claim (`263df77f`).
- Every statement is the report's own: what it records, reasons, proposes, or marks as hypothesis or unmeasured. Its general science (NIOSH, OSHA, HSE, Polanyi, Ryle, Collins, Ingold, Bergman, Sandak) was not sent as fact; the report's §7.2 elbow row, §7.4 handle-size, §7.5 repetition, §8.2 Collins, §8.8 knowing-how, §9.5 surface checks and end splits, §9.4 brittle areas, §9.8 file marks and splinters, §9.13 later inspection points and the correctable-defect row were read and left out (general, held, or kept within the 80 cap).
- Fields: HEALTH for the body and safety; PROCESS for judgement, quality gates, defects and inspection; PHYSICS for the feedback loop, sound and drying failures; MATERIALS for raw-wood defects; DESIGN for variation, grading and repair authorship; SOCIETY for collective knowledge and apprenticeship.

## Proposals

74 sent in four batches (20:25, 20:26, 20:27, 20:28 UTC on 2026-12-04), all queued; none refused at the door. 50 published, 24 refused (NOVELTY); outcomes below and in each row.

### Section 7: the body, ergonomics and safety (25)

| Key | Proposal | Field | Statement, in short | Locator | Chapter and figure | Outcome |
|---|---|---|---|---|---|---|
| `uday-rpb-001` | `3116165b` | HEALTH | work combines forceful shaping, repetitive filing and sanding, precision grip, close visual demand, some powered tools | §7.17 | 13: Fig. 64 | published (`49b406d0`) |
| `uday-rpb-002` | `6f10b480` | HEALTH | an emerging safety framework; duration, consistency, effectiveness of protection unmeasured | §7.1 | 13: Fig. 63 | published (`22d5d878`) |
| `uday-rpb-003` | `664e41ed` | HEALTH | fingers and thumb: pinch grip, small tools, narrow blanks; symptom data required | §7.2 | 13: Fig. 64 | published (`3620ea05`) |
| `uday-rpb-004` | `ddcf2268` | HEALTH | wrist and forearm: filing, carving, drilling, sanding; tendon strain, deviation, vibration | §7.2 | 13: Fig. 64 | published (`87c17909`) |
| `uday-rpb-005` | `1705df80` | HEALTH | shoulder: raised or unsupported arms; static loading; posture data required | §7.2 | 13: Fig. 64 | refused, NOVELTY: general posture risk, adds nothing |
| `uday-rpb-006` | `b0390335` | HEALTH | neck: forward bending for close inspection; angle and duration not measured | §7.2 | 13: Fig. 64 | published (`9bdd40cb`) |
| `uday-rpb-007` | `985fd451` | HEALTH | lower back: low seating, trunk bending, no support; workstations to be documented | §7.2 | 13: Fig. 64 | published (`1c108c66`) |
| `uday-rpb-008` | `411c2cbb` | HEALTH | respiratory: dust from cutting, drilling, filing, sanding; exposure in the cluster unmeasured | §7.17 | 13: Fig. 63 | refused, NOVELTY: dust, cough, masks, unmeasured exposure already held |
| `uday-rpb-009` | `531d8817` | HEALTH | power grip for shaping tools, precision grip for small files and nakshi knives | §7.4 | 13: Fig. 64 | refused, NOVELTY: power and precision grip held (via 001 and 003) |
| `uday-rpb-010` | `7b99800c` | HEALTH | adjustable support, not a rigid industrial posture: fine work needs changing angles | §7.3 | 13: Fig. 64 | published (`d6dd7684`) |
| `uday-rpb-011` | `caf7663b` | HEALTH | support by stage: rigid clamp for rough cutting may damage a pierced handle; padded support for filing, nakshi | §7.6 | 13: Fig. 64; 14 | refused, NOVELTY: judged covered by adjustable support (010) and the work mix |
| `uday-rpb-012` | `086b3ffc` | HEALTH | perforation, motif cutting, final cleaning need close sight; poor light bends the neck | §7.7 | 13: Fig. 64 | published (`f0fbb514`) |
| `uday-rpb-013` | `33544a67` | HEALTH | lighting to reveal grain, outline, fibres without glare or shadows in openings | §7.7 | 13: Fig. 64 | refused, NOVELTY: judged covered by 012 (the judge itself says glare and shadows are new) |
| `uday-rpb-014` | `b017d02f` | HEALTH | masks recorded; type, fit, consistency and actual dust exposure unknown | §7.8 | 13: Fig. 63 | published (`3b5ee6af`) |
| `uday-rpb-015` | `ed80fbfc` | HEALTH | dust controlled at source: exhaust, point extraction, enclosure, bench tray; PPE last | §7.8 | 13: Fig. 63 | published (`0461b15d`) |
| `uday-rpb-016` | `65a1b43d` | HEALTH | machines confirmed, no noise measurements; measure first | §7.9 | 13: Fig. 63 | published (`0ff11413`) |
| `uday-rpb-017` | `41577b9d` | HEALTH | no vibration measured in Udayagiri; a potential risk, not HAVS | §7.10 | 13: Fig. 64 | published (`391c243d`) |
| `uday-rpb-018` | `93ae346e` | HEALTH | hand in the cutting path: reposition, support or guide; never cut toward an unprotected hand | §7.11 | 13: Fig. 64 | published (`d5fc9398`) |
| `uday-rpb-019` | `43580c64` | HEALTH | drilling: eye and respiratory protection; gloves risk entanglement near rotating tools | §7.13 | 13: Fig. 64 | published (`bdda713b`) |
| `uday-rpb-020` | `0443a7fb` | HEALTH | housekeeping: separate offcuts, shavings, dust, abrasives, oily cloths; coconut- and neem-oil cloths stored safely | §7.12 | 13: Fig. 63 | published (`8b40a6ad`) |
| `uday-rpb-021` | `39c94cd9` | HEALTH | fatigue alters grip, tool path, drilling placement, symmetry, completion; error permanent in a subtractive craft | §7.14 | 13: Fig. 64; 14 | published (`42922038`) |
| `uday-rpb-022` | `63511aa6` | HEALTH | fatigue signs: stronger grip, slower motif work, breakage late in session (failure log by time of day) | §7.14 | 13: Fig. 64 | published (`42c9d7b7`) |
| `uday-rpb-023` | `761e9394` | HEALTH | women now take substantial part; tools and workstations must not assume a male body size or grip | §7.15 | 13: Fig. 60, Fig. 64 | published (`c3e76b7c`) |
| `uday-rpb-024` | `f3cd138e` | HEALTH | reduce unsupported gripping: padded rests, jigs, low vices that allow rotation, protect thin motifs | §7.16 | 13: Fig. 64 | published (`11c5e84b`) |
| `uday-rpb-025` | `27584d1d` | HEALTH | reduce force: sharp tools, maintenance, handles; cutting character kept unless artisans approve | §7.16 | 13: Fig. 64 | published (`e3ae9465`) |

### Section 8: judgement and tacit knowledge (16)

| Key | Proposal | Field | Statement, in short | Locator | Chapter and figure | Outcome |
|---|---|---|---|---|---|---|
| `uday-rpb-026` | `94b118d4` | PROCESS | judgements made continuously: wood, readiness, force, bridge too thin, completion | §8.1 | 7: Fig. 31; 14 | published (`a9459264`) |
| `uday-rpb-027` | `30e6e7be` | PROCESS | readiness cues (weight, coolness, colour, flexibility, blade resistance, sound, first cut) are hypotheses | §8.3 | 5: Fig. 23; 14: Fig. 70 | published (`e4ae4f60`) |
| `uday-rpb-028` | `52e8c05f` | PROCESS | no grain-reading rule documented; artisans may foresee weakness in handles, prongs, bridges by sight and touch | §8.4 | 7: Fig. 31, Fig. 34 | published (`4d0e3c3a`) |
| `uday-rpb-029` | `5af90fb2` | PHYSICS | tool use a closed loop: resistance, vibration, sound, cut surface; angle, pressure, direction adjusted | §8.5 | 7: Fig. 33 | refused, NOVELTY: sensory cues and force adjustment held from another lane |
| `uday-rpb-030` | `190fe6e4` | PROCESS | sudden resistance: change direction, sharpen, reduce cut (possible response) | §8.5 | 7: Fig. 33; 14 | published (`4df73f55`) |
| `uday-rpb-031` | `3c9666a7` | PROCESS | tool chatters: support workpiece or change angle | §8.5 | 7: Fig. 33; 14 | refused, NOVELTY: judged a restatement of 030 |
| `uday-rpb-032` | `d452f070` | PROCESS | fibres lift rather than cut: reverse direction, reduce pressure or file | §8.5 | 7: Fig. 33; 8: Fig. 35 | refused, NOVELTY: judged a restatement of 030 |
| `uday-rpb-033` | `ce41b535` | PROCESS | narrow bridge flexes: stop filing or support from behind | §8.5 | 7: Fig. 32; 14: Fig. 65 | refused, NOVELTY: held fact that lateral force may snap narrow sections |
| `uday-rpb-034` | `e8360b96` | PROCESS | cut line runs with grain: alter blade angle or sequence | §8.5 | 7: Fig. 33; 14: Fig. 68 | refused, NOVELTY: judged a restatement of 030 |
| `uday-rpb-035` | `008bf33d` | PROCESS | force thresholds for tearing softened wood unmeasured; pressure regulated stage by stage | §8.5 | 7: Fig. 33 | published (`2de97874`) |
| `uday-rpb-036` | `d6420ee9` | PROCESS | completion judged by touch: raised fibres, sharp edges, rough openings, uneven transitions | §8.6 | 8: Fig. 35, Fig. 36 | refused, NOVELTY: held fact that artisans judge completion by touch |
| `uday-rpb-037` | `72d3f13e` | PHYSICS | sound may signal harder grain, loose handle, thin section, moisture (hypothesis) | §8.7 | 7: Fig. 33 | published (`94bcdc57`) |
| `uday-rpb-038` | `55dd10da` | PROCESS | timing tacit: when to go fine, stop drilling, wood dried too far | §8.7 | 5: Fig. 23; 6: Fig. 28 | published (`158febfc`) |
| `uday-rpb-039` | `49286ce4` | SOCIETY | collective knowledge: terms, motifs, finish, acceptable variation, Udayagiri vs generic | §8.9 | 13: Fig. 62 | published (`5ab12b85`) |
| `uday-rpb-040` | `c36803b5` | DESIGN | small asymmetry acceptable; weak bridge, splintered edge, lost motif rejected | §8.10 | 14; 2: Fig. 3 | published (`60e039b8`) |
| `uday-rpb-041` | `974768a0` | SOCIETY | apprenticeship as guided attention, repeated correction, gradual responsibility | §8.11 | 13: Fig. 62 | refused, NOVELTY: too general to teach a reader anything about this craft |

### Section 9: failure, repair and quality control (33)

| Key | Proposal | Field | Statement, in short | Locator | Chapter and figure | Outcome |
|---|---|---|---|---|---|---|
| `uday-rpb-042` | `ccb3db8b` | PROCESS | a late crack may begin in drying; a broken bridge from grain, spacing, drill pressure, over-filing | §9.1 | 14: Fig. 65, Fig. 66 | refused, NOVELTY: drying cracks and bridge-failure causes held |
| `uday-rpb-043` | `f329fd60` | PROCESS | tearing, cracking, bending, breakage named; no frequencies, failure archive or repair catalogue | §9.1 | 14 | refused, NOVELTY: too general; evidence gaps held |
| `uday-rpb-044` | `080e1df0` | DESIGN | quality not uniformity: function, structure, touch, clarity, handmade character, material, craft language | §9.2 | 2: Fig. 2 | published (`1fcf614b`) |
| `uday-rpb-045` | `cd18e8dc` | PROCESS | criteria: handle, prongs, bowl, edges, bridges sound; no splinters or rough openings; nakshi clear | §9.2 | 2: Fig. 2; 6: Fig. 25 | refused, NOVELTY: structural, tactile, visual completion held (s. 5.16) |
| `uday-rpb-046` | `abf28d90` | PROCESS | quality gates: redirect a bad blank before nakshi, find a weak bridge before sanding; thresholds unvalidated | §9.3 | 6: Fig. 25 | published (`d8238178`) |
| `uday-rpb-047` | `77721313` | MATERIALS | knot or irregular grain: reorient or resize the product | §9.4 | 7: Fig. 34 | refused, NOVELTY: unsuitable wood, grain and narrow parts held |
| `uday-rpb-048` | `ce59eb92` | MATERIALS | visible crack or split: photograph, mark direction, artisan decides | §9.4 | 7; 14: Fig. 66 | refused, NOVELTY: unsuitable wood may crack held |
| `uday-rpb-049` | `e094d250` | MATERIALS | persistent softness = excess moisture; excessive hardness = dried past working condition | §9.5 | 5: Fig. 23; 14: Fig. 66 | published (`a144211d`) |
| `uday-rpb-050` | `7aa880e4` | PHYSICS | checks, splits, warp from moisture change; frequency and thresholds for Udayagiri woods unmeasured | §9.5 | 5: Fig. 21; 14: Fig. 66 | published (`d4f52123`) |
| `uday-rpb-051` | `70b09d20` | PROCESS | shaping subtractive and irreversible; machining terms must not replace artisan terms | §9.6 | 6: Fig. 6 | published (`897eb7ea`) |
| `uday-rpb-052` | `e2337318` | PROCESS | torn grain: grain, moisture, blunt edge, force; file if shallow, else redirect or reject | §9.6 | 7: Fig. 33; 14 | refused, NOVELTY: tear-out causes and file-or-reject held |
| `uday-rpb-053` | `30346f35` | PROCESS | over-cut form: redirect to a smaller product or reject | §9.6 | 14 | refused, NOVELTY: over-removed blank redirected to a smaller product held |
| `uday-rpb-054` | `91d1bd2b` | PROCESS | broken bridge: spacing, weak grain, pressure, lateral file force; reject, redesign, keep as evidence | §9.7 | 7: Fig. 32; 14: Fig. 65 | refused, NOVELTY: bridge-failure causes and dispositions held |
| `uday-rpb-055` | `1dd37340` | PROCESS | drill exit tear: unsupported back face, bit, feed; inspect both sides at once | §9.7 | 6: Fig. 28; 2: Fig. 7 | published (`38882732`) |
| `uday-rpb-056` | `69cd4747` | PROCESS | misplaced hole: compare with design before enlarging; change pattern only with artisan approval | §9.7 | 6: Fig. 28 | published (`c5e9b4e3`) |
| `uday-rpb-057` | `488255b4` | PROCESS | nakshi line runs with grain: stop, inspect, correct only if motif and strength intact | §9.7 | 7: Fig. 33; 14: Fig. 68 | published (`e27e770e`) |
| `uday-rpb-058` | `9f3b4d88` | PROCESS | blurred motif from over-filing or sanding: re-cut only if thickness remains | §9.7 | 8: Fig. 35 | published (`0911cc4d`) |
| `uday-rpb-059` | `9ac77933` | PROCESS | machine burn or darkening: friction, pressure, worn abrasive; possible odour | §9.8 | 8: Fig. 35 | published (`0ef8af40`) |
| `uday-rpb-060` | `bed54c8f` | PROCESS | rounded nakshi from over-sanding; rough openings from exit tear or incomplete filing | §9.8 | 8: Fig. 35 | published (`c7b86c6b`) |
| `uday-rpb-061` | `602fe9db` | PROCESS | functional quality product-specific: spoon, bowl, fork, comb differ | §9.9 | 2: Fig. 4 | refused, NOVELTY: product-specific quality held |
| `uday-rpb-062` | `a786ea54` | PROCESS | destructive tests only on authorised samples; tapping, weighing, measuring once validated | §9.9 | 14 | published (`39662d33`) |
| `uday-rpb-063` | `2b7011b8` | DESIGN | no machine-like duplication; variation fine unless it weakens, obscures the motif or breaks the community's sense | §9.10 | 2: Fig. 3; 14 | refused, NOVELTY: no mechanical uniformity, asymmetry acceptable held (via 040, 044) |
| `uday-rpb-064` | `ecf1a4ee` | DESIGN | grading: desirable variation (artisan and cluster), acceptable irregularity (quality checker) | §9.10 | 2: Fig. 3 | refused, NOVELTY, self-contradicting: the judge says the decision authority is new and the fact not covered, yet refused |
| `uday-rpb-065` | `65d13c91` | DESIGN | grading: downgraded (cluster rule), rejected (unsafe, weak, identity-destroying) | §9.10 | 2: Fig. 3 | published (`12690ece`) |
| `uday-rpb-066` | `feab21ff` | PROCESS | repair principles (unconfirmed): safety before salvage; no concealed major defect sold as first quality | §9.12 | 14 | published (`8f1a690a`) |
| `uday-rpb-067` | `e17e6f4c` | HEALTH | no adhesive, filler or coating in repair without suitability evidence; food contact needs independent evidence | §9.16 | 8: Fig. 37 | published (`ce732fd7`) |
| `uday-rpb-068` | `cacf1620` | DESIGN | repair keeps authorship; record defect, cause, method, grade | §9.12 | 14 | published (`0d122973`) |
| `uday-rpb-069` | `4da0bb40` | PROCESS | inspection after soaking: crack, distortion, softness, readiness; artisan cue plus moisture or weight | §9.13 | 5: Fig. 23 | published (`2313da22`) |
| `uday-rpb-070` | `b220f6d4` | PROCESS | inspection after drilling: placement, exit tear, bridge, under magnification | §9.13 | 6: Fig. 28 | published (`50120a05`) |
| `uday-rpb-071` | `ef7e789a` | PROCESS | failure archive, each piece labelled wood, product, artisan, stage, date, symptom, cause, action, decision | §9.14 | 14 | published (`6685b0ba`) |
| `uday-rpb-072` | `60ece594` | PROCESS | automated defect detection an aid, not a replacement | §9.14 | 16 | refused, NOVELTY: automated detection as aid held from another lane |
| `uday-rpb-073` | `82d226eb` | PROCESS | low-cost tools: calliper (bridge width), scale (water uptake), moisture meter; aid artisan diagnosis | §9.16 | 5: Fig. 23; 16 | published (`1127d8e7`) |
| `uday-rpb-074` | `2edb41c6` | PROCESS | straightedge for warp, artisan-approved reference samples, non-punitive defect log | §9.15 | 16 | published (`db038807`) |

## What the figures can now draw (published facts only)

- **Ch. 13, Fig. 64 (Hands and blades):** a body map of this bench from the Centre's own table: fingers and thumb (003), wrist and forearm (004), neck (006), lower back (007), each with its load, its effect and its evidence status; the work's combined loads (001); adjustable support rather than a fixed posture (010); light and the bent neck (012); the cutting-path rule (018); gloves near the drill (019); fatigue and its signs (021, 022); women and body size (023); padded rests and jigs, and less force with sharp tools (024, 025). Cannot draw: the shoulder row (005), grip types (009), support by stage (011) and lighting criteria (013), all refused as NOVELTY; no measured posture, force or symptom data exist, and the report says so (002, 006, 007), so the figure draws evidence status, never a share.
- **Ch. 13, Fig. 63 (Dust at the paper machine):** the stages that make dust and the control the report proposes for each (015), masks of unknown type and fit (014), noise unmeasured (016), vibration unmeasured (017), housekeeping and oily cloths (020), the emerging but unmeasured safety framework (002). The respiratory row (008) was refused as held.
- **Ch. 7 (Along the grain), Figs. 31 to 34:** the judgements made continuously, among them when a bridge is too thin (026); the report's hypothesis that carvers foresee weakness in handles, prongs and bridges by sight and touch (028); one cue and response (sudden resistance, 030); force thresholds unmeasured, pressure regulated by stage (035); sound as a hypothesised cue (037); nakshi line running with the grain (057). Cannot draw from this lane: the closed loop (029), the other four cues (031 to 034), the broken bridge's causes (054), torn grain (052), knots and cracks in the blank (047, 048): refused as NOVELTY, most because a parallel lane's or an earlier fact now holds the same ground; check the brief for those before drawing.
- **Ch. 14 (What if):** wood too soft or dried too hard (049), drying failures unmeasured for these woods (050), shaping irreversible (051), exit tear (055), misplaced hole (056), blurred motif (058), machine burn (059), rounded nakshi and rough openings (060), quality gates (046), destructive testing limited, tapping and weighing to be validated (062), repair principles (066, 067, 068), failure archive (071). Every fix is the report's proposal, not artisan practice; caption so.
- **Ch. 2 and 8 (variation and finish):** quality is not uniformity (044); small asymmetry acceptable, weak bridge or lost motif rejected (040); downgraded and rejected grades with who decides (065); collective standards (039). The upper grades with their decision authority (064) were refused, with a judge note that contradicts itself (see Outcomes).
- **Ch. 5, 6 and 16 (readiness, drilling, reading tools):** hypothesised readiness cues (027), tacit timing (038), inspection after soaking and after drilling (069, 070), low-cost tools: calliper for bridge width, scale, moisture meter, straightedge, reference samples, defect log (073, 074).

## Gaps not filled

- The report's own figures (Figure 2 exposure chain, Figure 5 hierarchy of controls, §8 Figure 6 evidence model, §9 Figures 3 and 8) have captions only; no data to quote beyond them.
- Sections 7.2, 7.16, 8.11, 9.4, 9.11 to 9.13, 9.15 and 9.16 are empty headings in the prose; their content is in the tables quoted above.
- Nothing in sections 7 to 9 rests on a published source that names the craft: every external citation there (NIOSH, OSHA, HSE, Sandak, Bergman, Ross, Collins and the rest) is general, so no published source was preferred over the report.

## Outcomes (checked once the queue drained, 20:57 to 21:00 UTC)

- **74 sent; 50 published, 24 refused, none waiting.** Read from the page brief (the made chapter, where 63 of the 74 sit) and, for the 33 not found there, one replay of their idempotency keys through `propose_facts` (`replayed: true`, nothing re-sent or added).
- **Refusals: all 24 NOVELTY; no QUOTES, SOURCE or DUPLICATE refusal, so nothing was resent.** Two were "too general" (041 apprenticeship, 043 evidence gaps). The rest were judged held: some by this lane's own published facts (031 to 034 against 030; 013 against 012; 063 against 040 and 044), most by facts that parallel wave-3 lanes published from neighbouring sections of the same report while this lane's batches waited in the queue (for example 053 against an over-removed blank redirected to a smaller product, 045 against completion criteria, 072 against automated detection as an aid).
- **For the settle pass:** `uday-rpb-064` (decision authority for desirable variation and acceptable irregularity) was refused by a NOVELTY note that says in its last clause the authority attribution "is a new detail, so the candidate is not covered". It is worth one appeal or a re-send by the lead. `uday-rpb-013` (lighting without glare or shadows in openings) has a note that also concedes a new detail.
- By field, published: HEALTH 21 of 26 sent, PROCESS 21 of 34 sent, DESIGN 4 of 6 sent, MATERIALS 1 of 3 sent, PHYSICS 2 of 3 sent, SOCIETY 1 of 2 sent (fields as filed; see the tables).

## Tokens and minutes

About 45 minutes (20:16 to 21:01 UTC, 2026-12-04), of which about 28 were waiting for the queue. About 200k tokens of context read in all and about 40k written (estimate). Source reads: one `read_source` quote check (3 quotes); the report itself was read from disk.
