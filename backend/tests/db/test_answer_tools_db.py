import uuid
from collections.abc import AsyncIterator, Sequence

import pytest
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.mcp_answer_tools import AnswerRoutes, CheckAnswer, RetrieveFacts, answer_tools
from app.api.mcp_tool_base import ToolContext
from app.models import Claim, ClaimSource, Concept, Craft, Source, User
from app.planner.coverage import stored_knowledge
from app.research.fact_retrieval import RETRIEVED_FACTS_DEFAULT
from app.research.reranking import Relevance
from app.retrieval.hybrid import StoredKnowledgeSearch
from app.services.craft_resolver import CraftIndexStore
from app.services.knowledge_api import PUBLIC_MODE
from app.services.source_lookup_calls import LookupDeps

from ..craft_fixtures import FixedEmbedder, unit
from .testimony_seed import rolled_back_session

pytestmark = pytest.mark.db

SITE = "https://kalavigyan.example"
SLUG = "Answer-Tools-Test-Print"
QUESTION = "Which mordant fixes the red dye on Answer Tools cotton?"


def key(name: str) -> uuid.UUID:
    return uuid.uuid5(uuid.NAMESPACE_URL, f"test-answer-tools/{name}")


CRAFT, SOURCE, MORDANT, VAT = key("craft"), key("source"), key("mordant"), key("vat")
ALUM, WASH, INDIGO, SECRET = key("alum"), key("wash"), key("indigo"), key("secret")
TEXTS = {
    ALUM: "Alum fixes the red dye to the Answer Tools cotton.",
    WASH: "The printed Answer Tools cotton is washed in the river after the red dye.",
    INDIGO: "Indigo is reduced in a lime vat before Answer Tools cotton is dyed.",
    SECRET: "Alum fixes the red dye on Answer Tools cotton by a guarded recipe.",
}
QUOTES = {
    ALUM: "alum fixes the red dye to the cotton cloth before it is washed",
    WASH: "the printed cotton is washed in the river after the red dye is fixed",
    INDIGO: "indigo is reduced in a lime vat before the cotton is dyed blue",
    SECRET: "a guarded recipe of alum fixes the red dye on the cotton cloth",
}
VECTORS = {
    ALUM: unit(1.0, 0.0),
    WASH: unit(0.0, 1.0),
    INDIGO: unit(0.0, 0.0, 1.0),
    SECRET: unit(1.0, 0.0, 0.0, 0.0, 1.0),
}
RELEVANCE = {SECRET: 0.99, ALUM: 0.9, WASH: 0.6, INDIGO: 0.3}
PERSON = User(
    id=key("person"), name="Answer Tools Tester", email="answer-tools@example.org", role="RESEARCHER"
)


async def proven(session: object, user: object) -> str:
    return "PROVEN"


class ByText:
    async def __call__(self, query: str, documents: Sequence[str]) -> list[Relevance]:
        return [
            Relevance(index=index, score=_relevance(document)) for index, document in enumerate(documents)
        ]


def _relevance(document: str) -> float:
    return next(score for claim, score in RELEVANCE.items() if document.endswith(f"| text: {TEXTS[claim]}"))


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in rolled_back_session():
        await _seed(opened)
        yield opened


async def _seed(session: AsyncSession) -> None:
    session.add(Craft(id=CRAFT, slug=SLUG, name="Answer Tools Test Print"))
    session.add(Source(id=SOURCE, kind="BOOK", title="Answer Tools printing"))
    await session.flush()
    session.add_all(
        [
            Concept(id=MORDANT, craftId=CRAFT, type="MATERIAL", name="Alum (mordant)"),
            Concept(id=VAT, craftId=CRAFT, type="PROCESS_STAGE", name="Indigo vat"),
        ]
    )
    await session.flush()
    session.add_all([_claim(claim_id) for claim_id in TEXTS])
    await session.flush()
    session.add_all(
        [
            ClaimSource(
                claimId=claim_id, sourceId=SOURCE, quote=QUOTES[claim_id], locator="p. 3", quoteCheck="PASS"
            )
            for claim_id in TEXTS
        ]
    )
    await session.flush()


