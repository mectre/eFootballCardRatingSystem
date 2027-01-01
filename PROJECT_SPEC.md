# eFootball Card Rating System — Project Specification

This document is the handover guide for developers and AI assistants continuing this project. It describes the repository at version **0.3.1**, separates implemented behavior from planned work, and records the current scoring rules and technical constraints.

## 1. Product purpose

The app rates an **eFootball player card**, rather than a footballer in general. A single player can have multiple cards with different attributes, skills, and scores. A score is tied to both the card data and the position-specific rules used to calculate it.

The project is a static website intended for GitHub Pages. It currently has no application server, database, account system, or cloud storage. Scoring and image recognition run in the visitor's browser.

## 2. Current status

- The position index lists 11 roles: CF, SS, inside winger, crossing winger, AMF, CMF, DMF, offensive full-back, defensive full-back, CB, and GK.
- **SS (Shadow Striker) is the only complete scoring calculator.** The other position routes exist as landing or placeholder pages while their scoring rules are pending.
- The SS calculator accepts manually entered values or extracts candidate values from screenshots. Users can review and edit OCR results before calculating.
- The interface offers English, Chinese, and Japanese. Screenshot recognition supports the Chinese 大众评球 report and English/Japanese eFHUB details layouts.
- Scores and recognized card data are held in the current page session. There is no saved-card library or leaderboard yet.
- Current version is recorded in `VERSION`, page footers, `README.md`, and `CHANGELOG.md`. Keep these in sync when making a release.

## 3. Architecture and repository map

The site uses plain HTML, CSS, and browser JavaScript. It has no build step or package install. GitHub Pages serves the files directly.

| Path | Responsibility |
| --- | --- |
| `index.html` | Position index, language selection, portrait cards, and links to each position page. |
| `positions/ss/index.html` | SS form, OCR interface and flow, input checks, score calculation, result breakdown, and copy-to-clipboard output. Much of the page logic is currently inline in this file. |
| `positions/ss/config.js` | SS-only tier weights, selected attributes, input/recognition ranges, and special-bonus formulas. |
| `data/catalog.js` | Shared attribute IDs and localized labels, OCR aliases, global breakpoint values, and the ST skill catalog. |
| `positions/*/index.html` | Position routes. Pages other than SS are currently placeholders. |
| `attributes.md`, `attribute_breakpoints.md`, `st_skills.md` | Human-readable reference lists for attributes, breakpoints, and ST skills. |
| `shadow_striker_weights.md` | Human-readable SS weight notes. The executable values are in `positions/ss/config.js`. |
| `CONFIGURATION.md` | How to edit the shared catalog and position scoring configuration. |
| `CHANGELOG.md`, `VERSION` | Change history and current version. |
| `IMAGE_CREDITS.md`, `assets/players/` | Position-card portraits and their attribution. |
| `start-local-server.bat` | Starts a local HTTP server on `127.0.0.1:8000` for browser use and OCR development. |

### Configuration ownership

- Keep global attribute IDs, localized names, aliases, global breakpoints, and ST skills in `data/catalog.js`.
- Keep position-specific tier assignment, weights, and extra-score formulas in that position's `config.js`.
- Position configurations reference shared items by stable IDs. Do not copy global skill catalogs or breakpoint values into an individual position page.
- The SS page checks important catalog/config invariants when it starts, including duplicate IDs, missing tiers, invalid ranges, and invalid weights.

## 4. SS scoring rules currently implemented

### 4.1 Base attributes

The SS config assigns a tier weight and an attribute tier. By default, a tier's `weightPercent` is split evenly among its attributes. The current setup is:

| Tier | Tier allocation | Attributes | Default weight per attribute point |
| --- | ---: | --- | ---: |
| 1 | 40% | Attacking Awareness, Finishing, Ball Control, Dribbling | 10% |
| 2 | 32% | Kicking Power, Tight Possession, Low Pass, Acceleration, Speed, Physical Contact | 5.3333% |
| 3 | 15% | Heading, Balance, Jumping, Lofted Pass | 3.75% |
| 4 | 3% | Curl, Stamina | 1.5% |

