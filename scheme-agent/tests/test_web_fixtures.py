"""Ensure web/src/lib/fixtures/checker-parity.json stays in sync with Python checker."""
from pathlib import Path
import sys

SCHEME_AGENT_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(SCHEME_AGENT_ROOT / "evaluation"))

from export_web_fixtures import (  # noqa: E402
    DEFAULT_OUT_PATH,
    build_fixtures,
    serialize_fixtures,
)


def test_web_checker_parity_fixtures_are_up_to_date():
    assert DEFAULT_OUT_PATH.exists(), (
        f"Missing fixture file {DEFAULT_OUT_PATH}. "
        "Run: python evaluation/export_web_fixtures.py"
    )
    expected_text = serialize_fixtures(build_fixtures())
    actual_text = DEFAULT_OUT_PATH.read_text(encoding="utf-8").replace("\r\n", "\n")
    assert actual_text == expected_text, (
        "web/src/lib/fixtures/checker-parity.json is stale. "
        "Re-run: python evaluation/export_web_fixtures.py"
    )


if __name__ == "__main__":
    test_web_checker_parity_fixtures_are_up_to_date()
    print("OK: web/src/lib/fixtures/checker-parity.json is up to date (90 fixtures)")
