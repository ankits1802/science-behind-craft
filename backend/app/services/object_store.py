from __future__ import annotations

import asyncio
from dataclasses import dataclass
from datetime import datetime, timedelta
from functools import lru_cache
from typing import Any

from app.core.config import Settings, get_settings
from app.core.errors import ExternalFailure, NotConfigured, failure_kind

__all__ = [
    "CREDENTIAL_MARGIN_SECONDS",
    "MIN_LINK_SECONDS",
    "SERVER_SIDE_ENCRYPTION",
    "ObjectStore",
    "PresignedGet",
    "bucket_origin",
    "media_bucket",
    "media_bucket_origin",
    "object_store",
]

SERVER_SIDE_ENCRYPTION = "AES256"
SERVICE = "s3"
MISSING_CODES = frozenset({"NoSuchKey", "404"})
PRESENT_CODES = frozenset({"PreconditionFailed", "ConditionalRequestConflict", "412"})
ANY_OBJECT = "*"
CREDENTIAL_MARGIN_SECONDS = 60
MIN_LINK_SECONDS = 30


@dataclass(frozen=True)
class PresignedGet:
    url: str
    expires_at: datetime


class ObjectStore:
    def __init__(self, *, bucket: str, region: str, client: Any, credentials: Any = None) -> None:
        if not bucket:
            raise NotConfigured("S3_BUCKET", "The media bucket is not configured")
        self.bucket = bucket
        self.region = region
        self._client = client
        self._credentials = credentials

    @property
    def host(self) -> str:
        return bucket_origin(self.bucket, self.region)

    async def put(self, key: str, body: bytes, *, content_type: str) -> None:
        await asyncio.to_thread(self._put, key, body, content_type)

    async def put_if_absent(self, key: str, body: bytes, *, content_type: str) -> bool:
        return await asyncio.to_thread(self._put_new, key, body, content_type)

    async def get(self, key: str) -> bytes | None:
        return await asyncio.to_thread(self._get, key)

    async def exists(self, key: str) -> bool:
        return await asyncio.to_thread(self._exists, key)

    async def delete(self, key: str) -> None:
        await asyncio.to_thread(self._delete, key)

    async def keys(self, prefix: str) -> list[str]:
        return await asyncio.to_thread(self._keys, prefix)

    async def copy(self, source: str, target: str) -> None:
        await asyncio.to_thread(self._copy, source, target)

    def _keys(self, prefix: str) -> list[str]:
        try:
            pages = self._client.get_paginator("list_objects_v2").paginate(Bucket=self.bucket, Prefix=prefix)
            return sorted(item["Key"] for page in pages for item in page.get("Contents", []))
        except Exception as error:
            raise _failure(error, "list") from error

    def _copy(self, source: str, target: str) -> None:
        try:
            self._client.copy_object(
                Bucket=self.bucket,
                Key=target,
                CopySource={"Bucket": self.bucket, "Key": source},
                ServerSideEncryption=SERVER_SIDE_ENCRYPTION,
            )
        except Exception as error:
            raise _failure(error, "copy") from error

    def presigned_get(self, key: str, *, disposition: str, seconds: int, now: datetime) -> PresignedGet:
        lifetime = self._link_lifetime(seconds, now)
        url = self._client.generate_presigned_url(
            "get_object",
            Params={"Bucket": self.bucket, "Key": key, "ResponseContentDisposition": disposition},
            ExpiresIn=lifetime,
        )
        if not url.startswith(f"{self.host}/"):
            raise NotConfigured("S3_BUCKET", "Presigned media links must use the bucket's regional host")
        return PresignedGet(url=url, expires_at=now + timedelta(seconds=lifetime))

    def _link_lifetime(self, seconds: int, now: datetime) -> int:
        expiry = self._credential_expiry()
        if expiry is None:
            return seconds
        left = int((expiry - now).total_seconds()) - CREDENTIAL_MARGIN_SECONDS
        if left < MIN_LINK_SECONDS:
            raise ExternalFailure(
                "The media credentials are about to expire",
                kind="unavailable",
                retryable=True,
                service=SERVICE,
            )
        return min(seconds, left)

    def _credential_expiry(self) -> datetime | None:
        if self._credentials is None:
            return None
        self._credentials.get_frozen_credentials()
        expiry: datetime | None = getattr(self._credentials, "_expiry_time", None)
        return expiry

    def _get(self, key: str) -> bytes | None:
        try:
            answer = self._client.get_object(Bucket=self.bucket, Key=key)
            return bytes(answer["Body"].read())
        except Exception as error:
            if _error_code(error) in MISSING_CODES:
                return None
            raise _failure(error, "read") from error

    def _exists(self, key: str) -> bool:
        try:
            self._client.head_object(Bucket=self.bucket, Key=key)
        except Exception as error:
            if _error_code(error) in MISSING_CODES:
                return False
            raise _failure(error, "read") from error
        return True

    def _delete(self, key: str) -> None:
        try:
            self._client.delete_object(Bucket=self.bucket, Key=key)
        except Exception as error:
            raise _failure(error, "delete") from error

    def _put(self, key: str, body: bytes, content_type: str) -> None:
        try:
            self._client.put_object(**self._written(key, body, content_type))
        except Exception as error:
            raise _failure(error, "store") from error

    def _put_new(self, key: str, body: bytes, content_type: str) -> bool:
        try:
            self._client.put_object(**self._written(key, body, content_type), IfNoneMatch=ANY_OBJECT)
        except Exception as error:
            if _error_code(error) in PRESENT_CODES:
                return False
            raise _failure(error, "store") from error
        return True

    def _written(self, key: str, body: bytes, content_type: str) -> dict[str, Any]:
        return {
            "Bucket": self.bucket,
            "Key": key,
            "Body": body,
            "ContentType": content_type,
            "ServerSideEncryption": SERVER_SIDE_ENCRYPTION,
        }


