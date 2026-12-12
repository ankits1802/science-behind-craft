import uuid
from typing import Any

import pytest

from app.core.errors import InvalidInput
from app.models import Source
from app.research.candidate_gates import CitedSource
from app.research.knowledge_writes import ProposedQuote, ProposedSource
from app.services.candidate_sources import ARCHIVED, HELD, ReadSource
from app.services.proposal_writes import kept_source
from app.services.work_records import WorkRecords, page_key

from ..mcp.lookup_fakes import document, item

PAGE = "https://gaatha.com/syahi-begar/"
HELD_TEXT = "Syahi begar is printed with a black of iron and jaggery fermented for a fortnight."
QUOTE = "a black of iron and jaggery fermented for a fortnight"


def record(grade: str, sensitivity: str = "OPEN") -> Source:
    return Source(
        id=uuid.uuid4(),
        kind="WEB_PAGE",
        title="Syahi Begar",
        url=PAGE,
        reliability=grade,
        sensitivity=sensitivity,
    )


class NoWrites:
    def __getattr__(self, name: str) -> Any:
        raise AssertionError(f"a read made in place of its page wrote through session.{name}")


def stood_in(route: str, stored: Source | None) -> ReadSource:
    proposed = ProposedSource(url=PAGE, title="Syahi Begar", quotes=[ProposedQuote(text=QUOTE)])
    cited = CitedSource(url=PAGE, quotes=[QUOTE], text=HELD_TEXT, grade="B")
    held = document(item("supplied", PAGE, source_type="WEB_PAGE"), HELD_TEXT)
    return ReadSource(proposed=proposed, cited=cited, document=held, stored=stored, route=route)  # type: ignore[arg-type]


def test_the_variants_of_one_page_share_its_key() -> None:
    key = "gaatha.com/syahi-begar"
    assert page_key("https://gaatha.com/syahi-begar/") == key
    assert page_key("http://www.gaatha.com/syahi-begar") == key
    assert page_key("https://WWW.Gaatha.com/syahi-begar/?utm_source=feed&fbclid=x1") == key
    assert page_key("https://gaatha.com/syahi-begar#makers") == key


def test_another_path_query_or_port_is_another_page() -> None:
    assert page_key("https://gaatha.com/syahi-begar-two/") == "gaatha.com/syahi-begar-two"
    assert page_key("https://gaatha.com/syahi-begar?page=2") == "gaatha.com/syahi-begar?page=2"
    assert page_key("https://gaatha.com:8443/syahi-begar") == "gaatha.com:8443/syahi-begar"
    assert page_key("https://gaatha.com") == "gaatha.com/"


def test_a_work_takes_the_lowest_grade_of_its_records_a_best_and_d_worst() -> None:
    assert WorkRecords((record("B"), record("D"), record("C"))).grade == "D"
    assert WorkRecords((record("A"), record("B"))).grade == "B"
    assert WorkRecords((record("C"),)).grade == "C"
    assert WorkRecords().grade is None


def test_one_restricted_record_restricts_the_whole_work() -> None:
    assert WorkRecords((record("A"), record("B", "RESTRICTED"))).restricted
    assert not WorkRecords((record("A"), record("B", "ATTRIBUTE_REQUIRED"))).restricted
    assert not WorkRecords().restricted


@pytest.mark.parametrize("route", [HELD, ARCHIVED])
async def test_a_source_read_in_place_of_its_page_is_cited_under_its_stored_record_writing_nothing(
    route: str,
) -> None:
    stored = record("B")
    read = stood_in(route, stored)
    assert read.document is not None
    assert await kept_source(NoWrites(), read, read.document, uuid.uuid4()) == stored.id  # type: ignore[arg-type]


async def test_a_source_read_in_place_of_its_page_without_a_stored_record_is_refused() -> None:
    read = stood_in(HELD, None)
    assert read.document is not None
    with pytest.raises(InvalidInput, match="no stored source was named"):
        await kept_source(NoWrites(), read, read.document, uuid.uuid4())  # type: ignore[arg-type]


def test_only_text_held_for_the_source_is_hidden_from_its_reader() -> None:
    assert stood_in(HELD, record("B")).hides_text
    assert not stood_in(ARCHIVED, record("B")).hides_text
    assert stood_in(HELD, record("B")).fell_back and stood_in(ARCHIVED, record("B")).fell_back
