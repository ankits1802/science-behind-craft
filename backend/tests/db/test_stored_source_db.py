import uuid
from collections.abc import AsyncIterator

import pytest
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Source
from app.services.candidate_sources import stored_source

from .testimony_seed import rolled_back_session

pytestmark = pytest.mark.db

HELD = uuid.uuid5(uuid.NAMESPACE_URL, "test-stored-source/held-with-its-tracking")
NEIGHBOUR = uuid.uuid5(uuid.NAMESPACE_URL, "test-stored-source/a-neighbouring-page")
HELD_URL = "https://www.Stored-Source.example.org/kv/syahi-begar/?utm_source=feed#printing"
NEIGHBOUR_URL = "https://www.stored-source.example.org/kv/syahi-begar-ink"
CITED_URL = "https://www.stored-source.example.org/kv/syahi-begar/"


def source(source_id: uuid.UUID, url: str) -> Source:
    return Source(id=source_id, kind="WEB_PAGE", title="Syahi begar printing", url=url, reliability="B")


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in rolled_back_session():
        opened.add_all([source(HELD, HELD_URL), source(NEIGHBOUR, NEIGHBOUR_URL)])
        await opened.flush()
        yield opened


async def test_a_page_is_found_by_the_canonical_address_of_its_stored_spelling(
    session: AsyncSession,
) -> None:
    found = await stored_source(session, CITED_URL)

    assert found is not None
    assert found.id == HELD


async def test_a_page_at_another_address_is_not_found(session: AsyncSession) -> None:
    assert await stored_source(session, "https://www.stored-source.example.org/kv/syahi") is None


async def test_the_neighbouring_page_is_found_at_its_own_address(session: AsyncSession) -> None:
    found = await stored_source(session, NEIGHBOUR_URL)

    assert found is not None
    assert found.id == NEIGHBOUR
