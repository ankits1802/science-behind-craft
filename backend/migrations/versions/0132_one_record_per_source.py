import uuid
from collections import defaultdict
from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from datetime import datetime
from typing import Any

import sqlalchemy as sa
from alembic import op

revision: str = "0132_one_record_per_source"
down_revision: str | Sequence[str] | None = "0131_canonical_source_urls"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

TABLE = "Source"
CANONICAL_URL = "canonicalUrl"
OLD_DOI_KEY = "Source_doi_key"
DOI_KEY = "Source_doi_lower_key"
URL_KEY = "Source_canonicalUrl_key"
PART_URL_KEY = "Source_canonicalUrl_part_key"
PART_KINDS = ("BOOK_CHAPTER", "GI_JOURNAL")
PARTS = "\"kind\" IN ('BOOK_CHAPTER', 'GI_JOURNAL')"
GRADES = ("A", "B", "C", "D")
BY_DOI, BY_URL = "DOI", "URL"
RULE = (
    "a record a dossier holds is kept, then the most cited, then the earliest, then the lowest id; "
    "it takes the worst grade"
)
LOCKED = [
    "Source",
    "Chunk",
    "ClaimSource",
    "SourceUpkeep",
    "AnswerCitation",
    "ArtisanConversation",
    "Compound",
    "CraftLocation",
    "FieldRecording",
    "MediaRef",
    "KnowledgePiece",
    "SuppliedSource",
    "StructureProposal",
]
STAMPED = ["ClaimSource", "ArtisanConversation", "Compound", "CraftLocation", "FieldRecording", "MediaRef"]
UNSTAMPED = ("AnswerCitation",)
LOCK_WAIT = "SET LOCAL lock_timeout = '60s'"
LOCK_TABLES = "LOCK TABLE " + ", ".join(f'"{name}"' for name in LOCKED) + " IN SHARE ROW EXCLUSIVE MODE"
SOURCES = """
SELECT s."id", s."url", s."doi", CAST(s."kind" AS text) AS kind, s."title", CAST(s."reliability" AS text) AS grade,
       CAST(s."storage" AS text) AS storage, s."sha256", s."createdAt" AS created,
       (SELECT count(*) FROM "ClaimSource" AS c WHERE c."sourceId" = s."id") AS citations,
       (SELECT count(*) FROM "Chunk" AS k WHERE k."sourceId" = s."id") AS chunks,
       (SELECT u."checkedAt" FROM "SourceUpkeep" AS u WHERE u."sourceId" = s."id") AS checked,
       s."canonicalUrl" AS canonical, (s."externalIds" ->> 'curation') IS NOT NULL AS curated
FROM "Source" AS s ORDER BY s."createdAt", s."id"
"""
MAPPED = """
WITH m AS (
    SELECT * FROM unnest(
        CAST(:from_ids AS uuid[]), CAST(:into_ids AS uuid[]), CAST(:keeps_chunks AS boolean[]),
        CAST(:keeps_upkeep AS boolean[]), CAST(:grades AS text[]), CAST(:joins AS text[]),
        CAST(:citations AS integer[]), CAST(:chunks AS integer[])
    ) AS m(from_id, into_id, keeps_chunks, keeps_upkeep, grade, joined, citations, chunks)
)
"""
MOVE_CHUNKS = """
UPDATE "Chunk" AS k SET "sourceId" = m.into_id, "updatedAt" = now()
FROM m WHERE k."sourceId" = m.from_id AND m.keeps_chunks
"""
RELINK_QUOTES = """
UPDATE "ClaimSource" AS c SET "chunkId" = (
    SELECT k."id" FROM "Chunk" AS k WHERE k."sourceId" = m.into_id AND k."text" = d."text"
    ORDER BY k."ordinal" LIMIT 1
), "updatedAt" = now()
FROM "Chunk" AS d JOIN m ON d."sourceId" = m.from_id
WHERE c."chunkId" = d."id"
"""
MOVE_UPKEEP = """
UPDATE "SourceUpkeep" AS u SET "sourceId" = m.into_id, "updatedAt" = now()
FROM m WHERE u."sourceId" = m.from_id AND m.keeps_upkeep
"""
REPOINT = """
UPDATE "{table}" AS t SET "sourceId" = m.into_id{stamp}
FROM m WHERE t."sourceId" = m.from_id
"""
PIECES = """
UPDATE "KnowledgePiece" AS p SET "sourceIds" = ARRAY(
    SELECT kept.id FROM (
        SELECT coalesce(CAST(m.into_id AS text), given.id) AS id, min(given.at) AS first
        FROM unnest(p."sourceIds") WITH ORDINALITY AS given(id, at)
        LEFT JOIN m ON CAST(m.from_id AS text) = given.id
        GROUP BY 1
    ) AS kept ORDER BY kept.first
), "staleSince" = coalesce(p."staleSince", now()), "updatedAt" = now()
WHERE p."sourceIds" && ARRAY(SELECT CAST(m.from_id AS text) FROM m)
"""
SUPPLIED = """
UPDATE "SuppliedSource" AS s SET "sourceIds" = ARRAY(
    SELECT kept.id FROM (
        SELECT coalesce(m.into_id, given.id) AS id, min(given.at) AS first
        FROM unnest(s."sourceIds") WITH ORDINALITY AS given(id, at)
        LEFT JOIN m ON m.from_id = given.id
        GROUP BY 1
    ) AS kept ORDER BY kept.first
), "updatedAt" = now()
WHERE s."sourceIds" && ARRAY(SELECT m.from_id FROM m)
"""
PROPOSALS = """
UPDATE "StructureProposal" AS p SET "sources" = (
    SELECT jsonb_agg(
        CASE WHEN m.into_id IS NULL THEN given.item
        ELSE jsonb_set(given.item, '{sourceId}', to_jsonb(CAST(m.into_id AS text))) END
        ORDER BY given.at
    )
    FROM jsonb_array_elements(p."sources") WITH ORDINALITY AS given(item, at)
    LEFT JOIN m ON CAST(m.from_id AS text) = given.item ->> 'sourceId'
), "updatedAt" = now()
WHERE EXISTS (
    SELECT 1 FROM jsonb_array_elements(p."sources") AS given(item)
    JOIN m ON CAST(m.from_id AS text) = given.item ->> 'sourceId'
)
"""
AUDIT = """
INSERT INTO "SourceMerge" (
    "fromId", "intoId", "fromUrl", "intoUrl", "fromDoi", "intoDoi", "fromGrade", "intoGrade", "grade",
    "joinedBy", "rule", "citations", "chunks", "chunksKept"
)
SELECT m.from_id, m.into_id, f."url", s."url", f."doi", s."doi", CAST(f."reliability" AS text),
       CAST(s."reliability" AS text), m.grade, m.joined, :rule, m.citations, m.chunks, m.keeps_chunks
FROM m JOIN "Source" AS f ON f."id" = m.from_id JOIN "Source" AS s ON s."id" = m.into_id
"""
DELETE_MERGED = 'DELETE FROM "Source" AS s USING m WHERE s."id" = m.from_id'
SURVIVOR = """
UPDATE "Source" SET "reliability" = CAST(:grade AS "Reliability"), "doi" = :doi, "url" = :url,
    "canonicalUrl" = :canonical, "storage" = CAST(:storage AS "SourceStorage"), "sha256" = :sha256,
    "updatedAt" = now()
WHERE "id" = :id
"""


