import uuid
from datetime import UTC, date, datetime, timedelta
from typing import Any

from sqlalchemy import select, text
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import (
    Answer,
    AnswerCitation,
    AnswerSentence,
    ArtisanConversation,
    Chunk,
    Claim,
    ClaimSource,
    Compound,
    Craft,
    CraftLocation,
    FieldRecording,
    KnowledgePiece,
    MediaRef,
    Source,
    SourceUpkeep,
    StructureProposal,
    SuppliedSource,
    User,
)
from app.models.knowledge import SOURCE_DOI_KEY, SOURCE_PART_URL_KEY, SOURCE_URL_KEY

__all__ = [
    "ANCHORED",
    "ANCHORED_BETA",
    "CITED_DOI",
    "CLAIMS",
    "EARLY_DOI",
    "JOURNAL",
    "KEPT",
    "PAGE",
    "PARTS",
    "QUOTES",
    "SOURCES",
    "T0",
    "TRACKED",
    "TRACKED_ALPHA",
    "TRACKED_BETA",
    "TRACKED_TEXT_SHA",
    "TRACKED_URL",
    "UNKEYED_PIECE_ENTRY",
    "key",
    "seed_duplicates",
]


def key(name: str) -> uuid.UUID:
    return uuid.uuid5(uuid.NAMESPACE_URL, f"test-source-merge/{name}")


T0 = datetime(2026, 12, 1, tzinfo=UTC)
PAGE = "https://merge-test.example.org/ajrakh-water"
JOURNAL = "https://merge-test.example.org/journal.pdf"
OTHER_PAGE = "https://merge-test.example.org/elsewhere"
TRACKED_URL = "https://Merge-Test.example.org/ajrakh-water?utm_source=feed"
TRACKED_TEXT_SHA = "a" * 64
KEPT, TRACKED, ANCHORED = key("kept"), key("tracked"), key("anchored")
EARLY_DOI, CITED_DOI = key("early-doi"), key("cited-doi")
PARTS = (key("part-101"), key("part-87"))
SOURCES = (KEPT, TRACKED, ANCHORED, EARLY_DOI, CITED_DOI, *PARTS)
TRACKED_ALPHA, TRACKED_BETA, ANCHORED_BETA = key("tracked-alpha"), key("tracked-beta"), key("anchored-beta")
EARLY_CHUNK, CITED_CHUNK = key("early-chunk"), key("cited-chunk")
CLAIMS = tuple(key(f"claim-{number}") for number in range(1, 5))
QUOTES = tuple(key(f"quote-{number}") for number in range(1, 6))
UNKEYED_PIECE_ENTRY = "a-source-key-the-merge-leaves"
IDENTITY_KEYS = (SOURCE_URL_KEY, SOURCE_PART_URL_KEY, SOURCE_DOI_KEY)


async def seed_duplicates(session: AsyncSession) -> None:
    for name in IDENTITY_KEYS:
        await session.execute(text(f'DROP INDEX "{name}"'))
    session.add_all([*_sources(), *_claims()])
    await session.flush()
    session.add_all([*_chunks(), *_upkeep()])
    await session.flush()
    session.add_all(_quotes())
    await _referencing_rows(session)
    await session.flush()


def _source(source_id: uuid.UUID, url: str, grade: str, hours: int, **given: Any) -> Source:
    values = {"kind": "WEB_PAGE", "title": "Ajrakh and the river", "storage": "LINK_ONLY", **given}
    return Source(id=source_id, url=url, reliability=grade, createdAt=T0 + timedelta(hours=hours), **values)


def _sources() -> list[Source]:
    return [
        _source(KEPT, f"{PAGE}/", "B", 0),
        _source(TRACKED, TRACKED_URL, "C", 1, storage="FULL_TEXT", sha256=TRACKED_TEXT_SHA),
        _source(ANCHORED, f"{PAGE}#top", "B", 2),
        _source(
            EARLY_DOI, "https://journal.example.org/early", "A", 0, doi="10.9999/Merge.Test", kind="PAPER"
        ),
        _source(
            CITED_DOI, "https://journal.example.org/cited", "B", 1, doi="10.9999/merge.test", kind="PAPER"
        ),
        _source(PARTS[0], JOURNAL, "A", 0, kind="GI_JOURNAL", title="GI Journal 1: Application 101"),
        _source(PARTS[1], JOURNAL, "B", 0, kind="GI_JOURNAL", title="GI Journal 1: Application 87"),
    ]


def _claims() -> list[Claim]:
    return [
        Claim(
            id=claim_id,
            subjectType="CONCEPT",
            subjectId=key("concept"),
            predicate="states",
            text=f"A fact about Ajrakh and the river, number {number}.",
            evidenceLevel="PROVISIONAL",
            origin="IMPORT",
        )
        for number, claim_id in enumerate(CLAIMS, start=1)
    ]


