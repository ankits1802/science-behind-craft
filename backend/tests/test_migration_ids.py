from pathlib import Path

from alembic.script import ScriptDirectory
from sqlalchemy import CheckConstraint, Table, UniqueConstraint

from app.models import (
    AllowanceBucket,
    CandidateCheck,
    ComponentProposal,
    DatasetTable,
    DatasetUpload,
    DrawnPicture,
    EvalRun,
    KnowledgePiece,
    McpTask,
    MonographDocument,
    OpenDataRelease,
    OpenPicture,
    PagePreview,
    PageProposal,
    SectionProposal,
    SharedExportFile,
    SourceUpkeep,
)
from app.models.admin_work import STAGED_KIND_VALUES
from app.models.candidate_checks import CANDIDATE_GATES
from app.models.component_kinds import PIECE_KINDS
from app.models.crafts import DATASET_ORIGINS
from app.models.enums import DISCIPLINES, IMAGE_ORIGINS, OPEN_PICTURE_SITES
from app.models.evaluation import EVAL_RUN_KINDS
from app.models.oauth import MCP_TASK_STATUSES
from app.models.open_data import SCOPE_CHARS
from app.models.open_pictures import SITE_CHARS
from app.models.open_work import DELIVERED_SPEC
from app.models.page_previews import PREVIEW_SUBJECT_KINDS
from app.models.page_proposals import DRAWN_SIDES
from app.models.page_translations import TRANSLATION_ORIGINS, TRANSLATION_ROW_STATUSES
from app.models.section_proposals import SECTION_PROPOSAL_ORIGINS, SECTION_PROPOSAL_STATUSES
from app.models.sharing import OBJECT_KEY_CHARS, SHARE_TOKEN_CHARS
from app.models.source_upkeep import FETCH_OUTCOMES
from app.research.page_translations import TRANSLATION_STATUSES
from app.research.review_switch import PROPOSAL_ORIGINS
from app.services.mcp_task_store import CANCELLED, COMPLETED, FAILED, WORKING

from .migration_scripts import migration

VERSION_NUM_LENGTH = 32
MIGRATIONS = Path(__file__).resolve().parents[1] / "migrations"

Held = dict[str, tuple[object, object]]


def test_every_revision_id_fits_the_alembic_version_column():
    scripts = ScriptDirectory(str(MIGRATIONS))
    too_long = [rev.revision for rev in scripts.walk_revisions() if len(rev.revision) > VERSION_NUM_LENGTH]
    assert too_long == []


def test_the_migrations_have_one_head():
    assert len(ScriptDirectory(str(MIGRATIONS)).get_heads()) == 1


def lengths(table: Table, *names: str) -> tuple[object, ...]:
    return tuple(getattr(table.c[name].type, "length", None) for name in names)


def checks_of(table: Table) -> set[str]:
    return {str(item.sqltext) for item in table.constraints if isinstance(item, CheckConstraint)}


def unique_keys(table: Table) -> list[tuple[str, ...]]:
    return [tuple(item.columns.keys()) for item in table.constraints if isinstance(item, UniqueConstraint)]


def unique_names(table: Table) -> list[str]:
    return ["_".join([table.name, *columns, "key"]) for columns in unique_keys(table)]


def kinds_and_proposals() -> Held:
    coded = migration("0121_coded_figures")
    sections = migration("0125_section_proposals")
    diff = migration("0122_review_diff")
    pieces = (KnowledgePiece.__tablename__, ComponentProposal.__tablename__)
    return {
        "0121 piece kinds": ((coded.KIND_CHECKS, coded.PIECE_KINDS), (pieces, PIECE_KINDS)),
        "0125 staged kinds": (sections.KINDS, STAGED_KIND_VALUES),
        "0125 section proposals": (
            (sections.TABLE, sections.FIELDS, sections.STATUSES, sections.ORIGINS),
            (SectionProposal.__tablename__, DISCIPLINES, SECTION_PROPOSAL_STATUSES, SECTION_PROPOSAL_ORIGINS),
        ),
        "0122 drawn sides": (
            (diff.TABLES, diff.SIDES),
            ((PageProposal.__tablename__, DrawnPicture.__tablename__), DRAWN_SIDES),
        ),
    }


