from app.research.craft_page import CraftPage
from app.services.source_identity import record_identity

__all__ = ["held_elsewhere", "renamed"]


def held_elsewhere(page: CraftPage, golden: CraftPage) -> dict[str, str]:
    own = {source.id for source in golden.sources}
    named = [(record_identity(source), source.id) for source in golden.sources]
    return {
        source.id: next(golden_id for identity, golden_id in named if record_identity(source).names(identity))
        for source in page.sources
        if source.id not in own and any(record_identity(source).names(identity) for identity, _ in named)
    }


def renamed(page: CraftPage, ids: dict[str, str]) -> CraftPage:
    text = page.model_dump_json(by_alias=True)
    for held, golden in ids.items():
        text = text.replace(held, golden)
    return CraftPage.model_validate_json(text)
