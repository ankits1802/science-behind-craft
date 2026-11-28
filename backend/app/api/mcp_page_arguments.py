from __future__ import annotations

import uuid
from collections.abc import Sequence
from typing import Any, Literal, Self

from pydantic import Field, model_validator
from pydantic.json_schema import DEFAULT_REF_TEMPLATE, GenerateJsonSchema, JsonSchemaMode

from app.models.knowledge_pieces import LABEL_COLUMN_CHARS
from app.research.component_proposals import SUBJECT_LINK
from app.research.design_critique import (
    DRAWN_FAULTS_MAX,
    NOTE_CHARS,
    NOTES_MAX,
    VERDICT_CHARS,
    DesignCritique,
    DrawingAnswers,
)
from app.research.knowledge_writes import FactProposal
from app.research.monograph_document import SUBJECT_KINDS
from app.research.page_drafts import DRAFT_PARTS, DraftAddition, PageLists
from app.research.page_proposals import (
    NOTE_MAX_CHARS,
    PageBundle,
    PageComponent,
    PageLayoutPart,
    PagePicture,
    PageSubject,
    PageWithdrawal,
    oversized_problem,
)
from app.research.section_proposals import SECTIONS_MAX, SectionPart
from app.research.structure_proposals import StructureProposal

from .mcp_guide_steps import ReadToken
from .mcp_studio_arguments import StudioArguments
from .mcp_tool_base import Arguments

__all__ = [
    "NEEDS_SPEC",
    "ONE_PAGE",
    "ONE_WORK",
    "DraftAdd",
    "DraftRemoval",
    "EditDraft",
    "PageWork",
    "PreviewWork",
    "ProposeWork",
    "bundle_parts",
    "bundle_schema",
    "critique_schema",
    "drawing_answers_schema",
    "undelivered",
]

FACT = "fact"
BUNDLE = (
    "One page's parts: subject {kind, slug} and any of facts, structure, components ({proposal, cites}), "
    "layout {base_version, entries}, pictures, withdrawals, sections ({field, sentences [{text, claim_ids}]}) "
    "and a note, each part in the same shape as a page "
    "draft's add, whose input schema holds every part's fields, and translation; one part alone works"
)
NEEDS_SPEC = (
    "a component is delivered finished: give its spec (the kind's spec data) and the units it places, each "
    "unit's text with the ids of the facts it rests on; only a SUBJECT_LINK carries none"
)
CRITIQUE = (
    "A critique of the pictures the previous preview returned: a verdict and notes [{chapter, where, problem, "
    "fix}], one for each thing to fix; recorded with this preview, shown to the reviewer with the layout, "
    "never a gate"
)
DRAWING_ANSWERS = (
    "The answer to each part the latest preview's drawing checks (rule 28) named: [{label, answer}], the "
    "label as the fault gives it ('page' for the whole page) and what changed or why it stands. A fault "
    "never refuses the page, but every drawn part's faults need an answer, and they go with the answers to "
    "the reviewer"
)
READ_PICTURES = (
    "For a client that cannot see the returned pictures: true has the server read them (report.designRead), "
    "within a fixed cost; off by default"
)
ONE_PAGE = "name the draft by its page's subject or by its draft_id, one of them"
ONE_WORK = "give a bundle or a draft_id, one of them"
REMOVALS_MAX = 20


def undelivered(components: Sequence[PageComponent]) -> str | None:
    for index, component in enumerate(components):
        proposal = component.proposal
        if proposal.spec is None and proposal.extension != SUBJECT_LINK:
            return f"component {index}: {NEEDS_SPEC}"
    return None


def _bundle_problem(bundle: PageBundle) -> str | None:
    return oversized_problem(bundle) or undelivered(bundle.components)


def bundle_parts(bundle: PageBundle) -> int:
    held = (
        bundle.facts,
        bundle.structure,
        bundle.components,
        bundle.pictures,
        bundle.withdrawals,
        bundle.sections,
    )
    translated = 0 if bundle.translation is None else len(bundle.translation.passages)
    return sum(len(part) for part in held) + int(bundle.layout is not None) + translated


