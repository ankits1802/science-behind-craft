from typing import Any

from app.research.candidate_gates import Candidate
from app.research.fact_support import JudgedClaim, SupportAsk, SupportQuote, SupportVerdict, judged_support

from .fakes import JUDGE_MODEL

__all__ = ["ask", "judged"]


def ask(statement: str, *quotes: str, sources: tuple[str, ...] = ()) -> SupportAsk:
    candidate = Candidate(ref="fact", statement=statement, field="PROCESS", title="Kutch Ajrakh · Process")
    named = sources or ("indigo-in-ajrakh",) * len(quotes)
    given = zip(quotes, named, strict=True)
    return SupportAsk(candidate, tuple(SupportQuote("Indigo", quote, source=of) for quote, of in given))


def judged(asked: SupportAsk, *claims: dict[str, Any]) -> SupportVerdict:
    return judged_support(asked, [JudgedClaim.model_validate(claim) for claim in claims], JUDGE_MODEL)
