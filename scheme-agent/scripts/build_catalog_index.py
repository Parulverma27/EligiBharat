"""Build a compact server-side JSON index of all 2,066 MyScheme schemes.

Output: web/src/data/fullCatalog.json
This file is imported ONLY by server-side Next.js API routes (/api/catalog, /api/chat)
so it adds zero bytes to the client browser bundle.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

import pandas as pd

SCHEME_AGENT_ROOT = Path(__file__).resolve().parent.parent
REPO_ROOT = SCHEME_AGENT_ROOT.parent
RAW_CSV = SCHEME_AGENT_ROOT / "data" / "raw" / "gov_myscheme_data.csv"
RULES_DIR = SCHEME_AGENT_ROOT / "data" / "rules"
OUT_JSON = REPO_ROOT / "web" / "src" / "data" / "fullCatalog.json"
OUT_DETAILS_JSON = REPO_ROOT / "web" / "src" / "data" / "directoryDetails.json"


def clean_text(val: object, max_len: int = 210) -> str:
    if val is None or (isinstance(val, float) and pd.isna(val)):
        return ""
    text = re.sub(r"\s+", " ", str(val)).strip()
    if len(text) <= max_len:
        return text
    cut = text[: max_len - 1].rsplit(" ", 1)[0].rstrip(" ,;:-")
    return f"{cut}…"


def main() -> None:
    verified_slugs = {p.stem for p in RULES_DIR.glob("*.json")}
    df = pd.read_csv(RAW_CSV)

    items: list[dict] = []
    details: dict[str, dict[str, str]] = {}
    seen: set[str] = set()

    for _, row in df.iterrows():
        slug = str(row.get("Scheme Slug", "")).strip()
        name = str(row.get("Scheme Name", "")).strip()
        if not slug or not name or slug in seen:
            continue
        seen.add(slug)

        level_raw = str(row.get("Level", "")).strip()
        is_central = "central" in level_raw.lower()
        state_or_ministry = str(row.get("State / UT / Ministry", "")).strip()
        if state_or_ministry.lower() == "nan":
            state_or_ministry = ""

        state = "Central" if is_central else (state_or_ministry or "State")
        tags_raw = str(row.get("Tags / Categories", "")).strip()
        tags = (
            [t.strip() for t in tags_raw.split(",") if t.strip()][:5]
            if tags_raw and tags_raw.lower() != "nan"
            else []
        )

        url = str(row.get("MyScheme URL", "")).strip()
        if not url or url.lower() == "nan":
            url = f"https://www.myscheme.gov.in/schemes/{slug}"

        summary = clean_text(row.get("Description", ""), 210)
        benefits = clean_text(row.get("Benefits", ""), 340)
        documents = clean_text(row.get("Documents Required", ""), 340)
        if benefits.lower() in ("na", "none"):
            benefits = ""
        if documents.lower() in ("na", "none"):
            documents = ""
        if benefits or documents:
            details[slug] = {"benefits": benefits, "documents": documents}

        items.append(
            {
                "slug": slug,
                "name": name,
                "level": "Central" if is_central else "State",
                "state": state,
                "tags": tags,
                "summary": summary,
                "url": url,
                "verified": slug in verified_slugs,
            }
        )

    # Sort verified schemes first, then alphabetically by name
    items.sort(key=lambda x: (not x["verified"], x["name"].lower()))

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(
        json.dumps(items, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    OUT_DETAILS_JSON.write_text(
        json.dumps(details, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    size_kb = OUT_JSON.stat().st_size / 1024
    det_kb = OUT_DETAILS_JSON.stat().st_size / 1024
    print(
        f"Built {OUT_JSON} ({len(items)} schemes, {sum(1 for i in items if i['verified'])} verified, {size_kb:.1f} KB) "
        f"and {OUT_DETAILS_JSON} ({len(details)} entries, {det_kb:.1f} KB)"
    )


if __name__ == "__main__":
    main()