These allocations sum to 90%. A per-attribute `weightPercent` can override its tier's equal share. The UI shows the effective weight for every attribute.

For an attribute with value `x`, breakpoint `b`, current weight `w`, and above-breakpoint weight `wAbove`, its score is:

```text
if no breakpoint: x × w / 100
otherwise: min(x, b) × w / 100 + max(x - b, 0) × wAbove / 100
```

The breakpoint is global in `data/catalog.js`. Current listed breakpoints are 90 for applicable attributes; a `null` breakpoint means linear scoring with no breakpoint. At or below the breakpoint, the configured attribute weight applies. Above it, the next tier's **average effective attribute weight** applies by default. An attribute can override that with `aboveBreakpointWeightPercent`. Above the last tier, the default weight is zero. Breakpoints are data, not hard-coded as 90 in the calculation.

The sum of attribute scores is the **Base Attribute Score**. The final total is not capped at 100. Therefore the 90% base allocation is a scoring weight budget, not a promise that the displayed base subtotal is at most 90.

### 4.2 Special bonuses

The remaining nominal 10-point allocation is currently represented by these configured formulas:

```text
ST skill score       = detected/selected ST skill count × 1
Weak-foot score      = accuracy level (1–4) × 0.5
Height score         = max(0, (heightCm - 160) / 10)
Total score          = base attribute score + all special bonuses
```

Thus weak-foot accuracy level 4 gives 2 points, 160 cm or shorter gives 0, and 200 cm gives 4. Height continues linearly above 200 cm; it is not capped at 4. Each ST skill adds one point, with no configured cap. These settings live in `positions/ss/config.js` and may be changed by users maintaining their own weights.

Leg Reach Diameter is captured as card metadata but is **not currently scored**. Height and weak-foot accuracy are required for a complete SS calculation; all configured base attributes must also be supplied. Skill count is derived from checked ST skills.

### 4.3 Result display

The result panel emphasizes the total, Base Attribute Score, and Special Bonus Score, then shows per-attribute scores and individual special bonuses. The Copy Result button produces a plain-text summary for the current card and score.

## 5. Image recognition (OCR)

### 5.1 Runtime

- The browser dynamically imports `@paddleocr/paddleocr-js` version `0.4.2` from jsDelivr only when the visitor starts image recognition.
- It initializes PP-OCRv5 with the English, Chinese, or Japanese model selected for the screenshot layout, using the WASM backend, one thread, and no worker.
- The page must be served over HTTP(S), because the OCR package and model assets are fetched by the browser. GitHub Pages qualifies. For local use, run `start-local-server.bat` and open `http://127.0.0.1:8000/`.
- There is no backend OCR service and no Tesseract fallback. OCR output is a suggestion; the user can inspect the raw text and correct fields before scoring.

### 5.2 Supported layouts and extraction strategy

The screenshot selector has Auto, 大众评球, eFHUB English, eFHUB Japanese, and whole-image modes. Auto currently treats an image wider than 1.45:1 as a Chinese report; otherwise it chooses English or Japanese eFHUB based on the selected UI language. Users can select a layout manually if auto-detection is wrong.

For supported card layouts, OCR uses screenshot-specific crops rather than relying only on one full-image OCR pass:

- Reads the 26 visible standard attributes from dedicated value-box columns; the active position config then consumes its relevant subset. Cropping the colored value boxes is intended to exclude the red `+N` progression bonuses beside them.
- Maps detected values to expected rows using OCR box coordinates, with ordered-value fallback when all rows are present but box geometry is unavailable.
- Uses dedicated regions for player name, card details, weak-foot accuracy, leg reach, and ST skills. Skill matching uses the shared labels and aliases, and name/skill regions can be retried with color-preserving preprocessing.
- The Chinese report has a tight card-height crop for the value shown beside age and weight. It is separate from the lower-body-model equivalent-height area.
- English and Japanese eFHUB layouts use a dedicated crop for **Weak Foot Accuracy**, avoiding the adjacent Weak Foot Usage value.
- OCR runs in visible stages and presents a progress overlay/status. Extracted values remain editable.

