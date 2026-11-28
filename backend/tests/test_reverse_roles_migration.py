from app.models import PageDraft, StagedReview, UserPreference

from .migration_scripts import migration

STEP = migration("0127_reverse_roles")


def test_the_kept_drafts_and_batches_follow_the_long_sessions() -> None:
    assert (STEP.revision, STEP.down_revision) == ("0127_reverse_roles", "0126_long_sessions")


def test_the_lapse_columns_stay_for_the_release_before_with_a_default_a_century_on() -> None:
    assert (PageDraft.__tablename__, StagedReview.__tablename__) == (STEP.DRAFTS, STEP.BATCHES)
    for table in (PageDraft, StagedReview):
        column = table.__table__.c[STEP.LAPSE_COLUMN]
        assert column.nullable is False and str(column.server_default.arg) == STEP.NO_LAPSE
    assert STEP.NO_LAPSE == "now() + interval '100 years'"


def test_the_migration_adds_the_unattended_pages_preference_on_by_default() -> None:
    column = UserPreference.__table__.c["pagesUnattended"]
    assert (UserPreference.__tablename__, column.name) == (STEP.PREFERENCES, STEP.UNATTENDED)
    assert column.nullable is False and str(column.server_default.arg) == "true"
