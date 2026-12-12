# Adding New Schemes to EligiBharat

This guide explains how to expand EligiBharat beyond the initial 30 verified schemes without breaking benchmark integrity or checker parity.

## Golden Rules

1. **Never modify `evaluation/cases.csv`**. The original 90-case benchmark (30 schemes × 18 personas, 60 dev / 30 test) and its **100.0% (90/90, 0 false `not_eligible`)** score are frozen as the regression baseline.
2. **Add schemes in batches of ~10**. Each batch gets its own new personas and its own labeled file `evaluation/cases_batchN.csv` (for example, `cases_batch2.csv`, `cases_batch3.csv`).
3. **Report a separate 95% Wilson CI per batch**. Do not dilute or overwrite the frozen v2 90-case score; report batch metrics independently alongside the frozen baseline.
4. **Never edit `checkScheme` to force a single case to pass**. Any rule engine change must be backed by unit tests in `scheme-agent/tests/test_checker.py`, parity fixtures, and zero regressions on `cases.csv`.

---

## Step-by-Step Workflow for Batch N (~10 Schemes)

### 1. Select ~10 New Scheme Slugs
Pick slugs from `data/gov_myscheme_data.csv` (sourced from `myscheme.gov.in`) that are not already in `data/rules/`. Record them in a batch list (e.g., `eval_schemes_batchN.txt`) with their group (`pension`, `scholarship`, `farmer`, or `women_family`).

### 2. Extract and Validate Rules Offline
Run the offline extractor against the new slugs so each scheme writes `scheme-agent/data/rules/<slug>.json`:

```bash
cd scheme-agent
python extract_rules.py --slugs-file eval_schemes_batchN.txt --out-dir data/rules
```

Review each generated JSON file against the official `myscheme.gov.in` text and verify that `"group"` (or `eval_schemes.txt`) maps to one of:
- `pension`
- `scholarship`
- `farmer`
- `women_family`

### 3. Author New Personas & Blind-Labeled `cases_batchN.csv`
- Create new citizen personas that cover both eligible and not-eligible edge cases for the ~10 new schemes.
- Save the new cases to `scheme-agent/evaluation/cases_batchN.csv` using the exact same CSV columns as `evaluation/cases.csv`.
- Label `human_label` (`eligible` or `not_eligible`) from official scheme guidelines **before** running the checker.

### 4. Score Batch N Separately (With Its Own Wilson CI)
Score the new batch independently and verify the frozen 90-case baseline is still 100.0%:

```bash
cd scheme-agent
python evaluation/score.py --cases evaluation/cases_batchN.csv --rules-dir data/rules --split all --tag batchN
python evaluation/score.py --rules-dir data/rules --split all --tag frozen-check
```

Confirm:
- `evaluation/cases.csv` has **zero git diff**.
- Frozen baseline remains **100.0% (90/90)** with **0 false `not_eligible`**.

### 5. Sync Rules into the Web App
Generate `web/src/lib/schemesData.ts` directly from `scheme-agent/data/rules/*.json`:

```bash
cd scheme-agent
python scripts/sync_schemes_to_web.py
```

You can also verify sync status in CI or locally without writing:

```bash
python scripts/sync_schemes_to_web.py --check
```

### 6. Re-Export Parity Fixtures & Verify Everything
```bash
cd scheme-agent
python evaluation/export_web_fixtures.py
python tests/test_checker.py
python tests/test_score.py
python tests/test_web_fixtures.py

cd ../web
npm test
npm run lint
npm run build
```

All new `/schemes/<slug>` pages and `/sitemap.xml` entries are generated automatically from `SCHEMES_DATA`.