def tasks_and_sources() -> Held:
    tasks = migration("0123_mcp_tasks")
    gate = migration("0130_support_gate")
    upkeep = migration("0129_supplied_upkeep")
    return {
        "0123 task statuses": ((tasks.TABLE, tasks.STATUSES), (McpTask.__tablename__, MCP_TASK_STATUSES)),
        "the task store's statuses": ((WORKING, COMPLETED, FAILED, CANCELLED), MCP_TASK_STATUSES),
        "0123 task bounds": (
            (tasks.TASK_ID_CHARS, tasks.MESSAGE_CHARS, tasks.DIGEST_CHARS),
            lengths(McpTask.__table__, "id", "statusMessage", "argumentsHash"),
        ),
        "0130 candidate gates": ((gate.TABLE, gate.GATES), (CandidateCheck.__tablename__, CANDIDATE_GATES)),
        "0129 fetch outcomes": (
            (upkeep.TABLE, upkeep.OUTCOMES),
            (SourceUpkeep.__tablename__, FETCH_OUTCOMES),
        ),
    }


def pictures_and_components() -> Held:
    museums = migration("0128_reverse_pictures")
    opened = migration("0102_open_pictures")
    delivered = migration("0049_delivered_components")
    datasets = migration("0056_datasets_and_materials")
    spec_checked = delivered.DELIVERED_SPEC in checks_of(ComponentProposal.__table__)
    return {
        "0128 picture sites": (
            (museums.TABLE, museums.SITES),
            (OpenPicture.__tablename__, OPEN_PICTURE_SITES),
        ),
        "the longest site fits its column": (
            max(len(site) for site in OPEN_PICTURE_SITES) <= SITE_CHARS,
            True,
        ),
        "0102 image origins": (opened.ORIGINS, IMAGE_ORIGINS),
        "0049 delivered spec": ((delivered.DELIVERED_SPEC, spec_checked), (DELIVERED_SPEC, True)),
        "0049 previews": (
            (delivered.PREVIEWS, delivered.PREVIEW_SUBJECT_KINDS),
            (PagePreview.__tablename__, PREVIEW_SUBJECT_KINDS),
        ),
        "0056 dataset origins": (
            (datasets.NEW_TABLES, datasets.ORIGINS),
            ((DatasetTable.__tablename__, DatasetUpload.__tablename__), DATASET_ORIGINS),
        ),
    }


def runs_and_translations() -> Held:
    runs = migration("0094_eval_run_summaries")
    translations = migration("0059_page_translations")
    run_checks = {str(item.name) for item in EvalRun.__table__.constraints}
    return {
        "0094 eval run kinds": (
            (runs.RUNS, runs.KINDS, runs.KIND_CHECK in run_checks),
            (EvalRun.__tablename__, EVAL_RUN_KINDS, True),
        ),
        "0059 translation statuses and origins": (
            (translations.STATUSES, translations.ORIGINS),
            (TRANSLATION_ROW_STATUSES, TRANSLATION_ORIGINS),
        ),
        "translations read as their rows hold them": (
            (TRANSLATION_STATUSES, PROPOSAL_ORIGINS),
            (TRANSLATION_ROW_STATUSES, TRANSLATION_ORIGINS),
        ),
    }


def bounds_and_keys() -> Held:
    buckets = migration("0053_shared_allowances")
    files = migration("0079_shared_export_files")
    scope = migration("0062_open_data_scope")
    language = migration("0045_document_language")
    bucket, shared, releases = (
        AllowanceBucket.__table__,
        SharedExportFile.__table__,
        OpenDataRelease.__table__,
    )
    documents = MonographDocument.__table__
    return {
        "0053 allowance buckets": (
            (buckets.TABLE, buckets.HOLDER_CHARS, buckets.KIND_CHARS, {'"used" >= 0', buckets.LAST_TAKEN}),
            (bucket.name, *lengths(bucket, "holder", "kind"), checks_of(bucket)),
        ),
        "0079 shared export files": (
            (files.FILES, files.OBJECT_KEY_CHARS, files.SHARE_TOKEN_CHARS),
            (shared.name, *lengths(shared, "key", "shareToken")),
        ),
        "the sharing bounds": ((OBJECT_KEY_CHARS, SHARE_TOKEN_CHARS), lengths(shared, "key", "shareToken")),
        "0062 open data scope": (
            (scope.TABLE, scope.SCOPE_CHARS, SCOPE_CHARS, [scope.UNIQUE_AFTER], [scope.INDEX_AFTER]),
            (
                releases.name,
                *lengths(releases, "scope"),
                *lengths(releases, "scope"),
                unique_keys(releases),
                [tuple(index.columns.keys()) for index in releases.indexes],
            ),
        ),
        "0045 document key": (
            ([language.NEW_KEY], language.ENGLISH),
            (unique_names(documents), documents.c["language"].server_default.arg),
        ),
    }


def test_each_check_bound_and_key_a_migration_last_set_is_the_one_the_model_holds() -> None:
    held = {
        **kinds_and_proposals(),
        **tasks_and_sources(),
        **pictures_and_components(),
        **runs_and_translations(),
        **bounds_and_keys(),
    }
    assert {name: pair for name, pair in held.items() if pair[0] != pair[1]} == {}
