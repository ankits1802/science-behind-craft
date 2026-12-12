import uuid
from dataclasses import replace
from datetime import UTC, datetime, timedelta
from typing import Any

import pytest

from app.research.evidence import canonical_url
from app.services.source_groups import counted_groups
from app.services.source_identity import part_key, with_identity, work_groups, work_identity

from ..migration_scripts import migration

FILLED = migration("0131_canonical_source_urls")
MERGED = migration("0132_one_record_per_source")
T0 = datetime(2026, 12, 1, tzinfo=UTC)
ADDRESSES = {
    "HTTPS://Example.ORG/Path/To/": "https://example.org/Path/To",
    "https://example.org/page?utm_source=feed&id=7#top": "https://example.org/page?id=7",
    "https://example.org:443/a/": "https://example.org/a",
    "https://example.org:8443/a": "https://example.org:8443/a",
    "https://example.org": "https://example.org/",
    "https://kv.s3.amazonaws.com/file.pdf?X-Amz-Credential=a&X-Amz-Signature=b&v=2": (
        "https://kv.s3.amazonaws.com/file.pdf?v=2"
    ),
    "https://example.org/a;jsessionid=ABC123/b?fbclid=1": "https://example.org/a/b",
    "https://example.org/a?Signature=x&Expires=1": "https://example.org/a",
    "https://example.org/a?signature=x": "https://example.org/a?signature=x",
}


def key(name: str) -> uuid.UUID:
    return uuid.uuid5(uuid.NAMESPACE_URL, f"test-source-identity/{name}")


def record(name: str, url: str | None, **given: Any) -> dict[str, Any]:
    return {
        "id": name,
        "url": url,
        "doi": None,
        "kind": "WEB_PAGE",
        "title": name,
        "reliability": "B",
        **given,
    }


RECORDS = [
    record("r1", "https://a.example.org/x/"),
    record("r2", "https://A.example.org/x?utm_source=q", reliability="C"),
    record("r3", "https://a.example.org/y", doi="10.1/ABC"),
    record("r4", "https://b.example.org/z", doi="10.1/abc"),
    record("r5", "https://a.example.org/y"),
    record("r6", "https://c.example.org/p", doi="10.2/one"),
    record("r7", "https://c.example.org/p", doi="10.2/two"),
    record("r8", "https://c.example.org/p"),
    record("r9", "https://d.example.org/j.pdf", kind="GI_JOURNAL", title="GI Journal 1: Application 101"),
    record("r10", "https://d.example.org/j.pdf", kind="GI_JOURNAL", title="GI Journal 1: Application 87"),
    record("r11", "https://d.example.org/j.pdf", kind="GI_JOURNAL", title="gi journal 1:  application 101"),
]
WORKS = {frozenset({"r1", "r2"}), frozenset({"r3", "r4", "r5"}), frozenset({"r9", "r11"})}


@pytest.mark.parametrize(("given", "expected"), sorted(ADDRESSES.items()))
def test_the_frozen_canonicaliser_reads_every_address_as_the_live_one_does(given: str, expected: str) -> None:
    assert canonical_url(given) == expected
    assert FILLED.canonical_url(given) == expected


def test_a_doi_names_one_work_in_any_case_and_two_dois_are_two_works() -> None:
    first = work_identity({"doi": "10.1000/ABC", "url": "https://a.example.org/1"})
    assert first.names(work_identity({"doi": "10.1000/abc", "url": "https://b.example.org/2"}))
    assert not first.names(work_identity({"doi": "10.1000/abd", "url": "https://a.example.org/1"}))
    assert first.names(work_identity({"url": "https://a.example.org/1/"}))


def test_parts_of_one_document_are_one_work_only_under_one_title() -> None:
    url = "https://d.example.org/j.pdf"
    agates = work_identity({"url": url, "kind": "GI_JOURNAL", "title": "Application 101"})
    assert not agates.names(work_identity({"url": url, "kind": "GI_JOURNAL", "title": "Application 87"}))
    assert agates.names(work_identity({"url": url, "kind": "GI_JOURNAL", "title": "application  101"}))
    assert not agates.names(
        work_identity({"url": url, "kind": "GOVERNMENT_REPORT", "title": "Application 101"})
    )
    assert (part_key("BOOK_CHAPTER", "Status  of Rattan"), part_key("WEB_PAGE", "Status")) == (
        "status of rattan",
        None,
    )


