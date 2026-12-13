from datetime import UTC, datetime, timedelta

import pytest

from app.services.write_back_report import report_window

NOW = datetime(2031, 1, 1, tzinfo=UTC)


def test_a_report_window_covers_at_least_one_day() -> None:
    window = report_window(NOW, 1)
    assert (window.start, window.end) == (NOW - timedelta(days=1), NOW)
    with pytest.raises(ValueError, match="at least one day"):
        report_window(NOW, 0)
