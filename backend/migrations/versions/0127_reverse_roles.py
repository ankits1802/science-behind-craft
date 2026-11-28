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
STAMP = sa.DateTime(timezone=True)
DRAFT_INDEX = f"{DRAFTS}_userId_expiresAt_idx"
BATCH_CHECK = f"{BATCHES}_expires_check"
DRAFT_LIFETIME = "14 days"
BATCH_LIFETIME = "3 days"


def upgrade() -> None:
    op.drop_index(op.f(DRAFT_INDEX), table_name=DRAFTS)
    op.drop_column("PageDraft", "expiresAt")
    op.drop_constraint(op.f(BATCH_CHECK), BATCHES, type_="check")
    op.drop_column("StagedReview", "expiresAt")
    op.add_column(
        "UserPreference",
        sa.Column("pagesUnattended", sa.Boolean(), server_default=sa.text("true"), nullable=False),
    )


def downgrade() -> None:
    op.drop_column(PREFERENCES, UNATTENDED)
    op.add_column(BATCHES, sa.Column("expiresAt", STAMP, nullable=True))
    op.execute(f'UPDATE "{BATCHES}" SET "expiresAt" = "createdAt" + interval \'{BATCH_LIFETIME}\'')
    op.alter_column(BATCHES, "expiresAt", nullable=False)
    op.create_check_constraint(op.f(BATCH_CHECK), BATCHES, '"expiresAt" > "createdAt"')
    op.add_column(DRAFTS, sa.Column("expiresAt", STAMP, nullable=True))
    op.execute(f'UPDATE "{DRAFTS}" SET "expiresAt" = "updatedAt" + interval \'{DRAFT_LIFETIME}\'')
    op.alter_column(DRAFTS, "expiresAt", nullable=False)
    op.create_index(op.f(DRAFT_INDEX), DRAFTS, ["userId", "expiresAt"])
