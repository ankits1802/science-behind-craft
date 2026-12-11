from __future__ import annotations

import uuid
from datetime import UTC, datetime
from typing import Any

from pydantic import Field, PrivateAttr, ValidationError

from app.core.errors import InvalidInput
from app.core.mcp_scopes import REVIEW_SCOPE
from app.core.roles import Capability, can, reviews_queue
from app.data.page_review_view import PAGE_REVIEW_VIEW_URI
from app.models import ArtisanContribution, User
from app.research.base import ContractModel
from app.research.crafts import CraftRef
from app.research.page_proposal_review import PageProposalLine, PageProposalView
from app.research.page_refresh import CHANGED, EVERY, MCP_ORIGIN, PageRefreshState
from app.research.review_labels import queue_label
from app.research.review_queue import ReviewFilters
from app.research.staged_reviews import MCP_QUEUE_KINDS, StagedDecision
from app.services.oauth_bearer import McpCaller
from app.services.page_refresh_jobs import RefreshAsk, RefreshRefused, refresh_state
from app.services.page_refresh_run import launch_refresh
from app.services.review_queue import QueueAdapters, list_review_queue, open_review_item
from app.services.review_queue_decisions import ItemRef
from app.services.staged_published import published_id
from app.services.staged_reviews import stage_decisions
from app.services.testimony_views import Turns

from .mcp_page_review import opened_page, page_lines
from .mcp_protocol import ToolImage
from .mcp_published_read import PublishedRead, read_published
from .mcp_review_arguments import ReviewQueueArguments, StageArguments, StagedChoice
from .mcp_staged_confirm import CONFIRM_IN_CLIENT, REVIEW_PAGE, StagedLine, StageReply
from .mcp_tool_base import ADMIN_GROUP, READ_ONLY, WRITES, Arguments, Tool, ToolContext

__all__ = ["REVIEW_TOOLS", "QueueReply", "RefreshReply", "StageReply", "staged_decision"]

NOT_AN_ADMIN = "{tool} is for Admin and Master Admin accounts signed in with the review scope."
NOT_A_REVIEWER = "{tool} is for Professor, Admin and Master Admin accounts signed in with the review scope."
NO_TRANSCRIPTS = "Testimony is reviewed on the site, not over MCP."
QUEUE_DESCRIPTION = (
    "For Admins, and Professors for the facts, structure, readings, stages and sections they review: the "
    "review queue (facts, components, layouts, structure, readings, map layers, stages, "
    "searched pictures whose checks disagree), filtered by kinds, craft and origin, newest to oldest; or one "
    "item whole with everything its card on the Review page shows: quotes, sources, gate checks, filing "
    "verdict, held reason and suggested craft. Any checked picture's link opens by its id, and approving or "
    "rejecting it reverses its verdicts. With published instead, a page's published items of one kind, or one "
    "of them with the fields an edit changes. Testimony and waiting pictures are reviewed on the site, except a "
    "Master Admin's own waiting picture, which stage_reviews stages by its contribution id. A page "
    "proposed whole is listed in pages; page opens it as it stands and as it will be, chapter by chapter with "
    "each sentence, component and picture marked added, changed or removed, and its renderer's pictures."
)
STAGE_DESCRIPTION = (
    "For Admins, and Professors for the kinds they review: stages up to 20 decisions for a person to "
    "confirm. Nothing is published, changed or shown to readers until the person confirms the batch (a "
    "Professor their own, in the client; an Admin any, on the Review page); the server never applies what an app "
    "proposes. Each decision names the item's kind and id, an action the Review page allows (approve or "
    "reject; raise or retract a fact; approve a fact with craft or family to re-file it; correct a source's "
    "title, authors, year, journal or kind; clear a fact's sources-differ mark; approve or reject a waiting "
    "picture the Master Admin gave, kind IMAGES by its contribution id, anyone else's being reviewed on the "
    "site; remove or edit published "
    "content, kept in the record (an ordinary removal or edit takes only the item out of the page's kept "
    "editions; takedown true, for a legal takedown alone, deletes every kept edition of its pages); approve "
    "or reject a page proposal, kind PAGES, "
    "as a whole page, one chapter or one component with page) and a reason of at least 12 characters. Each "
    "is checked by the rules the Review page and the original gates apply; refused ones say why. "
    "A batch waits until an Admin confirms or discards it, with no daily ceiling. A client that shows "
    "forms asks the signed-in person at once to confirm all, some or none; only the person's answer confirms."
)
REFRESH_DESCRIPTION = (
    "For Admins: the page refresh's state, or with start true a new refresh, which rebuilds the pages and "
    "stored documents that changed since the last refresh and refreshes them on the site, one job at a time, "
    "at most once in ten minutes; with every true as well, a Master Admin refreshes every page on the site, "
    "as often as that. It calls no model. Each reply gives the job's progress and outcome."
)
STAGED_MESSAGE = (
    "Nothing is published yet. {count} decisions wait in a staged batch until an Admin confirms them on "
    "{url}. {refused}"
)
NONE_STAGED = "Nothing was staged: every decision was refused. Nothing is published or changed."
UNNAMED = "Name the item by its id, or a component by its label."
NO_LABEL = "No published {kind} item has the label {label}; list_components gives the labels."
QUEUE_MESSAGE = (
    "{total} items wait. Decisions you stage with stage_reviews are not published until an Admin confirms "
    "them on {url}."
)
PUBLISHED_MESSAGE = (
    "This is published content as readers see it. A removal or edit you stage with stage_reviews changes "
    "nothing until an Admin confirms it on {url}."
)


