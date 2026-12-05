from collections.abc import Sequence

from alembic import op

revision: str = "0129_supplied_upkeep"
down_revision: str | Sequence[str] | None = "0128_reverse_pictures"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

TABLE = "SourceUpkeep"
SUPPLIED = "SUPPLIED"
OUTCOMES_BEFORE = ("FETCHED", "REFUSED", "FAILED")
OUTCOMES = (*OUTCOMES_BEFORE, SUPPLIED)


def upgrade() -> None:
    _check_outcomes(OUTCOMES)


def downgrade() -> None:
    op.execute(f'DELETE FROM "{TABLE}" WHERE "outcome" IN ({_listed((SUPPLIED,))})')
    _check_outcomes(OUTCOMES_BEFORE)


def _check_outcomes(outcomes: Sequence[str]) -> None:
    name = op.f(f"{TABLE}_outcome_check")
    op.drop_constraint(name, TABLE, type_="check")
    op.create_check_constraint(name, TABLE, f'"outcome" IN ({_listed(outcomes)})')


def _listed(values: Sequence[str]) -> str:
    return ", ".join(f"'{value}'" for value in values)
