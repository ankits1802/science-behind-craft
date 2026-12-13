from collections.abc import Callable, Iterable
from dataclasses import dataclass, field
from typing import Any

from fastapi.testclient import TestClient

from app.main import create_app

__all__ = ["WiredApp", "Wiring", "wired_app"]


@dataclass
class Wiring:
    answers: dict[Any, Any] = field(default_factory=dict)

    def answer(self, dependency: Any) -> Callable[[], Any]:
        return lambda: self.answers[dependency]


WiredApp = tuple[TestClient, Wiring]


def wired_app(dependencies: Iterable[Any], fixed: dict[Any, Callable[..., Any]] | None = None) -> WiredApp:
    app = create_app()
    wiring = Wiring()
    for dependency in dependencies:
        app.dependency_overrides[dependency] = wiring.answer(dependency)
    app.dependency_overrides.update(fixed or {})
    return TestClient(app), wiring