class QueueSummary(ContractModel):
    kind: str
    id: uuid.UUID
    origin: str
    submitted_at: datetime
    craft: CraftRef | None
    label: str


class QueueReply(ContractModel):
    kinds: list[str] = Field(default_factory=list)
    counts: dict[str, int] = Field(default_factory=dict)
    total: int | None = None
    items: list[QueueSummary] = Field(default_factory=list)
    next_cursor: str | None = None
    item: dict[str, Any] | None = None
    published: PublishedRead | None = None
    pages: list[PageProposalLine] = Field(default_factory=list)
    page: PageProposalView | None = None
    message: str
    _images: list[ToolImage] = PrivateAttr(default_factory=list)

    def showing(self, images: list[ToolImage]) -> QueueReply:
        self._images = list(images)
        return self

    def tool_images(self) -> list[ToolImage]:
        return list(self._images)


class RefreshArguments(Arguments):
    start: bool = Field(default=False, description="True starts a refresh of what changed")
    every: bool = Field(
        default=False, description="With start, a Master Admin refreshes every page on the site instead"
    )


class RefreshReply(ContractModel):
    state: PageRefreshState
    started: bool
    message: str


def _admin(context: ToolContext, tool: str) -> User:
    user = context.user
    if user is None or REVIEW_SCOPE not in context.scopes or not can(user, Capability.REVIEW_CONTRIBUTIONS):
        raise InvalidInput(NOT_AN_ADMIN.format(tool=tool))
    return user


def _reviewer(context: ToolContext, tool: str) -> User:
    user = context.user
    if user is None or REVIEW_SCOPE not in context.scopes or not reviews_queue(user):
        raise InvalidInput(NOT_A_REVIEWER.format(tool=tool))
    return user


def _caller(context: ToolContext, tool: str) -> McpCaller:
    _reviewer(context, tool)
    if context.caller is None:
        raise InvalidInput(NOT_A_REVIEWER.format(tool=tool))
    return context.caller


async def _no_transcripts(_: ArtisanContribution) -> Turns:
    raise InvalidInput(NO_TRANSCRIPTS)


ADAPTERS = QueueAdapters(objects=None, turns_of=_no_transcripts)


async def _review_queue(context: ToolContext, arguments: ReviewQueueArguments) -> QueueReply:
    user, now = _reviewer(context, "review_queue"), datetime.now(UTC)
    if arguments.published is not None:
        read = await read_published(context, arguments.published)
        return QueueReply(
            published=read, message=PUBLISHED_MESSAGE.format(url=f"{context.site}{REVIEW_PAGE}")
        )
    within = [kind for kind in MCP_QUEUE_KINDS if arguments.kinds is None or kind in arguments.kinds]
    filters = ReviewFilters(
        craft_slug=arguments.craft_slug,
        origin=arguments.origin,
        cursor=arguments.cursor,
        limit=arguments.limit,
    )
    page = await list_review_queue(context.session, user, filters, adapters=ADAPTERS, now=now, within=within)
    opened = None
    if arguments.open is not None:
        ref = ItemRef(arguments.open.kind, arguments.open.id)
        found = await open_review_item(context.session, user, ref, adapters=ADAPTERS, now=now)
        if found is None:
            raise InvalidInput(f"No {ref.kind.lower()} item you review has the id {ref.item_id}.")
        opened = found.model_dump(mode="json", by_alias=True)
    shown, images = (None, []) if arguments.page is None else await opened_page(context, user, arguments.page)
    reply = QueueReply(
        kinds=list(page.kinds),
        counts=page.counts,
        total=page.total,
        items=[_summary(item) for item in page.items],
        next_cursor=page.next_cursor,
        item=opened,
        pages=await page_lines(context, user, now=now),
        page=shown,
        message=QUEUE_MESSAGE.format(total=page.total, url=f"{context.site}{REVIEW_PAGE}"),
    )
    return reply.showing(images)


def _summary(item: Any) -> QueueSummary:
    return QueueSummary(
        kind=item.kind,
        id=item.id,
        origin=item.origin,
        submitted_at=item.submitted_at,
        craft=item.craft,
        label=queue_label(item),
    )


