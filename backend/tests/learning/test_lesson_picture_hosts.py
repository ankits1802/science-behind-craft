from types import SimpleNamespace
from typing import cast

import httpx
import pytest

from app.core.config import Settings
from app.core.errors import InvalidInput
from app.services.object_store import media_bucket_origin
from app.sources.images.picture_files import picture_files

from .lesson_fixtures import picture_bytes


async def test_contributed_and_field_photographs_are_read_from_the_site_s_api_and_its_media_bucket() -> None:
    asked: list[str] = []

    def answer(request: httpx.Request) -> httpx.Response:
        asked.append(str(request.url))
        return httpx.Response(200, content=picture_bytes(), headers={"content-type": "image/png"})

    configured = SimpleNamespace(s3_bucket="kalavigyan-media-1", aws_region="ap-south-1")
    bucket = media_bucket_origin(cast(Settings, configured))
    assert bucket == "https://kalavigyan-media-1.s3.ap-south-1.amazonaws.com"
    assert (
        media_bucket_origin(cast(Settings, SimpleNamespace(s3_bucket=None, aws_region="ap-south-1"))) is None
    )
    field = "https://api.kalavigyan.example/api/field-voices/images/7"
    given = f"{bucket}/pictures/contributed.png"
    sites = ("https://kalavigyan.example", "https://api.kalavigyan.example", bucket, None)
    async with httpx.AsyncClient(transport=httpx.MockTransport(answer)) as client:
        files = picture_files(client, sites=sites)
        assert (await files.picture(field))[1:4] == b"PNG"
        assert (await files.picture(given))[1:4] == b"PNG"
        with pytest.raises(InvalidInput):
            await files.picture("https://another-bucket.s3.ap-south-1.amazonaws.com/a.png")
    assert asked == [field, given]