def _chunks() -> list[Chunk]:
    given = [
        (TRACKED_ALPHA, TRACKED, 0, "alpha passage"),
        (TRACKED_BETA, TRACKED, 1, "beta passage"),
        (ANCHORED_BETA, ANCHORED, 0, "beta passage"),
        (EARLY_CHUNK, EARLY_DOI, 0, "early passage"),
        (CITED_CHUNK, CITED_DOI, 0, "cited passage"),
    ]
    return [
        Chunk(id=chunk_id, sourceId=source, ordinal=at, text=body) for chunk_id, source, at, body in given
    ]


def _upkeep() -> list[SourceUpkeep]:
    return [
        SourceUpkeep(sourceId=TRACKED, checkedAt=T0 + timedelta(hours=5), outcome="FETCHED"),
        SourceUpkeep(sourceId=ANCHORED, checkedAt=T0 + timedelta(hours=6), outcome="FAILED", failures=2),
    ]


def _quotes() -> list[ClaimSource]:
    given = [
        (QUOTES[0], CLAIMS[0], KEPT, None, "The river water carries the dye away."),
        (QUOTES[1], CLAIMS[1], KEPT, None, "The printers moved upstream."),
        (QUOTES[2], CLAIMS[0], TRACKED, TRACKED_ALPHA, "The cloth is washed twice in running water."),
        (QUOTES[3], CLAIMS[2], ANCHORED, ANCHORED_BETA, "The river dried in 2001."),
        (QUOTES[4], CLAIMS[3], CITED_DOI, CITED_CHUNK, "Iron water darkens the black."),
    ]
    return [
        ClaimSource(
            id=quote_id, claimId=claim, sourceId=source, chunkId=chunk, quote=quote, quoteCheck="PASS"
        )
        for quote_id, claim, source, chunk, quote in given
    ]


async def _referencing_rows(session: AsyncSession) -> None:
    craft = await session.scalar(select(Craft.id).order_by(Craft.slug).limit(1))
    assert craft is not None
    user = User(id=key("user"), email="source-merge@example.org", name="Source Merge")
    answer = Answer(id=key("answer"), question="Why does Ajrakh need the river?", mode="HYBRID")
    session.add_all([user, answer])
    await session.flush()
    sentence = AnswerSentence(
        id=key("sentence"),
        answerId=answer.id,
        sectionOrdinal=0,
        ordinal=0,
        text="It washes.",
        evidenceLevel="PROVISIONAL",
    )
    session.add(sentence)
    await session.flush()
    session.add_all(
        [
            AnswerCitation(id=key("citation"), sentenceId=sentence.id, sourceId=TRACKED),
            ArtisanConversation(
                id=key("conversation"),
                userId=user.id,
                craftId=craft,
                language="en",
                transport="RELAY",
                consentVersion="v1",
                startedAt=T0,
                sourceId=ANCHORED,
            ),
            Compound(id=key("compound"), name="Source merge test compound", sourceId=TRACKED),
            CraftLocation(id=key("location"), craftId=craft, precision="STATE", sourceId=ANCHORED),
            _recording(),
            _media(),
            _piece(),
            _supplied(user.id),
            _proposal(craft),
        ]
    )


def _recording() -> FieldRecording:
    return FieldRecording(
        id=key("recording"),
        portal="FIELD_REPOSITORY",
        portalMediaId="source-merge-test",
        revision="r1",
        portalUpdatedAt=T0,
        seenAt=T0,
        mediaType="AUDIO",
        recordedAt=T0,
        transcriptSource="TEXT",
        sourceId=TRACKED,
    )


def _media() -> MediaRef:
    return MediaRef(
        id=key("media"),
        urlKey="source-merge-test-media",
        display="LINK_CARD",
        provider="test",
        pageUrl=PAGE,
        imageUrl=f"{PAGE}.jpg",
        title="Ajrakh drying by the river",
        alt="Printed cloth drying",
        site="merge-test.example.org",
        retrievedAt=T0,
        sourceId=ANCHORED,
    )


def _piece() -> KnowledgePiece:
    return KnowledgePiece(
        id=key("piece"),
        kind="prose",
        facet="CHEMISTRY",
        topicKey="source-merge-test",
        language="en",
        depth="BASIC",
        payload={},
        claimIds=[CLAIMS[0]],
        sourceIds=[str(TRACKED), str(KEPT), str(ANCHORED), UNKEYED_PIECE_ENTRY],
        contentHash="0" * 64,
    )


def _supplied(user: uuid.UUID) -> SuppliedSource:
    return SuppliedSource(
        id=key("supplied"),
        userId=user,
        state="AWAITING_FILE",
        citeUrl=PAGE,
        title="Ajrakh and the river",
        identity={},
        accessKind="OWN_COPY",
        accessedOn=date(2026, 12, 1),
        grade="C",
        gradeReason="A copy the contributor holds.",
        sourceIds=[EARLY_DOI, TRACKED],
    )


def _proposal(craft: uuid.UUID) -> StructureProposal:
    return StructureProposal(
        id=key("proposal"),
        craftId=craft,
        kind="NATIVE_NAME",
        item={"kind": "NATIVE_NAME", "text": "Ajrak", "language": "sd"},
        sources=[{"url": PAGE, "sourceId": str(ANCHORED)}, {"url": OTHER_PAGE, "sourceId": None}],
        checks=[],
        origin="CONTRIBUTION",
    )