def object_store(settings: Settings, *, client: Any = None) -> ObjectStore:
    if not settings.s3_bucket:
        raise NotConfigured("S3_BUCKET", "The media bucket is not configured")
    if client is not None:
        return ObjectStore(bucket=settings.s3_bucket, region=settings.aws_region, client=client)
    made, credentials = _s3_client(settings.aws_region)
    return ObjectStore(
        bucket=settings.s3_bucket, region=settings.aws_region, client=made, credentials=credentials
    )


def bucket_origin(bucket: str, region: str) -> str:
    return f"https://{bucket}.s3.{region}.amazonaws.com"


def media_bucket_origin(settings: Settings) -> str | None:
    return bucket_origin(settings.s3_bucket, settings.aws_region) if settings.s3_bucket else None


def media_bucket() -> ObjectStore | None:
    settings = get_settings()
    return _bucket(settings.s3_bucket, settings.aws_region)


@lru_cache(maxsize=2)
def _bucket(bucket: str | None, region: str) -> ObjectStore | None:
    if not bucket:
        return None
    return object_store(get_settings())


def _s3_client(region: str) -> tuple[Any, Any]:
    import boto3
    from botocore.config import Config

    config = Config(signature_version="s3v4", s3={"addressing_style": "virtual"})
    session = boto3.Session(region_name=region)
    return session.client(SERVICE, config=config), session.get_credentials()


def _error_code(error: Exception) -> str:
    response = getattr(error, "response", None) or {}
    return str((response.get("Error") or {}).get("Code") or type(error).__name__)


def _failure(error: Exception, action: str) -> ExternalFailure:
    response = getattr(error, "response", None) or {}
    status = (response.get("ResponseMetadata") or {}).get("HTTPStatusCode")
    code = _error_code(error)
    kind = failure_kind(status) if isinstance(status, int) else "unavailable"
    return ExternalFailure(
        f"Could not {action} the media object ({code})",
        kind=kind,
        retryable=kind in {"rate_limit", "unavailable"},
        status=status if isinstance(status, int) else None,
        service=SERVICE,
    )
