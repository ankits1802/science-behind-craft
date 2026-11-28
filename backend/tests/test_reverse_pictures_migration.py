from app.models import OpenPicture
from app.models.enums import CONSENT_KINDS, OPEN_PICTURE_SITES
from app.models.open_pictures import SITE_CHARS

from .migration_scripts import migration

STEP = migration("0127_reverse_pictures")


def test_it_follows_the_long_sessions() -> None:
    assert (STEP.revision, STEP.down_revision) == ("0127_reverse_pictures", "0126_long_sessions")


def test_it_adds_the_five_museum_readers_to_the_sites_an_open_picture_names() -> None:
    assert STEP.SITES_BEFORE == ("COMMONS", "OPENVERSE", "FLICKR")
    assert STEP.MUSEUMS == ("MET", "CLEVELAND", "SMITHSONIAN", "EUROPEANA", "RIJKSMUSEUM")
    assert STEP.SITES == OPEN_PICTURE_SITES
    assert max(len(site) for site in OPEN_PICTURE_SITES) <= SITE_CHARS
    assert OpenPicture.__tablename__ == STEP.TABLE


def test_it_adds_the_playback_consent_a_recording_needs_before_it_is_played() -> None:
    assert STEP.CONSENT_KINDS_BEFORE == (
        "PRIVACY_NOTICE",
        "VOICE_NOTICE",
        "ARTISAN_RECORDING",
        "GUARDIAN_CONSENT",
    )
    assert STEP.CONSENT_KINDS == CONSENT_KINDS == (*STEP.CONSENT_KINDS_BEFORE, "RECORDING_PLAYBACK")
    assert STEP.ENUM_ADDITIONS == (("ConsentKind", ("RECORDING_PLAYBACK",)),)