async def _stage_reviews(context: ToolContext, arguments: StageArguments) -> StageReply:
    caller, now = _caller(context, "stage_reviews"), datetime.now(UTC)
    read: list[tuple[int, StagedDecision]] = []
    refused: list[StagedLine] = []
    for index, choice in enumerate(arguments.decisions):
        try:
            read.append((index, staged_decision(await _named(context, choice))))
        except ValidationError as unread:
            reason = "; ".join(str(problem["msg"]) for problem in unread.errors())
            refused.append(StagedLine(index=index, kind=choice.kind, id=choice.id, reason=reason))
        except InvalidInput as unknown:
            refused.append(StagedLine(index=index, kind=choice.kind, label=choice.label, reason=str(unknown)))
    staged = await stage_decisions(context.session, [decision for _, decision in read], caller, now=now)
    refused += [
        StagedLine(index=read[each.index][0], kind=each.kind, id=each.id, reason=each.reason)
        for each in staged.refused
    ]
    left_out = {each.index for each in staged.refused}
    asked_at = [index for position, (index, _) in enumerate(read) if position not in left_out]
    kept = [
        StagedLine(
            index=asked_at[item.position],
            kind=item.kind,
            id=item.itemId,
            action=item.action,
            label=item.label,
        )
        for item in staged.items
    ]
    url = f"{context.site}{REVIEW_PAGE}"
    return StageReply(
        batch_id=None if staged.batch is None else staged.batch.id,
        staged=kept,
        refused=sorted(refused, key=lambda line: line.index),
        confirm_at=url,
        message=_staged_message(len(kept), len(refused), url),
    )


async def _named(context: ToolContext, choice: StagedChoice) -> StagedChoice:
    if choice.id is not None:
        return choice
    if choice.label is None:
        raise InvalidInput(UNNAMED)
    found = await published_id(context.session, choice.kind, choice.label)
    if found is None:
        raise InvalidInput(NO_LABEL.format(kind=choice.kind.lower(), label=choice.label))
    return choice.model_copy(update={"id": found})


def staged_decision(choice: StagedChoice) -> StagedDecision:
    given = choice.model_dump(exclude_none=True, exclude={"craft_slug", "family_slug", "label", "edit"})
    edit = None if choice.edit is None else {"fields": choice.edit}
    return StagedDecision.model_validate(
        given | {"craft": choice.craft_slug, "family": choice.family_slug, "edit": edit}
    )


def _staged_message(count: int, refused: int, url: str) -> str:
    if count == 0:
        return NONE_STAGED
    said = f"{refused} were refused; each says why." if refused else ""
    return STAGED_MESSAGE.format(count=count, url=url, refused=said).strip()


async def _refresh_pages(context: ToolContext, arguments: RefreshArguments) -> RefreshReply:
    user, now = _admin(context, "refresh_pages"), datetime.now(UTC)
    message = "This is the page refresh as it stands; start true starts one."
    started = False
    if arguments.start:
        caller = _caller(context, "refresh_pages")
        ask = RefreshAsk(
            EVERY if arguments.every else CHANGED, MCP_ORIGIN, user, client_name=caller.client_name
        )
        if context.background is None:
            raise InvalidInput("This server cannot run a refresh from here; start it on the site's settings.")
        try:
            await launch_refresh(context.session, ask, context.background, now=now)
            what = "every page" if arguments.every else "what changed"
            started, message = True, f"A refresh of {what} has started; call again to follow it."
        except RefreshRefused as refused:
            message = refused.message
    state = await refresh_state(context.session, user, now=datetime.now(UTC))
    return RefreshReply(state=state, started=started, message=message)


REVIEW_TOOLS: tuple[Tool, ...] = (
    Tool(
        "review_queue",
        "Read the review queue (Admins)",
        QUEUE_DESCRIPTION,
        ReviewQueueArguments,
        QueueReply,
        _review_queue,
        REVIEW_SCOPE,
        READ_ONLY,
        group=ADMIN_GROUP,
        view=PAGE_REVIEW_VIEW_URI,
    ),
    Tool(
        "stage_reviews",
        "Stage review decisions for a person to confirm (Admins)",
        STAGE_DESCRIPTION,
        StageArguments,
        StageReply,
        _stage_reviews,
        REVIEW_SCOPE,
        WRITES,
        group=ADMIN_GROUP,
        after=CONFIRM_IN_CLIENT,
    ),
    Tool(
        "refresh_pages",
        "Refresh the pages that changed (Admins)",
        REFRESH_DESCRIPTION,
        RefreshArguments,
        RefreshReply,
        _refresh_pages,
        REVIEW_SCOPE,
        WRITES,
        group=ADMIN_GROUP,
    ),
)