@dataclass(frozen=True)
class Held:
    id: uuid.UUID
    url: str | None
    doi: str | None
    kind: str
    title: str
    grade: str
    storage: str
    sha256: str | None
    created: datetime
    citations: int
    chunks: int
    checked: datetime | None
    canonical: str | None
    part: str | None
    curated: bool = False


@dataclass(frozen=True)
class Merge:
    survivor: Held
    members: tuple[Held, ...]
    chunk_keeper: Held | None
    upkeep_keeper: Held | None

    @property
    def grade(self) -> str:
        return max((self.survivor, *self.members), key=lambda held: GRADES.index(held.grade)).grade

    @property
    def doi(self) -> str | None:
        return next((held.doi for held in (self.survivor, *self.members) if held.doi), None)

    @property
    def addressed(self) -> Held | None:
        return next((held for held in (self.survivor, *self.members) if held.url), None)


def upgrade() -> None:
    merge_sources()
    op.drop_index(OLD_DOI_KEY, table_name=TABLE)
    create_keys()


def downgrade() -> None:
    for name in (PART_URL_KEY, URL_KEY, DOI_KEY):
        op.drop_index(name, table_name=TABLE)
    op.create_index(OLD_DOI_KEY, TABLE, ["doi"], unique=True, postgresql_where=sa.text("doi IS NOT NULL"))


def create_keys() -> None:
    op.create_index(
        DOI_KEY, TABLE, [sa.text('lower("doi")')], unique=True, postgresql_where=sa.text('"doi" IS NOT NULL')
    )
    op.create_index(
        URL_KEY,
        TABLE,
        [CANONICAL_URL],
        unique=True,
        postgresql_where=sa.text(f'"doi" IS NULL AND NOT ({PARTS})'),
    )
    op.create_index(
        PART_URL_KEY,
        TABLE,
        [CANONICAL_URL, sa.text('lower("title")')],
        unique=True,
        postgresql_where=sa.text(f'"doi" IS NULL AND {PARTS}'),
    )


def merge_sources() -> None:
    if op.get_context().as_sql:
        return
    bind = op.get_bind()
    bind.execute(sa.text(LOCK_WAIT))
    bind.execute(sa.text(LOCK_TABLES))
    records = [_held(row) for row in bind.execute(sa.text(SOURCES)).mappings()]
    merges = planned_merges(records)
    if merges:
        _apply(bind, merges)


