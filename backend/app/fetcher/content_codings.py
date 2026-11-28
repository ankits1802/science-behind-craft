from __future__ import annotations

import zlib
from collections.abc import Callable, Iterable
from compression import zstd

import brotli

__all__ = ["INFLATED_CODINGS", "ZSTD_WINDOW_LOG_MAX", "CodingError", "Inflater", "content_codings"]

IDENTITY = "identity"
DEFLATE = "deflate"
BROTLI = "br"
ZSTD = "zstd"
GZIP_BITS = zlib.MAX_WBITS | 16
WINDOW_BITS = {"gzip": GZIP_BITS, "x-gzip": GZIP_BITS, DEFLATE: zlib.MAX_WBITS}
RAW_DEFLATE_BITS = -zlib.MAX_WBITS
ZSTD_WINDOW_LOG_MAX = 23
INFLATED_CODINGS = frozenset({*WINDOW_BITS, BROTLI, ZSTD})

type Decode = Callable[[bytes, int], bytes]


class CodingError(ValueError):
    pass


def content_codings(values: Iterable[str]) -> tuple[str, ...]:
    codings = (value.strip().lower() for value in values)
    return tuple(coding for coding in codings if coding and coding != IDENTITY)


class Inflater:
    def __init__(self, coding: str, *, limit: int) -> None:
        if coding not in INFLATED_CODINGS:
            raise ValueError(f"{coding!r} is not one of {sorted(INFLATED_CODINGS)}")
        self._left = limit + 1
        self._decode = _decoder(coding)

    def inflate(self, data: bytes) -> bytes:
        try:
            out = self._decode(data, max(self._left, 1))
        except (zlib.error, brotli.error, zstd.ZstdError, EOFError) as error:
            raise CodingError(str(error)) from None
        self._left -= len(out)
        return out


def _decoder(coding: str) -> Decode:
    if coding == BROTLI:
        return _BrotliDecoder()
    if coding == ZSTD:
        return _ZstdDecoder()
    return _ZlibDecoder(coding)


class _ZlibDecoder:
    def __init__(self, coding: str) -> None:
        self._coding = coding
        self._decompressor = zlib.decompressobj(WINDOW_BITS[coding])
        self._fresh = True

    def __call__(self, data: bytes, room: int) -> bytes:
        try:
            out = self._decompressor.decompress(data, room)
        except zlib.error:
            if not (self._fresh and self._coding == DEFLATE):
                raise
            self._decompressor = zlib.decompressobj(RAW_DEFLATE_BITS)
            out = self._decompressor.decompress(data, room)
        self._fresh = self._fresh and not data
        return out


class _BrotliDecoder:
    def __init__(self) -> None:
        self._decompressor = brotli.Decompressor()

    def __call__(self, data: bytes, room: int) -> bytes:
        return self._decompressor.process(data, output_buffer_limit=room)


class _ZstdDecoder:
    def __init__(self) -> None:
        self._decompressor = _zstd_decompressor()

    def __call__(self, data: bytes, room: int) -> bytes:
        out = bytearray()
        while True:
            if self._decompressor.eof:
                self._decompressor = _zstd_decompressor()
            out += self._decompressor.decompress(data, max(room - len(out), 0))
            data = self._decompressor.unused_data if self._decompressor.eof else b""
            if not data or len(out) >= room:
                return bytes(out)


def _zstd_decompressor() -> zstd.ZstdDecompressor:
    return zstd.ZstdDecompressor(options={zstd.DecompressionParameter.window_log_max: ZSTD_WINDOW_LOG_MAX})
