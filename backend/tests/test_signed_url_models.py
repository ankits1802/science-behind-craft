from __future__ import annotations

from typing import Any

import pytest
from pydantic import ValidationError

from app.research.base import SIGNED_URL_MAX_CHARS, URL_MAX_CHARS
from app.research.export_links import ExportLink
from app.schemas.film import ScoreCue, ScoreMusic
from app.schemas.listen import ListenTrack
from app.schemas.media import MediaAssetView

HOST = "https://kalavigyan-media-example.s3.ap-south-1.amazonaws.com"
TOKEN_CHARS = 2400


def signed(token_chars: int) -> str:
    return f"{HOST}/exports/a/Name.pdf?X-Amz-Security-Token={'A' * token_chars}&X-Amz-Signature=fixture"


def listen_track(url: str) -> dict[str, Any]:
    return {
        "blockId": "b1",
        "audioUrl": url,
        "durationSeconds": 3.0,
        "sentences": [{"sentenceId": "s1", "start": 0.0, "end": 3.0}],
    }


def score_music(url: str) -> dict[str, Any]:
    return {"audioUrl": url, "durationSeconds": 60.0, "model": "music-model"}


def score_cue(url: str) -> dict[str, Any]:
    return {
        "blockId": "b1",
        "offsetSeconds": 0.0,
        "audioUrl": url,
        "durationSeconds": 2.0,
        "model": "cue-model",
    }


def export_link(url: str) -> dict[str, Any]:
    return {
        "schemaVersion": 1,
        "format": "docx",
        "fileName": "Name.docx",
        "url": url,
        "expiresAt": "2026-12-20T10:00:00Z",
    }


def media_asset(url: str) -> dict[str, Any]:
    return {
        "id": "8ff6abf0-198d-5196-8a87-3ef7dd5fc432",
        "mime": "image/png",
        "width": 1024,
        "height": 1024,
        "durationSeconds": None,
        "url": url,
        "urlExpiresAt": "2026-12-20T10:00:00Z",
        "fileName": "KalaVigyan_Generated-Image_2026-11-16_1430_Ajrakhpur-Kachchh_Kutch-Ajrakh_Pa-Alum-Mordant-Printing-For-Red_Image_Step-06.png",
        "label": {"text": "AI illustration", "model": "gemini-3.1-flash-image", "generatedOn": "2026-11-16"},
        "altText": "A printed cloth.",
        "visibility": "PRIVATE",
    }


MODELS = [
    pytest.param(ListenTrack, listen_track, id="listen-track"),
    pytest.param(ScoreMusic, score_music, id="score-music"),
    pytest.param(ScoreCue, score_cue, id="score-cue"),
    pytest.param(ExportLink, export_link, id="export-link"),
    pytest.param(MediaAssetView, media_asset, id="media-asset"),
]


def test_the_ceilings_are_the_ones_the_runbook_states() -> None:
    assert URL_MAX_CHARS == 2048
    assert SIGNED_URL_MAX_CHARS == 8192


def test_the_test_link_is_longer_than_a_plain_url_may_be() -> None:
    assert len(signed(TOKEN_CHARS)) > 2048
    assert len(signed(TOKEN_CHARS)) < 8192


@pytest.mark.parametrize(("shape", "body"), MODELS)
def test_a_link_signed_with_a_long_session_token_passes(shape: Any, body: Any) -> None:
    url = signed(TOKEN_CHARS)
    shape.model_validate(body(url))


@pytest.mark.parametrize(("shape", "body"), MODELS)
def test_a_link_over_the_signed_ceiling_is_refused(shape: Any, body: Any) -> None:
    too_long = signed(8192)
    with pytest.raises(ValidationError, match="at most 8192"):
        shape.model_validate(body(too_long))


@pytest.mark.parametrize(("shape", "body"), MODELS)
def test_a_signed_link_is_https_and_has_no_whitespace(shape: Any, body: Any) -> None:
    with pytest.raises(ValidationError, match="Only https"):
        shape.model_validate(body(signed(10).replace("https://", "http://", 1)))
    with pytest.raises(ValidationError, match="no whitespace"):
        shape.model_validate(body(signed(10).replace("Name.pdf", "Na me.pdf")))
