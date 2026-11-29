from __future__ import annotations

import uuid
from dataclasses import replace
from typing import Any

import pytest
from pydantic import ValidationError

from app.data.english_words import load_english_words
from app.research.citations import SourceRef
from app.research.craft_page import CraftPage, PageCraft
from app.research.crafts import CraftRef
from app.research.image_relevance import picture_context
from app.science.records import ProcessRecords
from app.services.craft_page import craft_page
from app.services.craft_page_records import ClaimFacts, CraftPageRecords, TermRecord, stored_page_pictures
from app.services.curation_keys import curated_id
from app.services.curation_preview import master_craft, preview_records
from app.services.knowledge_view import ClaimView
from app.services.media_ref_store import StoredPicture

from ..contracts.golden import golden_json
from ..images.fakes import candidate, stored_picture, textile_world
from .import_support import AJRAKH, AJRAKH_GOLDEN, plan_of, raw

SOURCE_ID = str(uuid.UUID(int=500))
STAGE_CONCEPT = uuid.UUID(int=600)
HISTORY_CONCEPT = uuid.UUID(int=601)
BOILED = "The cloth is boiled in madder to fix the red colour on the alum mordant."
BOILED_AGAIN = "The cloth is boiled in madder to fix a red colour on the alum mordant."
GUESS = "Madder may have reached Kutch through the old trade with Persia by sea."
MOVED = "Ajrakh printers moved from Sindh to Kutch about four hundred years ago."


def ajrakh_records() -> CraftPageRecords:
    craft, names = master_craft(AJRAKH)
    return preview_records(plan_of(AJRAKH), craft, names)


@pytest.fixture(scope="module")
def ajrakh() -> CraftPage:
    return craft_page(ajrakh_records())


def test_the_curated_page_lists_every_claim_once_in_all_evidence(ajrakh: CraftPage) -> None:
    filed = [
        claim_id for entry, _ in ajrakh.evidence.entries() for claim_id in [entry.claim_id, *entry.folded_ids]
    ]
    assert sorted(map(str, filed)) == sorted(str(claim.id) for claim in ajrakh.claims)
    assert len(ajrakh.claims) == len(raw(AJRAKH)["claims"])
    assert {claim.provenance for claim in ajrakh.claims} == {"CURATED"}


def test_hypotheses_stand_apart(ajrakh: CraftPage) -> None:
    guessed = {curated_id(AJRAKH, claim["id"]) for claim in raw(AJRAKH)["claims"] if claim.get("hypothesis")}
    apart = {
        claim_id for entry in ajrakh.evidence.hypotheses for claim_id in [entry.claim_id, *entry.folded_ids]
    }
    assert apart == guessed
    grouped = {
        entry.claim_id for group in ajrakh.evidence.groups for s in group.subjects for entry in s.entries
    }
    assert grouped.isdisjoint(guessed)


def test_the_overview_rests_on_the_dossier(ajrakh: CraftPage) -> None:
    assert (
        ajrakh.curated and ajrakh.curation is not None and ajrakh.curation.version == raw(AJRAKH)["version"]
    )
    assert len(ajrakh.overview.lede) == 3
    assert [section.discipline for section in ajrakh.overview.sections] == [
        section["discipline"] for section in raw(AJRAKH)["overview"]["sections"]
    ]
    assert len(ajrakh.overview.key_facts) == len(raw(AJRAKH)["overview"]["keyFacts"])
    assert {section.basis for section in ajrakh.overview.sections} == {"CURATED"}
    assert any(
        span.term_key == "saaj"
        for section in ajrakh.overview.sections
        for s in section.sentences
        for span in s.terms
    )


def test_places_name_their_district_and_role(ajrakh: CraftPage) -> None:
    ajrakhpur = next(
        place for place in ajrakh.places if place.name == "Ajrakhpur" and place.role == "PRACTISED"
    )
    assert ajrakhpur.district is not None and (ajrakhpur.district.lgd, ajrakhpur.district.name) == (
        449,
        "Kachchh",
    )
    sindh = next(place for place in ajrakh.places if place.name == "Sindh" and place.role == "ORIGIN")
    assert (sindh.country, sindh.district, sindh.state) == ("Pakistan", None, None)
    assert len(ajrakh.sources_differ) == 14


def test_the_process_numbers_only_ordered_stages(ajrakh: CraftPage) -> None:
    stages = ajrakh.process.stages
    assert len(stages) == 14
    assert [stage.order for stage in stages[:11]] == list(range(1, 12))
    assert [stage.order for stage in stages[11:]] == [None, None, None]
    indigo = next(stage for stage in stages if stage.name == "Indigo dyeing")
    assert [timing.text for timing in indigo.timing] == ["10-15 min"]
    assert [reaction.balanced for reaction in indigo.reactions] == [False]