class DraftAdd(Arguments):
    facts: list[FactProposal] = Field(
        default_factory=list,
        description="Facts, each {subject {kind, slug}, field, statement, sources, task_key}",
    )
    structure: list[StructureProposal] = Field(
        default_factory=list,
        description="Structure items, each a structure proposal",
    )
    components: list[PageComponent] = Field(
        default_factory=list,
        description="Finished components and figures, each {proposal, cites}; cites names facts as fact:0 and on",
    )
    layout: PageLayoutPart | None = Field(default=None, description="The page's layout; replaces the draft's")
    pictures: list[PagePicture] = Field(
        default_factory=list,
        description="{contribution_id} of a picture already given, or a new {claim_ids, declaration}",
    )
    supplied_sources: list[uuid.UUID] = Field(
        default_factory=list,
        description="Ids of sources this account supplied",
    )
    withdrawals: list[PageWithdrawal] = Field(
        default_factory=list,
        description="{label, reason} of this account's registered components",
    )
    sections: list[SectionPart] = Field(
        default_factory=list,
        max_length=SECTIONS_MAX,
        description=(
            "A field's written section, one a field, {field, sentences}: its sentences in order, each "
            "{text, claim_ids} naming the stored facts of the page and the field it rests on; it takes the "
            "place of the field's published section once approved, and replaces the draft's own for that field"
        ),
    )
    note: str | None = Field(default=None, min_length=1, max_length=NOTE_MAX_CHARS)

    @model_validator(mode="after")
    def _delivered(self) -> Self:
        problem = undelivered(self.components)
        if problem is not None:
            raise ValueError(problem)
        return self

    def holds(self) -> bool:
        listed = (
            self.facts,
            self.structure,
            self.components,
            self.pictures,
            self.supplied_sources,
            self.withdrawals,
            self.sections,
        )
        return any(listed) or self.layout is not None or self.note is not None


class DraftRemoval(Arguments):
    part: Literal[*DRAFT_PARTS] = Field(description=f"One of {', '.join(DRAFT_PARTS)}")
    index: int = Field(ge=0, description="The part's index, as the draft lists it")


class EditDraft(StudioArguments):
    subject: PageSubject | None = Field(
        default=None,
        description="The page {kind craft, family or category, slug}; its open draft, or a new one",
    )
    draft_id: uuid.UUID | None = Field(default=None, description="Or a draft's id, a submitted one too")
    add: DraftAdd | None = Field(default=None, description="Parts to add")
    remove: list[DraftRemoval] = Field(
        default_factory=list, max_length=REMOVALS_MAX, description="Parts to remove, by kind and index"
    )
    lists: PageLists | None = Field(
        default=None,
        description=(
            "The page's own lists, derived from its facts: mechanisms, ambiguous_terms and the signature fact "
            "(fact:N of this draft, or a stored fact's id); replaces the draft's"
        ),
    )
    read_token: ReadToken = None

    @model_validator(mode="after")
    def _one_page(self) -> Self:
        if self.subject is not None and self.draft_id is not None:
            raise ValueError(ONE_PAGE)
        return self

    def changes(self) -> bool:
        return bool(self.remove) or self.lists is not None or (self.add is not None and self.add.holds())

    def removals(self) -> list[tuple[str, int]]:
        ordered = sorted(self.remove, key=lambda item: (item.part == FACT, -item.index))
        return [(item.part, item.index) for item in ordered]

    def component_kinds(self) -> list[str]:
        added = self.add.components if self.add is not None else []
        return [component.proposal.kind for component in added]

    def addition(self) -> DraftAddition | None:
        given = self.add.model_dump(exclude_none=True) if self.add is not None and self.add.holds() else {}
        if not given and self.lists is None:
            return None
        return DraftAddition.model_validate({**given, "lists": self.lists})


def _parts(most: int | None = None) -> dict[str, Any]:
    listed: dict[str, Any] = {"type": "array", "items": {"type": "object"}}
    return listed if most is None else {**listed, "maxItems": most}


def critique_schema() -> dict[str, Any]:
    return {
        "type": ["object", "null"],
        "description": CRITIQUE,
        "properties": {
            "verdict": {"type": "string", "maxLength": VERDICT_CHARS},
            "notes": {"type": "array", "maxItems": NOTES_MAX, "items": {"type": "object"}},
        },
        "required": ["verdict"],
        "additionalProperties": False,
    }


