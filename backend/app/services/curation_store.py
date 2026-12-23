from __future__ import annotations

import uuid
from collections.abc import Mapping, Sequence
from typing import Any

from sqlalchemy import Select, and_, or_, select, tuple_
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.sql.elements import ColumnElement

from app.models import (
    Claim,
    ClaimSource,
    Concept,
    ConceptEdge,
    CraftGiRecord,
    CraftLocation,
    CraftPrice,
    CraftWorkforce,
    CuratedClaim,
    Material,
    MediaRef,
    MediaRefClaim,
    Process,
    ProcessStage,
    Reaction,
    ReactionCitation,
    Source,
    StageMaterial,
    Term,
    TermConcept,
    TermCraft,
)
from app.research.published_edits import fact_text_problems

from .claim_holds import with_kept_verdicts
from .curated_compounds import linked_compounds
from .curated_index import CuratedPage
from .curation_claims import craft_curated_claims
from .curation_keys import CURATION_ACTOR
from .curation_plan import CurationPlan, PlanParts
from .curation_structure import CONTRAST_RELATION
from .curation_writes import delete_rows, insert_missing, keep_only, stored_values, sync_rows, update_rows

__all__ = [
    "drop_outlived_quotes",
    "rewritten_claims",
    "write_evidence",
    "write_media_and_terms",
    "write_records",
    "write_structure",
]


async def write_evidence(
    session: AsyncSession, plan: PlanParts, *, marker: Any = CuratedClaim
) -> dict[str, int]:
    claim_ids = [row["id"] for row in plan.part("claims")]
    kept = [row["id"] for row in plan.part("claimSources")]
    return {
        "sources": await sync_rows(session, Source, plan.part("sources")),
        "concepts": await sync_rows(session, Concept, plan.part("concepts")),
        "curatedClaims": await sync_rows(session, marker, plan.part("curatedClaims"), key="claimId"),
        "claimSources": await sync_rows(
            session, ClaimSource, await with_kept_verdicts(session, plan.part("claimSources"))
        ),
        "droppedQuotes": await delete_rows(
            session,
            ClaimSource,
            ClaimSource.claimId.in_(claim_ids),
            ClaimSource.foundBy == CURATION_ACTOR,
            keep_only(ClaimSource.id, kept),
        ),
        "adoptedQuotes": await _drop_adopted_quotes(session, plan.part("claimSources")),
    }


def _added_through_the_gates() -> ColumnElement[bool]:
    return or_(ClaimSource.foundBy.is_(None), ClaimSource.foundBy != CURATION_ACTOR)


async def _drop_adopted_quotes(session: AsyncSession, planned: Sequence[Mapping[str, Any]]) -> int:
    quoted = [(row["claimId"], row["sourceId"], row["quote"]) for row in planned if row["quote"] is not None]
    if not quoted:
        return 0
    held = tuple_(ClaimSource.claimId, ClaimSource.sourceId, ClaimSource.quote).in_(quoted)
    return await delete_rows(session, ClaimSource, _added_through_the_gates(), held)


async def rewritten_claims(
    session: AsyncSession, planned: Sequence[Mapping[str, Any]]
) -> dict[uuid.UUID, str]:
    texts = {row["id"]: row["text"] for row in planned}
    stored = await session.execute(select(Claim.id, Claim.text).where(Claim.id.in_(list(texts))))
    return {claim_id: texts[claim_id] for claim_id, text in stored.all() if text != texts[claim_id]}


async def drop_outlived_quotes(session: AsyncSession, rewritten: Mapping[uuid.UUID, str]) -> int:
    if not rewritten:
        return 0
    added = await session.execute(
        select(ClaimSource.id, ClaimSource.claimId, ClaimSource.quote).where(
            ClaimSource.claimId.in_(list(rewritten)),
            ClaimSource.quote.is_not(None),
            _added_through_the_gates(),
        )
    )
    outlived = [row.id for row in added.all() if fact_text_problems(rewritten[row.claimId], [row.quote])]
    return await delete_rows(session, ClaimSource, ClaimSource.id.in_(outlived)) if outlived else 0


async def write_structure(
    session: AsyncSession, plan: CurationPlan, previous: CuratedPage | None
) -> dict[str, int]:
    changed = {"locations": await _locations(session, plan, previous)}
    changed["processes"] = await sync_rows(session, Process, plan.part("processes"))
    changed["stages"] = await _stages(session, plan)
    materials, changed["compounds"] = await _with_compounds(session, plan)
    changed["materials"] = await sync_rows(session, Material, materials)
    stage_ids = [row["id"] for row in plan.part("stages")]
    reaction_ids = [row["id"] for row in plan.part("reactions")]
    changed["stageMaterials"] = await _synced(
        session, StageMaterial, plan.part("stageMaterials"), StageMaterial.stageId.in_(stage_ids)
    )
    changed["reactions"] = await _synced(
        session, Reaction, plan.part("reactions"), Reaction.stageId.in_(stage_ids)
    )
    changed["reactionCitations"] = await _synced(
        session,
        ReactionCitation,
        plan.part("reactionCitations"),
        ReactionCitation.reactionId.in_(reaction_ids),
    )
    claim_ids = [row["id"] for row in plan.part("claims")]
    changed["alternatives"] = await _synced(
        session,
        ConceptEdge,
        plan.part("alternatives"),
        and_(ConceptEdge.relation == CONTRAST_RELATION, ConceptEdge.claimId.in_(claim_ids)),
    )
    return changed


