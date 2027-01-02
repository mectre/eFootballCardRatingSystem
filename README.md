# eFootball Card Rating System

**Current version: 0.5.2 (public beta)**

[Open the app](https://mectre.github.io/eFootballCardRatingSystem/) · [Configuration guide](CONFIGURATION.md) · [Changelog](CHANGELOG.md)

An in-browser tool for rating eFootball player cards by position. The score belongs to a specific card: different cards for the same player can have different attributes, skills, and scores.

## Available positions

- Shadow Striker (SS) and Center Forward (CF): scoring calculators available
- Cut-in Winger: scoring calculator available
- Crossing Winger: scoring calculator available\n- Attacking Midfielder, Central Midfielder, Defensive Midfielder, Offensive Full-back, Defensive Full-back, Center Back, and Goalkeeper: position pages are ready; scoring rules are being defined

## Image recognition

The app uses PaddleOCR in the browser for Chinese wide reports and English or Japanese player-details screenshots. It reads stat value boxes for attacking, defending/goalkeeping, and physical attributes, and crops out red progression bonuses. Player names and ST skills are recognized from dedicated regions, with results editable before scoring. The interface defaults to the browser's English, Chinese, or Japanese language.

PaddleOCR needs an HTTP(S) page. On GitHub Pages it is ready to use. For local development, run `start-local-server.bat` and open `http://127.0.0.1:8000/`.

The result panel separates base-attribute and special-bonus scores. The Copy Result button exports only the player name, base-attribute score, each applicable special-score item, and total score in English, Chinese, or Japanese. The position index uses locally stored portrait thumbnails; their source and license details are in [IMAGE_CREDITS.md](IMAGE_CREDITS.md).

## Versioning and updates

The project uses Semantic Versioning. While it is in beta, versions use `0.y.z`; the current version is `0.5.2`. Updates are recorded in [CHANGELOG.md](CHANGELOG.md) and the Git commit history. A Git tag can mark a particular version; a GitHub Release page is optional. New work goes under `Unreleased` until it is included in a version.

To use your own Shadow Striker weights, edit [`positions/ss/config.js`](positions/ss/config.js). Shared attribute definitions, ST skills, OCR aliases, and breakpoints are in [`data/catalog.js`](data/catalog.js). See the [configuration guide](CONFIGURATION.md) for tier sharing, per-attribute overrides, and bonus formulas.

## Project structure

- `index.html` — English, Chinese, and Japanese position index
- `positions/ss/index.html` — Shadow Striker calculator
- `data/catalog.js` — global attribute names, breakpoints, ST skill index, and OCR aliases
- `positions/ss/config.js` — Shadow Striker weights and bonus rules
- `positions/*/index.html` — position pages
- `CONFIGURATION.md` — how to customize scoring rules
- `CHANGELOG.md` — release notes
- `VERSION` — current application version
- `IMAGE_CREDITS.md` — portrait sources and license details

