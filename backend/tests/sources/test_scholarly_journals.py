import json

from app.sources.records import journal_of
from app.sources.scholarly.core_works import CoreAdapter

from .recorded import RETRIEVED, recorded
from .test_scholarly_adapters import adapter_for

IJFTR = "Indian Journal of Fibre & Textile Research"


def test_a_journal_is_the_first_named_title_cleaned_and_storable() -> None:
    assert journal_of(["", "  Coloration <i>Technology</i> "]) == "Coloration Technology"
    assert journal_of("Dyes and Pigments") == "Dyes and Pigments"
    assert journal_of([]) is None
    assert journal_of(None) is None
    assert journal_of("J" * 301) is None


def test_core_names_the_first_journal_it_lists() -> None:
    adapter, _ = adapter_for(CoreAdapter, {}, api_key="core-key")
    work = json.loads(recorded("core_work.json"))
    assert adapter._item(work, RETRIEVED).container_title is None
    listed = work | {"journals": [{"title": " "}, {"title": IJFTR, "identifiers": ["issn:0971-0426"]}]}
    assert adapter._item(listed, RETRIEVED).container_title == IJFTR
