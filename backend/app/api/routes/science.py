import uuid
from typing import Annotated, Any

from fastapi import APIRouter, Depends, Query, Request, Response
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.public_deps import cached_read, public_reader, reading_acls
from app.core.db import get_session
from app.models import User
from app.research.science_view import SCIENCE_FACTS_MAX
from app.services.science_view import science_facts, shared_materials

router = APIRouter(prefix="/science", tags=["science"])

FactIds = Annotated[list[uuid.UUID], Query(alias="id", min_length=1, max_length=SCIENCE_FACTS_MAX)]


@router.get("/facts")
async def get_science_facts(
    request: Request,
    response: Response,
    fact_ids: FactIds,
    *,
    reader: User | None = Depends(public_reader),
    session: AsyncSession = Depends(get_session),
) -> Any:
    body = await science_facts(session, fact_ids, acls=reading_acls(reader))
    return cached_read(request, response, reader, body.model_dump(mode="json", by_alias=True))


@router.get("/materials")
async def get_shared_materials(
    request: Request,
    response: Response,
    reader: User | None = Depends(public_reader),
    session: AsyncSession = Depends(get_session),
) -> Any:
    body = await shared_materials(session, acls=reading_acls(reader))
    return cached_read(request, response, reader, body.model_dump(mode="json", by_alias=True))
