from __future__ import annotations

from app.research.craft_page import PageTerm

from .craft_page_parts import Visible
from .craft_page_records import CraftPageRecords
from .curated_index import CuratedPage

__all__ = ["page_glossary"]


def page_glossary(records: CraftPageRecords, visible: Visible) -> list[PageTerm]:
    if records.curated is not None:
        return _listed_terms(records.curated, visible)
    started = _listed_terms(records.started, visible) if records.started else []
    held = {term.key for term in started}
    stored = [
        PageTerm(
            key=term.key,
            label=term.label,
            names=list(term.names),
            meaning=None,
            language=None,
            script=None,
            claim_ids=[],
        )
        for term in records.terms
        if term.key not in held
    ]
    return [*started, *stored]


def _listed_terms(page: CuratedPage, visible: Visible) -> list[PageTerm]:
    return [
        PageTerm(
            key=term.term_key,
            label=term.names[0] if term.names else term.term,
            names=term.names,
            meaning=term.meaning,
            language=term.language,
            script=term.script,
            claim_ids=visible.keep(term.claim_ids),
        )
        for term in page.glossary
    ]