def drawing_answers_schema() -> dict[str, Any]:
    answer = {
        "type": "object",
        "properties": {
            "label": {"type": "string", "maxLength": LABEL_COLUMN_CHARS},
            "answer": {"type": "string", "maxLength": NOTE_CHARS + 1},
        },
        "required": ["label", "answer"],
        "additionalProperties": False,
    }
    return {"type": "array", "description": DRAWING_ANSWERS, "maxItems": DRAWN_FAULTS_MAX, "items": answer}


def bundle_schema() -> dict[str, Any]:
    subject = {
        "type": "object",
        "properties": {"kind": {"type": "string", "enum": list(SUBJECT_KINDS)}, "slug": {"type": "string"}},
        "required": ["kind", "slug"],
    }
    parts = {
        "facts": _parts(),
        "structure": _parts(),
        "components": _parts(),
        "layout": {"type": "object"},
        "pictures": _parts(),
        "withdrawals": _parts(),
        "sections": _parts(SECTIONS_MAX),
        "translation": {"type": "object"},
        "note": {"type": "string", "maxLength": NOTE_MAX_CHARS},
    }
    return {
        "type": ["object", "null"],
        "description": BUNDLE,
        "properties": {"subject": subject, **parts},
        "required": ["subject"],
        "additionalProperties": False,
    }


class PageWork(StudioArguments):
    bundle: PageBundle | None = Field(default=None, description=BUNDLE)
    draft_id: uuid.UUID | None = Field(default=None, description="Or an open draft's id")

    @model_validator(mode="after")
    def _one_work(self) -> Self:
        if (self.bundle is None) == (self.draft_id is None):
            raise ValueError(ONE_WORK)
        problem = None if self.bundle is None else _bundle_problem(self.bundle)
        if problem is not None:
            raise ValueError(problem)
        return self

    @classmethod
    def model_json_schema(
        cls,
        by_alias: bool | None = None,
        ref_template: str = DEFAULT_REF_TEMPLATE,
        schema_generator: type[GenerateJsonSchema] = GenerateJsonSchema,
        mode: JsonSchemaMode = "validation",
        *,
        union_format: Literal["any_of", "primitive_type_array"] = "any_of",
    ) -> dict[str, Any]:
        schema = super().model_json_schema(
            by_alias, ref_template, schema_generator, mode, union_format=union_format
        )
        schema.pop("$defs", None)
        return {**schema, "properties": {**schema["properties"], "bundle": bundle_schema()}}


class ProposeWork(PageWork):
    drawing_answers: DrawingAnswers = Field(default_factory=list, description=DRAWING_ANSWERS)

    @classmethod
    def model_json_schema(
        cls,
        by_alias: bool | None = None,
        ref_template: str = DEFAULT_REF_TEMPLATE,
        schema_generator: type[GenerateJsonSchema] = GenerateJsonSchema,
        mode: JsonSchemaMode = "validation",
        *,
        union_format: Literal["any_of", "primitive_type_array"] = "any_of",
    ) -> dict[str, Any]:
        schema = super().model_json_schema(
            by_alias, ref_template, schema_generator, mode, union_format=union_format
        )
        return {**schema, "properties": {**schema["properties"], "drawing_answers": drawing_answers_schema()}}

    def answered(self, bundle: PageBundle) -> PageBundle:
        if not self.drawing_answers:
            return bundle
        return bundle.model_copy(update={"drawing_answers": list(self.drawing_answers)})


class PreviewWork(PageWork):
    read_token: ReadToken = None
    critique: DesignCritique | None = Field(default=None, description=CRITIQUE)
    read_pictures: bool = Field(default=False, description=READ_PICTURES)

    @classmethod
    def model_json_schema(
        cls,
        by_alias: bool | None = None,
        ref_template: str = DEFAULT_REF_TEMPLATE,
        schema_generator: type[GenerateJsonSchema] = GenerateJsonSchema,
        mode: JsonSchemaMode = "validation",
        *,
        union_format: Literal["any_of", "primitive_type_array"] = "any_of",
    ) -> dict[str, Any]:
        schema = super().model_json_schema(
            by_alias, ref_template, schema_generator, mode, union_format=union_format
        )
        return {**schema, "properties": {**schema["properties"], "critique": critique_schema()}}

    def builds_components(self) -> bool:
        return self.bundle is not None and bool(self.bundle.components)
