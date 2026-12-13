from datetime import date

import pytest

from app.research.cost_ledger import LedgerRange


def test_a_ledger_covers_a_forward_range_of_at_most_ninety_two_days() -> None:
    with pytest.raises(ValueError, match="ends before it starts"):
        LedgerRange(day_from=date(2026, 11, 20), day_to=date(2026, 11, 19))
    with pytest.raises(ValueError, match="at most 92 days"):
        LedgerRange(day_from=date(2026, 8, 1), day_to=date(2026, 11, 1))
    assert LedgerRange(day_from=date(2026, 8, 2), day_to=date(2026, 11, 1)).day_to == date(2026, 11, 1)
