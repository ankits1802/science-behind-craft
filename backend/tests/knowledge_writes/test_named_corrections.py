import hashlib
import json

from app.research.published_edits import StagedEdit
from app.research.review_queue import FACTS, RETRACT
from app.research.source_proposals import SourceProposal
from app.research.staged_reviews import CORRECT, EDIT, SOURCES, StagedDecision
from app.services.named_corrections import CORRECTIONS_FILE, correction_list
from app.services.named_merges import MERGE_RULES

LISTED = correction_list()
AUTHORISED = "4fd613587f1281634464af7b23f94638ef842d9e09f0f0f26f9661f0af4aedeb"


def test_the_list_is_the_one_the_owner_authorised_to_the_letter() -> None:
    held = json.loads(CORRECTIONS_FILE.read_text(encoding="utf-8"))
    canonical = json.dumps(held, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    assert hashlib.sha256(canonical.encode()).hexdigest() == AUTHORISED
    assert len(held["facts"]) + len(held["records"]) + len(held["merges"]) == 16


def test_the_merge_rules_the_list_needs_are_in_the_release() -> None:
    assert LISTED.decision == "0303"
    assert MERGE_RULES.is_file()


def test_every_entry_makes_the_requests_the_app_accepts() -> None:
    for fact in LISTED.facts:
        assert fact.key.startswith(str(fact.claim)[:8])
        for source in fact.sources:
            SourceProposal(claim_id=fact.claim, sources=[source.proposed(source.quotes)])
        if fact.keeper is None and fact.text is None:
            continue
        edit = (
            None
            if fact.text is None
            else StagedEdit(fields={"text": fact.text}, before={"text": fact.expected})
        )
        action = EDIT if edit else RETRACT
        StagedDecision(kind=FACTS, id=fact.claim, action=action, reason=LISTED.reason, edit=edit)
    for record in LISTED.records:
        assert record.key.startswith(str(record.source)[:8])
        StagedDecision(
            kind=SOURCES, id=record.source, action=CORRECT, reason=LISTED.reason, source=record.changes
        )
