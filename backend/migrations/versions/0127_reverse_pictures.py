from collections.abc import Sequence

from alembic import op

revision: str = "0127_reverse_pictures"
down_revision: str | Sequence[str] | None = "0126_long_sessions"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

TABLE = "OpenPicture"
CONTRIBUTIONS = "ImageContribution"
SITES_BEFORE = ("COMMONS", "OPENVERSE", "FLICKR")
MUSEUMS = ("MET", "CLEVELAND", "SMITHSONIAN", "EUROPEANA", "RIJKSMUSEUM")
SITES = (*SITES_BEFORE, *MUSEUMS)


def upgrade() -> None:
    _check_sites(SITES)


def downgrade() -> None:
    op.execute(
        f'DELETE FROM "{CONTRIBUTIONS}" WHERE "id" IN '
        f'(SELECT "contributionId" FROM "{TABLE}" WHERE {_listed("site", MUSEUMS)})'
    )
    _check_sites(SITES_BEFORE)


def _check_sites(sites: Sequence[str]) -> None:
    name = op.f(f"{TABLE}_site_check")
    op.drop_constraint(name, TABLE, type_="check")
    op.create_check_constraint(name, TABLE, _listed("site", sites))


def _listed(column: str, values: Sequence[str]) -> str:
    named = ", ".join(f"'{value}'" for value in values)
    return f'"{column}" IN ({named})'
