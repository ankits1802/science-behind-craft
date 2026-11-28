from app.models import PageDraft, StagedReview, UserPreference

from .migration_scripts import migration

STEP = migration("0127_reverse_roles")


def test_the_kept_drafts_and_batches_follow_the_long_sessions() -> None:
    assert (STEP.revision, STEP.down_revision) == ("0127_reverse_roles", "0126_long_sessions")


def test_the_migration_drops_the_lapse_columns_the_models_no_longer_map() -> None:
    assert (PageDraft.__tablename__, StagedReview.__tablename__) == (STEP.DRAFTS, STEP.BATCHES)
    assert "expiresAt" not in PageDraft.__table__.columns
    assert "expiresAt" not in StagedReview.__table__.columns
    assert "previewExpiresAt" in PageDraft.__table__.columns
    assert (STEP.DRAFT_INDEX, STEP.BATCH_CHECK) == (
        "PageDraft_userId_expiresAt_idx",
        "StagedReview_expires_check",
    )


def test_the_migration_adds_the_unattended_pages_preference_on_by_default() -> None:
    column = UserPreference.__table__.c["pagesUnattended"]
    assert (UserPreference.__tablename__, column.name) == (STEP.PREFERENCES, STEP.UNATTENDED)
    assert column.nullable is False and str(column.server_default.arg) == "true"
