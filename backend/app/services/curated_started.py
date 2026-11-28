from __future__ import annotations

import hashlib
import json
from datetime import datetime

from .curated_category_index import CuratedCategoryPage
from .curated_index import CuratedPage, IndexOverview

__all__ = [
    "STARTED_COVERAGE",
    "STARTED_VERSION",
    "started_category_page",
    "started_craft_page",
    "started_digest",
]

STARTED_VERSION = 1
STARTED_COVERAGE = "THIN"


def started_craft_page(slug: str, *, at: datetime) -> CuratedPage:
    return CuratedPage(
        craft_slug=slug,
        version=STARTED_VERSION,
        curated_at=at,
        coverage=STARTED_COVERAGE,
        searched=[],
        process_id=None,
        craft_concepts={},
        overview=IndexOverview(),
        conflicts=[],
        open_questions=[],
        places=[],
        communities=[],
        stages=[],
        materials=[],
        tools=[],
        reactions=[],
        glossary=[],
        pictures=[],
        environment=[],
        started=True,
    )


def started_category_page(slug: str, *, at: datetime) -> CuratedCategoryPage:
    return CuratedCategoryPage(
        category_slug=slug,
        version=STARTED_VERSION,
        curated_at=at,
        coverage=STARTED_COVERAGE,
        searched=[],
        overview=IndexOverview(),
        sentence_refs=[],
        conflicts=[],
        open_questions=[],
        glossary=[],
        pictures=[],
        started=True,
    )


def started_digest(page: CuratedPage | CuratedCategoryPage) -> str:
    stored = json.dumps(page.model_dump(mode="json", by_alias=True), sort_keys=True, ensure_ascii=False)
    return hashlib.sha256(stored.encode("utf-8")).hexdigest()
