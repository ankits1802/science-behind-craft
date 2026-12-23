from app.research.published_edits import StagedEdit
from app.research.review_queue import FACTS, RETRACT
from app.research.source_proposals import SourceProposal
from app.research.staged_reviews import CORRECT, EDIT, SOURCES, StagedDecision
from app.services.named_corrections import correction_list
from app.services.named_merges import MERGE_RULES

LISTED = correction_list()


def test_the_list_is_closed_and_names_the_corrections_the_owner_authorised() -> None:
    assert LISTED.decision == "0303"
    assert [entry.key[:8] for entry in LISTED.facts] == [
        "ed275586",
        "2dcb2e84",
        "abba2c7f",
        "a6519d3a",
        "28ff8d15",
        "978f7fba",
    ]
    assert [entry.key[:8] for entry in LISTED.records] == [
        "9f2f7d08",
        "7e4056c4",
        "152955b5",
        "664e212e",
        "b0bd0604",
        "7b855405",
        "edacec03",
        "dca2282d",
    ]
    assert [entry.key[:8] for entry in LISTED.merges] == ["12e103cb", "202cfe1c"]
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
