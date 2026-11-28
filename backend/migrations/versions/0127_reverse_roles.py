from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "0127_reverse_roles"
down_revision: str | Sequence[str] | None = "0126_long_sessions"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

DRAFTS = "PageDraft"
BATCHES = "StagedReview"
PREFERENCES = "UserPreference"
UNATTENDED = "pagesUnattended"
LAPSE_COLUMN = "expiresAt"
NO_LAPSE = "now() + interval '100 years'"


def upgrade() -> None:
    for table in (DRAFTS, BATCHES):
        op.alter_column(table, LAPSE_COLUMN, server_default=sa.text(NO_LAPSE))
    op.add_column(
        "UserPreference",
        sa.Column("pagesUnattended", sa.Boolean(), server_default=sa.text("true"), nullable=False),
    )


def downgrade() -> None:
    op.drop_column(PREFERENCES, UNATTENDED)
    for table in (DRAFTS, BATCHES):
        op.alter_column(table, LAPSE_COLUMN, server_default=None)
