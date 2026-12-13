from __future__ import annotations

from collections.abc import Sequence
from dataclasses import dataclass
from pathlib import Path

from app.curation.dossier import parse_dossier
from app.curation.files import CURATION_DIR, category_paths, dossier_paths
from app.services.source_identity import WorkIdentity, work_groups, work_identity

ESSAY = "https://example.org/essays/blue-dye/"
JOURNAL = "https://example.org/gi/journal-37.pdf"


@dataclass(frozen=True)
class CitedEntry:
    file: str
    source_id: str
    grade: str
    identity: WorkIdentity

    @property
    def label(self) -> str:
        return f"{self.file} {self.source_id} {self.grade}"


def entry(file: str, source_id: str, grade: str, **values: str) -> CitedEntry:
    return CitedEntry(file, source_id, grade, work_identity(values))


def cited_entries(paths: Sequence[Path]) -> list[CitedEntry]:
    entries = []
    for path in paths:
        dossier = parse_dossier(path.read_text(encoding="utf-8"))
        name = path.relative_to(CURATION_DIR).as_posix()
        for source in dossier.sources:
            values = {"doi": source.doi, "url": source.url, "kind": source.kind, "title": source.title}
            entries.append(CitedEntry(name, source.id, source.reliability, work_identity(values)))
    return entries


def grade_disagreements(entries: Sequence[CitedEntry]) -> list[list[str]]:
    groups = work_groups(entries, lambda cited: cited.identity)
    return sorted(
        sorted(cited.label for cited in group)
        for group in groups
        if len({cited.grade for cited in group}) > 1
    )


def test_entries_that_name_one_work_under_two_grades_are_reported_and_agreeing_ones_are_not() -> None:
    entries = [
        entry("Bagru.json", "S01", "B", url=ESSAY),
        entry("Dabu.json", "S03", "C", url="https://EXAMPLE.org/essays/blue-dye?utm_source=feed"),
        entry("Dabu.json", "S04", "A", url="https://one.example.org/paper", doi="10.1000/Kv.7"),
        entry("Textiles.json", "S02", "A", url="https://two.example.org/paper", doi="10.1000/kv.7"),
        entry("Bagru.json", "S05", "A", url=JOURNAL, kind="GI_JOURNAL", title="Application 183"),
        entry("Sanganeri.json", "S06", "C", url=JOURNAL, kind="GI_JOURNAL", title="Application 102"),
    ]
    assert grade_disagreements(entries) == [["Bagru.json S01 B", "Dabu.json S03 C"]]


def test_every_work_the_dossiers_in_git_cite_has_one_grade() -> None:
    paths = [*dossier_paths(CURATION_DIR), *category_paths(CURATION_DIR)]
    entries = cited_entries(paths)
    assert len({cited.file for cited in entries}) == len(paths) > 0
    assert grade_disagreements(entries) == []
