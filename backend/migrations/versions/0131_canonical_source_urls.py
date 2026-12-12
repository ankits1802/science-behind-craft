import re
import uuid
from collections.abc import Sequence
from urllib.parse import unquote_plus, urlsplit, urlunsplit

import sqlalchemy as sa
from alembic import op

revision: str = "0131_canonical_source_urls"
down_revision: str | Sequence[str] | None = "0130_support_gate"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

TABLE = "Source"
MERGES = "SourceMerge"
CANONICAL_URL = "canonicalUrl"
GRADES = ("A", "B", "C", "D")
JOINS = ("DOI", "URL")
GRADED_COLUMNS = ("fromGrade", "intoGrade", "grade")
TRACKING_PREFIXES = ("utm_", "__cf_chl_")
TRACKING_PARAMS = frozenset(
    [
        "fbclid",
        "gclid",
        "gclsrc",
        "dclid",
        "gbraid",
        "wbraid",
        "msclkid",
        "yclid",
        "twclid",
        "ttclid",
        "igshid",
        "mc_cid",
        "mc_eid",
        "_ga",
        "_gl",
        "_hsenc",
        "_hsmi",
        "jsessionid",
        "phpsessid",
        "sessionid",
        "session_id",
        "cfid",
        "cftoken",
    ]
)
SESSION_PATH_PARAM = re.compile(r";jsessionid=[^/?#;]*", re.IGNORECASE)
SIGNING_MARKS = frozenset({"x-amz-signature", "x-amz-credential", "x-goog-signature", "key-pair-id"})
SIGNED_PAIR = frozenset({"signature", "expires"})
SIGNING_PREFIXES = ("x-amz-", "x-goog-")
SIGNING_PARAMS = frozenset({"signature", "expires", "key-pair-id", "policy"})
ADDRESSED = """SELECT "id", "url" FROM "Source" WHERE "url" <> ''"""
FILL = """
UPDATE "Source" SET "canonicalUrl" = :canonical
WHERE "id" = :id AND "canonicalUrl" IS DISTINCT FROM :canonical
"""
REVOKE_PUBLIC_ROLES = """
DO $do$
DECLARE grantee text;
BEGIN
    FOREACH grantee IN ARRAY ARRAY['anon', 'authenticated'] LOOP
        IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = grantee) THEN
            EXECUTE format('REVOKE ALL ON "SourceMerge" FROM %I', grantee);
        END IF;
    END LOOP;
END
$do$
"""


def upgrade() -> None:
    op.add_column("Source", sa.Column("canonicalUrl", sa.Text(), nullable=True))
    _create_merges()
    fill_canonical_urls()


def downgrade() -> None:
    op.drop_table(MERGES)
    op.drop_column(TABLE, CANONICAL_URL)


def fill_canonical_urls() -> None:
    if op.get_context().as_sql:
        return
    bind = op.get_bind()
    filled = [
        {"id": row["id"], "canonical": canonical_of(row["id"], row["url"])}
        for row in bind.execute(sa.text(ADDRESSED)).mappings()
    ]
    if filled:
        bind.execute(sa.text(FILL), filled)


def canonical_of(source_id: uuid.UUID, url: str) -> str:
    try:
        return canonical_url(url)
    except ValueError as error:
        raise RuntimeError(
            f"source {source_id} has the address {url!r}, which cannot be read as a URL"
        ) from error


def canonical_url(url: str) -> str:
    parts = urlsplit(_unsigned(_untracked(url)))
    host = (parts.hostname or "").lower()
    port = f":{parts.port}" if parts.port and parts.port != 443 else ""
    path = parts.path.rstrip("/") or "/"
    return urlunsplit((parts.scheme.lower(), host + port, path, parts.query, ""))


def _untracked(url: str) -> str:
    parts = urlsplit(url)
    pairs = parts.query.split("&") if parts.query else []
    kept = [pair for pair in pairs if not _named_in(pair, TRACKING_PARAMS, TRACKING_PREFIXES)]
    path = SESSION_PATH_PARAM.sub("", parts.path)
    if len(kept) == len(pairs) and path == parts.path:
        return url
    return urlunsplit((parts.scheme, parts.netloc, path, "&".join(kept), parts.fragment))


def _unsigned(url: str) -> str:
    parts = urlsplit(url)
    pairs = parts.query.split("&") if parts.query else []
    names = {_param_name(pair) for pair in pairs}
    if not (names & SIGNING_MARKS or names >= SIGNED_PAIR):
        return url
    kept = [pair for pair in pairs if not _named_in(pair, SIGNING_PARAMS, SIGNING_PREFIXES)]
    return urlunsplit((parts.scheme, parts.netloc, parts.path, "&".join(kept), parts.fragment))


def _param_name(pair: str) -> str:
    return unquote_plus(pair.partition("=")[0]).strip().casefold()


def _named_in(pair: str, names: frozenset[str], prefixes: tuple[str, ...]) -> bool:
    name = _param_name(pair)
    return name in names or name.startswith(prefixes)


def _create_merges() -> None:
    op.create_table(
        "SourceMerge",
        sa.Column("id", sa.UUID(), server_default=sa.text("gen_random_uuid()"), nullable=False),
        sa.Column("fromId", sa.UUID(), nullable=False),
        sa.Column("intoId", sa.UUID(), nullable=False),
        sa.Column("fromUrl", sa.Text(), nullable=True),
        sa.Column("intoUrl", sa.Text(), nullable=True),
        sa.Column("fromDoi", sa.String(length=255), nullable=True),
        sa.Column("intoDoi", sa.String(length=255), nullable=True),
        sa.Column("fromGrade", sa.String(length=1), nullable=False),
        sa.Column("intoGrade", sa.String(length=1), nullable=False),
        sa.Column("grade", sa.String(length=1), nullable=False),
        sa.Column("joinedBy", sa.String(length=3), nullable=False),
        sa.Column("rule", sa.Text(), nullable=False),
        sa.Column("citations", sa.Integer(), nullable=False),
        sa.Column("chunks", sa.Integer(), nullable=False),
        sa.Column("chunksKept", sa.Boolean(), nullable=False),
        sa.Column("mergedAt", sa.DateTime(timezone=True), server_default=sa.text("now()"), nullable=False),
        *(
            sa.CheckConstraint(_listed(name, GRADES), name=op.f(f"{MERGES}_{name}_check"))
            for name in GRADED_COLUMNS
        ),
        sa.CheckConstraint(_listed("joinedBy", JOINS), name=op.f(f"{MERGES}_joinedBy_check")),
        sa.CheckConstraint('"citations" >= 0 AND "chunks" >= 0', name=op.f(f"{MERGES}_counts_check")),
        sa.PrimaryKeyConstraint("id", name=op.f(f"{MERGES}_pkey")),
    )
    op.create_index(op.f(f"{MERGES}_fromId_idx"), MERGES, ["fromId"])
    op.create_index(op.f(f"{MERGES}_intoId_idx"), MERGES, ["intoId"])
    op.execute(f'ALTER TABLE "{MERGES}" ENABLE ROW LEVEL SECURITY')
    op.execute(REVOKE_PUBLIC_ROLES)


def _listed(column: str, values: Sequence[str]) -> str:
    named = ", ".join(f"'{value}'" for value in values)
    return f'"{column}" IN ({named})'