def citation(claim_id: uuid.UUID, level: str) -> dict[str, Any]:
    return {
        "id": f"cite-{claim_id.int}",
        "claimId": str(claim_id),
        "sourceId": SOURCE_ID,
        "quote": "boiled in a madder bath for hours",
        "locator": "p. 4",
        "context": None,
        "evidence": "QUOTED",
        "level": level,
    }


def stored_view(number: int, text: str, concept: uuid.UUID, level: str = "PROVISIONAL") -> ClaimView:
    claim_id = uuid.UUID(int=number)
    return ClaimView(claim_id, text, level, "", concept, citations=[citation(claim_id, level)])


def uncurated_craft() -> tuple[CraftRef, PageCraft]:
    ref = CraftRef(
        slug="Bagru-Hand-Block-Print", name="Bagru Hand Block Print", path="/crafts/Bagru-Hand-Block-Print"
    )
    craft = PageCraft(
        **ref.model_dump(),
        id=uuid.UUID(int=900),
        display_name=ref.name,
        local_name=None,
        local_names=[],
        category_name=None,
        sub_category_name=None,
        family_label=None,
        kind_label=None,
        gi_status=None,
        state_of_practice=["Rajasthan"],
        state_of_origin=[],
    )
    return ref, craft


def uncurated_records() -> CraftPageRecords:
    views = (
        stored_view(1, BOILED, STAGE_CONCEPT),
        stored_view(2, BOILED_AGAIN, STAGE_CONCEPT),
        stored_view(3, GUESS, HISTORY_CONCEPT, level="HYPOTHESIS"),
        stored_view(4, MOVED, HISTORY_CONCEPT),
    )
    stage, history = ("Madder dyeing", "PROCESS_STAGE"), ("Migration", "HISTORICAL_CONTEXT")
    origins = ("IMPORT", "LIVE_RESEARCH", "IMPORT", "IMPORT")
    subjects = (stage, stage, history, history)
    facts = {
        view.id: ClaimFacts(origin, False, None, *subject)
        for view, origin, subject in zip(views, origins, subjects, strict=True)
    }
    ref, craft = uncurated_craft()
    source = SourceRef.model_validate(
        {"id": SOURCE_ID, "kind": "BOOK", "title": "Block printing in Rajasthan", "authors": [], "year": None}
        | dict.fromkeys(("doi", "url", "publisher", "licence", "attribution"))
        | {"reliability": "B"}
    )
    process = ProcessRecords(ref, (), (), (), (), (), {}, {})
    terms = (TermRecord("dabu", "dabu", ("daboo",)),)
    return CraftPageRecords(craft, None, views, facts, {SOURCE_ID: source}, process, terms=terms)


def test_a_craft_without_a_dossier_gets_a_page_from_its_claims() -> None:
    page = craft_page(uncurated_records())
    assert (page.curated, page.curation) == (False, None)
    assert page.overview.lede == [] and page.overview.key_facts == []
    sections = {section.discipline: section for section in page.overview.sections}
    assert set(sections) == {"PROCESS", "HISTORY"}
    assert {section.basis for section in sections.values()} == {"STORED_CLAIMS"}
    assert [sentence.text for sentence in sections["HISTORY"].sentences] == [MOVED]
    assert [term.key for term in page.glossary] == ["dabu"]
    assert page.glossary[0].meaning is None


AKOLA = ("Block Printing Of Akola", "Rajasthan")
AKOLA_NAMED = picture_context(AKOLA[:1], (), (), ordinary=load_english_words())
DHAMADKA = "stretch of art, dhamadka kutch"


def akola_link(provider: str, n: int, title: str, relevance: str = "TEXT") -> StoredPicture:
    found = candidate(provider, n, title, licence="CC BY 2.0", author="A", description="dyeing, kutch")
    return stored_picture(found, uuid.UUID(int=4), relevance)


def test_an_uncurated_page_serves_only_stored_pictures_of_its_craft_s_world_and_no_shop_s() -> None:
    links = [
        akola_link("openverse", 1, DHAMADKA),
        akola_link("openverse", 2, "Buy Akola dabu printed cotton"),
        akola_link("openverse", 3, "Dabu printing at Akola"),
        akola_link("curation", 4, DHAMADKA),
        akola_link("openverse", 5, DHAMADKA, relevance="VISION"),
    ]
    served = stored_page_pictures(links, textile_world(*AKOLA), named=AKOLA_NAMED)
    assert [(picture.media.provider, picture.media.title, picture.may_lead) for picture in served] == [
        ("openverse", "Dabu printing at Akola", True),
        ("curation", DHAMADKA, True),
        ("openverse", DHAMADKA, True),
    ]


