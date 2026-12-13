from app.research.crafts import CraftRef
from app.voice.pack import Acls, VoicePack, VoicePackStore

from .fakes import CRAFT, alum_pack


async def test_a_pack_is_kept_per_reader_access_so_a_student_never_reads_a_researcher_s_pack() -> None:
    packs = VoicePackStore()
    loaded: list[Acls] = []

    async def load(craft: CraftRef, mode: str, acls: Acls) -> VoicePack:
        loaded.append(acls)
        return alum_pack()

    student = await packs.get(CRAFT, "HYBRID", ("PUBLIC",), load)
    researcher = await packs.get(CRAFT, "HYBRID", ("PUBLIC", "RESEARCHER"), load)
    again = await packs.get(CRAFT, "HYBRID", ("RESEARCHER", "PUBLIC"), load)
    assert loaded == [("PUBLIC",), ("PUBLIC", "RESEARCHER")]
    assert again is researcher and researcher is not student
