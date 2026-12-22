"""Write the craft pages the smoke run serves for the landing's moments.

Reads the moments and their fact ids from momentList.ts, fetches each craft's published page and
keeps only what a moment reads, so a new moment needs its entry there and one run of this script.
"""

from __future__ import annotations

import json
import re
import urllib.request
import uuid
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MOMENT_LIST = ROOT / "frontend" / "components" / "landing" / "moments" / "momentList.ts"
GOLDEN = ROOT / "shared" / "craft.page.register.golden.json"
OUTPUT = ROOT / "frontend" / "e2e" / "moment-pages.json"
PAGE_URL = "https://kalavigyan.vercel.app/api/crafts/{slug}/page"
TIMEOUT_SECONDS = 90

VAT_SLUG = "Kutch-Ajrakh"
VAT_KEYS = ("C086", "C022")
CURATION = uuid.uuid5(uuid.UUID("6ba7b810-9dad-11d1-80b4-00c04fd430c8"), "craft-master.kalavigyan")
SLUG = re.compile(r'slug: "([^"]+)"')
CLAIM = re.compile(r'claimId: "([0-9a-f-]{36})"')
EMPTIED = (
    "lede", "sameFamily", "events", "environment", "sourcesDiffer", "places", "communities",
    "glossary", "pictures", "openQuestions", "voices", "fieldPhotos", "chapters",
)


def wanted_claims(listing: str) -> dict[str, list[str]]:
    wanted = {VAT_SLUG: [str(uuid.uuid5(CURATION, f"curation:{VAT_SLUG}:{key}")) for key in VAT_KEYS]}
    for block in listing.split('kind: "photos",')[1:]:
        slug = SLUG.search(block)
        if slug:
            wanted[slug.group(1)] = list(dict.fromkeys(CLAIM.findall(block)))
    return wanted


def _gi_claims(page: dict) -> list[str]:
    gi = page["masthead"]["gi"]
    return [citation["claimId"] for citation in gi["citations"]] if gi else []


def _kept_evidence(evidence: dict, keep: set[str]) -> dict:
    groups = []
    for group in evidence["groups"]:
        subjects = []
        for subject in group["subjects"]:
            entries = [
                {**entry, "foldedIds": [i for i in entry["foldedIds"] if i in keep]}
                for entry in subject["entries"]
                if entry["claimId"] in keep
            ]
            if entries:
                subjects.append({**subject, "entries": entries})
        if subjects:
            groups.append({**group, "subjects": subjects})
    return {**evidence, "groups": groups, "hypotheses": []}


def trimmed(page: dict, claim_ids: list[str], gi_card: dict) -> dict:
    keep = {*claim_ids, *_gi_claims(page)}
    claims = [claim for claim in page["claims"] if claim["id"] in keep]
    missing = keep - {claim["id"] for claim in claims}
    if missing:
        raise ValueError(f"{page['craft']['slug']} no longer lists {sorted(missing)}")
    cited = {citation["sourceId"] for claim in claims for citation in claim["citations"]}
    return {
        **page,
        **{name: [] for name in EMPTIED},
        "claims": claims,
        "sources": [source for source in page["sources"] if source["id"] in cited],
        "giCard": gi_card,
        "masthead": {**page["masthead"], "picture": None},
        "craft": {**page["craft"], "localNames": []},
        "overview": {**page["overview"], "lede": [], "sections": [], "keyFacts": []},
        "process": {**page["process"], "reactions": [], "stages": []},
        "evidence": _kept_evidence(page["evidence"], keep),
    }


def main() -> None:
    gi_card = json.loads(GOLDEN.read_text(encoding="utf-8"))["giCard"]
    pages = {}
    for slug, claim_ids in wanted_claims(MOMENT_LIST.read_text(encoding="utf-8")).items():
        with urllib.request.urlopen(PAGE_URL.format(slug=slug), timeout=TIMEOUT_SECONDS) as answer:
            pages[slug] = trimmed(json.load(answer), claim_ids, gi_card)
    text = json.dumps(pages, ensure_ascii=False, separators=(",", ":"))
    OUTPUT.write_text(text, encoding="utf-8", newline="\n")
    print(f"wrote {len(pages)} pages to {OUTPUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
