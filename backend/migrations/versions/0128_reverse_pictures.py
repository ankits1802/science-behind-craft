from collections.abc import Sequence

from alembic import op

revision: str = "0128_reverse_pictures"
down_revision: str | Sequence[str] | None = "0127_reverse_roles"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

TABLE = "OpenPicture"
CONTRIBUTIONS = "ImageContribution"
SITES_BEFORE = ("COMMONS", "OPENVERSE", "FLICKR")
MUSEUMS = ("MET", "CLEVELAND", "SMITHSONIAN", "EUROPEANA", "RIJKSMUSEUM")
SITES = (*SITES_BEFORE, *MUSEUMS)
CONSENTS = "ConsentRecord"
CONSENT_KIND = "ConsentKind"
CONSENT_KINDS_BEFORE = ("PRIVACY_NOTICE", "VOICE_NOTICE", "ARTISAN_RECORDING", "GUARDIAN_CONSENT")
PLAYBACK = "RECORDING_PLAYBACK"
CONSENT_KINDS = (*CONSENT_KINDS_BEFORE, PLAYBACK)
ENUM_ADDITIONS = (("ConsentKind", ("RECORDING_PLAYBACK",)),)


def upgrade() -> None:
    _check_sites(SITES)
    with op.get_context().autocommit_block():
        for enum_name, values in ENUM_ADDITIONS:
            for value in values:
                op.execute(f"ALTER TYPE \"{enum_name}\" ADD VALUE IF NOT EXISTS '{value}'")


def downgrade() -> None:
    op.execute(
        f'DELETE FROM "{CONTRIBUTIONS}" WHERE "id" IN '
        f'(SELECT "contributionId" FROM "{TABLE}" WHERE {_listed("site", MUSEUMS)})'
    )
    _check_sites(SITES_BEFORE)
    kinds = ", ".join(f"'{kind}'" for kind in CONSENT_KINDS_BEFORE)
    op.execute(f"DELETE FROM \"{CONSENTS}\" WHERE kind::text = '{PLAYBACK}'")
    op.execute(f'ALTER TYPE "{CONSENT_KIND}" RENAME TO "{CONSENT_KIND}_before_0127"')
    op.execute(f'CREATE TYPE "{CONSENT_KIND}" AS ENUM ({kinds})')
    op.execute(
        f'ALTER TABLE "{CONSENTS}" ALTER COLUMN kind TYPE "{CONSENT_KIND}" USING kind::text::"{CONSENT_KIND}"'
    )
    op.execute(f'DROP TYPE "{CONSENT_KIND}_before_0127"')


def _check_sites(sites: Sequence[str]) -> None:
    name = op.f(f"{TABLE}_site_check")
    op.drop_constraint(name, TABLE, type_="check")
    op.create_check_constraint(name, TABLE, _listed("site", sites))


def _listed(column: str, values: Sequence[str]) -> str:
    named = ", ".join(f"'{value}'" for value in values)
    return f'"{column}" IN ({named})'
