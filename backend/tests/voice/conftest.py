import pytest

from app.api import voice_deps
from app.core.deps import get_current_user

from .app_wiring import WiredApp, wired_app

VOICE_WIRING = (
    voice_deps.voice_store,
    voice_deps.current_voice,
    voice_deps.voice_runtime,
    voice_deps.voice_call_enabled,
    get_current_user,
)


@pytest.fixture(scope="module")
def voice_app() -> WiredApp:
    return wired_app(VOICE_WIRING)
