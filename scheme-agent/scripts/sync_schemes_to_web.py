"""Sync extracted scheme rules from scheme-agent/data/rules/*.json into web/src/lib/schemesData.ts.

Usage:
    python scripts/sync_schemes_to_web.py          # write web/src/lib/schemesData.ts
    python scripts/sync_schemes_to_web.py --check  # exit 1 if schemesData.ts differs
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

SCHEME_AGENT_ROOT = Path(__file__).resolve().parent.parent
REPO_ROOT = SCHEME_AGENT_ROOT.parent
DEFAULT_RULES_DIR = SCHEME_AGENT_ROOT / "data" / "rules"
DEFAULT_EVAL_SCHEMES = SCHEME_AGENT_ROOT / "eval_schemes.txt"
DEFAULT_WEB_OUT = REPO_ROOT / "web" / "src" / "lib" / "schemesData.ts"

VALID_GROUPS = {
    "pension",
    "scholarship",
    "farmer",
    "women_family",
    "housing",
    "livelihood_loans",
    "disability",
}


def load_benchmarked_slugs() -> set[str]:
    """Slugs evaluated in evaluation/cases.csv or evaluation/cases_batch*.csv."""
    import csv

    eval_dir = SCHEME_AGENT_ROOT / "evaluation"
    slugs: set[str] = set()
    for csv_path in sorted(eval_dir.glob("cases*.csv")):
        with csv_path.open("r", encoding="utf-8", newline="") as f:
            reader = csv.DictReader(f)
            for row in reader:
                slug = (row.get("slug") or "").strip()
                if slug:
                    slugs.add(slug)
    return slugs


def parse_groups_from_eval_list(eval_schemes_path: Path) -> dict[str, str]:
    """Read slug -> group mapping from section comments in eval_schemes.txt."""
    mapping: dict[str, str] = {}
    if not eval_schemes_path.exists():
        return mapping

    current_group = "pension"
    for raw_line in eval_schemes_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line:
            continue
        if line.startswith("#"):
            lower = line.lower()
            if "pension" in lower:
                current_group = "pension"
            elif "scholarship" in lower:
                current_group = "scholarship"
            elif "farmer" in lower:
                current_group = "farmer"
            elif "women" in lower or "family" in lower:
                current_group = "women_family"
            continue
        mapping[line] = current_group
    return mapping


def infer_group(record: dict, eval_groups: dict[str, str]) -> str:
    explicit = record.get("group")
    if isinstance(explicit, str) and explicit in VALID_GROUPS:
        return explicit

    slug = record.get("slug", "")
    if slug in eval_groups:
        return eval_groups[slug]

    rules = record.get("rules") or {}
    if rules.get("requires_student"):
        return "scholarship"
    occupations = [str(o).lower() for o in (rules.get("occupations") or [])]
    if any("farmer" in o or "kisan" in o for o in occupations):
        return "farmer"
    genders = [str(g).lower() for g in (rules.get("genders") or [])]
    if genders == ["female"]:
        return "women_family"
    return "pension"


def build_schemes_ts(
    rules_dir: Path = DEFAULT_RULES_DIR,
    eval_schemes_path: Path = DEFAULT_EVAL_SCHEMES,
) -> tuple[str, int]:
    eval_groups = parse_groups_from_eval_list(eval_schemes_path)
    benchmarked = load_benchmarked_slugs()
    records: list[dict] = []

    for rule_file in sorted(rules_dir.glob("*.json"), key=lambda p: p.stem):
        rec = json.loads(rule_file.read_text(encoding="utf-8"))
        out_rec = dict(rec)
        out_rec["group"] = infer_group(rec, eval_groups)
        out_rec["verification_tier"] = (
            "benchmarked" if out_rec.get("slug") in benchmarked else "reviewed"
        )
        records.append(out_rec)

    payload = json.dumps(records, indent=2, ensure_ascii=False)
    ts_source = (
        'import type { SchemeRecord } from "@/types/scheme";\n\n'
        f"export const SCHEMES_DATA: SchemeRecord[] = {payload};\n"
    )
    return ts_source, len(records)


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Sync scheme-agent/data/rules/*.json into web/src/lib/schemesData.ts"
    )
    parser.add_argument(
        "--check",
        action="store_true",
        help="Check whether web/src/lib/schemesData.ts is already up to date without writing.",
    )
    args = parser.parse_args()

    ts_source, count = build_schemes_ts()
    if args.check:
        if not DEFAULT_WEB_OUT.exists():
            print(f"ERROR: {DEFAULT_WEB_OUT} does not exist.", file=sys.stderr)
            sys.exit(1)
        existing = DEFAULT_WEB_OUT.read_text(encoding="utf-8").replace("\r\n", "\n")
        if existing != ts_source:
            print(
                f"ERROR: {DEFAULT_WEB_OUT} is out of sync with {DEFAULT_RULES_DIR}. "
                "Run: python scripts/sync_schemes_to_web.py",
                file=sys.stderr,
            )
            sys.exit(1)
        print(f"OK: {DEFAULT_WEB_OUT} is in sync ({count} schemes)")
        return

    DEFAULT_WEB_OUT.write_text(ts_source, encoding="utf-8", newline="\n")
    print(f"Synced {count} schemes from {DEFAULT_RULES_DIR} -> {DEFAULT_WEB_OUT}")


if __name__ == "__main__":
    main()
