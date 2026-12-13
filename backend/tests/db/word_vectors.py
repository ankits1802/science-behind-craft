import hashlib
import math
import re
from collections.abc import Sequence

from app.models.crafts import EMBEDDING_DIMENSIONS
from app.research.reranking import Relevance

__all__ = ["word_embedder", "word_reranker", "word_vector"]

WORD = re.compile(r"[a-z0-9]+")
TEMPLATE_MARKS = ("| query: ", "| text: ")
WORD_MIN_CHARS = 3


def content_of(text: str) -> str:
    for mark in TEMPLATE_MARKS:
        if mark in text:
            return text.split(mark, 1)[1]
    return text


def word_vector(text: str) -> list[float]:
    vector = [0.0] * EMBEDDING_DIMENSIONS
    for word in set(WORD.findall(content_of(text).casefold())):
        if len(word) >= WORD_MIN_CHARS:
            vector[int(hashlib.sha256(word.encode()).hexdigest(), 16) % EMBEDDING_DIMENSIONS] += 1.0
    norm = math.sqrt(sum(value * value for value in vector))
    if norm == 0:
        vector[0] = 1.0
        return vector
    return [value / norm for value in vector]


async def word_embedder(texts: list[str]) -> list[list[float]]:
    return [word_vector(text) for text in texts]


async def word_reranker(query: str, documents: Sequence[str]) -> list[Relevance]:
    asked = word_vector(query)
    return [
        Relevance(index=index, score=sum(a * b for a, b in zip(asked, word_vector(document), strict=True)))
        for index, document in enumerate(documents)
    ]
