from collections.abc import Sequence

from alembic import op

revision: str = "0130_support_gate"
down_revision: str | Sequence[str] | None = "0129_supplied_upkeep"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

TABLE = "CandidateCheck"
SUPPORT = "SUPPORT"
GATES_BEFORE = ("QUOTES", "SOURCE", "DUPLICATE", "NOVELTY")
GATES = ("QUOTES", "SOURCE", SUPPORT, "DUPLICATE", "NOVELTY")


def upgrade() -> None:
    _check_gates(GATES)


def downgrade() -> None:
    op.execute(f'DELETE FROM "{TABLE}" WHERE "gate" IN ({_listed((SUPPORT,))})')
    _check_gates(GATES_BEFORE)


def _check_gates(gates: Sequence[str]) -> None:
    name = op.f(f"{TABLE}_gate_check")
    op.drop_constraint(name, TABLE, type_="check")
    op.create_check_constraint(name, TABLE, f'"gate" IN ({_listed(gates)})')


def _listed(values: Sequence[str]) -> str:
    return ", ".join(f"'{value}'" for value in values)