async def _synced(session: AsyncSession, model: Any, rows: Sequence[dict[str, Any]], scope: Any) -> int:
    written = await sync_rows(session, model, rows)
    removed = await delete_rows(session, model, scope, keep_only(model.id, [row["id"] for row in rows]))
    return written + removed


async def _locations(session: AsyncSession, plan: CurationPlan, previous: CuratedPage | None) -> int:
    rows = plan.part("locations")
    written = await sync_rows(session, CraftLocation, rows)
    stale = (previous.location_ids() if previous else set()) - {row["id"] for row in rows}
    removed = await delete_rows(session, CraftLocation, CraftLocation.id.in_(list(stale))) if stale else 0
    return written + removed


async def _stages(session: AsyncSession, plan: CurationPlan) -> int:
    process = plan.index.process_id
    rows = plan.part("stages")
    if process is None:
        return 0
    wanted = {row["id"]: row["ordinal"] for row in rows}
    removed = await delete_rows(
        session, ProcessStage, ProcessStage.processId == process, keep_only(ProcessStage.id, list(wanted))
    )
    current = dict(
        (
            await session.execute(
                select(ProcessStage.id, ProcessStage.ordinal).where(ProcessStage.processId == process)
            )
        )
        .tuples()
        .all()
    )
    if any(current[stage_id] != wanted[stage_id] for stage_id in current):
        await update_rows(
            session,
            ProcessStage,
            [{"id": stage_id, "ordinal": -1 - ordinal} for stage_id, ordinal in current.items()],
        )
    return removed + await sync_rows(session, ProcessStage, rows)


async def _with_compounds(session: AsyncSession, plan: CurationPlan) -> tuple[list[dict[str, Any]], int]:
    if not any(item.pubchem_cid for item in plan.index.materials):
        return list(plan.part("materials")), 0
    linked = await linked_compounds(session, plan.index.materials, retrieved_at=plan.dossier.curated_at)
    rows = [{**row, "compoundId": linked.by_material.get(row["id"])} for row in plan.part("materials")]
    return rows, linked.written


async def write_records(
    session: AsyncSession, plan: CurationPlan, previous: CuratedPage | None
) -> dict[str, int]:
    craft = plan.craft.id
    shown = {picture.media_ref_id for picture in previous.pictures} if previous else set()
    changed = await write_media_and_terms(
        session, plan, previous_media=shown, marked=craft_curated_claims(craft)
    )
    changed["termLinks"] += await insert_missing(session, TermCraft, plan.part("termCrafts"))
    changed |= {
        "giRecords": await sync_rows(session, CraftGiRecord, plan.part("giRecords"), key="craftId"),
        "prices": await _synced(session, CraftPrice, plan.part("prices"), CraftPrice.craftId == craft),
        "workforce": await _synced(
            session, CraftWorkforce, plan.part("workforce"), CraftWorkforce.craftId == craft
        ),
    }
    if not plan.part("giRecords"):
        changed["giRecords"] += await delete_rows(session, CraftGiRecord, CraftGiRecord.craftId == craft)
    return changed


async def write_media_and_terms(
    session: AsyncSession,
    plan: PlanParts,
    *,
    previous_media: set[uuid.UUID],
    marked: Select[tuple[uuid.UUID]],
) -> dict[str, int]:
    media = {row["id"] for row in plan.part("media")} | previous_media
    inserted = await insert_missing(session, MediaRef, plan.part("media"))
    return {
        "media": inserted + await _filled_sizes(session, plan.part("media")),
        "mediaClaims": await _media_claims(session, plan.part("mediaClaims"), media, marked),
        "terms": await insert_missing(session, Term, plan.part("terms")),
        "termLinks": await insert_missing(session, TermConcept, plan.part("termConcepts")),
    }


async def _filled_sizes(session: AsyncSession, rows: Sequence[dict[str, Any]]) -> int:
    sized = {row["id"]: row for row in rows if row["width"] is not None}
    if not sized:
        return 0
    stored = await stored_values(session, MediaRef, list(sized), ["width"])
    fills = [
        {"id": media_id, "width": row["width"], "height": row["height"]}
        for media_id, row in sized.items()
        if media_id in stored and stored[media_id]["width"] is None
    ]
    await update_rows(session, MediaRef, fills)
    return len(fills)


async def _media_claims(
    session: AsyncSession,
    links: Sequence[dict[str, Any]],
    media: set[uuid.UUID],
    marked: Select[tuple[uuid.UUID]],
) -> int:
    inserted = await insert_missing(session, MediaRefClaim, links)
    if not media:
        return inserted
    kept = [(row["mediaRefId"], row["claimId"]) for row in links]
    conditions = [MediaRefClaim.mediaRefId.in_(list(media)), MediaRefClaim.claimId.in_(marked)]
    if kept:
        conditions.append(tuple_(MediaRefClaim.mediaRefId, MediaRefClaim.claimId).not_in(kept))
    return inserted + await delete_rows(session, MediaRefClaim, *conditions)
