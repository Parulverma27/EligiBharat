"""Export Python checker ground-truth fixtures for TypeScript parity tests.

Runs Python `check(profile, rules, scope_state, strict_possibly_eligible=True)`
on all 90 rows in `evaluation/cases.csv` and writes:
    ../web/src/lib/fixtures/checker-parity.json

Usage:
    python evaluation/export_web_fixtures.py
"""
from __future__ import annotations

import csv
import json
import sys
from pathlib import Path

SCHEME_AGENT_ROOT = Path(__file__).resolve().parent.parent
REPO_ROOT = SCHEME_AGENT_ROOT.parent
DEFAULT_CASES_CSV = SCHEME_AGENT_ROOT / "evaluation" / "cases.csv"
DEFAULT_RULES_DIR = SCHEME_AGENT_ROOT / "data" / "rules"
DEFAULT_OUT_PATH = REPO_ROOT / "web" / "src" / "lib" / "fixtures" / "checker-parity.json"

sys.path.insert(0, str(SCHEME_AGENT_ROOT))
from checker import check  # noqa: E402
from schema import SchemeRules, UserProfile  # noqa: E402


def build_fixtures(
    cases_csv: Path = DEFAULT_CASES_CSV,
    rules_dir: Path = DEFAULT_RULES_DIR,
) -> list[dict]:
    with open(cases_csv, "r", encoding="utf-8-sig") as f:
        rows = list(csv.DictReader(f))

    fixtures: list[dict] = []
    for row in rows:
        slug = row["slug"]
        rule_file = rules_dir / f"{slug}.json"
        if not rule_file.exists():
            raise FileNotFoundError(f"Missing extracted rules file: {rule_file}")

        rec = json.loads(rule_file.read_text(encoding="utf-8"))
        rules = SchemeRules(**rec["rules"])
        profile = UserProfile(**json.loads(row["profile_json"]))
        scope_state = rec.get("scope_state")

        res = check(profile, rules, scope_state, strict_possibly_eligible=True)

        fixtures.append(
            {
                "case_id": row["case_id"],
                "split": row["split"],
                "slug": slug,
                "scope_state": scope_state,
                "profile": profile.model_dump(),
                "expected": {
                    "status": res.status,
                    "passed": list(res.passed),
                    "failed": list(res.failed),
                    "missing": list(res.missing),
                    "caveats": list(res.caveats),
                },
            }
        )

    return fixtures


def serialize_fixtures(fixtures: list[dict]) -> str:
    return json.dumps(fixtures, indent=2, ensure_ascii=False) + "\n"


def export_fixtures(
    cases_csv: Path = DEFAULT_CASES_CSV,
    rules_dir: Path = DEFAULT_RULES_DIR,
    out_path: Path = DEFAULT_OUT_PATH,
) -> int:
    fixtures = build_fixtures(cases_csv=cases_csv, rules_dir=rules_dir)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(serialize_fixtures(fixtures), encoding="utf-8", newline="\n")
    return len(fixtures)


def main() -> None:
    count = export_fixtures()
    print(f"Exported {count} checker parity fixtures to {DEFAULT_OUT_PATH}")


if __name__ == "__main__":
    main()