def part_key(kind: str, title: str | None) -> str | None:
    if kind not in PART_KINDS:
        return None
    return " ".join((title or "").casefold().split())


def planned_merges(records: Sequence[Held]) -> list[Merge]:
    merges = []
    for group in work_groups(records):
        ranked = sorted(
            group, key=lambda held: (not held.curated, -held.citations, held.created, str(held.id))
        )
        survivor, members = ranked[0], tuple(ranked[1:])
        chunked = next((held for held in members if held.chunks), None)
        checked = [(held.checked, str(held.id), held) for held in members if held.checked is not None]
        merges.append(
            Merge(
                survivor=survivor,
                members=members,
                chunk_keeper=None if survivor.chunks else chunked,
                upkeep_keeper=None if survivor.checked or not checked else max(checked)[2],
            )
        )
    return merges


def work_groups(records: Sequence[Held]) -> list[list[Held]]:
    parent = list(range(len(records)))
    by_doi: dict[str, int] = {}
    by_url: dict[tuple[str, str | None], int] = {}
    doi_at: dict[tuple[str, str | None], list[int]] = defaultdict(list)
    for index, held in enumerate(records):
        if held.doi:
            _join(parent, by_doi.setdefault(held.doi.lower(), index), index)
    for index, held in enumerate(records):
        if held.canonical is not None and held.doi:
            doi_at[(held.canonical, held.part)].append(index)
        elif held.canonical is not None:
            _join(parent, by_url.setdefault((held.canonical, held.part), index), index)
    for key, indexes in doi_at.items():
        roots = {_root(parent, index) for index in indexes}
        if len(roots) == 1 and key in by_url:
            _join(parent, roots.pop(), by_url[key])
    groups: dict[int, list[Held]] = defaultdict(list)
    for index, held in enumerate(records):
        groups[_root(parent, index)].append(held)
    return [group for group in groups.values() if len(group) > 1]


def merge_params(merges: Sequence[Merge]) -> dict[str, Any]:
    pairs = [(merge, member) for merge in merges for member in merge.members]
    return {
        "from_ids": [member.id for _, member in pairs],
        "into_ids": [merge.survivor.id for merge, _ in pairs],
        "keeps_chunks": [merge.chunk_keeper is member for merge, member in pairs],
        "keeps_upkeep": [merge.upkeep_keeper is member for merge, member in pairs],
        "grades": [merge.grade for merge, _ in pairs],
        "joins": [_joined(merge, member) for merge, member in pairs],
        "citations": [member.citations for _, member in pairs],
        "chunks": [member.chunks for _, member in pairs],
        "rule": RULE,
    }


def survivor_params(merge: Merge) -> dict[str, Any]:
    text_from = merge.chunk_keeper or merge.survivor
    addressed = merge.addressed
    return {
        "id": merge.survivor.id,
        "grade": merge.grade,
        "doi": merge.survivor.doi or merge.doi,
        "url": None if addressed is None else addressed.url,
        "canonical": None if addressed is None else addressed.canonical,
        "storage": text_from.storage,
        "sha256": text_from.sha256,
    }


def _apply(bind: sa.Connection, merges: Sequence[Merge]) -> None:
    params = merge_params(merges)
    steps = [MOVE_CHUNKS, RELINK_QUOTES, MOVE_UPKEEP]
    steps += [REPOINT.format(table=table, stamp=', "updatedAt" = now()') for table in STAMPED]
    steps += [REPOINT.format(table=table, stamp="") for table in UNSTAMPED]
    steps += [PIECES, SUPPLIED, PROPOSALS, AUDIT, DELETE_MERGED]
    for step in steps:
        statement = MAPPED + step
        bind.execute(
            sa.text(statement), {key: value for key, value in params.items() if f":{key}" in statement}
        )
    bind.execute(sa.text(SURVIVOR), [survivor_params(merge) for merge in merges])


def _held(row: Mapping[str, Any]) -> Held:
    url = row["url"] or None
    return Held(
        id=row["id"],
        url=url,
        doi=row["doi"] or None,
        kind=row["kind"],
        title=row["title"],
        grade=row["grade"],
        storage=row["storage"],
        sha256=row["sha256"],
        created=row["created"],
        citations=int(row["citations"]),
        chunks=int(row["chunks"]),
        checked=row["checked"],
        canonical=row["canonical"] if url else None,
        part=part_key(row["kind"], row["title"]),
        curated=bool(row["curated"]),
    )


def _joined(merge: Merge, member: Held) -> str:
    doi = merge.doi
    return BY_DOI if doi and member.doi and member.doi.lower() == doi.lower() else BY_URL


def _root(parent: list[int], index: int) -> int:
    while parent[index] != index:
        parent[index] = parent[parent[index]]
        index = parent[index]
    return index


def _join(parent: list[int], first: int, second: int) -> None:
    parent[_root(parent, second)] = _root(parent, first)
