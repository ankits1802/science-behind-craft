import pytest

from app.research.legible_text import (
    NOISE_SHARE_MIN,
    TOKENS_JUDGED_MIN,
    legible_text,
    noise_share,
    symbol_font_codes_read,
)

from ..legibility_samples import (
    BROZ_OPENING,
    BROZ_SYMBOL_FONT_CODES,
    ENGLISH,
    FORMULAE,
    GARBLED_CALCITE,
    HINDI,
    TABLE,
)

ZERO_WIDTH_JOINER = chr(0x200D)
SYMBOL_FONT_OFFSET = 0xF000
SINGLE_BYTE_CODES = range(0x20, 0x100)


def in_symbol_font_codes(text: str) -> str:
    return "".join(
        chr(SYMBOL_FONT_OFFSET + ord(character)) if ord(character) in SINGLE_BYTE_CODES else character
        for character in text
    )


def test_text_read_through_a_font_s_wrong_encoding_is_noise_and_is_not_handed_back() -> None:
    share = noise_share(GARBLED_CALCITE)
    assert share is not None and share >= NOISE_SHARE_MIN
    assert legible_text(GARBLED_CALCITE) is None


@pytest.mark.parametrize(
    "text", [ENGLISH, HINDI, TABLE, FORMULAE], ids=["english", "hindi", "table", "formulae"]
)
def test_clean_prose_hindi_a_table_and_formulae_are_handed_back_unchanged(text: str) -> None:
    share = noise_share(text)
    assert share is not None and share < NOISE_SHARE_MIN
    assert legible_text(text) == text


def test_hindi_with_joiners_inside_its_words_is_still_words() -> None:
    joined = HINDI.replace("क्र", f"क्{ZERO_WIDTH_JOINER}र").replace("ड़", f"ड़{ZERO_WIDTH_JOINER}")
    assert ZERO_WIDTH_JOINER in joined
    assert legible_text(joined) == joined


def test_a_symbol_font_s_codes_are_read_as_its_letters() -> None:
    read = legible_text(BROZ_SYMBOL_FONT_CODES)
    assert read is not None
    assert BROZ_OPENING in " ".join(read.split())


def test_a_symbol_font_code_reads_as_the_windows_character_of_its_low_byte() -> None:
    codes = "".join(chr(SYMBOL_FONT_OFFSET + code) for code in (0x41, 0x20, 0x96, 0x20, 0xE9))
    assert symbol_font_codes_read(codes) == "A – é"


def test_a_code_with_no_windows_character_stays_as_it_was() -> None:
    unassigned = chr(SYMBOL_FONT_OFFSET + 0x81)
    assert symbol_font_codes_read(unassigned) == unassigned


def test_symbol_font_codes_of_text_that_is_itself_noise_are_still_noise() -> None:
    assert legible_text(in_symbol_font_codes(GARBLED_CALCITE)) is None


def test_clean_text_in_symbol_font_codes_reads_back_to_the_text() -> None:
    assert legible_text(in_symbol_font_codes(ENGLISH)) == ENGLISH


def test_too_few_words_to_judge_are_handed_back_as_they_are() -> None:
    short = " ".join(GARBLED_CALCITE.split()[: TOKENS_JUDGED_MIN - 1])
    assert noise_share(short) is None
    assert legible_text(short) == short