def _claim(claim_id: uuid.UUID) -> Claim:
    return Claim(
        id=claim_id,
        subjectType="CONCEPT",
        subjectId=VAT if claim_id == INDIGO else MORDANT,
        predicate="explains",
        text=TEXTS[claim_id],
        embedding=VECTORS[claim_id],
        field="PROCESS" if claim_id == INDIGO else "CHEMISTRY",
        evidenceLevel="PROVISIONAL",
        origin="IMPORT",
        sensitivity="RESTRICTED" if claim_id == SECRET else "OPEN",
    )


def context(session: AsyncSession) -> ToolContext:
    return ToolContext(session=session, index=CraftIndexStore(), site=SITE, user=PERSON)


async def test_retrieve_facts_returns_the_pipeline_s_own_ranking_of_the_facts_readers_see(
    session: AsyncSession,
) -> None:
    routes = AnswerRoutes(
        embedder=lambda user: FixedEmbedder(), reranker=lambda user: ByText(), lookup=LookupDeps(tier=proven)
    )
    tool = answer_tools(routes)[0]
    reply = await tool.run(context(session), RetrieveFacts(question=QUESTION, craft_slug=SLUG))
    search = StoredKnowledgeSearch(session, embed=FixedEmbedder(), rerank=ByText())
    pipeline = await stored_knowledge(
        search, craft_slug=SLUG, mode=PUBLIC_MODE, question=QUESTION, limit=RETRIEVED_FACTS_DEFAULT
    )
    assert [(item.fact.id, item.scores.fused, item.scores.reranked) for item in reply.facts] == [
        (hit.claim_id, hit.score, hit.relevance_score) for hit in pipeline.claims
    ]
    assert [item.fact.id for item in reply.facts] == [ALUM, WASH, INDIGO]
    assert [item.scores.reranked for item in reply.facts] == [0.9, 0.6, 0.3]
    alum = reply.facts[0].fact
    assert (alum.text, alum.level, alum.field) == (TEXTS[ALUM], "PROVISIONAL", "CHEMISTRY")
    assert [(cite.source_id, cite.quote, cite.locator) for cite in alum.citations] == [
        (str(SOURCE), QUOTES[ALUM], "p. 3")
    ]
    assert [(source.id, source.title) for source in reply.sources] == [(str(SOURCE), "Answer Tools printing")]
    assert (reply.craft_slug, reply.fused_order_kept) == (SLUG, False)


async def test_check_answer_refuses_a_fact_readers_cannot_see_and_passes_one_they_can(
    session: AsyncSession,
) -> None:
    tool = answer_tools(AnswerRoutes())[1]
    arguments = CheckAnswer.model_validate(
        {
            "question": QUESTION,
            "craft_slug": SLUG,
            "sentences": [
                {
                    "text": "Alum fixes the red dye to the cotton cloth.",
                    "citations": [
                        {"claim_id": str(ALUM), "quote": "alum fixes the red dye to the cotton cloth"}
                    ],
                },
                {
                    "text": "Alum fixes the red dye on the cotton cloth.",
                    "citations": [
                        {"claim_id": str(SECRET), "quote": "alum fixes the red dye on the cotton cloth"}
                    ],
                },
            ],
        }
    )
    reply = await tool.run(context(session), arguments)
    shown, secret = reply.sentences
    assert (shown.passed, shown.failures, shown.level) == (True, [], "PROVISIONAL")
    assert [(failure.code, failure.message) for failure in secret.failures] == [
        ("UNKNOWN_ID", str(SECRET)),
        ("NO_STORED_CLAIM", "cites no stored claim"),
    ]
    assert (reply.hidden_facts, reply.passed, reply.craft_slug, reply.documents) == (
        [SECRET],
        False,
        SLUG,
        [],
    )
