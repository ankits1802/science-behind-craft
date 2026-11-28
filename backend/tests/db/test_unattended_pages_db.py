import uuid
from collections.abc import AsyncIterator

import pytest
from fastapi import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.routes.me import get_preferences, put_preferences
from app.models import User, UserPreference
from app.schemas.preferences import PreferencesUpdate
from app.services.page_holds import publishes_unattended

from .testimony_seed import rolled_back_session

pytestmark = pytest.mark.db


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in rolled_back_session():
        yield opened


async def person(session: AsyncSession, role: str) -> User:
    token = uuid.uuid4()
    user = User(
        id=token, name=f"{role.title()} {token.hex[:4]}", email=f"{token.hex[:12]}@example.org", role=role
    )
    session.add(user)
    await session.flush()
    return user


async def test_a_master_admin_publishes_whole_pages_unattended_by_default_and_may_turn_it_off(
    session: AsyncSession,
) -> None:
    owner = await person(session, "MASTER_ADMIN")
    assert await publishes_unattended(session, owner) is True
    shown = await get_preferences(user=owner, session=session)
    assert (shown["pagesUnattended"], shown["pagesUnattendedOffered"]) == (True, True)
    saved = await put_preferences(PreferencesUpdate(pagesUnattended=False), user=owner, session=session)
    assert saved["pagesUnattended"] is False
    assert await publishes_unattended(session, owner) is False
    await put_preferences(PreferencesUpdate(pagesUnattended=True), user=owner, session=session)
    assert await publishes_unattended(session, owner) is True


@pytest.mark.parametrize("role", ["ADMIN", "PROFESSOR", "RESEARCHER"])
async def test_no_other_account_publishes_whole_pages_unattended_or_may_set_it(
    session: AsyncSession, role: str
) -> None:
    other = await person(session, role)
    session.add(UserPreference(userId=other.id, pagesUnattended=True))
    await session.flush()
    assert await publishes_unattended(session, other) is False
    assert (await get_preferences(user=other, session=session))["pagesUnattendedOffered"] is False
    with pytest.raises(HTTPException) as refused:
        await put_preferences(PreferencesUpdate(pagesUnattended=True), user=other, session=session)
    assert refused.value.status_code == 403
    kept = await put_preferences(PreferencesUpdate(theme="dark"), user=other, session=session)
    assert kept["theme"] == "dark"