### 5.3 OCR limitations and maintenance notes

Crop coordinates are proportional to image width and height and are tuned to the current screenshot layouts. A changed source layout, zoom, crop, or typography may require new crop coordinates and corresponding sample images. OCR quality must be checked field by field: a high overall recognition count can still hide a wrong name, height, accuracy, or skill.

When changing OCR:

1. Preserve manual editing and raw OCR text inspection.
2. Keep ST skill recognition restricted to the Skills crop; do not fuzzy-match concatenated text from the entire screenshot.
3. Avoid interpreting red progression values as base attributes. The numeric value boxes are the authoritative source for supported layouts.
4. Keep English, Chinese, and Japanese labels/aliases in the shared catalog when they refer to the same item.
5. Add representative screenshots for each supported layout to local test material when available. Confirm extraction results visually and do not commit private or unlicensed screenshots without checking their provenance.

## 6. Local development and contribution workflow

1. Open the repository root and inspect `git status` before making changes.
2. For OCR, start `start-local-server.bat`; opening the HTML as a `file://` URL will not work for model loading.
3. Edit the shared catalog for global labels, aliases, skills, or breakpoints; edit a position config for position-specific weights and formulas.
4. Keep the relevant human-readable docs, `CHANGELOG.md`, and `VERSION` aligned with behavior changes. A release update should include the version in page footers/README where currently shown.
5. Use a normal Git commit with a concise description. Push only the intended files; local screenshot samples and generated files should not be included by accident.

There is no build pipeline. Browser-level checks are especially useful after changing inline page logic, but this document does not prescribe a test suite that the repository does not currently have.

## 7. Future roadmap

These items are proposals, not implemented features.

### 7.1 Complete position scoring

Define and review scoring rules for CF, inside winger, crossing winger, AMF, CMF, DMF, offensive full-back, defensive full-back, CB, and GK. Add a `config.js` and calculator route for each position while continuing to reference the shared catalog. Reuse common scoring and form code instead of copying a growing inline calculator into every page.

### 7.2 Batch card scoring

Suggested browser-only design:

- Let a user add multiple card images, select a target position, and recognize them sequentially or with a small bounded queue. Sequential inference is a safer starting point for model memory and browser responsiveness.
- Create a per-card review record so a recognition correction affects only that card. Show recognition progress per card and preserve a way to retry or enter data manually.
- Reuse the same position config and scoring function as single-card mode; do not create a second batch-only formula.
- Show sortable results and support text/CSV/JSON export. Decide explicitly how incomplete cards are represented and whether they can be included in exports.
- Keep data in memory for the first version. Add persistence only as a separate user-facing feature with clear delete and export controls.

### 7.3 Local leaderboard / saved-card library

Suggested browser-only design:

- Store user-approved card records in IndexedDB (preferred once the list grows) or localStorage for a deliberately small first version. No server is needed.
- Store card name, position, input values, selected ST skills, calculated score components, creation/update time, and a scoring-config identifier or snapshot sufficient to explain the score later.
- Compare cards within the same position and scoring-rule revision by default. A leaderboard mixing positions or different weight configurations can be misleading; make any cross-group comparison explicit.
- Provide import/export backup and record deletion. Explain that browser-local data does not automatically sync across devices or browsers.
- Plan a small storage schema version and migration path before changing the saved-record shape.

### 7.4 Recommended technical evolution

Before batch scoring, consider extracting shared pure functions for config validation, score calculation, and OCR-result normalization into small JavaScript modules. Keep position rules as plain data. This makes single-card and batch flows share the same logic and makes formulas easier to review without changing the static GitHub Pages deployment model.

## 8. Handover principles

- Treat one card as the unit of rating; do not assume a player's cards share data.
- Keep global data global and position-specific weighting in position configs.
- Preserve score transparency: expose effective weights, breakpoints, base subtotal, special subtotal, and the final total.
- Treat OCR as editable input, not unquestionable truth.
- Keep the site deployable as static files unless the product requirements change.