def test_records_join_by_doi_by_address_and_by_a_doi_their_address_holds_alone() -> None:
    found = {frozenset(item["id"] for item in group) for group in work_groups(RECORDS, work_identity)}
    assert found == WORKS


def test_the_migration_groups_the_records_the_live_rules_group() -> None:
    names = {key(item["id"]): item["id"] for item in RECORDS}
    held = [_held(item) for item in RECORDS]
    found = {frozenset(names[item.id] for item in group) for group in MERGED.work_groups(held)}
    assert found == WORKS


def test_a_value_set_without_an_address_has_no_canonical_url() -> None:
    assert with_identity({"url": "https://a.example.org/x/"})["canonicalUrl"] == "https://a.example.org/x"
    assert with_identity({"url": ""})["canonicalUrl"] is None
    assert with_identity({"url": None})["canonicalUrl"] is None


def test_the_most_cited_record_survives_with_the_worst_grade_and_the_first_text_it_lacks() -> None:
    url = "https://e.example.org/page"
    rarely = _held(record("rarely", url, reliability="B"), citations=2, created=T0 + timedelta(1), chunks=3)
    later = _held(record("later", url, reliability="D", doi="10.5/X"), citations=5, created=T0 + timedelta(2))
    first = _held(record("first", url, reliability="C"), citations=5, created=T0)
    checked = {rarely.id: T0 + timedelta(3), later.id: T0 + timedelta(5)}
    (merge,) = MERGED.planned_merges([_checked(rarely, checked), _checked(later, checked), first])
    assert (merge.survivor.title, [member.title for member in merge.members]) == (
        "first",
        ["later", "rarely"],
    )
    assert (merge.grade, merge.doi) == ("D", "10.5/X")
    assert (merge.chunk_keeper.title, merge.upkeep_keeper.title) == ("rarely", "later")
    params = MERGED.merge_params([merge])
    assert params["into_ids"] == [first.id, first.id]
    assert params["keeps_chunks"] == [False, True]
    assert params["keeps_upkeep"] == [True, False]
    assert params["joins"] == ["DOI", "URL"]
    assert (params["citations"], params["chunks"]) == ([5, 2], [0, 3])
    survivor = MERGED.survivor_params(merge)
    assert (survivor["grade"], survivor["doi"], survivor["storage"]) == ("D", "10.5/X", "FULL_TEXT")
    assert (survivor["url"], survivor["canonical"]) == (url, url)


def test_a_record_a_dossier_holds_survives_a_more_cited_record_of_its_work() -> None:
    url = "https://e.example.org/curated"
    cited = _held(record("cited", url, reliability="C"), citations=9)
    curated = replace(_held(record("curated", url, reliability="B"), citations=1), curated=True)
    (merge,) = MERGED.planned_merges([cited, curated])
    assert (merge.survivor.title, merge.grade) == ("curated", "C")


def test_the_report_counts_shared_addresses_dois_and_the_works_a_merge_joins() -> None:
    kept = [item for item in RECORDS if item["id"] in {"r1", "r2", "r3", "r4", "r9", "r10"}]
    counted = counted_groups([*kept, record("r12", "https://f.example.org/")])
    assert counted.as_dict() == {
        "sources": 7,
        "urlGroups": 2,
        "doiGroups": 1,
        "workGroups": 2,
        "mergedRows": 2,
        "gradeConflicts": 1,
    }


def _held(item: dict[str, Any], *, citations: int = 0, created: datetime = T0, chunks: int = 0) -> Any:
    url = item["url"]
    return MERGED.Held(
        id=key(item["id"]),
        url=url,
        doi=item["doi"],
        kind=item["kind"],
        title=item["title"] if item["kind"] in MERGED.PART_KINDS else item["id"],
        grade=item["reliability"],
        storage="FULL_TEXT" if chunks else "LINK_ONLY",
        sha256="a" * 64 if chunks else None,
        created=created,
        citations=citations,
        chunks=chunks,
        checked=None,
        canonical=FILLED.canonical_url(url) if url else None,
        part=MERGED.part_key(item["kind"], item["title"]),
    )


def _checked(held: Any, checked: dict[uuid.UUID, datetime]) -> Any:
    return replace(held, checked=checked.get(held.id))