def test_a_searched_picture_naming_only_the_craft_s_world_never_leads_an_uncurated_page() -> None:
    links = [akola_link("openverse", 3, "Dabu printing in Rajasthan"), akola_link("curation", 4, DHAMADKA)]
    served = stored_page_pictures(links, textile_world(*AKOLA), named=AKOLA_NAMED)
    page = craft_page(replace(uncurated_records(), pictures=served))
    assert [(picture.media.provider, picture.role) for picture in page.pictures] == [
        ("openverse", "OVERVIEW"),
        ("curation", "HERO"),
    ]
    assert page.masthead.picture is not None and page.masthead.picture.media.provider == "curation"
    alone = craft_page(replace(uncurated_records(), pictures=served[:1]))
    assert [picture.role for picture in alone.pictures] == ["OVERVIEW"]
    assert alone.masthead.picture is None


def test_a_searched_picture_whose_title_names_the_craft_leads_an_uncurated_page() -> None:
    served = stored_page_pictures(
        [akola_link("openverse", 3, "Dabu printing at Akola")], textile_world(*AKOLA), named=AKOLA_NAMED
    )
    page = craft_page(replace(uncurated_records(), pictures=served))
    assert [(picture.media.title, picture.role) for picture in page.pictures] == [
        ("Dabu printing at Akola", "HERO")
    ]
    assert page.masthead.picture is not None


def test_a_searched_picture_a_contributor_saw_leads_beside_a_link_still_worded() -> None:
    links = [
        akola_link("openverse", 7, "Dabu printing in Rajasthan"),
        stored_picture(
            candidate("openverse", 7, "Dabu printing in Rajasthan", licence="CC BY 2.0", author="A"),
            uuid.UUID(int=5),
            "VISION",
        ),
    ]
    (served,) = stored_page_pictures(links, textile_world(*AKOLA), named=AKOLA_NAMED)
    assert served.may_lead


def test_duplicates_fold_under_one_entry_and_answers_are_told_apart() -> None:
    page = craft_page(uncurated_records())
    (process,) = [group for group in page.evidence.groups if group.discipline == "PROCESS"]
    (entry,) = process.subjects[0].entries
    assert (entry.claim_id, entry.folded_ids) == (uuid.UUID(int=2), [uuid.UUID(int=1)])
    provenance = {claim.id.int: claim.provenance for claim in page.claims}
    assert provenance == {1: "SEED", 2: "FROM_ANSWERS", 3: "SEED", 4: "SEED"}
    assert [entry.claim_id for entry in page.evidence.hypotheses] == [uuid.UUID(int=3)]


def test_a_page_refusing_an_unlisted_claim() -> None:
    page = craft_page(uncurated_records())
    plain = page.model_dump(mode="json", by_alias=True)
    plain["overview"]["sections"][0]["sentences"][0]["claimIds"] = [str(uuid.UUID(int=77))]
    with pytest.raises(ValidationError, match="does not list"):
        CraftPage.model_validate(plain)


def golden_page() -> CraftPage:
    return CraftPage.model_validate(golden_json(AJRAKH_GOLDEN))


def test_every_reader_gets_all_the_evidence() -> None:
    page = golden_page()
    filed = [entry.claim_id for entry, _ in page.evidence.entries()]
    folded = [claim_id for entry, _ in page.evidence.entries() for claim_id in entry.folded_ids]
    assert sorted(map(str, [*filed, *folded])) == sorted(str(claim.id) for claim in page.claims)


def test_each_listed_source_counts_the_shown_sentences_that_cite_it() -> None:
    page = golden_page()
    head = list(page.masthead.picture.sentences) if page.masthead.picture else []
    shown = [*head, *page.lede, *(s for chapter in page.chapters for s in chapter.sentences())]
    for source in page.sources:
        citing = [s for s in shown if any(c.source_id == source.id for c in s.citations)]
        assert (source.id, source.supports) == (source.id, len(citing))


def test_a_page_without_its_evidence_is_refused() -> None:
    plain = golden_page().model_dump(mode="json", by_alias=True)
    plain["evidence"] = None
    with pytest.raises(ValidationError):
        CraftPage.model_validate(plain)
